import { useEffect, useRef, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection, type LightboxPayload } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HeroPhotoModal, LightboxModal, ProjectDetailModal } from './components/Modals';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsMarquee } from './components/SkillsMarquee';
import type { ProjectItem } from './data/portfolioData';

function getInitialDarkMode(): boolean {
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
  } catch {
    // ignore storage errors
  }
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  return false;
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(getInitialDarkMode);
  const [isScrolled, setIsScrolled] = useState(false);

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [lightboxItem, setLightboxItem] = useState<LightboxPayload | null>(null);
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);
  const [isHeroPhotoHidden, setIsHeroPhotoHidden] = useState(false);
  const [isHeroGlowFaded, setIsHeroGlowFaded] = useState(false);

  const heroPhotoCardRef = useRef<HTMLDivElement>(null);

  // Sync dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  // Scroll-reveal navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 120);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <>
      <Navbar isScrolled={isScrolled} isDark={isDark} onToggleTheme={handleToggleTheme} />

      <main>
        <HeroSection
          photoCardRef={heroPhotoCardRef}
          isPhotoHidden={isHeroPhotoHidden}
          isGlowFaded={isHeroGlowFaded}
          onOpenPhotoModal={() => setIsPhotoModalOpen(true)}
        />

        <SkillsMarquee />

        <ExperienceSection onOpenLightbox={(payload) => setLightboxItem(payload)} />

        <ProjectsSection onSelectProject={(project) => setSelectedProject(project)} />

        <ContactSection />
      </main>

      <Footer />

      <ProjectDetailModal
        project={selectedProject}
        isLightboxOpen={Boolean(lightboxItem)}
        onOpenLightbox={(payload) => setLightboxItem(payload)}
        onClose={() => setSelectedProject(null)}
      />

      <LightboxModal
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
      />

      <HeroPhotoModal
        isOpen={isPhotoModalOpen}
        sourceCardRef={heroPhotoCardRef}
        onStartedOpen={() => {
          setIsHeroPhotoHidden(true);
          setIsHeroGlowFaded(true);
        }}
        onFinishedClose={() => {
          setIsHeroPhotoHidden(false);
          setIsHeroGlowFaded(false);
        }}
        onRequestClose={() => {
          setIsHeroGlowFaded(false);
          setIsPhotoModalOpen(false);
        }}
      />
    </>
  );
}
