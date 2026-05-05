import React from "react";
import ProgramPage from "@/components/ProgramPage";

const data = {
  slug: "engineering",
  eyebrow: "CET · JEE · Direct Admissions",
  title: "Engineering admissions, decoded.",
  tagline:
    "From MHT-CET and JEE preparation to CAP rounds and management quota — a single team handling every paperwork, choice-filling and seat-allotment decision for B.E. / B.Tech across Maharashtra.",
  heroImage: "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=1200",
  seo: {
    title: "Engineering Admission Counselling in Pune & Maharashtra | MHT-CET, JEE | GlobalAdmissionService",
    description: "Expert engineering admission counselling in Maharashtra — MHT-CET, JEE Main & Advanced. B.E./B.Tech direct admissions, CAP rounds, management & NRI quota in 360+ Pune & Mumbai institutes.",
    keywords: "engineering admission Pune, MHT-CET counselling, JEE counselling Maharashtra, B.Tech direct admission Pune, engineering management quota, CAP rounds counselling, MIT-WPU admission, VIT Pune admission, COEP, PICT, Symbiosis Engineering",
  },
  intro: {
    heading: "AICTE-approved institutes, honest branch advice, clear pathways.",
    body:
      "Maharashtra alone offers 360+ engineering colleges — the difference between a good seat and a great one lies in knowing which CAP round to target, which management quota to negotiate, and which branch aligns with long-term career trends like AI, Data Science, Robotics and Cybersecurity. We guide you end-to-end with profile-based shortlisting, live seat-matrix tracking and documentation support.",
  },
  highlights: [
    { title: "CET + JEE strategy", desc: "Planning across both exams, including score-to-college mapping using current year cut-offs." },
    { title: "Branch counselling", desc: "Computer Science, AI & DS, Mechanical, Civil, E&TC, Chemical, Biotech — we help you pick based on aptitude and placement data." },
    { title: "Document readiness", desc: "Caste certificate, non-creamy, domicile, income proof, TFWS — all prepared before CAP starts." },
    { title: "Management & NRI quota", desc: "Transparent negotiations with direct institutional liaison — no middlemen." },
  ],
  exams: [
    { name: "MHT-CET", level: "Maharashtra State", desc: "Entry to B.E./B.Tech, Pharmacy and Agri programs across Maharashtra.", eligibility: "12th PCM (min 50%)", mode: "CBT · May", season: "May–June" },
    { name: "JEE Main", level: "National", desc: "NITs, IIITs, GFTIs and top private deemed universities.", eligibility: "12th PCM", mode: "CBT · 2 sessions", season: "Jan & Apr" },
    { name: "JEE Advanced", level: "IITs", desc: "Qualifier for the IITs — pathway for top JEE Main rankers.", eligibility: "JEE Main Top 2.5 L", mode: "CBT · May", season: "May" },
    { name: "BITSAT", level: "National", desc: "BITS Pilani, Goa, Hyderabad and Dubai campuses.", eligibility: "12th PCM (75%)", mode: "CBT · Jun", season: "May–June" },
    { name: "SITEEE", level: "Symbiosis", desc: "Symbiosis Institute of Technology, Pune.", eligibility: "12th PCM (50%)", mode: "CBT · Apr", season: "Apr–May" },
    { name: "VITEEE / MET / COMEDK", level: "Private / Deemed", desc: "VIT, Manipal, COMEDK — popular outside Maharashtra pathways.", eligibility: "12th PCM", mode: "CBT", season: "Mar–May" },
  ],
  process: [
    { title: "Profile mapping", desc: "We analyse your 12th marks, CET/JEE score and aptitude to build a realistic college list." },
    { title: "Choice filling", desc: "Round-wise CAP strategy — optimising safe, ambitious and dream choices." },
    { title: "Seat allotment", desc: "Real-time cut-off tracking. Freeze, slide or beyond-round planning with clear risk explanation." },
    { title: "Admission & hostel", desc: "Document verification, fee payment guidance, hostel & loan assistance until joining day." },
  ],
  colleges: [
    { name: "COEP Technological University", location: "Pune", note: "Historic state-funded institute — competitive CET cut-offs for CS and E&TC." },
    { name: "VJTI", location: "Mumbai", note: "State-level autonomous — strong Computer, IT and Production Engineering." },
    { name: "PICT", location: "Pune", note: "Premium CAP round destination — consistently high placements." },
    { name: "VIT Pune", location: "Pune", note: "Vishwakarma Institute — CET and direct admission routes for B.Tech." },
    { name: "MIT-WPU", location: "Pune", note: "Multi-branch deemed university with strong industry tie-ups." },
    { name: "Symbiosis Institute of Technology", location: "Pune", note: "SITEEE-based admissions with international exchange programs." },
    { name: "D. Y. Patil COE", location: "Pimpri / Akurdi", note: "Both Pune campuses — wide branch mix and active management quota." },
    { name: "Bharati Vidyapeeth COE", location: "Pune / Navi Mumbai", note: "Deemed university — independent admission process available." },
    { name: "Sinhgad Institutes", location: "Pune", note: "Multiple affiliated colleges — strong CET intake for CS, Mech, Civil." },
  ],
  faqs: [
    { q: "Should I prioritise MHT-CET or JEE Main?", a: "Depends on your target. For Maharashtra-based colleges via CAP, CET is mandatory. For NITs/IIITs/deemed universities pan-India, JEE Main is required. Most students we counsel appear for both — we help weight your preparation accordingly." },
    { q: "Is management quota legal and safe?", a: "Yes, management quota seats are legally sanctioned by AICTE and the respective university. We only work with institutions where the allotment is transparent and documented through official channels." },
    { q: "Can I switch branches after first year?", a: "Some universities permit branch change based on first-year CGPA. We identify such colleges upfront so you keep options open." },
    { q: "What about scholarships?", a: "EBC, SC/ST/OBC, EWS, TFWS (Tuition Fee Waiver Scheme), Maharashtra minority scholarships and Centre-level schemes — we help you file and follow up on every applicable one." },
    { q: "When should I engage a counsellor?", a: "Ideally right after the CET/JEE exam — this gives us time to plan choice-filling. But we also onboard students during CAP rounds and even for late admissions in deemed universities." },
  ],
};

const Engineering = () => <ProgramPage data={data} />;
export default Engineering;
