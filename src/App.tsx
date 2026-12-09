import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PortfolioGallery } from './components/PortfolioGallery';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { BookingContactSection } from './components/BookingContactSection';
import { Footer } from './components/Footer';
import { LightboxModal } from './components/LightboxModal';

export default function App() {
  const [lightboxPlateId, setLightboxPlateId] = useState<string | null>(null);
  const [preselectedBookingType, setPreselectedBookingType] = useState<string>(
    'Traditional or White Wedding',
  );

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookCategory = (photographyType: string) => {
    setPreselectedBookingType(photographyType);
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen bg-[#F5F2EC] text-[#171717] flex flex-col">
      <Navbar onNavigate={scrollToSection} />

      <main className="flex-1">
        <HeroSection
          onExploreWork={() => scrollToSection('portfolio')}
          onBookSession={() => scrollToSection('contact')}
        />

        <PortfolioGallery
          onOpenLightbox={(plateId) => setLightboxPlateId(plateId)}
        />

        <ServicesSection
          onSelectServiceForBooking={handleBookCategory}
        />

        <AboutSection
          onOpenLightbox={(plateId) => setLightboxPlateId(plateId)}
          onBookSession={() => scrollToSection('contact')}
        />

        <BookingContactSection preselectedType={preselectedBookingType} />
      </main>

      <Footer onNavigate={scrollToSection} />

      <LightboxModal
        activePlateId={lightboxPlateId}
        onClose={() => setLightboxPlateId(null)}
        onSelectPlate={(plateId) => setLightboxPlateId(plateId)}
      />
    </div>
  );
}
