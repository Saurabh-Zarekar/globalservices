import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

const faqs = [
  {
    q: "Do you charge for the initial counselling session?",
    a: "No. The first counselling session is completely free. Walk in, call, or submit the inquiry form and a dedicated counsellor will understand your profile before discussing any services.",
  },
  {
    q: "Which entrance exams do you guide for in Maharashtra?",
    a: "MHT-CET, JEE Main / Advanced, NEET UG & PG, MAH-CET (MBA/MCA), CAT, CMAT, and other national/state level tests relevant to UG and PG admissions.",
  },
  {
    q: "Do you only handle Maharashtra colleges?",
    a: "Maharashtra is our core focus, but our network includes 150+ private and deemed universities across India. We help with admissions pan-India wherever our network aligns with your career plans.",
  },
  {
    q: "What is the difference between CAP rounds and management quota?",
    a: "CAP rounds are centralised admission rounds conducted by DTE Maharashtra based on merit. Management quota seats are college-specific and allocated directly by institutions. We guide you through both paths transparently.",
  },
  {
    q: "Will you help with document preparation and scholarship applications?",
    a: "Yes. Document verification, caste validity, income certificates, scholarship filing (EBC, Maharashtra scholarship, NSP) and hostel assistance are all part of our end-to-end service.",
  },
  {
    q: "How do I get started?",
    a: "Fill the inquiry form on this page, or call us directly on 88569 84024 / 74997 94797. A counsellor will reach out the same day.",
  },
];

const FaqSection = () => {
  return (
    <section id="faq" className="py-20 lg:py-32 bg-[#EAF1F8]/60" data-testid="faq-section">
      <div className="max-w-5xl mx-auto px-6 md:px-10 lg:px-12">
        <div className="text-center mb-14">
          <div className="text-xs tracking-[0.25em] uppercase font-bold text-[#C88A24] mb-4">Frequently asked</div>
          <h2 className="font-display font-semibold text-[#0B2046] text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.05]">
            Questions we hear
            <br />
            <span className="italic font-light text-[#0B2046]/70">every admission season.</span>
          </h2>
        </div>

        <Accordion type="single" collapsible className="space-y-4" data-testid="faq-accordion">
          {faqs.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="bg-white rounded-2xl border border-[#0B2046]/10 px-6 data-[state=open]:border-[#C88A24]/40 transition-colors"
              data-testid={`faq-item-${i}`}
            >
              <AccordionTrigger className="text-left font-display text-base lg:text-lg font-medium text-[#0B2046] hover:no-underline py-5">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-[#4A5568] leading-relaxed pb-6 text-base">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FaqSection;
