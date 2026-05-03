import React from "react";
import { Stethoscope, Cpu, Briefcase, GraduationCap, Building2, BookOpenCheck, ArrowUpRight } from "lucide-react";

const services = [
  {
    icon: Cpu,
    title: "Engineering",
    sub: "CET · JEE",
    desc: "B.E. / B.Tech admissions in top Maharashtra institutes — personalised choice-filling, branch planning, and document prep.",
    tags: ["MHT-CET", "JEE Main", "JEE Advanced", "B.Tech", "B.E."],
    img: "https://images.unsplash.com/photo-1653539465770-2d7120d830bb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA3MDR8MHwxfHNlYXJjaHwxfHxlbmdpbmVlcmluZyUyMHN0dWRlbnQlMjB3b3JraW5nfGVufDB8fHx8MTc3NzgwNTU4OHww&ixlib=rb-4.1.0&q=85&w=900",
    span: "md:col-span-7 md:row-span-2",
    featured: true,
  },
  {
    icon: Stethoscope,
    title: "Medical",
    sub: "NEET · MBBS / BDS / MD",
    desc: "MBBS, BDS, BAMS, BHMS, MD/MS counselling across private & deemed universities with real-time seat matrix guidance.",
    tags: ["NEET UG", "NEET PG", "MBBS", "BDS"],
    img: "https://images.pexels.com/photos/8851493/pexels-photo-8851493.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    span: "md:col-span-5 md:row-span-2",
  },
  {
    icon: Briefcase,
    title: "MBA & Management",
    sub: "MAH-CET · CAT · CMAT",
    desc: "MBA / PGDM placements in AICTE-approved colleges with profile-based strategy.",
    tags: ["MAH-CET", "CAT", "PGDM"],
    span: "md:col-span-4",
  },
  {
    icon: GraduationCap,
    title: "Undergraduate",
    sub: "BBA · BCA · B.Sc · B.Com",
    desc: "End-to-end support for UG admissions across Maharashtra and pan-India campuses.",
    tags: ["BBA", "BCA", "B.Sc", "B.Com"],
    span: "md:col-span-4",
  },
  {
    icon: BookOpenCheck,
    title: "Postgraduate",
    sub: "M.Tech · M.Sc · MCA · M.Com",
    desc: "PG programs in engineering, sciences, management and commerce — we help you pick the right specialisation.",
    tags: ["M.Tech", "M.Sc", "MCA"],
    span: "md:col-span-4",
  },
  {
    icon: Building2,
    title: "Private & Deemed Universities",
    sub: "Direct & Management Quota",
    desc: "Transparent guidance for admissions into India's top-ranked private and deemed universities — no hidden costs.",
    tags: ["Symbiosis", "MIT-WPU", "Bharati Vidyapeeth", "D.Y. Patil"],
    span: "md:col-span-12",
    wide: true,
  },
];

const ServicesBento = () => {
  return (
    <section id="services" className="py-20 lg:py-32 relative" data-testid="services-section">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12">
        <div className="max-w-3xl mb-14 lg:mb-20">
          <div className="text-xs tracking-[0.25em] uppercase font-bold text-[#C88A24] mb-4">
            What we help with
          </div>
          <h2 className="font-display font-semibold text-[#0B2046] text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.05]">
            Every stream. Every stage.
            <br />
            <span className="italic font-light text-[#0B2046]/70">One trusted partner.</span>
          </h2>
          <p className="mt-6 text-lg text-[#4A5568] leading-relaxed">
            From entrance exam planning to final seat allotment, we specialise in Maharashtra's admission ecosystem —
            and the all-India pathways that branch out from it.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <article
                key={s.title}
                className={`group relative bg-white rounded-3xl border border-[#0B2046]/5 p-7 lg:p-9 overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:border-[#C88A24]/40 ${s.span}`}
                data-testid={`service-card-${s.title.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")}`}
              >
                {s.featured && s.img && (
                  <div className="absolute inset-0">
                    <img src={s.img} alt={s.title} className="w-full h-full object-cover" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B2046]/95 via-[#0B2046]/70 to-[#0B2046]/20" />
                  </div>
                )}

                {!s.featured && s.img && (
                  <div className="absolute right-0 top-0 h-full w-1/2 opacity-20 group-hover:opacity-30 transition-opacity">
                    <img src={s.img} alt="" className="w-full h-full object-cover" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />
                  </div>
                )}

                <div className={`relative ${s.featured ? "h-full flex flex-col justify-end min-h-[480px]" : ""}`}>
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl mb-5 ${
                    s.featured ? "bg-[#C88A24] text-white" : "bg-[#0B2046]/5 text-[#0B2046]"
                  }`}>
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                  </div>

                  <div className={`text-xs tracking-[0.22em] uppercase font-bold mb-2 ${
                    s.featured ? "text-[#C88A24]" : "text-[#C88A24]"
                  }`}>
                    {s.sub}
                  </div>
                  <h3 className={`font-display text-2xl lg:text-3xl font-semibold leading-tight ${
                    s.featured ? "text-white" : "text-[#0B2046]"
                  }`}>
                    {s.title}
                  </h3>
                  <p className={`mt-3 text-sm lg:text-base leading-relaxed max-w-md ${
                    s.featured ? "text-white/80" : "text-[#4A5568]"
                  }`}>
                    {s.desc}
                  </p>
                  {s.tags && (
                    <div className="flex flex-wrap gap-2 mt-5">
                      {s.tags.map((t) => (
                        <span
                          key={t}
                          className={`text-xs font-medium px-3 py-1.5 rounded-full border ${
                            s.featured
                              ? "bg-white/10 border-white/20 text-white/90"
                              : "bg-[#F3F0E9] border-[#0B2046]/5 text-[#0B2046]"
                          }`}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}

                  <a
                    href="#inquiry"
                    className={`absolute top-0 right-0 h-11 w-11 rounded-full flex items-center justify-center transition-all ${
                      s.featured
                        ? "bg-white/10 text-white hover:bg-[#C88A24]"
                        : "bg-[#0B2046]/5 text-[#0B2046] hover:bg-[#0B2046] hover:text-white"
                    } opacity-0 group-hover:opacity-100`}
                    data-testid={`service-cta-${s.title.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")}`}
                    aria-label={`Inquire about ${s.title}`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesBento;
