// src/pages/Landing.tsx
import { useState } from "react";
import Header from "@/components/shared/Header.tsx";
import Sidebar from "@/components/shared/Sidebar.tsx";
import HeroSection from "@/components/landing/HeroSection.tsx";
import AboutSection from "@/components/landing/AboutSection.tsx";
import ServicesSection from "@/components/landing/ServicesSection.tsx";
import MethodSection from "@/components/landing/MethodSection.tsx";
import TestimonialsSection from "@/components/landing/TestimonialsSection.tsx";
import StatsSection from "@/components/landing/StatsSection.tsx";
import CTASection from "@/components/landing/CTASection.tsx";
import Footer from "@/components/shared/Footer.tsx";

const Index = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <Header onMenuClick={() => setSidebarOpen(true)} />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <MethodSection />
        <TestimonialsSection />
        <StatsSection />
        <CTASection />
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
