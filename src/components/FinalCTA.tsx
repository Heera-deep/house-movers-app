import { Box, Button, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Phone } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { BUSINESS } from '../data/business';

gsap.registerPlugin(ScrollTrigger);

export function FinalCTA() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.final-cta-card',
        { y: 24, opacity: 1 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: 'power2.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, sectionRef);

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 250);
    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, []);

  return (
    <Box ref={sectionRef} component="section" sx={{ py: { xs: 4, md: 6 }, backgroundColor: '#FFFFFF' }}>
      <Box className="container-shell">
        <Box
          className="final-cta-card"
          sx={{
            position: 'relative',
            overflow: 'hidden',
            borderRadius: { xs: '24px', md: '28px' },
            background: 'linear-gradient(125deg, #062C17 0%, #0B4B27 55%, #0F5B2E 100%)',
            color: '#FFFFFF',
            p: { xs: 3.5, sm: 5, md: 6.5 },
            display: 'flex',
            flexDirection: { xs: 'column', lg: 'row' },
            alignItems: { xs: 'flex-start', lg: 'center' },
            justifyContent: 'space-between',
            gap: 3.5,
            boxShadow: '0 24px 54px -20px rgba(8, 58, 30, 0.45)',
          }}
        >
          <Box sx={{ maxWidth: 640, position: 'relative', zIndex: 2 }}>
            <Typography
              component="span"
              sx={{
                display: 'inline-block',
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '0.82rem',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: '#00E05A',
                mb: 1.25,
              }}
            >
              {BUSINESS.finalCta.eyebrow}
            </Typography>

            <Typography
              component="h2"
              sx={{
                fontSize: { xs: '1.85rem', sm: '2.35rem', md: '2.65rem' },
                fontWeight: 800,
                lineHeight: 1.12,
                mb: 1.5,
              }}
            >
              {BUSINESS.finalCta.headingPrefix}
              <Box component="span" sx={{ color: '#00E05A' }}>
                {BUSINESS.finalCta.headingHighlight}
              </Box>
              {BUSINESS.finalCta.headingSuffix}
            </Typography>

            <Typography sx={{ color: 'rgba(255,255,255,0.85)', fontSize: '1.02rem' }}>
              {BUSINESS.finalCta.description}
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 1.75,
              position: 'relative',
              zIndex: 2,
              flexShrink: 0,
            }}
          >
            <motion.div whileHover={{ y: -3, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                component="a"
                href="#contact"
                variant="contained"
                endIcon={<ArrowUpRight size={19} />}
                sx={{
                  minHeight: 54,
                  px: 3.5,
                  backgroundColor: '#00E05A',
                  color: '#062C17',
                  fontWeight: 800,
                  fontSize: '1rem',
                  boxShadow: '0 14px 30px rgba(0, 224, 90, 0.34)',
                  '&:hover': { backgroundColor: '#29ED78' },
                }}
              >
                Get a Quote
              </Button>
            </motion.div>

            <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }}>
              <Button
                component="a"
                href={BUSINESS.phoneHref}
                variant="outlined"
                startIcon={<Phone size={19} />}
                sx={{
                  minHeight: 54,
                  px: 3,
                  borderColor: 'rgba(255,255,255,0.4)',
                  color: '#FFFFFF',
                  fontWeight: 800,
                  fontSize: '1rem',
                  '&:hover': {
                    borderColor: '#00E05A',
                    color: '#00E05A',
                    backgroundColor: 'rgba(255,255,255,0.06)',
                  },
                }}
              >
                Call Now: {BUSINESS.phoneDisplay}
              </Button>
            </motion.div>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
