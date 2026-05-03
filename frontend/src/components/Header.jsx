import React, { useEffect, useState } from "react";
import Logo from "./Logo";
import { Button } from "./ui/button";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "Services", href: "#services", testid: "nav-services-link" },
  { label: "About", href: "#about", testid: "nav-about-link" },
  { label: "Stories", href: "#testimonials", testid: "nav-testimonials-link" },
  { label: "FAQ", href: "#faq", testid: "nav-faq-link" },
  { label: "Contact", href: "#contact", testid: "nav-contact-link" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/75 backdrop-blur-xl border-b border-black/5" : "bg-transparent"
      }`}
      data-testid="site-header"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12 h-20 flex items-center justify-between">
        <Logo />
        <nav className="hidden lg:flex items-center gap-9">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={l.testid}
              className="text-sm font-medium text-[#0B2046]/80 hover:text-[#0B2046] transition-colors relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#C88A24] hover:after:w-full after:transition-all"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="tel:+918856984024"
            className="flex items-center gap-2 text-sm font-medium text-[#0B2046] hover:text-[#C88A24] transition-colors"
            data-testid="header-phone-link"
          >
            <Phone className="h-4 w-4" />
            +91 88569 84024
          </a>
          <Button
            asChild
            className="bg-[#C88A24] hover:bg-[#A87016] text-white font-medium rounded-full px-6 h-11 shadow-sm"
            data-testid="header-cta-button"
          >
            <a href="#inquiry">Free Counselling</a>
          </Button>
        </div>
        <button
          className="lg:hidden h-10 w-10 flex items-center justify-center rounded-xl bg-white/70 border border-[#0B2046]/10"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          data-testid="mobile-menu-toggle"
        >
          {open ? <X className="h-5 w-5 text-[#0B2046]" /> : <Menu className="h-5 w-5 text-[#0B2046]" />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden bg-white border-t border-[#0B2046]/5 px-6 py-6 space-y-4" data-testid="mobile-menu">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="block text-base font-medium text-[#0B2046]"
              onClick={() => setOpen(false)}
              data-testid={`mobile-${l.testid}`}
            >
              {l.label}
            </a>
          ))}
          <Button
            asChild
            className="bg-[#C88A24] hover:bg-[#A87016] text-white w-full rounded-full"
            data-testid="mobile-cta-button"
          >
            <a href="#inquiry" onClick={() => setOpen(false)}>Get Free Counselling</a>
          </Button>
        </div>
      )}
    </header>
  );
};

export default Header;
