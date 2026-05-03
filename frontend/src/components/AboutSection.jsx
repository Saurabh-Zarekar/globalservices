import React from "react";
import { CheckCircle2, ShieldCheck, HeartHandshake, Compass } from "lucide-react";

const points = [
  {
    icon: Compass,
    title: "Personalised roadmaps",
    desc: "No generic advice. We study your scores, interests, finances and build a custom admission plan.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent process",
    desc: "Zero hidden fees. Clear documentation and official university correspondence at every step.",
  },
  {
    icon: HeartHandshake,
    title: "End-to-end support",
    desc: "From form filling to hostel logistics — we stay with you until your first day on campus.",
  },
  {
    icon: CheckCircle2,
    title: "Verified university network",
    desc: "Direct liaison with 150+ approved private & deemed universities across India.",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 lg:py-32 bg-[#F3F0E9]/60 relative overflow-hidden" data-testid="about-section">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-xl border border-[#0B2046]/10">
            <img
              src="https://images.unsplash.com/photo-1686624386665-4cd01b96d0f6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA4Mzl8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzdHVkZW50cyUyMGNvbGxlZ2UlMjBzbWlsaW5nfGVufDB8fHx8MTc3NzgwNTU2OHww&ixlib=rb-4.1.0&q=85&w=900"
              alt="Successful students"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B2046]/70 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <div className="text-xs tracking-[0.25em] uppercase font-bold text-[#C88A24]">Since 2013</div>
              <div className="font-display text-2xl lg:text-3xl mt-2 leading-tight">
                A family of students, parents &amp; proud alumni.
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="text-xs tracking-[0.25em] uppercase font-bold text-[#C88A24] mb-4">About us</div>
          <h2 className="font-display font-semibold text-[#0B2046] text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.05]">
            We don't place students.
            <br />
            <span className="italic font-light text-[#0B2046]/70">We place futures.</span>
          </h2>
          <p className="mt-6 text-lg text-[#4A5568] leading-relaxed">
            GlobalAdmissionService is a Pune-based counselling firm that has guided thousands of Maharashtra students
            through CAP rounds, NEET allotments, management quota admissions and every paperwork maze in between.
            Every family that walks in gets a dedicated counsellor — not a call-centre.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-12">
            {points.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="bg-white rounded-2xl p-6 border border-[#0B2046]/5 hover:border-[#C88A24]/40 transition-colors"
                  data-testid={`about-point-${p.title.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <Icon className="h-5 w-5 text-[#C88A24]" strokeWidth={1.8} />
                  <h3 className="font-display text-lg font-semibold text-[#0B2046] mt-4">{p.title}</h3>
                  <p className="text-sm text-[#4A5568] mt-2 leading-relaxed">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
