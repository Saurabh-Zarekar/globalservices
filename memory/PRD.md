# Product Requirements — GlobalAdmissionService Website

## Original Problem Statement
Build a website for GlobalAdmissionService business — admission counselling for Engineering (CET/JEE), Medical (NEET - MBBS/BDS/MD), MBA, UG and PG programs across Maharashtra's Private and Deemed Universities. Include a student inquiry form and email notification to the business owner. Office based in Pimpri-Chinchwad, Pune.

## Business Details
- **Name**: GlobalAdmissionService
- **Phones**: +91 88569 84024, +91 74997 94797
- **Email**: globaladmissionservices24@gmail.com
- **Address**: Office No 3, Third Floor, Near Ginger Hotel, MIDC Pimpri Colony, Pune, Pimpri Chinchwad, Maharashtra 411018

## User Personas
1. **Student (17–22)** — just finished 12th or graduation, exploring college options
2. **Parent (35–55)** — decision maker, wants trust, transparency, clear pricing
3. **Business owner (admin)** — views/manages submitted inquiries via admin dashboard

## Core Requirements (static)
- Marketing site showcasing services across Engineering (CET/JEE), Medical (NEET), MBA, UG, PG
- Student inquiry lead-capture form stored in MongoDB
- Email notification to owner on new inquiry (Resend)
- Admin dashboard with passcode-protected leads table
- Fully responsive, SEO-friendly, premium trustworthy design

## Architecture
- **Backend**: FastAPI + MongoDB (motor); Resend for email
- **Frontend**: React 19 + React Router, Tailwind, shadcn/ui, lucide-react, sonner (toasts)
- **Fonts**: Outfit (headings), Manrope (body)
- **Colors**: Deep Navy #0B2046, Ochre #C88A24, Bone White #FDFBF7
- **Routes**: `/` (home), `/admin` (dashboard)

## What's Been Implemented — 2026-05-03
- [x] Premium landing page (hero, services bento, about, testimonials, FAQ, contact + inquiry form, footer)
- [x] Custom logo (graduation cap + typographic wordmark)
- [x] Student inquiry form (name, email, phone, city, qualification, program, target year, message)
- [x] POST /api/inquiries with Pydantic email validation
- [x] Admin passcode auth via `X-Admin-Passcode` header + POST /api/admin/verify
- [x] GET /api/inquiries (sorted DESC, excludes _id)
- [x] PATCH /api/inquiries/{id}/status (new/contacted/closed)
- [x] Admin dashboard with leads table, detail modal, status update
- [x] Resend email integration (gracefully skipped when key missing)
- [x] Google Maps embed for office location
- [x] FAQ accordion, testimonials masonry, mobile nav
- [x] All interactive elements have data-testid
- [x] Testing agent verified: backend 100% (13/13), frontend 95%

## Prioritized Backlog
### P0 — Needs user input
- [ ] Provide Resend API key to activate email delivery (backend/.env → RESEND_API_KEY)
- [ ] Verify custom domain in Resend to send from `noreply@globaladmissionservices.com`

### P1
- [ ] Rate limiting on POST /api/inquiries (spam protection)
- [ ] WhatsApp floating button + wa.me click-to-chat (user previously deprioritized)
- [ ] Export leads to CSV from admin dashboard
- [ ] SMS / WhatsApp auto-reply on form submit (Twilio integration)
- [ ] SEO meta tags per section, Open Graph images, sitemap.xml

### P2
- [ ] University directory page with filters (state, course, fees)
- [ ] Blog / resource section with admission guides
- [ ] Analytics dashboard for admin (leads by program, by month)
- [ ] Student testimonial submission form
- [ ] Multilingual (Marathi / Hindi)
