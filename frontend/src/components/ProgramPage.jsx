import React from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InquiryForm from "@/components/InquiryForm";
import useSEO from "@/hooks/useSEO";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Building2,
  Phone,
} from "lucide-react";

const ProgramPage = ({ data }) => {
  const {
    slug,
    eyebrow,
    title,
    tagline,
    heroImage,
    intro,
    highlights,
    exams,
    process,
    colleges,
    faqs,
    seo,
  } = data;

  useSEO(seo);

  return (
    <main className="bg-[#F6F9FC] min-h-screen" data-testid={`${slug}-page`}>
      <Header />

      {/* HERO */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-24 overflow-hidden" data-testid={`${slug}-hero`}>
        <div className="absolute -top-20 -right-20 h-[450px] w-[450px] rounded-full bg-[#C88A24]/10 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 relative z-10">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase font-bold text-[#C88A24] hover:text-[#0B2046] transition-colors mb-6"
              data-testid={`${slug}-breadcrumb`}
            >
              ← All Services
            </Link>
            <div className="fade-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 border border-[#0B2046]/10 mb-6">
              <Sparkles className="h-3.5 w-3.5 text-[#C88A24]" />
              <span className="text-xs tracking-[0.2em] uppercase font-bold text-[#0B2046]">{eyebrow}</span>
            </div>
            <h1 className="fade-up-1 font-display font-semibold text-[#0B2046] text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight">
              {title}
            </h1>
            <p className="fade-up-2 mt-6 text-lg lg:text-xl text-[#4A5568] leading-relaxed max-w-xl">
              {tagline}
            </p>
            <div className="fade-up-3 mt-8 flex flex-col sm:flex-row gap-3">
              <Button
                asChild
                className="bg-[#C88A24] hover:bg-[#A87016] text-white rounded-full h-12 px-7"
                data-testid={`${slug}-hero-cta`}
              >
                <a href="#inquiry">
                  Get Free Counselling
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-full h-12 px-7 border-[#0B2046]/20 text-[#0B2046] bg-transparent hover:bg-[#0B2046] hover:text-white"
                data-testid={`${slug}-hero-phone`}
              >
                <a href="tel:+918856984024">
                  <Phone className="mr-2 h-4 w-4" /> +91 88569 84024
                </a>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-xl border border-[#0B2046]/10">
              <img src={heroImage} alt={`${title} — admission counselling in Maharashtra`} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B2046]/60 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* INTRO + HIGHLIGHTS */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div className="text-xs tracking-[0.25em] uppercase font-bold text-[#C88A24] mb-4">Why this program</div>
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-[#0B2046] leading-tight">
              {intro.heading}
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-5">
            <p className="text-lg text-[#4A5568] leading-relaxed">{intro.body}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              {highlights.map((h, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 bg-white rounded-2xl p-5 border border-[#0B2046]/5"
                  data-testid={`${slug}-highlight-${i}`}
                >
                  <CheckCircle2 className="h-5 w-5 text-[#C88A24] shrink-0 mt-0.5" strokeWidth={1.8} />
                  <div>
                    <div className="font-display font-semibold text-[#0B2046]">{h.title}</div>
                    <div className="text-sm text-[#4A5568] mt-1 leading-relaxed">{h.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EXAMS */}
      <section className="py-16 lg:py-24 bg-[#EAF1F8]/60">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12">
          <div className="text-xs tracking-[0.25em] uppercase font-bold text-[#C88A24] mb-4">Entrance exams</div>
          <h2 className="font-display text-3xl lg:text-5xl font-semibold text-[#0B2046] leading-[1.1] mb-12">
            Exams we help you crack.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {exams.map((e, i) => (
              <article
                key={e.name}
                className="bg-white rounded-3xl p-7 border border-[#0B2046]/5 hover:border-[#C88A24]/40 hover:-translate-y-1 transition-all duration-500"
                data-testid={`${slug}-exam-${i}`}
              >
                <div className="font-display text-2xl font-semibold text-[#0B2046]">{e.name}</div>
                <div className="text-xs tracking-[0.2em] uppercase font-bold text-[#C88A24] mt-2">{e.level}</div>
                <p className="text-sm text-[#4A5568] mt-4 leading-relaxed">{e.desc}</p>
                <div className="border-t border-[#0B2046]/10 mt-5 pt-5 space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-[#4A5568]">Eligibility</span><span className="font-medium text-[#0B2046] text-right ml-2">{e.eligibility}</span></div>
                  <div className="flex justify-between"><span className="text-[#4A5568]">Mode</span><span className="font-medium text-[#0B2046]">{e.mode}</span></div>
                  <div className="flex justify-between"><span className="text-[#4A5568]">Season</span><span className="font-medium text-[#0B2046]">{e.season}</span></div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12">
          <div className="max-w-3xl mb-14">
            <div className="text-xs tracking-[0.25em] uppercase font-bold text-[#C88A24] mb-4">Our process</div>
            <h2 className="font-display text-3xl lg:text-5xl font-semibold text-[#0B2046] leading-[1.1]">
              From inquiry to admission — <span className="italic font-light text-[#0B2046]/70">step by step.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((p, i) => (
              <div key={i} className="relative bg-white rounded-3xl p-7 border border-[#0B2046]/5" data-testid={`${slug}-process-${i}`}>
                <div className="font-display text-5xl font-semibold text-[#C88A24]/30">0{i + 1}</div>
                <h3 className="font-display text-xl font-semibold text-[#0B2046] mt-4">{p.title}</h3>
                <p className="text-sm text-[#4A5568] mt-2 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COLLEGES */}
      <section className="py-16 lg:py-24 bg-[#0B2046] text-white relative overflow-hidden">
        <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-[#C88A24]/20 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12 relative">
          <div className="max-w-3xl mb-14">
            <div className="text-xs tracking-[0.25em] uppercase font-bold text-[#C88A24] mb-4">University network</div>
            <h2 className="font-display text-3xl lg:text-5xl font-semibold leading-[1.1]">
              Top institutions we facilitate admissions into.
            </h2>
            <p className="mt-5 text-white/70 leading-relaxed">
              A representative list. We work with many more. Eligibility and seat availability vary every academic year — speak to a counsellor for the latest picture.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {colleges.map((c, i) => (
              <div
                key={c.name}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-[#C88A24]/50 transition-colors"
                data-testid={`${slug}-college-${i}`}
              >
                <Building2 className="h-5 w-5 text-[#C88A24]" strokeWidth={1.6} />
                <div className="font-display text-lg font-semibold mt-3">{c.name}</div>
                <div className="text-xs tracking-wider uppercase text-white/60 mt-1">{c.location}</div>
                <div className="text-sm text-white/80 mt-3 leading-relaxed">{c.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 lg:py-24 bg-[#EAF1F8]/60">
        <div className="max-w-4xl mx-auto px-6 md:px-10 lg:px-12">
          <div className="text-xs tracking-[0.25em] uppercase font-bold text-[#C88A24] mb-4">Program FAQs</div>
          <h2 className="font-display text-3xl lg:text-5xl font-semibold text-[#0B2046] leading-[1.1] mb-10">
            Still have questions?
          </h2>
          <Accordion type="single" collapsible className="space-y-4" data-testid={`${slug}-faq`}>
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="bg-white rounded-2xl border border-[#0B2046]/10 px-6 data-[state=open]:border-[#C88A24]/40 transition-colors"
                data-testid={`${slug}-faq-item-${i}`}
              >
                <AccordionTrigger className="font-display text-base lg:text-lg font-medium text-[#0B2046] hover:no-underline py-5 text-left">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-[#4A5568] pb-6 leading-relaxed">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* INQUIRY */}
      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-6 md:px-10 lg:px-12">
          <InquiryForm />
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default ProgramPage;
