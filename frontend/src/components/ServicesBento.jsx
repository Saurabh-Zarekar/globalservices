import React from "react";
import { Link } from "react-router-dom";
import {
  Stethoscope,
  Cpu,
  Briefcase,
  GraduationCap,
  Building2,
  BookOpenCheck,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    slug: "/engineering",
    icon: Cpu,
    title: "Engineering",
    sub: "CET · JEE",
    desc: "B.E. / B.Tech admissions in top Maharashtra institutes — personalised choice-filling, branch planning and document prep for 360+ colleges.",
    tags: ["MHT-CET", "JEE Main", "JEE Advanced", "B.Tech"],
    img: "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=1400",
    span: "md:col-span-7 md:row-span-2",
    tall: true,
  },
  {
    slug: "/medical",
    icon: Stethoscope,
    title: "Medical",
    sub: "NEET · MBBS / BDS / MD",
    desc: "MBBS, BDS, BAMS, BHMS, MD/MS counselling across private & deemed universities with real-time seat-matrix guidance.",
    tags: ["NEET UG", "NEET PG", "MBBS", "BDS"],
    img: "https://images.pexels.com/photos/8423019/pexels-photo-8423019.jpeg?auto=compress&cs=tinysrgb&w=1200",
    span: "md:col-span-5 md:row-span-2",
    tall: true,
  },
  {
    slug: "/mba",
    icon: Briefcase,
    title: "MBA & Management",
    sub: "MAH-CET · CAT · CMAT",
    desc: "MBA / PGDM placements in AICTE-approved, autonomous and deemed B-schools with profile-based strategy.",
    tags: ["MAH-CET", "CAT", "PGDM"],
    img: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1200",
    span: "md:col-span-4",
  },
  {
    slug: "/services",
    icon: GraduationCap,
    title: "Undergraduate",
    sub: "BBA · BCA · B.Sc · B.Com",
    desc: "End-to-end support for UG admissions across Maharashtra and pan-India campuses.",
    tags: ["BBA", "BCA", "B.Sc", "B.Com"],
    img: "https://images.pexels.com/photos/8617741/pexels-photo-8617741.jpeg?auto=compress&cs=tinysrgb&w=1200",
    span: "md:col-span-4",
  },
  {
    slug: "/services",
    icon: BookOpenCheck,
    title: "Postgraduate",
    sub: "M.Tech · M.Sc · MCA",
    desc: "PG programs in engineering, sciences, management and commerce — right specialisation, the right campus.",
    tags: ["M.Tech", "M.Sc", "MCA"],
    img: "https://images.pexels.com/photos/8199165/pexels-photo-8199165.jpeg?auto=compress&cs=tinysrgb&w=1200",
    span: "md:col-span-4",
  },
  {
    slug: "/services",
    icon: Building2,
    title: "Private & Deemed Universities",
    sub: "Direct & Management Quota",
    desc: "Transparent guidance for admissions into India's top-ranked private and deemed universities — no hidden costs, no brokers.",
    tags: ["Symbiosis", "MIT-WPU", "Bharati Vidyapeeth", "D.Y. Patil"],
    img: "https://images.pexels.com/photos/5905709/pexels-photo-5905709.jpeg?auto=compress&cs=tinysrgb&w=1600",
    span: "md:col-span-12",
    wide: true,
  },
];

const ServicesBento = () => {
  return (
    <section id="services" className="py-20 lg:py-32 relative" data-testid="services-section">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12">
        <div className="max-w-3xl mb-14 lg:mb-20">
          <div className="text-xs tracking-[0.25em] uppercase font-bold text-[#C88A24] mb-4">What we help with</div>
          <h2 className="font-display font-semibold text-[#0B2046] text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.05]">
            Every stream. Every stage.
            <br />
            <span className="italic font-light text-[#0B2046]/70">One trusted partner.</span>
          </h2>
          <p className="mt-6 text-lg text-[#4A5568] leading-relaxed">
            From entrance exam planning to final seat allotment, we specialise in Maharashtra's admission ecosystem —
            and the all-India pathways that branch out from it. Tap any card below to explore the full program.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {services.map((s) => {
            const Icon = s.icon;
            const testid = `service-card-${s.title.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")}`;
            return (
              <Link
                to={s.slug}
                key={s.title}
                className={`group relative rounded-3xl overflow-hidden border border-[#0B2046]/10 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:border-[#C88A24]/50 ${s.span}`}
                data-testid={testid}
              >
                <div className="absolute inset-0">
                  <img
                    src={s.img}
                    alt={`${s.title} admission counselling`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B2046]/95 via-[#0B2046]/75 to-[#0B2046]/35" />
                </div>

                <div
                  className={`relative p-7 lg:p-9 flex flex-col ${
                    s.tall ? "min-h-[480px] justify-end" : s.wide ? "min-h-[260px] justify-end" : "min-h-[340px] justify-end"
                  }`}
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C88A24] text-white mb-5 shadow-md">
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                  </div>
                  <div className="text-xs tracking-[0.22em] uppercase font-bold mb-2 text-[#C88A24]">
                    {s.sub}
                  </div>
                  <h3 className="font-display text-2xl lg:text-3xl font-semibold leading-tight text-white">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-sm lg:text-base leading-relaxed max-w-xl text-white/80">
                    {s.desc}
                  </p>
                  {s.tags && (
                    <div className="flex flex-wrap gap-2 mt-5">
                      {s.tags.map((t) => (
                        <span
                          key={t}
                          className="text-xs font-medium px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/90 backdrop-blur-sm"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white group-hover:text-[#C88A24] transition-colors">
                    Explore program
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </div>

                <div className="absolute top-5 right-5 h-11 w-11 rounded-full flex items-center justify-center bg-white/10 backdrop-blur-sm border border-white/20 text-white group-hover:bg-[#C88A24] group-hover:border-[#C88A24] transition-all">
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesBento;
