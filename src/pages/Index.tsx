import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import DiamondShowcase from '@/components/DiamondShowcase';
import StatsSection from '@/components/StatsSection';
import CraftsmanshipSection from '@/components/CraftsmanshipSection';
import BrandPromiseSection from '@/components/BrandPromiseSection';
import CollectionSection from '@/components/CollectionSection';
import LifestyleSection from '@/components/LifestyleSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import PressSection from '@/components/PressSection';
import StorySection from '@/components/StorySection';
import AppointmentSection from '@/components/AppointmentSection';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <DiamondShowcase />
      <StatsSection />
      <CraftsmanshipSection />
      <BrandPromiseSection />
      <CollectionSection />
      <LifestyleSection />
      <TestimonialsSection />
      <PressSection />
      <StorySection />
      <AppointmentSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
