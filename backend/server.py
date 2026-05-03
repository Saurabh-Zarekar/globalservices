from fastapi import FastAPI, APIRouter, HTTPException, Header, Depends
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import asyncio
import logging
import resend
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Resend setup
RESEND_API_KEY = os.environ.get('RESEND_API_KEY', '')
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')
NOTIFICATION_EMAIL = os.environ.get('NOTIFICATION_EMAIL', 'globaladmissionservices24@gmail.com')
ADMIN_PASSCODE = os.environ.get('ADMIN_PASSCODE', 'gas2025')

if RESEND_API_KEY:
    resend.api_key = RESEND_API_KEY

app = FastAPI(title="GlobalAdmissionService API")
api_router = APIRouter(prefix="/api")

# ---------- Models ----------
class InquiryCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    phone: str = Field(..., min_length=7, max_length=20)
    city: str = Field(..., min_length=2, max_length=100)
    qualification: str = Field(..., max_length=100)  # e.g., "12th Science", "Graduation", etc.
    program: str = Field(..., max_length=100)  # Engineering, Medical, MBA, UG, PG
    target_year: str = Field(..., max_length=10)  # 2025, 2026...
    message: Optional[str] = Field("", max_length=2000)


class Inquiry(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: str
    city: str
    qualification: str
    program: str
    target_year: str
    message: str = ""
    status: str = "new"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class AdminAuth(BaseModel):
    passcode: str


# ---------- Email helper ----------
def _build_email_html(inq: Inquiry) -> str:
    return f"""
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background:#FDFBF7; color:#0B2046;">
      <div style="border-left: 4px solid #C88A24; padding: 16px 20px; background:#FFFFFF; border-radius: 8px;">
        <h2 style="margin:0 0 4px 0; color:#0B2046;">New Admission Inquiry</h2>
        <p style="margin:0; color:#4A5568; font-size:13px;">GlobalAdmissionService Website</p>
      </div>
      <table style="width:100%; border-collapse: collapse; margin-top: 20px; background:#fff; border-radius:8px; overflow:hidden;">
        <tr><td style="padding:12px 16px; border-bottom:1px solid #eee;"><b>Name</b></td><td style="padding:12px 16px; border-bottom:1px solid #eee;">{inq.name}</td></tr>
        <tr><td style="padding:12px 16px; border-bottom:1px solid #eee;"><b>Email</b></td><td style="padding:12px 16px; border-bottom:1px solid #eee;">{inq.email}</td></tr>
        <tr><td style="padding:12px 16px; border-bottom:1px solid #eee;"><b>Phone</b></td><td style="padding:12px 16px; border-bottom:1px solid #eee;">{inq.phone}</td></tr>
        <tr><td style="padding:12px 16px; border-bottom:1px solid #eee;"><b>City</b></td><td style="padding:12px 16px; border-bottom:1px solid #eee;">{inq.city}</td></tr>
        <tr><td style="padding:12px 16px; border-bottom:1px solid #eee;"><b>Current Qualification</b></td><td style="padding:12px 16px; border-bottom:1px solid #eee;">{inq.qualification}</td></tr>
        <tr><td style="padding:12px 16px; border-bottom:1px solid #eee;"><b>Interested Program</b></td><td style="padding:12px 16px; border-bottom:1px solid #eee;">{inq.program}</td></tr>
        <tr><td style="padding:12px 16px; border-bottom:1px solid #eee;"><b>Target Year</b></td><td style="padding:12px 16px; border-bottom:1px solid #eee;">{inq.target_year}</td></tr>
        <tr><td style="padding:12px 16px; vertical-align:top;"><b>Message</b></td><td style="padding:12px 16px;">{inq.message or '-'}</td></tr>
      </table>
      <p style="margin-top:18px; font-size:12px; color:#666;">Submitted at: {inq.created_at.strftime('%d %b %Y, %H:%M UTC')}</p>
    </div>
    """


async def _send_notification_email(inq: Inquiry) -> Optional[str]:
    if not RESEND_API_KEY:
        logger.warning("RESEND_API_KEY not configured; skipping email notification.")
        return None
    try:
        params = {
            "from": SENDER_EMAIL,
            "to": [NOTIFICATION_EMAIL],
            "reply_to": inq.email,
            "subject": f"New Inquiry: {inq.name} - {inq.program}",
            "html": _build_email_html(inq),
        }
        result = await asyncio.to_thread(resend.Emails.send, params)
        return result.get("id") if isinstance(result, dict) else None
    except Exception as e:
        logger.error(f"Email send failed: {e}")
        return None


# ---------- Auth dep ----------
def require_admin(x_admin_passcode: Optional[str] = Header(default=None)):
    if not x_admin_passcode or x_admin_passcode != ADMIN_PASSCODE:
        raise HTTPException(status_code=401, detail="Invalid admin passcode")
    return True


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"service": "GlobalAdmissionService API", "status": "ok"}


@api_router.post("/inquiries", response_model=Inquiry, status_code=201)
async def create_inquiry(payload: InquiryCreate):
    inq = Inquiry(**payload.model_dump())
    doc = inq.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.inquiries.insert_one(doc)
    # Fire email in background without blocking response too long
    asyncio.create_task(_send_notification_email(inq))
    return inq


@api_router.get("/inquiries", response_model=List[Inquiry])
async def list_inquiries(_: bool = Depends(require_admin)):
    items = await db.inquiries.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    for it in items:
        if isinstance(it.get('created_at'), str):
            it['created_at'] = datetime.fromisoformat(it['created_at'])
    return items


@api_router.post("/admin/verify")
async def verify_admin(payload: AdminAuth):
    if payload.passcode != ADMIN_PASSCODE:
        raise HTTPException(status_code=401, detail="Invalid passcode")
    return {"valid": True}


@api_router.patch("/inquiries/{inquiry_id}/status")
async def update_status(inquiry_id: str, status: str, _: bool = Depends(require_admin)):
    allowed = {"new", "contacted", "closed"}
    if status not in allowed:
        raise HTTPException(status_code=400, detail=f"Status must be one of {allowed}")
    result = await db.inquiries.update_one({"id": inquiry_id}, {"$set": {"status": status}})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Inquiry not found")
    return {"ok": True}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
