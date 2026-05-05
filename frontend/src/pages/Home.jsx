import React from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import TrustStrip from "@/components/TrustStrip";
import ServicesBento from "@/components/ServicesBento";
import AboutSection from "@/components/AboutSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import useSEO from "@/hooks/useSEO";

const Home = () => {
  useSEO({
    title: "GlobalAdmissionService | Admission Counselling in Pune & Maharashtra",
    description:
      "Trusted admission counselling for Engineering (CET/JEE), Medical (NEET), MBA, UG and PG programs across Maharashtra's Private and Deemed Universities. Free counselling — call +91 88569 84024.",
    keywords:
      "admission counselling Pune, education consultant Maharashtra, MHT-CET counselling, JEE counselling, NEET counselling Pune, MBA admission Pune, B.Tech direct admission, MBBS admission, deemed university admission Maharashtra, CAP rounds, management quota, GlobalAdmissionService",
  });

  return (
    <main className="bg-[#F6F9FC] min-h-screen" data-testid="home-page">
      <Header />
      <HeroSection />
      <TrustStrip />
      <ServicesBento />
      <AboutSection />
      <TestimonialsSection />
      <FaqSection />
      <ContactSection />
      <Footer />
    </main>
  );
};

export default Home;
