import { Box, CssBaseline, ThemeProvider } from '@mui/material';
import { MotionConfig } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { AnnouncementBanner } from './components/AnnouncementBanner';
import { BackToTop } from './components/BackToTop';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Loader } from './components/Loader';
import { SeoHead } from './components/SeoHead';
import { Services } from './components/Services';
import { SnowEffect } from './components/SnowEffect';
import { StickyCTA } from './components/StickyCTA';
import { theme } from './styles/theme';

// Lazy-load below-the-fold sections for lean initial JS bundle & fast mobile load
const About = lazy(() => import('./components/About').then((m) => ({ default: m.About })));
const WhyChoose = lazy(() =>
  import('./components/WhyChoose').then((m) => ({ default: m.WhyChoose }))
);
const Pricing = lazy(() => import('./components/Pricing').then((m) => ({ default: m.Pricing })));
const Process = lazy(() => import('./components/Process').then((m) => ({ default: m.Process })));
const Areas = lazy(() => import('./components/Areas').then((m) => ({ default: m.Areas })));
const Reviews = lazy(() => import('./components/Reviews').then((m) => ({ default: m.Reviews })));
const Gallery = lazy(() => import('./components/Gallery').then((m) => ({ default: m.Gallery })));
const FAQ = lazy(() => import('./components/FAQ').then((m) => ({ default: m.FAQ })));
const FinalCTA = lazy(() => import('./components/FinalCTA').then((m) => ({ default: m.FinalCTA })));
const QuoteForm = lazy(() =>
  import('./components/QuoteForm').then((m) => ({ default: m.QuoteForm }))
);
const Footer = lazy(() => import('./components/Footer').then((m) => ({ default: m.Footer })));

function SectionFallback({ minHeight = 280 }: { minHeight?: number }) {
  return <Box sx={{ minHeight, backgroundColor: 'transparent' }} aria-hidden="true" />;
}

export default function App() {
  const [bannerVisible, setBannerVisible] = useState(true);
  const [loaderDone, setLoaderDone] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  const [selectedSuburb, setSelectedSuburb] = useState('');

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true);
    window.setTimeout(() => ScrollTrigger.refresh(), 100);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad, { passive: true });
    return () => window.removeEventListener('load', onLoad);
  }, []);

  return (
    <HelmetProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <MotionConfig reducedMotion="never">
          <SeoHead />

          {!loaderDone && <Loader onComplete={handleLoaderComplete} />}
          <SnowEffect />

          <AnnouncementBanner visible={bannerVisible} onClose={() => setBannerVisible(false)} />
          <Header />

          <main>
            <Hero />
            <Services onSelectService={setSelectedService} />

            <Suspense fallback={<SectionFallback minHeight={480} />}>
              <About />
            </Suspense>

            <Suspense fallback={<SectionFallback minHeight={620} />}>
              <WhyChoose />
            </Suspense>

            <Suspense fallback={<SectionFallback minHeight={520} />}>
              <Pricing />
            </Suspense>

            <Suspense fallback={<SectionFallback minHeight={440} />}>
              <Process />
            </Suspense>

            <Suspense fallback={<SectionFallback minHeight={480} />}>
              <Areas onSelectSuburb={setSelectedSuburb} />
            </Suspense>

            <Suspense fallback={<SectionFallback minHeight={420} />}>
              <Reviews />
            </Suspense>

            <Suspense fallback={<SectionFallback minHeight={500} />}>
              <Gallery />
            </Suspense>

            <Suspense fallback={<SectionFallback minHeight={440} />}>
              <FAQ />
            </Suspense>

            <Suspense fallback={<SectionFallback minHeight={260} />}>
              <FinalCTA />
            </Suspense>

            <Suspense fallback={<SectionFallback minHeight={540} />}>
              <QuoteForm
                preselectedService={selectedService}
                preselectedSuburb={selectedSuburb}
              />
            </Suspense>
          </main>

          <Suspense fallback={<SectionFallback minHeight={320} />}>
            <Footer />
          </Suspense>

          <BackToTop />
          <StickyCTA />
        </MotionConfig>
      </ThemeProvider>
    </HelmetProvider>
  );
}
