import { Box, Button, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, CheckCircle2, Truck } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { BUSINESS } from '../data/business';
import { MEDIA } from '../data/media';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const photoTopRef = useRef<HTMLDivElement | null>(null);
  const photoTallRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-reveal',
        { y: 20, opacity: 1 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power2.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 86%',
            once: true,
          },
        }
      );

      if (photoTopRef.current && photoTallRef.current) {
        gsap.to(photoTopRef.current, {
          y: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
        gsap.to(photoTallRef.current, {
          y: 16,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }
    }, sectionRef);

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 250);
    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, []);

  return (
    <Box
      id="about"
      ref={sectionRef}
      component="section"
      className="section-pad section-anchor"
      sx={{ backgroundColor: '#FFFFFF' }}
    >
      <Box className="container-shell">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '1.08fr 0.92fr' },
            gap: { xs: 4.5, lg: 6 },
            alignItems: 'center',
          }}
        >
          {/* Left: Reference Staggered 2-Photo Rounded Layout */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: { xs: 1.75, sm: 2.5 },
              alignItems: 'start',
            }}
          >
            <Box
              ref={photoTopRef}
              className="about-reveal"
              sx={{
                mt: { xs: 3, sm: 5 },
                borderRadius: { xs: '20px', sm: '26px' },
                overflow: 'hidden',
                boxShadow: '0 20px 44px -18px rgba(8, 58, 30, 0.25)',
                aspectRatio: '3 / 4',
                backgroundColor: '#EBF7EF',
              }}
            >
              <img
                src={MEDIA.truckMelbourne.src}
                width={MEDIA.truckMelbourne.width}
                height={MEDIA.truckMelbourne.height}
                alt={MEDIA.truckMelbourne.alt}
                loading="lazy"
                decoding="async"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </Box>

            <Box
              ref={photoTallRef}
              className="about-reveal"
              sx={{
                borderRadius: { xs: '20px', sm: '26px' },
                overflow: 'hidden',
                boxShadow: '0 20px 44px -18px rgba(8, 58, 30, 0.25)',
                aspectRatio: '3 / 4.1',
                backgroundColor: '#EBF7EF',
              }}
            >
              <img
                src={MEDIA.crewSofa.src}
                width={MEDIA.crewSofa.width}
                height={MEDIA.crewSofa.height}
                alt={MEDIA.crewSofa.alt}
                loading="lazy"
                decoding="async"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </Box>
          </Box>

          {/* Right: Circular Rotating Badge + Exact Copy + Highlights + CTA */}
          <Box>
            <Box
              className="about-reveal"
              sx={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: 2,
                mb: 2,
              }}
            >
              <Box>
                <span className="eyebrow-pill">{BUSINESS.about.eyebrow}</span>
                <Typography
                  component="h2"
                  sx={{
                    fontSize: { xs: '1.85rem', sm: '2.35rem', md: '2.7rem' },
                    lineHeight: 1.12,
                    color: '#111613',
                  }}
                >
                  {BUSINESS.about.headingPrefix}
                  <Box component="span" className="accent-highlight-lightbg">
                    {BUSINESS.about.headingHighlight}
                  </Box>
                  {BUSINESS.about.headingSuffix}
                </Typography>
              </Box>

              {/* Circular Rotating Text Badge matching reference - animated across all devices */}
              <Box
                sx={{
                  position: 'relative',
                  width: { xs: 88, sm: 108 },
                  height: { xs: 88, sm: 108 },
                  borderRadius: '50%',
                  backgroundColor: '#0B4B27',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: '0 14px 30px -10px rgba(11, 75, 39, 0.45)',
                }}
              >
                <motion.div
                  aria-hidden="true"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <svg viewBox="0 0 120 120" width="100%" height="100%">
                    <defs>
                      <path
                        id="aboutBadgeCircle"
                        d="M 60, 60 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
                      />
                    </defs>
                    <text
                      fill="#FFFFFF"
                      fontSize="8.2"
                      fontWeight="700"
                      letterSpacing="2.4"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      <textPath href="#aboutBadgeCircle" startOffset="2%" textLength="256">
                        {BUSINESS.about.rotatingBadgeText}
                      </textPath>
                    </text>
                  </svg>
                </motion.div>

                <Box
                  sx={{
                    width: { xs: 36, sm: 44 },
                    height: { xs: 36, sm: 44 },
                    borderRadius: '50%',
                    backgroundColor: '#FFFFFF',
                    color: '#0B4B27',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Truck size={20} strokeWidth={2.3} />
                </Box>
              </Box>
            </Box>

            <Box className="about-reveal" sx={{ display: 'grid', gap: 1.75, mb: 3 }}>
              {BUSINESS.about.paragraphs.map((p, i) => (
                <Typography key={i} sx={{ color: '#4D5852', fontSize: '1rem', lineHeight: 1.7 }}>
                  {p}
                </Typography>
              ))}
            </Box>

            {/* 4 Checkmark Highlights */}
            <Box
              className="about-reveal"
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' },
                gap: 1.5,
                mb: 3.5,
              }}
            >
              {BUSINESS.about.highlights.map((item) => (
                <Box
                  key={item}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.25,
                    p: 1.5,
                    borderRadius: '14px',
                    backgroundColor: '#F3F4F4',
                    border: '1px solid #E2E6E3',
                  }}
                >
                  <CheckCircle2 size={20} color="#00C44E" style={{ flexShrink: 0 }} />
                  <Typography
                    sx={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      fontSize: '0.925rem',
                      color: '#111613',
                    }}
                  >
                    {item}
                  </Typography>
                </Box>
              ))}
            </Box>

            <Box className="about-reveal" sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
              <motion.div whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  component="a"
                  href="#contact"
                  variant="contained"
                  endIcon={<ArrowUpRight size={18} />}
                  sx={{
                    minHeight: 50,
                    px: 3.5,
                    backgroundColor: '#00E05A',
                    color: '#062C17',
                    fontWeight: 800,
                    boxShadow: '0 10px 26px rgba(0, 224, 90, 0.3)',
                    '&:hover': { backgroundColor: '#29ED78' },
                  }}
                >
                  {BUSINESS.about.ctaLabel}
                </Button>
              </motion.div>

              <Button
                component="a"
                href={BUSINESS.phoneHref}
                variant="outlined"
                sx={{
                  minHeight: 50,
                  px: 3,
                  borderColor: '#0B4B27',
                  color: '#0B4B27',
                  fontWeight: 700,
                  '&:hover': {
                    borderColor: '#083A1E',
                    backgroundColor: '#EBF7EF',
                  },
                }}
              >
                Call {BUSINESS.phoneDisplay}
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
