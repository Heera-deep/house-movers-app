import { Box, Button, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, Sparkles } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { BUSINESS } from '../data/business';

gsap.registerPlugin(ScrollTrigger);

export function Pricing() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.pricing-card',
        { y: 24, opacity: 1 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power2.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: '.pricing-grid',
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
    <Box
      id="pricing"
      ref={sectionRef}
      component="section"
      className="section-pad section-anchor"
      sx={{ backgroundColor: '#FFFFFF' }}
    >
      <Box className="container-shell">
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: { xs: 'flex-start', md: 'flex-end' },
            justifyContent: 'space-between',
            gap: 2.5,
            mb: { xs: 4, md: 5.5 },
          }}
        >
          <Box sx={{ maxWidth: 680 }}>
            <span className="eyebrow-pill">{BUSINESS.pricing.eyebrow}</span>
            <Typography
              component="h2"
              sx={{
                fontSize: { xs: '1.85rem', sm: '2.35rem', md: '2.75rem' },
                lineHeight: 1.12,
                color: '#111613',
                mb: 1.5,
              }}
            >
              {BUSINESS.pricing.headingPrefix}
              <Box component="span" className="accent-highlight-lightbg">
                {BUSINESS.pricing.headingHighlight}
              </Box>
            </Typography>
            <Typography sx={{ color: '#4D5852', fontSize: { xs: '1rem', md: '1.05rem' } }}>
              {BUSINESS.pricing.subtitle}
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1,
              px: 2.25,
              py: 1.25,
              borderRadius: '18px',
              backgroundColor: '#EBF7EF',
              border: '1px solid #B7E4C7',
              color: '#0B4B27',
              flexShrink: 0,
            }}
          >
            <Sparkles size={18} color="#00C44E" />
            <Box>
              <Typography
                sx={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: '0.95rem',
                  lineHeight: 1.15,
                }}
              >
                {BUSINESS.pricing.startingFrom}
              </Typography>
              <Typography sx={{ fontSize: '0.78rem', color: '#2C3530' }}>
                Free, no-obligation quote • 10% OFF Xmas Special
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Pricing Estimate Cards */}
        <Box
          className="pricing-grid"
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, minmax(0, 1fr))',
              lg: 'repeat(4, minmax(0, 1fr))',
            },
            gap: 2.5,
            mb: 4.5,
          }}
        >
          {BUSINESS.pricing.tiers.map((tier) => (
            <motion.div
              key={tier.id}
              className="pricing-card"
              whileHover={{ y: -6 }}
              transition={{ duration: 0.22 }}
              style={{
                borderRadius: '24px',
                padding: '26px 22px',
                backgroundColor: tier.popular ? '#083A1E' : '#F3F4F4',
                color: tier.popular ? '#FFFFFF' : '#111613',
                border: tier.popular ? '2px solid #00E05A' : '1px solid #E2E6E3',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '20px',
                position: 'relative',
                boxShadow: tier.popular
                  ? '0 22px 46px -18px rgba(8, 58, 30, 0.45)'
                  : '0 10px 24px -18px rgba(8, 58, 30, 0.12)',
              }}
            >
              <Box>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 1,
                    mb: 1.5,
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      fontSize: '0.82rem',
                      color: tier.popular ? '#00E05A' : '#0B4B27',
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                    }}
                  >
                    {tier.recommendedCrew}
                  </Typography>
                  {tier.popular && (
                    <Box
                      component="span"
                      sx={{
                        px: 1.25,
                        py: 0.35,
                        borderRadius: '999px',
                        backgroundColor: '#00E05A',
                        color: '#062C17',
                        fontSize: '0.72rem',
                        fontWeight: 800,
                      }}
                    >
                      Popular
                    </Box>
                  )}
                </Box>

                <Typography component="h3" sx={{ fontSize: '1.22rem', fontWeight: 800, mb: 0.75 }}>
                  {tier.homeSize}
                </Typography>

                <Typography
                  sx={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 800,
                    fontSize: '1.85rem',
                    lineHeight: 1.15,
                    color: tier.popular ? '#00E05A' : '#0B4B27',
                    mb: 0.5,
                  }}
                >
                  {tier.priceRange}
                </Typography>
                <Typography
                  sx={{
                    fontSize: '0.78rem',
                    color: tier.popular ? 'rgba(255,255,255,0.72)' : '#6F7C75',
                    mb: 1.75,
                  }}
                >
                  {tier.fromNote}
                </Typography>

                <Typography
                  sx={{
                    fontSize: '0.91rem',
                    color: tier.popular ? 'rgba(255,255,255,0.86)' : '#4D5852',
                    mb: 2,
                    lineHeight: 1.55,
                  }}
                >
                  {tier.summary}
                </Typography>

                <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'grid', gap: 1.1 }}>
                  {tier.features.map((feat) => (
                    <Box
                      key={feat}
                      component="li"
                      sx={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 1,
                        fontSize: '0.875rem',
                        color: tier.popular ? 'rgba(255,255,255,0.9)' : '#2C3530',
                      }}
                    >
                      <Check
                        size={17}
                        color={tier.popular ? '#00E05A' : '#00C44E'}
                        style={{ flexShrink: 0, marginTop: 3 }}
                      />
                      <span>{feat}</span>
                    </Box>
                  ))}
                </Box>
              </Box>

              <Button
                component="a"
                href="#contact"
                fullWidth
                variant="contained"
                endIcon={<ArrowUpRight size={17} />}
                sx={{
                  minHeight: 46,
                  backgroundColor: tier.popular ? '#00E05A' : '#0B4B27',
                  color: tier.popular ? '#062C17' : '#FFFFFF',
                  fontWeight: 800,
                  '&:hover': {
                    backgroundColor: tier.popular ? '#29ED78' : '#083A1E',
                  },
                }}
              >
                Get Fixed Quote
              </Button>
            </motion.div>
          ))}
        </Box>

        {/* How Pricing Works Block */}
        <Box
          sx={{
            borderRadius: '24px',
            backgroundColor: '#F3F4F4',
            border: '1px solid #E2E6E3',
            p: { xs: 2.5, sm: 3.5 },
          }}
        >
          <Typography
            component="h3"
            sx={{
              fontSize: { xs: '1.2rem', sm: '1.35rem' },
              fontWeight: 800,
              color: '#111613',
              mb: 2.5,
            }}
          >
            {BUSINESS.pricing.howPricingWorksTitle}
          </Typography>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' },
              gap: 2.5,
            }}
          >
            {BUSINESS.pricing.howPricingWorks.map((item) => (
              <Box key={item.step} sx={{ display: 'flex', gap: 1.75, alignItems: 'flex-start' }}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: '12px',
                    backgroundColor: '#0B4B27',
                    color: '#00E05A',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 800,
                    fontSize: '0.9rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {item.step}
                </Box>
                <Box>
                  <Typography sx={{ fontWeight: 800, fontSize: '1rem', color: '#111613', mb: 0.4 }}>
                    {item.title}
                  </Typography>
                  <Typography sx={{ fontSize: '0.9rem', color: '#4D5852', lineHeight: 1.55 }}>
                    {item.detail}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
