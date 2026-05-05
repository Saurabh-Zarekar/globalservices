import React from "react";
import { CalendarClock, ShieldCheck, Award, Users } from "lucide-react";

const items = [
  { icon: Users, label: "2,500+ Admissions" },
  { icon: Award, label: "12+ Years of Counselling" },
  { icon: ShieldCheck, label: "Transparent · No Hidden Fees" },
  { icon: CalendarClock, label: "Now Counselling for 2026" },
];

const TrustStrip = () => {
  return (
    <section className="bg-[#0B2046] text-white py-5 lg:py-7" data-testid="trust-strip">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-5 gap-x-6 items-center">
          {items.map((it, i) => {
            const Icon = it.icon;
            return (
              <div key={i} className="flex items-center gap-3" data-testid={`trust-strip-item-${i}`}>
                <Icon className="h-5 w-5 text-[#C88A24] shrink-0" strokeWidth={1.8} />
                <span className="text-sm font-medium tracking-wide">{it.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustStrip;
