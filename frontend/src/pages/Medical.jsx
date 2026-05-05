import React from "react";
import ProgramPage from "@/components/ProgramPage";

const data = {
  slug: "medical",
  eyebrow: "NEET UG · NEET PG · Direct",
  title: "A medical seat deserves a steady hand.",
  tagline:
    "MBBS, BDS, BAMS, BHMS, MD/MS and super-specialisation — admissions through NEET, AACCC, Maharashtra state counselling and deemed-university direct rounds. Honest guidance for every rank bracket.",
  heroImage: "https://images.pexels.com/photos/8423019/pexels-photo-8423019.jpeg?auto=compress&cs=tinysrgb&w=1200",
  seo: {
    title: "Medical Admission Counselling Pune | NEET UG/PG, MBBS, BDS | GlobalAdmissionService",
    description: "Trusted NEET counselling for MBBS, BDS, BAMS, BHMS, MD/MS in Maharashtra. State quota, AIQ and deemed-university admissions in D.Y. Patil, Bharati Vidyapeeth, Krishna Vishwa Vidyapeeth & more.",
    keywords: "MBBS admission Pune, NEET UG counselling Maharashtra, NEET PG counselling, BDS admission, deemed medical college admission, D.Y. Patil MBBS, Bharati Vidyapeeth medical, AYUSH admission, NRI medical seat",
  },
  intro: {
    heading: "No exaggerated promises. Only verified seat allotments.",
    body:
      "Medical admissions are unforgiving — one wrong AIQ or state-round move can cost a year. Our counsellors have spent a decade tracking MCC, AACCC and Maharashtra CET Cell patterns. We work with families across rank bands — from all-India top 5,000 to managing-quota seats in NRI-sponsor categories — with the same transparency.",
  },
  highlights: [
    { title: "NEET UG & PG strategy", desc: "Rank-based college lists, AIQ vs state planning, and stray-round backups." },
    { title: "MBBS / BDS / AYUSH", desc: "Full spectrum — MBBS, BDS, BAMS, BHMS, BPT, Nursing and paramedical." },
    { title: "Deemed & NRI quota", desc: "Direct liaison with deemed universities; transparent fee & bond clarity." },
    { title: "Document & bond guidance", desc: "Category certificates, PwD, EWS, state-bond compliance and foreign-med returnee help." },
  ],
  exams: [
    { name: "NEET UG", level: "National", desc: "Mandatory for MBBS, BDS, BAMS, BHMS, BPT admissions in India.", eligibility: "12th PCB (50%)", mode: "Pen-paper · May", season: "May" },
    { name: "NEET PG", level: "National", desc: "MD / MS / Diploma seats across India.", eligibility: "MBBS + Internship", mode: "CBT · Mar", season: "Mar" },
    { name: "INI-CET", level: "AIIMS / PGI", desc: "AIIMS, JIPMER, PGIMER, NIMHANS super-specialisation.", eligibility: "MBBS", mode: "CBT · Twice/yr", season: "Jan & Jul" },
    { name: "FMGE", level: "National", desc: "Foreign medical graduate screening for Indian practice.", eligibility: "Foreign MBBS", mode: "CBT · Twice/yr", season: "Jun & Dec" },
    { name: "MAH CET AYUSH", level: "Maharashtra", desc: "State-level PG AYUSH counselling.", eligibility: "BAMS/BHMS", mode: "CBT", season: "Varies" },
  ],
  process: [
    { title: "Rank analysis", desc: "All-India rank + category rank + state percentile translated into a realistic allotment forecast." },
    { title: "Dual counselling", desc: "Simultaneous registration for AIQ + Maharashtra CET + deemed-university pools." },
    { title: "Round-wise moves", desc: "Freeze / Float / Slide / Upgrade — decisions timed round by round with your consent." },
    { title: "Joining support", desc: "Documentation, fee drafts, bond formalities, hostel and loan — covered until you wear the white coat." },
  ],
  colleges: [
    { name: "D. Y. Patil Medical College", location: "Pimpri, Pune", note: "Deemed university — NEET + institutional counselling." },
    { name: "Bharati Vidyapeeth Medical College", location: "Pune", note: "Deemed university — NEET-based all-India seats." },
    { name: "Krishna Vishwa Vidyapeeth", location: "Karad", note: "Strong MBBS programme with modern hospital infrastructure." },
    { name: "MIMER Medical College", location: "Talegaon, Pune", note: "Maharashtra state quota via MCC / AACCC." },
    { name: "Dr. D. Y. Patil Deemed Univ.", location: "Navi Mumbai", note: "Multi-speciality hospital-linked medical programs." },
    { name: "Symbiosis Medical College", location: "Lavale, Pune", note: "NEET + institutional score — newer but well-resourced." },
    { name: "JNMC Wardha", location: "Wardha", note: "Datta Meghe Institute — deemed university MBBS & MD programs." },
    { name: "AFMC", location: "Pune", note: "Armed Forces Medical College — NEET + separate AFMC test/interview." },
    { name: "Govt. Medical Colleges (GMC)", location: "Pan-Maharashtra", note: "Nashik, Aurangabad, Nagpur, Latur — via state CET counselling." },
  ],
  faqs: [
    { q: "What NEET score is safe for Maharashtra MBBS?", a: "Generally, 600+ for private state quota and 620+ for open GMC seats — but caste, PwD and EWS categories vary widely. We pull last year's exact closing ranks for your category before recommending." },
    { q: "Do you help with deemed universities beyond Maharashtra?", a: "Yes. Deemed universities counsel pan-India through AACCC. We guide students for institutions in Karnataka, Tamil Nadu, Delhi NCR and Punjab as well." },
    { q: "What is the difference between state quota and AIQ?", a: "15% of govt. medical seats go to All-India Quota (AIQ) via MCC. 85% are state-quota seats through Maharashtra CET Cell. Private colleges also have state quota + management pools." },
    { q: "Can I claim an EWS / NCL / PwD certificate for NEET counselling?", a: "Yes, provided the certificate is on the prescribed format and valid in the required financial year. We help you validate and upload correctly during registration." },
    { q: "Is NRI quota guaranteed?", a: "NRI seats are limited to 15% of deemed-university intake and allotted strictly on NEET rank and payment in USD. We never guarantee seats — but we show you a realistic, transparent picture upfront." },
  ],
};

const Medical = () => <ProgramPage data={data} />;
export default Medical;
