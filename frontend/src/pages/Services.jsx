import React from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InquiryForm from "@/components/InquiryForm";
import useSEO from "@/hooks/useSEO";
import {
  Cpu,
  Stethoscope,
  Briefcase,
  GraduationCap,
  BookOpenCheck,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const services = [
  {
    slug: "/engineering",
    icon: Cpu,
    title: "Engineering",
    sub: "CET · JEE · Direct Admission",
    desc: "B.E. / B.Tech admissions in Maharashtra's top CAP and deemed-university institutes. Branch counselling, choice-filling, CAP rounds, management & NRI quota — end to end.",
    bullets: ["MHT-CET & JEE Main/Advanced", "360+ Maharashtra institutes", "Management & NRI quota", "Branch-fit analysis"],
    img: "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    slug: "/medical",
    icon: Stethoscope,
    title: "Medical",
    sub: "NEET UG · NEET PG · AACCC",
    desc: "MBBS, BDS, BAMS, BHMS, MD/MS and super-specialisation counselling. Maharashtra CET Cell, AIQ, deemed university direct rounds — with honest rank-to-college mapping.",
    bullets: ["NEET UG & PG", "MBBS / BDS / AYUSH", "AIQ + State + Deemed", "NRI & bond guidance"],
    img: "https://images.pexels.com/photos/8423019/pexels-photo-8423019.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    slug: "/mba",
    icon: Briefcase,
    title: "MBA & Management",
    sub: "MAH-CET · CAT · CMAT · XAT · SNAP",
    desc: "MBA / PGDM guidance across AICTE-approved, autonomous and deemed B-schools. Exam-to-institute matrix, GD-PI-WAT prep, placement benchmarks, specialisation clarity.",
    bullets: ["MAH-CET + CAT strategy", "80+ Pune B-schools", "Mock GD-PI-WAT panels", "Specialisation guidance"],
    img: "https://images.pexels.com/photos/7708814/pexels-photo-7708814.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
];

const extras = [
  {
    icon: GraduationCap,
    title: "Undergraduate Programs",
    sub: "BBA · BCA · B.Sc · B.Com",
    desc: "End-to-end admission support for UG programs across Maharashtra and pan-India private/deemed universities.",
    img: "https://images.pexels.com/photos/8617741/pexels-photo-8617741.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    icon: BookOpenCheck,
    title: "Postgraduate Programs",
    sub: "M.Tech · M.Sc · MCA · M.Com",
    desc: "Specialisation selection, entrance strategy and direct admissions for PG programs in engineering, science and commerce.",
    img: "https://images.pexels.com/photos/8199165/pexels-photo-8199165.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
];

const Services = () => {
  useSEO({
    title: "Our Services — Engineering, Medical, MBA, UG & PG Admissions | GlobalAdmissionService",
    description: "Specialised admission counselling for Engineering, Medical, MBA, Undergraduate and Postgraduate programs in Maharashtra. Personalised guidance from Pune-based experts.",
    keywords: "admission services Pune, education counselling Maharashtra, engineering medical MBA UG PG admission, CAP rounds, deemed university counselling",
  });

  return (
    <main className="bg-[#F6F9FC] min-h-screen" data-testid="services-page">
      <Header />

      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 overflow-hidden" data-testid="services-hero">
        <div className="absolute -top-20 -left-20 h-[400px] w-[400px] rounded-full bg-[#C88A24]/10 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12">
          <div className="max-w-3xl">
            <div className="text-xs tracking-[0.25em] uppercase font-bold text-[#C88A24] mb-4">Our services</div>
            <h1 className="font-display font-semibold text-[#0B2046] text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight">
              One team.
              <br />
              <span className="italic font-light">Every admission path.</span>
            </h1>
            <p className="mt-8 text-lg lg:text-xl text-[#4A5568] leading-relaxed">
              From CET and JEE for engineering, to NEET for medicine, to MBA entrance ecosystems — we offer specialised
              counselling across every stream and stage of admission in Maharashtra and beyond.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-20 lg:pb-28">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12 space-y-8">
          {services.map((s, i) => {
            const Icon = s.icon;
            const reverse = i % 2 === 1;
            return (
              <Link
                to={s.slug}
                key={s.slug}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white rounded-3xl border border-[#0B2046]/5 p-6 lg:p-10 hover:border-[#C88A24]/40 hover:shadow-xl transition-all duration-500"
                data-testid={`services-card-${s.title.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <div className={`lg:col-span-5 relative aspect-[4/3] rounded-2xl overflow-hidden ${reverse ? "lg:order-last" : ""}`}>
                  <img src={s.img} alt={s.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B2046]/40 to-transparent" />
                </div>
                <div className="lg:col-span-7 flex flex-col justify-center">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-2xl bg-[#0B2046]/5 flex items-center justify-center shrink-0">
                      <Icon className="h-5 w-5 text-[#0B2046]" strokeWidth={1.8} />
                    </div>
                    <div>
                      <div className="text-xs tracking-[0.2em] uppercase font-bold text-[#C88A24]">{s.sub}</div>
                      <h2 className="font-display text-3xl lg:text-4xl font-semibold text-[#0B2046] mt-2 leading-tight">{s.title}</h2>
                    </div>
                  </div>
                  <p className="text-base text-[#4A5568] mt-5 leading-relaxed">{s.desc}</p>
                  <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2 text-sm text-[#0B2046]">
                        <CheckCircle2 className="h-4 w-4 text-[#C88A24]" strokeWidth={1.8} />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#0B2046] group-hover:text-[#C88A24] transition-colors">
                    Explore {s.title} counselling
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </div>
              </Link>
            );
          })}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
            {extras.map((e) => {
              const Icon = e.icon;
              return (
                <div
                  key={e.title}
                  className="relative group rounded-3xl overflow-hidden border border-[#0B2046]/10 min-h-[320px]"
                  data-testid={`services-extra-${e.title.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <img src={e.img} alt={e.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B2046]/95 via-[#0B2046]/70 to-[#0B2046]/30" />
                  <div className="relative p-7 h-full flex flex-col justify-end text-white">
                    <Icon className="h-5 w-5 text-[#C88A24]" strokeWidth={1.8} />
                    <div className="text-xs tracking-[0.2em] uppercase font-bold text-[#C88A24] mt-4">{e.sub}</div>
                    <h3 className="font-display text-2xl font-semibold mt-2">{e.title}</h3>
                    <p className="text-sm text-white/80 mt-3 leading-relaxed max-w-md">{e.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#EAF1F8]/60">
        <div className="max-w-4xl mx-auto px-6 md:px-10 lg:px-12">
          <InquiryForm />
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Services;
