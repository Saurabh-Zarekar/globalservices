import React from "react";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "My daughter secured an MBBS seat in a reputed deemed university. The counsellor was transparent about every fee and every round. We felt guided, not sold to.",
    author: "Mrs. Shalini Kulkarni",
    role: "Parent · NEET 2024",
  },
  {
    quote: "I was confused between JEE counselling and direct management quota. They sat with me for two hours and drew a pros and cons sheet. I trusted them with my choice filling.",
    author: "Rohit Patil",
    role: "B.Tech, Computer Engineering",
  },
  {
    quote: "MBA admissions in Maharashtra felt impossible to navigate. They handled the CAP rounds, documents, scholarships — everything.",
    author: "Ankita Deshmukh",
    role: "MBA · Symbiosis",
  },
  {
    quote: "Got into BDS through their guidance. The team was available on WhatsApp even at 11 PM before the seat allotment. Grateful.",
    author: "Mr. Sandeep More",
    role: "Parent · NEET UG",
  },
  {
    quote: "From 12th result to the first day at college, they were one call away. My son is now pursuing B.Tech AI & DS.",
    author: "Mrs. Priya Jadhav",
    role: "Parent · MHT-CET",
  },
  {
    quote: "Honest. Patient. Knowledgeable. Exactly what every anxious parent needs during admission season.",
    author: "Mr. Vivek Bhosale",
    role: "Parent · MBA Counselling",
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-20 lg:py-32 bg-white" data-testid="testimonials-section">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <div className="text-xs tracking-[0.25em] uppercase font-bold text-[#C88A24] mb-4">Success stories</div>
            <h2 className="font-display font-semibold text-[#0B2046] text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.05]">
              Words from the families
              <br />
              <span className="italic font-light text-[#0B2046]/70">we've walked with.</span>
            </h2>
          </div>
          <div className="text-sm text-[#4A5568] max-w-sm">
            Real parents. Real students. Real admissions across Pune, Mumbai, Nagpur, Aurangabad, Nashik & beyond.
          </div>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {testimonials.map((t, i) => (
            <figure
              key={i}
              className="break-inside-avoid bg-[#FDFBF7] rounded-3xl p-7 border border-[#0B2046]/5 hover:border-[#C88A24]/30 transition-colors"
              data-testid={`testimonial-${i}`}
            >
              <Quote className="h-6 w-6 text-[#C88A24]" strokeWidth={1.6} />
              <blockquote className="mt-5 text-[#0B2046] text-lg leading-relaxed font-display font-normal">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-6 pt-5 border-t border-[#0B2046]/10">
                <div className="font-semibold text-[#0B2046] text-sm">{t.author}</div>
                <div className="text-xs tracking-wider uppercase text-[#4A5568] mt-1">{t.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
