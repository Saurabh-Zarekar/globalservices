import React from "react";
import InquiryForm from "./InquiryForm";
import { Phone, Mail, MapPin } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 lg:py-32 relative overflow-hidden" data-testid="contact-section">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1766815868845-e80802957026?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2ODl8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGxpZ2h0JTIwYmVpZ2UlMjBiYWNrZ3JvdW5kfGVufDB8fHx8MTc3NzgwNTU4OHww&ixlib=rb-4.1.0&q=85&w=1600"
          alt=""
          className="w-full h-full object-cover opacity-40"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F6F9FC] via-[#F6F9FC]/80 to-[#F6F9FC]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12 relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-5">
          <div className="text-xs tracking-[0.25em] uppercase font-bold text-[#C88A24] mb-4">Talk to us</div>
          <h2 className="font-display font-semibold text-[#0B2046] text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.05]">
            Your next step
            <br />
            <span className="italic font-light text-[#0B2046]/70">starts here.</span>
          </h2>

          <div className="mt-10 space-y-6">
            <a
              href="tel:+918856984024"
              className="group flex items-start gap-4 p-5 bg-white rounded-2xl border border-[#0B2046]/10 hover:border-[#C88A24]/40 transition-colors"
              data-testid="contact-phone-card"
            >
              <div className="h-11 w-11 rounded-xl bg-[#0B2046]/5 group-hover:bg-[#C88A24]/10 flex items-center justify-center shrink-0 transition-colors">
                <Phone className="h-4 w-4 text-[#0B2046] group-hover:text-[#C88A24]" strokeWidth={1.8} />
              </div>
              <div>
                <div className="text-xs tracking-[0.2em] uppercase font-bold text-[#C88A24]">Call / WhatsApp</div>
                <div className="font-display text-lg text-[#0B2046] mt-1 font-medium">+91 88569 84024</div>
                <div className="font-display text-base text-[#0B2046]/80 font-medium">+91 74997 94797</div>
              </div>
            </a>

            <a
              href="mailto:globaladmissionservices24@gmail.com"
              className="group flex items-start gap-4 p-5 bg-white rounded-2xl border border-[#0B2046]/10 hover:border-[#C88A24]/40 transition-colors"
              data-testid="contact-email-card"
            >
              <div className="h-11 w-11 rounded-xl bg-[#0B2046]/5 group-hover:bg-[#C88A24]/10 flex items-center justify-center shrink-0 transition-colors">
                <Mail className="h-4 w-4 text-[#0B2046] group-hover:text-[#C88A24]" strokeWidth={1.8} />
              </div>
              <div className="min-w-0">
                <div className="text-xs tracking-[0.2em] uppercase font-bold text-[#C88A24]">Email</div>
                <div className="font-display text-base text-[#0B2046] mt-1 font-medium break-all">
                  globaladmissionservices24@gmail.com
                </div>
              </div>
            </a>

            <div className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-[#0B2046]/10" data-testid="contact-address-card">
              <div className="h-11 w-11 rounded-xl bg-[#0B2046]/5 flex items-center justify-center shrink-0">
                <MapPin className="h-4 w-4 text-[#0B2046]" strokeWidth={1.8} />
              </div>
              <div>
                <div className="text-xs tracking-[0.2em] uppercase font-bold text-[#C88A24]">Visit office</div>
                <div className="text-[#0B2046] mt-1 text-sm leading-relaxed">
                  Office No 3, Third Floor,<br />
                  Near Ginger Hotel, MIDC Pimpri Colony,<br />
                  Pune, Pimpri Chinchwad, Maharashtra 411018
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-2xl overflow-hidden border border-[#0B2046]/10 aspect-video" data-testid="contact-map">
            <iframe
              title="GlobalAdmissionService office map"
              src="https://www.google.com/maps?q=Ginger+Hotel+MIDC+Pimpri+Colony+Pune&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <InquiryForm />
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
