import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CvPage } from './components/CvPage';
import { DesktopMonitorHero } from './components/DesktopMonitorHero';
import { DesktopNav } from './components/DesktopNav';
import { FeaturedResearch } from './components/FeaturedResearch';
import { MobileMonitorHero } from './components/MobileMonitorHero';
import { MobileBottomDock, MobileTopBar } from './components/MobileNav';
import { PublicationsSection } from './components/PublicationsSection';
import { TimelineSection } from './components/TimelineSection';
import { LocaleProvider } from './i18n/LocaleContext';
import { ThemeProvider } from './theme/ThemeContext';

type RouteView = 'home' | 'cv';

function getRouteFromHash(): RouteView {
  const hash = window.location.hash.toLowerCase();
  return hash === '#/cv' || hash === '#cv' ? 'cv' : 'home';
}

function useIsDesktop(): boolean {
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    setIsDesktop(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return isDesktop;
}

function SiteShell() {
  const [route, setRoute] = useState<RouteView>(getRouteFromHash);
  const [activeSection, setActiveSection] = useState('monitor');
  const isDesktop = useIsDesktop();

  useEffect(() => {
    const onHashChange = () => {
      const next = getRouteFromHash();
      setRoute(next);
      if (next === 'cv') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Track visible section for desktop nav & mobile bottom dock highlighting
  useEffect(() => {
    if (route !== 'home') return;
    const ids = ['monitor', 'about', 'featured', 'publications', 'timeline', 'contact'];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [route, isDesktop]);

  const openCv = () => {
    window.location.hash = '#/cv';
    setRoute('cv');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const backHome = () => {
    window.location.hash = '#monitor';
    setRoute('home');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (route === 'cv') {
    return (
      <div className="telemetry-bg min-h-screen">
        <CvPage onBackHome={backHome} />
      </div>
    );
  }

  return (
    <div className="telemetry-bg min-h-screen">
      {/* Dedicated Desktop vs Mobile Navigation */}
      {isDesktop ? (
        <DesktopNav activeSection={activeSection} onOpenCv={openCv} />
      ) : (
        <MobileTopBar />
      )}

      <main>
        {/* Dedicated Desktop vs Mobile BCG Monitor Hero (single active 60fps Canvas) */}
        {isDesktop ? (
          <DesktopMonitorHero onOpenCv={openCv} />
        ) : (
          <MobileMonitorHero onOpenCv={openCv} />
        )}

        <AboutSection />
        <FeaturedResearch />
        <PublicationsSection />
        <TimelineSection />
        <ContactSection onOpenCv={openCv} />
      </main>

      {!isDesktop && <MobileBottomDock activeSection={activeSection} onOpenCv={openCv} />}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LocaleProvider>
        <SiteShell />
      </LocaleProvider>
    </ThemeProvider>
  );
}
