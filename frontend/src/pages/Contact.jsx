import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InquiryForm from "@/components/InquiryForm";
import useSEO from "@/hooks/useSEO";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";

const Contact = () => {
  useSEO({
    title: "Contact GlobalAdmissionService | Pimpri-Chinchwad, Pune",
    description:
      "Talk to our admission counsellors. Office in MIDC Pimpri Colony, Pune. Call +91 88569 84024 or +91 74997 94797. Email globaladmissionservices24@gmail.com.",
    keywords:
      "GlobalAdmissionService contact, admission consultant Pune address, education consultant Pimpri Chinchwad, MIDC Pimpri admission counselling",
  });

  return (
    <main className="bg-[#F6F9FC] min-h-screen" data-testid="contact-page">
      <Header />

      {/* HERO */}
      <section className="relative pt-32 pb-12 lg:pt-40 lg:pb-16 overflow-hidden" data-testid="contact-hero">
        <div className="absolute -top-20 -right-20 h-[400px] w-[400px] rounded-full bg-[#0B2046]/10 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12">
          <div className="max-w-3xl">
            <div className="text-xs tracking-[0.25em] uppercase font-bold text-[#C88A24] mb-4">Get in touch</div>
            <h1 className="font-display font-semibold text-[#0B2046] text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight">
              Talk to us about
              <br />
              <span className="italic font-light">your admission.</span>
            </h1>
            <p className="mt-6 text-lg lg:text-xl text-[#4A5568] leading-relaxed">
              Walk in, call, message on WhatsApp, or fill the form below — a counsellor will reach out the same day.
              No charges for the first consultation.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT GRID */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-5">
            <a
              href="tel:+918856984024"
              className="group block p-6 bg-white rounded-2xl border border-[#0B2046]/10 hover:border-[#C88A24]/40 transition-colors"
              data-testid="contact-page-phone-card"
            >
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-[#0B2046]/5 group-hover:bg-[#C88A24]/10 flex items-center justify-center shrink-0 transition-colors">
                  <Phone className="h-5 w-5 text-[#0B2046] group-hover:text-[#C88A24] transition-colors" strokeWidth={1.8} />
                </div>
                <div>
                  <div className="text-xs tracking-[0.2em] uppercase font-bold text-[#C88A24]">Call us</div>
                  <div className="font-display text-xl text-[#0B2046] mt-1 font-semibold">+91 88569 84024</div>
                  <div className="font-display text-lg text-[#0B2046]/80 font-medium">+91 74997 94797</div>
                  <div className="text-xs text-[#4A5568] mt-2">Mon–Sat · 10:00 AM to 8:00 PM</div>
                </div>
              </div>
            </a>

            <a
              href="https://wa.me/918856984024?text=Hi%2C%20I%20would%20like%20to%20know%20more%20about%20admission%20counselling."
              target="_blank"
              rel="noopener noreferrer"
              className="group block p-6 bg-white rounded-2xl border border-[#0B2046]/10 hover:border-[#25D366]/60 transition-colors"
              data-testid="contact-page-whatsapp-card"
            >
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-[#25D366]/10 flex items-center justify-center shrink-0">
                  <MessageCircle className="h-5 w-5 text-[#25D366]" strokeWidth={2} />
                </div>
                <div>
                  <div className="text-xs tracking-[0.2em] uppercase font-bold text-[#25D366]">WhatsApp</div>
                  <div className="font-display text-xl text-[#0B2046] mt-1 font-semibold">+91 88569 84024</div>
                  <div className="text-xs text-[#4A5568] mt-2">Quickest way to reach a counsellor</div>
                </div>
              </div>
            </a>

            <a
              href="mailto:globaladmissionservices24@gmail.com"
              className="group block p-6 bg-white rounded-2xl border border-[#0B2046]/10 hover:border-[#C88A24]/40 transition-colors"
              data-testid="contact-page-email-card"
            >
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-[#0B2046]/5 group-hover:bg-[#C88A24]/10 flex items-center justify-center shrink-0 transition-colors">
                  <Mail className="h-5 w-5 text-[#0B2046] group-hover:text-[#C88A24] transition-colors" strokeWidth={1.8} />
                </div>
                <div className="min-w-0">
                  <div className="text-xs tracking-[0.2em] uppercase font-bold text-[#C88A24]">Email</div>
                  <div className="font-display text-base text-[#0B2046] mt-1 font-medium break-all">
                    globaladmissionservices24@gmail.com
                  </div>
                </div>
              </div>
            </a>

            <div className="p-6 bg-white rounded-2xl border border-[#0B2046]/10" data-testid="contact-page-address-card">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-[#0B2046]/5 flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5 text-[#0B2046]" strokeWidth={1.8} />
                </div>
                <div>
                  <div className="text-xs tracking-[0.2em] uppercase font-bold text-[#C88A24]">Office Address</div>
                  <div className="text-[#0B2046] mt-1 text-sm leading-relaxed">
                    Office No 3, Third Floor,<br />
                    Near Ginger Hotel, MIDC Pimpri Colony,<br />
                    Pune, Pimpri Chinchwad,<br />
                    Maharashtra 411018
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 bg-[#0B2046] rounded-2xl text-white" data-testid="contact-page-hours-card">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <Clock className="h-5 w-5 text-[#C88A24]" strokeWidth={1.8} />
                </div>
                <div>
                  <div className="text-xs tracking-[0.2em] uppercase font-bold text-[#C88A24]">Office Hours</div>
                  <div className="mt-2 text-sm space-y-1">
                    <div className="flex justify-between gap-6"><span>Monday – Friday</span><span className="text-white/80">10:00 – 20:00</span></div>
                    <div className="flex justify-between gap-6"><span>Saturday</span><span className="text-white/80">10:00 – 18:00</span></div>
                    <div className="flex justify-between gap-6"><span>Sunday</span><span className="text-white/60">By appointment</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <InquiryForm />

            <div className="mt-8 rounded-3xl overflow-hidden border border-[#0B2046]/10 aspect-video" data-testid="contact-page-map">
              <iframe
                title="GlobalAdmissionService office on Google Maps"
                src="https://www.google.com/maps?q=Ginger+Hotel+MIDC+Pimpri+Colony+Pune&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Contact;
