import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CommissionsSection } from './components/CommissionsSection';
import { ContactFooter } from './components/ContactFooter';
import { HeroSection } from './components/HeroSection';
import { LightboxModal, type LightboxItem } from './components/LightboxModal';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { VisionSection } from './components/VisionSection';

export default function App() {
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#090A0F] text-[#F4F6FB]">
      {/* Skip-to-content accessibility link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#00A8FF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#05070B]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection onOpenLightbox={setLightboxItem} />
        <AboutSection onOpenLightbox={setLightboxItem} />
        <ProjectsSection onOpenLightbox={setLightboxItem} />
        <VisionSection />
        <CommissionsSection />
        <ContactFooter />
      </main>

      <LightboxModal
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
      />
    </div>
  );
}
