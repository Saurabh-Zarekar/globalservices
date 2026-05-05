import React from "react";
import Logo from "./Logo";

const Footer = () => {
  return (
    <footer className="bg-[#0B2046] text-white" data-testid="site-footer">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12 py-16 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <Logo variant="light" />
          <p className="mt-6 text-white/70 text-sm leading-relaxed max-w-md">
            <span className="text-[#C88A24] font-semibold tracking-wide block mb-2">"Your Admission, Our Responsibility."</span>
            Personalised admission counselling for Engineering, Medical, MBA, UG and PG programs across
            Maharashtra's finest Private and Deemed Universities.
          </p>
        </div>

        <div className="md:col-span-3">
          <div className="text-xs tracking-[0.25em] uppercase font-bold text-[#C88A24] mb-4">Explore</div>
          <ul className="space-y-3 text-sm text-white/80">
            <li><a href="#services" className="hover:text-[#C88A24] transition-colors" data-testid="footer-services">Services</a></li>
            <li><a href="/services" className="hover:text-[#C88A24] transition-colors" data-testid="footer-all-services">All Services</a></li>
            <li><a href="/engineering" className="hover:text-[#C88A24] transition-colors" data-testid="footer-engineering">Engineering Admissions</a></li>
            <li><a href="/medical" className="hover:text-[#C88A24] transition-colors" data-testid="footer-medical">Medical Admissions</a></li>
            <li><a href="/mba" className="hover:text-[#C88A24] transition-colors" data-testid="footer-mba">MBA Admissions</a></li>
            <li><a href="#about" className="hover:text-[#C88A24] transition-colors" data-testid="footer-about">About</a></li>
            <li><a href="#testimonials" className="hover:text-[#C88A24] transition-colors" data-testid="footer-testimonials">Success Stories</a></li>
            <li><a href="#faq" className="hover:text-[#C88A24] transition-colors" data-testid="footer-faq">FAQ</a></li>
            <li><a href="#inquiry" className="hover:text-[#C88A24] transition-colors" data-testid="footer-inquiry">Free Counselling</a></li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <div className="text-xs tracking-[0.25em] uppercase font-bold text-[#C88A24] mb-4">Contact</div>
          <ul className="space-y-3 text-sm text-white/80">
            <li><a href="tel:+918856984024" className="hover:text-white" data-testid="footer-phone-1">+91 88569 84024</a></li>
            <li><a href="tel:+917499794797" className="hover:text-white" data-testid="footer-phone-2">+91 74997 94797</a></li>
            <li><a href="mailto:globaladmissionservices24@gmail.com" className="hover:text-white break-all" data-testid="footer-email">globaladmissionservices24@gmail.com</a></li>
            <li className="text-white/60 leading-relaxed mt-4">
              Office No 3, 3rd Floor, Near Ginger Hotel,<br />
              MIDC Pimpri Colony, Pune, Maharashtra 411018
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12 py-6 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="text-xs text-white/50">
            © {new Date().getFullYear()} GlobalAdmissionService. All rights reserved.
          </div>
          <div className="text-xs text-white/40">
            Counselling Maharashtra · CET · JEE · NEET · MBA · UG · PG
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
