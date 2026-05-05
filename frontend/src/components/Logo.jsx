import React from "react";
import { GraduationCap } from "lucide-react";

const Logo = ({ variant = "dark" }) => {
  const isDark = variant === "dark";
  return (
    <a href="/" className="flex items-center gap-3 group" data-testid="site-logo">
      <div className={`relative h-11 w-11 rounded-2xl flex items-center justify-center ${isDark ? "bg-[#0B2046]" : "bg-white"} shadow-sm border ${isDark ? "border-[#0B2046]/10" : "border-white/40"}`}>
        <span className={`absolute inset-0 rounded-2xl ${isDark ? "ring-1 ring-white/10" : "ring-1 ring-[#0B2046]/10"}`}></span>
        <GraduationCap className={`h-5 w-5 ${isDark ? "text-[#C88A24]" : "text-[#0B2046]"}`} strokeWidth={2} />
        <span className={`absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full ${isDark ? "bg-[#C88A24]" : "bg-[#0B2046]"}`}></span>
      </div>
      <div className="flex flex-col leading-none">
        <span className={`font-display font-semibold tracking-tight text-[17px] ${isDark ? "text-[#0B2046]" : "text-white"}`}>
          Global<span className="text-[#C88A24]">Admission</span>Service
        </span>
        <span className={`text-[10px] tracking-[0.25em] uppercase font-medium mt-1 ${isDark ? "text-[#4A5568]" : "text-white/60"}`}>
          Your Admission, Our Responsibility
        </span>
      </div>
    </a>
  );
};

export default Logo;
