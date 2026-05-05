import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "./Logo";
import { Button } from "./ui/button";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "Home", to: "/", testid: "nav-home-link" },
  { label: "Engineering", to: "/engineering", testid: "nav-engineering-link" },
  { label: "Medical", to: "/medical", testid: "nav-medical-link" },
  { label: "MBA", to: "/mba", testid: "nav-mba-link" },
  { label: "Contact", to: "/contact", testid: "nav-contact-link" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (to) => (to === "/" ? pathname === "/" : pathname.startsWith(to.split("#")[0]) && to !== "/");

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/75 backdrop-blur-xl border-b border-black/5" : "bg-white/30 backdrop-blur-md"
      }`}
      data-testid="site-header"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-10 h-20 flex items-center justify-between gap-4">
        <Logo />
        <nav className="hidden xl:flex items-center gap-7">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              data-testid={l.testid}
              className={`text-sm font-medium transition-colors relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:bg-[#C88A24] after:transition-all ${
                isActive(l.to) ? "text-[#0B2046] after:w-full" : "text-[#0B2046]/70 hover:text-[#0B2046] after:w-0 hover:after:w-full"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="tel:+918856984024"
            className="hidden xl:flex items-center gap-2 text-sm font-medium text-[#0B2046] hover:text-[#C88A24] transition-colors"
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
            <Link to="/#inquiry">Free Counselling</Link>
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
            <Link
              key={l.to}
              to={l.to}
              className="block text-base font-medium text-[#0B2046]"
              onClick={() => setOpen(false)}
              data-testid={`mobile-${l.testid}`}
            >
              {l.label}
            </Link>
          ))}
          <Button
            asChild
            className="bg-[#C88A24] hover:bg-[#A87016] text-white w-full rounded-full"
            data-testid="mobile-cta-button"
          >
            <Link to="/#inquiry" onClick={() => setOpen(false)}>Get Free Counselling</Link>
          </Button>
        </div>
      )}
    </header>
  );
};

export default Header;
