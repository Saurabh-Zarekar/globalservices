import React from "react";
import ProgramPage from "@/components/ProgramPage";

const data = {
  slug: "mba",
  eyebrow: "MAH-CET · CAT · CMAT · XAT",
  title: "MBA admissions, with a career lens.",
  tagline:
    "From MAH-CET and CAT prep strategy to GDPI mocks, final institute shortlisting and admission paperwork — MBA / PGDM counselling across AICTE-approved, autonomous and deemed institutes.",
  heroImage: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1200",
  seo: {
    title: "MBA Admission Counselling Pune | MAH-CET, CAT, CMAT, SNAP | GlobalAdmissionService",
    description: "MBA & PGDM admission counselling in Pune & Maharashtra — MAH-CET, CAT, CMAT, SNAP, XAT. Direct admissions in SIBM, MIT-SOB, IMDR, Sinhgad, NMIMS and more.",
    keywords: "MBA admission Pune, MAH-CET MBA counselling, CAT counselling Pune, PGDM admission Maharashtra, SIBM admission, NMIMS admission, MBA direct admission, Symbiosis MBA, Pune B-school admission",
  },
  intro: {
    heading: "Choose the MBA that actually fits your next 10 years.",
    body:
      "A post-graduate business degree is one of the most expensive education decisions a family will make — and one of the most marketed. We cut through the noise: comparing specialisations (Marketing, Finance, HR, Analytics, Operations, Business Analytics), placement data, RoI, and your profile vs. the institute's target learner. Pune alone has 80+ B-schools — we help you pick the right one.",
  },
  highlights: [
    { title: "Exam-to-institute matrix", desc: "Map your CAT / CMAT / MAH-CET score to realistic institute shortlists — no false hope." },
    { title: "GD-PI-WAT prep", desc: "Mock interview panels with industry mentors, written analysis and group discussion practice." },
    { title: "Specialisation clarity", desc: "Marketing, Finance, HR, Analytics, Business Analytics — honest career and salary benchmarks." },
    { title: "Deemed + autonomous", desc: "Symbiosis, MIT-SOB, IMDR, Sinhgad, IIEBM and more — one counsellor handling your entire portfolio." },
  ],
  exams: [
    { name: "MAH-CET", level: "Maharashtra State", desc: "Mandatory for MBA/MMS admissions through Maharashtra CAP counselling.", eligibility: "Graduation (50%)", mode: "CBT · Mar", season: "Mar" },
    { name: "CAT", level: "IIMs / Top B-schools", desc: "IIMs, MDI, SPJIMR, IITs' MBA and most top private institutes.", eligibility: "Graduation (50%)", mode: "CBT · Nov", season: "Nov" },
    { name: "CMAT", level: "National / AICTE", desc: "AICTE-approved institutes and many autonomous B-schools.", eligibility: "Graduation", mode: "CBT · May", season: "May" },
    { name: "MAT", level: "National / AIMA", desc: "All India Management Association — accepted by 600+ B-schools across India.", eligibility: "Graduation (50%)", mode: "CBT / IBT · 4 cycles/yr", season: "Feb / May / Sep / Dec" },
    { name: "XAT", level: "XLRI / XIME", desc: "XLRI Jamshedpur, XIMB, XIME — Xavier-associated institutes.", eligibility: "Graduation", mode: "CBT · Jan", season: "Jan" },
    { name: "SNAP", level: "Symbiosis", desc: "All Symbiosis MBA/PGDM programmes — SIBM, SCMHRD, SIIB, SIOM.", eligibility: "Graduation (50%)", mode: "CBT · Dec", season: "Dec" },
    { name: "NMAT / GMAT", level: "NMIMS / Global", desc: "NMIMS & international B-school pathways.", eligibility: "Graduation", mode: "CBT", season: "Oct–Dec / Year-round" },
  ],
  process: [
    { title: "Profile audit", desc: "Work-ex, academics, extracurriculars — we benchmark you against successful past applicants." },
    { title: "Exam selection", desc: "One or multiple entrance tests selected based on your target institutes and timeline." },
    { title: "GD-PI preparation", desc: "Structured mock panels, WAT drills, HR question practice with personalised feedback." },
    { title: "Final admission", desc: "CAP rounds, institute-specific processes, document upload, fee payment and seat locking." },
  ],
  colleges: [
    { name: "SIBM Pune", location: "Pune", note: "Symbiosis flagship — SNAP + GE-PI-WAT." },
    { name: "SCMHRD", location: "Pune", note: "HR-focused Symbiosis institute — strong corporate connects." },
    { name: "MIT School of Business", location: "Pune", note: "MBA + PGDM programmes with global immersion options." },
    { name: "IMDR", location: "Pune", note: "Deccan Education Society — strong MAH-CET intake." },
    { name: "Sinhgad Institutes", location: "Pune", note: "Multiple AICTE-approved MBA programmes in marketing & finance." },
    { name: "IIEBM", location: "Pune", note: "Indus Business School — industry-immersion PGDM." },
    { name: "DY Patil School of Management", location: "Navi Mumbai / Pune", note: "Dual-campus option with diverse specialisations." },
    { name: "NMIMS", location: "Mumbai & Navi Mumbai", note: "NMAT-based MBA across multiple schools." },
    { name: "SIMS / JBIMS", location: "Pune / Mumbai", note: "Top state-level institutes via MAH-CET." },
  ],
  faqs: [
    { q: "Which exam gives access to the widest set of institutes?", a: "MAH-CET opens nearly all Maharashtra B-schools. CAT unlocks IIMs, top private and autonomous institutes pan-India. Most serious MBA aspirants target both, plus either CMAT or SNAP for diversification." },
    { q: "Do B-schools consider work experience?", a: "Top-tier schools weight 1–3 years of quality work-ex heavily in GD-PI. Fresher-friendly programmes exist too — we match your profile to the right institute tier." },
    { q: "What if I don't clear any of the major exams?", a: "There are AICTE-approved MBA/PGDM institutes accepting CMAT or institute-specific tests with later admission windows. We don't give up on a serious candidate." },
    { q: "Is a PGDM or MBA better?", a: "MBA is university-awarded; PGDM is AICTE-approved and institute-awarded. For placements and global recognition, what matters more is the institute's brand and curriculum — not the acronym." },
    { q: "Can you help with education loans?", a: "Yes. We work with nationalised and private banks, plus NBFCs, to help you compare rates, moratorium periods and margin money requirements." },
  ],
};

const MBA = () => <ProgramPage data={data} />;
export default MBA;
