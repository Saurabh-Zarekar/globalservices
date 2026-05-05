import React from "react";
import { Button } from "./ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden" data-testid="hero-section">
      <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-[#C88A24]/10 blur-3xl pointer-events-none" />
      <div className="absolute top-10 left-10 h-64 w-64 rounded-full bg-[#0B2046]/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-7 relative z-10">
          <div className="fade-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 border border-[#0B2046]/10 backdrop-blur-sm mb-8">
            <Sparkles className="h-3.5 w-3.5 text-[#C88A24]" />
            <span className="text-xs tracking-[0.2em] uppercase font-bold text-[#0B2046]">
              Trusted in Maharashtra
            </span>
          </div>

          <h1 className="fade-up-1 font-display font-semibold text-[#0B2046] text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight">
            Your admission,
            <br />
            <span className="italic font-light">our</span>{" "}
            <span className="text-[#C88A24]">responsibility.</span>
          </h1>

          <p className="fade-up-2 mt-8 text-lg lg:text-xl text-[#4A5568] leading-relaxed max-w-xl">
            Personalised counselling for Engineering (CET / JEE), Medical (NEET), MBA (CAT / MAT / CMAT) and all UG &
            PG programs across Maharashtra's Private and Deemed Universities.
          </p>

          <div className="fade-up-3 mt-10 flex flex-col sm:flex-row gap-4">
            <Button
              asChild
              size="lg"
              className="bg-[#0B2046] hover:bg-[#16346B] text-white font-medium rounded-full px-8 h-14 text-base group"
              data-testid="hero-primary-cta"
            >
              <a href="#inquiry">
                Get Free Counselling
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-[#0B2046]/20 text-[#0B2046] hover:bg-[#0B2046] hover:text-white rounded-full px-8 h-14 text-base bg-transparent"
              data-testid="hero-secondary-cta"
            >
              <a href="#services">Explore Programs</a>
            </Button>
          </div>

          <div className="mt-14 grid grid-cols-3 gap-6 max-w-lg">
            <div data-testid="stat-students">
              <div className="font-display font-semibold text-3xl lg:text-4xl text-[#0B2046]">2,500+</div>
              <div className="text-xs tracking-wider uppercase mt-1 text-[#4A5568]">Students Placed</div>
            </div>
            <div data-testid="stat-experience">
              <div className="font-display font-semibold text-3xl lg:text-4xl text-[#0B2046]">12<span className="text-[#C88A24]">+</span></div>
              <div className="text-xs tracking-wider uppercase mt-1 text-[#4A5568]">Years Experience</div>
            </div>
            <div data-testid="stat-universities">
              <div className="font-display font-semibold text-3xl lg:text-4xl text-[#0B2046]">150+</div>
              <div className="text-xs tracking-wider uppercase mt-1 text-[#4A5568]">University Tie-ups</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 relative">
          <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-xl border border-[#0B2046]/5">
            <img
              src="https://images.pexels.com/photos/27238168/pexels-photo-27238168.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=720"
              alt="Modern university campus"
              className="absolute inset-0 w-full h-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B2046]/60 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <div className="text-xs tracking-[0.25em] uppercase font-bold text-[#C88A24] mb-2">
                Dream. Apply. Admit.
              </div>
              <div className="font-display text-xl leading-tight">
                From 12th to your first day on campus — we walk with you.
              </div>
            </div>
          </div>
          <div className="absolute -left-6 -bottom-6 bg-white rounded-2xl p-5 shadow-lg border border-[#0B2046]/10 w-[220px] hidden md:block">
            <div className="text-xs tracking-[0.2em] uppercase font-bold text-[#C88A24]">Admission Success</div>
            <div className="mt-2 font-display text-2xl font-semibold text-[#0B2046]">98.4%</div>
            <div className="text-xs text-[#4A5568] mt-1">Counselled students secured seats in preferred streams.</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
