import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { TrustSection } from '../components/TrustSection';
import { HowItWorks } from '../components/HowItWorks';
import { InteractiveSimulator } from '../components/InteractiveSimulator';
import { FeaturesSection } from '../components/FeaturesSection';
import { BenefitsSection } from '../components/BenefitsSection';
import { DashboardPreview } from '../components/DashboardPreview';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { CustomerGallery } from '../components/CustomerGallery';
import { FAQSection } from '../components/FAQSection';
import { ContactSection } from '../components/ContactSection';
import { PricingSection } from '../components/PricingSection';

export const Home: React.FC = () => {
  return (
    <div className="relative overflow-hidden w-full flex flex-col">
      {/* Background gradients and visual nodes */}
      <div className="absolute top-[20%] left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none" />
      <div className="absolute top-[60%] left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none" />

      {/* Page sections layout with premium dividers */}
      <HeroSection />
      <div className="premium-divider" />
      
      <TrustSection />
      <div className="premium-divider" />
      
      <HowItWorks />
      <div className="premium-divider" />
      
      <InteractiveSimulator />
      <div className="premium-divider" />
      
      <FeaturesSection />
      <div className="premium-divider" />
      
      <BenefitsSection />
      <div className="premium-divider" />
      
      <DashboardPreview />
      <div className="premium-divider" />
      
      <PricingSection />
      <div className="premium-divider" />
      
      <CustomerGallery />
      <div className="premium-divider" />
      
      <TestimonialsSection />
      <div className="premium-divider" />
      
      <FAQSection />
      <div className="premium-divider" />
      
      <ContactSection />
    </div>
  );
};
