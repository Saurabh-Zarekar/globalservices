"""Backend API tests for GlobalAdmissionService"""
import os
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')
if not BASE_URL:
    # fallback: read from frontend .env
    with open('/app/frontend/.env') as f:
        for line in f:
            if line.startswith('REACT_APP_BACKEND_URL='):
                BASE_URL = line.split('=', 1)[1].strip().strip('"').rstrip('/')
                break

API = f"{BASE_URL}/api"
ADMIN_PASSCODE = "gas2025"
HEADERS_ADMIN = {"X-Admin-Passcode": ADMIN_PASSCODE}


@pytest.fixture
def valid_payload():
    return {
        "name": "TEST_Test User",
        "email": "test_user@example.com",
        "phone": "9999999999",
        "city": "Pune",
        "qualification": "12th Science",
        "program": "Engineering",
        "target_year": "2026",
        "message": "Test message"
    }


# ---------- Inquiry creation ----------
class TestCreateInquiry:
    def test_create_success(self, valid_payload):
        r = requests.post(f"{API}/inquiries", json=valid_payload)
        assert r.status_code == 201, r.text
        data = r.json()
        assert "id" in data and isinstance(data["id"], str)
        assert data["status"] == "new"
        assert data["name"] == valid_payload["name"]
        assert data["email"] == valid_payload["email"]
        # ISO timestamp
        assert "T" in data["created_at"]
        # store id for later
        pytest.created_id = data["id"]

    def test_missing_fields_422(self):
        r = requests.post(f"{API}/inquiries", json={"name": "X"})
        assert r.status_code == 422

    def test_invalid_email_422(self, valid_payload):
        bad = dict(valid_payload)
        bad["email"] = "not-an-email"
        r = requests.post(f"{API}/inquiries", json=bad)
        assert r.status_code == 422

    def test_email_skipped_when_no_key(self, valid_payload):
        # Should still return 201 even without RESEND_API_KEY
        r = requests.post(f"{API}/inquiries", json=valid_payload)
        assert r.status_code == 201


# ---------- List inquiries ----------
class TestListInquiries:
    def test_no_auth_401(self):
        r = requests.get(f"{API}/inquiries")
        assert r.status_code == 401

    def test_wrong_passcode_401(self):
        r = requests.get(f"{API}/inquiries", headers={"X-Admin-Passcode": "wrong"})
        assert r.status_code == 401

    def test_correct_passcode_returns_list(self):
        r = requests.get(f"{API}/inquiries", headers=HEADERS_ADMIN)
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        assert len(data) >= 1
        # Ensure no _id field
        for item in data:
            assert "_id" not in item
            assert "id" in item
        # Sorted DESC by created_at
        if len(data) >= 2:
            assert data[0]["created_at"] >= data[1]["created_at"]


# ---------- Admin verify ----------
class TestAdminVerify:
    def test_correct_passcode(self):
        r = requests.post(f"{API}/admin/verify", json={"passcode": ADMIN_PASSCODE})
        assert r.status_code == 200
        assert r.json() == {"valid": True}

    def test_wrong_passcode_401(self):
        r = requests.post(f"{API}/admin/verify", json={"passcode": "bad"})
        assert r.status_code == 401


# ---------- Status update ----------
class TestStatusUpdate:
    def test_no_auth_401(self):
        r = requests.patch(f"{API}/inquiries/anyid/status", params={"status": "contacted"})
        assert r.status_code == 401

    def test_invalid_status_400(self):
        # need an existing id - create one
        payload = {
            "name": "TEST_Status User", "email": "ts@example.com", "phone": "1234567",
            "city": "Pune", "qualification": "12th", "program": "Engineering",
            "target_year": "2026", "message": ""
        }
        c = requests.post(f"{API}/inquiries", json=payload)
        assert c.status_code == 201
        iid = c.json()["id"]
        r = requests.patch(f"{API}/inquiries/{iid}/status",
                           params={"status": "bogus"}, headers=HEADERS_ADMIN)
        assert r.status_code == 400

    def test_nonexistent_id_404(self):
        r = requests.patch(f"{API}/inquiries/does-not-exist/status",
                           params={"status": "contacted"}, headers=HEADERS_ADMIN)
        assert r.status_code == 404

    def test_update_success(self):
        payload = {
            "name": "TEST_Update User", "email": "tu@example.com", "phone": "1234567",
            "city": "Pune", "qualification": "12th", "program": "Engineering",
            "target_year": "2026", "message": ""
        }
        c = requests.post(f"{API}/inquiries", json=payload)
        iid = c.json()["id"]
        r = requests.patch(f"{API}/inquiries/{iid}/status",
                           params={"status": "contacted"}, headers=HEADERS_ADMIN)
        assert r.status_code == 200
        # Verify persisted
        listing = requests.get(f"{API}/inquiries", headers=HEADERS_ADMIN).json()
        match = [i for i in listing if i["id"] == iid]
        assert match and match[0]["status"] == "contacted"
