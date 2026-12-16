import { Box, Button, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ArrowUpRight, BadgeCheck, FileCheck2, Phone, ShieldCheck, Star } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { BUSINESS } from '../data/business';
import { MEDIA } from '../data/media';
import { FestiveOfferIcon } from './FestiveOfferIcon';

export function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const bgImgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger',
        { y: 20, opacity: 1 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          delay: 0.15,
        }
      );

      gsap.fromTo(
        '.hero-badge-card',
        { y: 16, opacity: 1 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.07,
          ease: 'power2.out',
          delay: 0.35,
        }
      );

      if (bgImgRef.current) {
        gsap.fromTo(
          bgImgRef.current,
          { scale: 1.07 },
          {
            scale: 1.0,
            duration: 1.35,
            ease: 'power2.out',
          }
        );
      }
    }, heroRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <Box
      id="top"
      ref={heroRef}
      component="section"
      aria-label="House Movers Melbourne overview"
      sx={{
        pt: { xs: 1.5, md: 2 },
        pb: { xs: 3, md: 4 },
        backgroundColor: '#FFFFFF',
      }}
    >
      <Box className="container-shell">
        <Box
          sx={{
            position: 'relative',
            borderRadius: { xs: '22px', md: '28px' },
            overflow: 'hidden',
            backgroundColor: '#083A1E',
            minHeight: { xs: 560, sm: 590, lg: 630 },
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxShadow: '0 24px 60px -20px rgba(8, 58, 30, 0.35)',
          }}
        >
          {/* Real Hero Background Photo with fetchpriority="high" */}
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              zIndex: 0,
              pointerEvents: 'none',
            }}
          >
            <img
              ref={bgImgRef}
              src={MEDIA.heroCrew.src}
              width={MEDIA.heroCrew.width}
              height={MEDIA.heroCrew.height}
              alt={MEDIA.heroCrew.alt}
              fetchPriority="high"
              loading="eager"
              decoding="async"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center 25%',
              }}
            />
            {/* Deep forest green gradient overlay matching reference design */}
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                background: {
                  xs: 'linear-gradient(180deg, rgba(6,44,23,0.92) 0%, rgba(11,75,39,0.88) 58%, rgba(8,58,30,0.94) 100%)',
                  md: 'linear-gradient(95deg, rgba(6,44,23,0.96) 0%, rgba(11,75,39,0.88) 46%, rgba(11,75,39,0.42) 78%, rgba(11,75,39,0.22) 100%)',
                },
              }}
            />
          </Box>

          {/* Main Hero Content */}
          <Box
            sx={{
              position: 'relative',
              zIndex: 2,
              px: { xs: 2.5, sm: 4.5, lg: 6.5 },
              pt: { xs: 4.5, sm: 6, lg: 7.5 },
              pb: { xs: 3, md: 4 },
              maxWidth: { xs: '100%', lg: 760 },
              color: '#FFFFFF',
            }}
          >
            {/* Festive Offer Pill with subtle frosted edge */}
            <Box
              className="hero-stagger"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1.15,
                px: 2,
                py: 0.75,
                mb: 2.5,
                borderRadius: '9999px',
                background: 'linear-gradient(135deg, rgba(0, 224, 90, 0.18) 0%, rgba(255, 255, 255, 0.08) 100%)',
                border: '1px solid rgba(220, 255, 234, 0.42)',
                boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.35)',
                color: '#E7FFF0',
                fontFamily: 'var(--font-display)',
                fontSize: { xs: '0.72rem', sm: '0.78rem' },
                fontWeight: 800,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
              }}
            >
              <FestiveOfferIcon size={20} />
              <span>{BUSINESS.hero.promoPill}</span>
            </Box>

            {/* Primary H1 */}
            <Typography
              component="h1"
              className="hero-stagger"
              sx={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: { xs: '2.05rem', sm: '2.9rem', md: '3.45rem' },
                lineHeight: 1.08,
                letterSpacing: '-0.03em',
                color: '#FFFFFF',
                mb: 2.25,
              }}
            >
              {BUSINESS.hero.h1Prefix}
              <Box component="span" sx={{ color: '#00E05A' }}>
                {BUSINESS.hero.h1Highlight}
              </Box>
              {BUSINESS.hero.h1Suffix}
            </Typography>

            {/* Description */}
            <Typography
              className="hero-stagger"
              sx={{
                fontSize: { xs: '1rem', sm: '1.1rem' },
                lineHeight: 1.65,
                color: 'rgba(255, 255, 255, 0.88)',
                maxWidth: 620,
                mb: 3.5,
              }}
            >
              {BUSINESS.hero.subtitle}
            </Typography>

            {/* Dual CTA Row matching reference: Green Pill + Round Phone Button */}
            <Box
              className="hero-stagger"
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: 2,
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
                    fontSize: '1rem',
                    fontWeight: 800,
                    backgroundColor: '#00E05A',
                    color: '#062C17',
                    boxShadow: '0 14px 32px rgba(0, 224, 90, 0.36)',
                    '&:hover': {
                      backgroundColor: '#29ED78',
                    },
                  }}
                >
                  {BUSINESS.hero.primaryCta}
                </Button>
              </motion.div>

              <Box
                component="a"
                href={BUSINESS.phoneHref}
                aria-label={`Call Now ${BUSINESS.phoneDisplay}`}
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1.5,
                  minHeight: 54,
                  pr: 2.25,
                  pl: 0.6,
                  borderRadius: '9999px',
                  backgroundColor: 'rgba(255, 255, 255, 0.12)',
                  border: '1px solid rgba(255, 255, 255, 0.25)',
                  color: '#FFFFFF',
                  transition: 'background-color 0.2s, border-color 0.2s, transform 0.2s',
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.2)',
                    borderColor: '#00E05A',
                    transform: 'translateY(-2px)',
                  },
                }}
              >
                <Box
                  className="call-pulse-wrapper"
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: '50%',
                    backgroundColor: '#FFFFFF',
                    color: '#083A1E',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Phone size={19} strokeWidth={2.4} />
                </Box>
                <Box>
                  <Typography
                    sx={{
                      fontSize: '0.7rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      color: '#8CFFBA',
                      fontWeight: 700,
                      lineHeight: 1.1,
                    }}
                  >
                    Call Now
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 800,
                      fontSize: '1rem',
                      color: '#FFFFFF',
                      lineHeight: 1.2,
                    }}
                  >
                    {BUSINESS.hero.secondaryCta}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>

          {/* Bottom Trust Row inside Hero Card matching reference */}
          <Box
            sx={{
              position: 'relative',
              zIndex: 2,
              px: { xs: 2.5, sm: 4.5, lg: 6.5 },
              pb: { xs: 3, md: 4 },
              pt: 2,
              borderTop: '1px solid rgba(255,255,255,0.14)',
              backgroundColor: 'rgba(6, 44, 23, 0.55)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              flexDirection: { xs: 'column', lg: 'row' },
              alignItems: { xs: 'flex-start', lg: 'center' },
              justifyContent: 'space-between',
              gap: 2.5,
            }}
          >
            <Typography
              sx={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: { xs: '0.95rem', sm: '1.05rem' },
                color: '#FFFFFF',
                maxWidth: 260,
                lineHeight: 1.35,
              }}
            >
              {BUSINESS.hero.trustLabel}
            </Typography>

            <Box
              sx={{
                width: '100%',
                display: 'grid',
                gridTemplateColumns: {
                  xs: 'repeat(2, minmax(0, 1fr))',
                  sm: 'repeat(4, minmax(0, 1fr))',
                },
                gap: 1.5,
              }}
            >
              {BUSINESS.hero.trustBadges.map((badge) => (
                <motion.div
                  key={badge.id}
                  className="hero-badge-card"
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2 }}
                >
                  <Box
                    sx={{
                      backgroundColor: '#FFFFFF',
                      color: '#111613',
                      borderRadius: '16px',
                      px: 1.75,
                      py: 1.4,
                      height: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.25,
                      boxShadow: '0 8px 20px rgba(0,0,0,0.14)',
                    }}
                  >
                    <Box
                      sx={{
                        width: 36,
                        height: 36,
                        borderRadius: '10px',
                        backgroundColor: '#EBF7EF',
                        color: '#0B4B27',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {badge.type === 'rating' && <Star size={18} fill="#F5B400" color="#F5B400" />}
                      {badge.type === 'shield' && <ShieldCheck size={19} />}
                      {badge.type === 'badge' && <BadgeCheck size={19} />}
                      {badge.type === 'quote' && <FileCheck2 size={19} />}
                    </Box>
                    <Box sx={{ minWidth: 0 }}>
                      <Typography
                        sx={{
                          fontFamily: 'var(--font-display)',
                          fontWeight: 800,
                          fontSize: '0.875rem',
                          color: '#111613',
                          lineHeight: 1.2,
                        }}
                      >
                        {badge.type === 'rating' ? `${badge.brand} ${badge.rating}★` : badge.title}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: '0.75rem',
                          color: '#4D5852',
                          lineHeight: 1.25,
                        }}
                      >
                        {badge.subtext}
                      </Typography>
                    </Box>
                  </Box>
                </motion.div>
              ))}
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
