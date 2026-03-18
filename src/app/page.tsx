import CustomCursor from '@/components/CustomCursor';
import HeroCanvas from '@/components/HeroCanvas';
import HeroSection from '@/components/HeroSection';
import StorytellingSection from '@/components/StorytellingSection';
import ExploreSection from '@/components/ExploreSection';
import AboutSection from '@/components/AboutSection';
import GallerySection from '@/components/GallerySection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <CustomCursor />
      <HeroCanvas />
      <main style={{ position: 'relative', background: 'var(--bg)' }} id="top">
        <HeroSection />
        <StorytellingSection />
        <ExploreSection />
        <AboutSection />
        <GallerySection />
        <ContactSection />
        <Footer />
      </main>
    </>
  );
}
