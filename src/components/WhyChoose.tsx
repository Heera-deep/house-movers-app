import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';
import { BUSINESS } from '../data/business';
import { REVIEWS_META } from '../data/reviews';
import { AnimatedWhyIcon } from './AnimatedIcons';

gsap.registerPlugin(ScrollTrigger);

export function WhyChoose() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.why-card',
        { y: 24, opacity: 1 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.06,
          ease: 'power2.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: '.why-grid',
            start: 'top 86%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.diff-pillar',
        { y: 20, opacity: 1 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: '.diff-pillars',
            start: 'top 86%',
            once: true,
          },
        }
      );

      // Animated counters on all devices
      document.querySelectorAll<HTMLElement>('.stat-counter').forEach((el) => {
        const target = Number(el.dataset.target || '0');
        const decimals = Number(el.dataset.decimals || '0');
        const suffix = el.dataset.suffix || '';
        const counter = { val: 0 };

        gsap.to(counter, {
          val: target,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${counter.val.toFixed(decimals)}${suffix}`;
          },
        });
      });
    }, sectionRef);

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 250);
    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, []);

  return (
    <Box
      id="why-us"
      ref={sectionRef}
      component="section"
      className="section-pad"
      sx={{ backgroundColor: '#F3F4F4' }}
    >
      <Box className="container-shell">
        {/* Heading + Live Trust Counters */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', lg: 'row' },
            alignItems: { xs: 'flex-start', lg: 'flex-end' },
            justifyContent: 'space-between',
            gap: 3,
            mb: { xs: 4, md: 5.5 },
          }}
        >
          <Box sx={{ maxWidth: 620 }}>
            <span className="eyebrow-pill">{BUSINESS.whyChoose.eyebrow}</span>
            <Typography
              component="h2"
              sx={{
                fontSize: { xs: '1.85rem', sm: '2.35rem', md: '2.75rem' },
                lineHeight: 1.12,
                color: '#111613',
                mb: 1.25,
              }}
            >
              {BUSINESS.whyChoose.headingPrefix}
              <Box component="span" className="accent-highlight-lightbg">
                {BUSINESS.whyChoose.headingHighlight}
              </Box>
            </Typography>
            <Typography sx={{ color: '#4D5852', fontSize: { xs: '1rem', md: '1.0625rem' } }}>
              {BUSINESS.whyChoose.subtitle}
            </Typography>
          </Box>

          {/* Compact Trust Stats */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: { xs: 1.25, sm: 2 },
              width: { xs: '100%', lg: 'auto' },
            }}
          >
            {[
              { target: REVIEWS_META.ratingValue, decimals: 1, suffix: '★', label: 'Client Rating' },
              { target: REVIEWS_META.reviewCount, decimals: 0, suffix: '+', label: 'Verified Reviews' },
              { target: 7, decimals: 0, suffix: ' Days', label: 'Melbourne Service' },
            ].map((stat) => (
              <Box
                key={stat.label}
                sx={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '18px',
                  px: { xs: 1.5, sm: 2.5 },
                  py: 1.75,
                  border: '1px solid #E2E6E3',
                  textAlign: 'center',
                }}
              >
                <Typography
                  className="stat-counter"
                  data-target={stat.target}
                  data-decimals={stat.decimals}
                  data-suffix={stat.suffix}
                  sx={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 800,
                    fontSize: { xs: '1.25rem', sm: '1.55rem' },
                    color: '#0B4B27',
                    lineHeight: 1.15,
                  }}
                >
                  {stat.target.toFixed(stat.decimals)}
                  {stat.suffix}
                </Typography>
                <Typography sx={{ fontSize: '0.78rem', color: '#4D5852', fontWeight: 600 }}>
                  {stat.label}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        {/* 9 Why Choose Us Cards with Animated SVG Icons */}
        <Box
          className="why-grid"
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, minmax(0, 1fr))',
              lg: 'repeat(3, minmax(0, 1fr))',
            },
            gap: { xs: 2, md: 2.5 },
            mb: { xs: 5, md: 7 },
          }}
        >
          {BUSINESS.whyChoose.items.map((item) => (
            <motion.div
              key={item.id}
              className="why-card"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.2 }}
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '22px',
                padding: '24px',
                border: '1px solid #E2E6E3',
                boxShadow: '0 10px 26px -18px rgba(8, 58, 30, 0.14)',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
              }}
            >
              <Box
                sx={{
                  width: 58,
                  height: 58,
                  borderRadius: '16px',
                  backgroundColor: '#0B4B27',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <AnimatedWhyIcon iconKey={item.iconKey} />
              </Box>

              <Box>
                <Typography
                  component="h3"
                  sx={{
                    fontSize: '1.15rem',
                    fontWeight: 800,
                    color: '#111613',
                    mb: 0.75,
                  }}
                >
                  {item.title}
                </Typography>
                <Typography sx={{ color: '#4D5852', fontSize: '0.94rem', lineHeight: 1.6 }}>
                  {item.description}
                </Typography>
              </Box>
            </motion.div>
          ))}
        </Box>

        {/* What Makes Us Different Dark Forest Green Feature Band */}
        <Box
          sx={{
            borderRadius: { xs: '24px', md: '28px' },
            background: 'linear-gradient(135deg, #062C17 0%, #0B4B27 65%, #0F5B2E 100%)',
            color: '#FFFFFF',
            p: { xs: 3, sm: 4.5, md: 5.5 },
            boxShadow: '0 22px 50px -20px rgba(6, 44, 23, 0.45)',
          }}
        >
          <Box sx={{ maxWidth: 680, mb: 4 }}>
            <Typography
              component="h2"
              sx={{
                fontSize: { xs: '1.65rem', sm: '2.1rem' },
                fontWeight: 800,
                color: '#FFFFFF',
                mb: 1,
              }}
            >
              {BUSINESS.whyChoose.differentiatorsTitle}
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.82)', fontSize: '1rem' }}>
              {BUSINESS.whyChoose.differentiatorsSubtitle}
            </Typography>
          </Box>

          <Box
            className="diff-pillars"
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' },
              gap: 2.5,
            }}
          >
            {BUSINESS.whyChoose.differentiators.map((diff) => (
              <Box
                key={diff.badge}
                className="diff-pillar"
                sx={{
                  backgroundColor: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.16)',
                  borderRadius: '20px',
                  p: { xs: 2.5, md: 3 },
                }}
              >
                <Box
                  component="span"
                  sx={{
                    display: 'inline-block',
                    px: 1.5,
                    py: 0.5,
                    mb: 1.5,
                    borderRadius: '999px',
                    backgroundColor: '#00E05A',
                    color: '#062C17',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 800,
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                  }}
                >
                  {diff.badge}
                </Box>

                <Typography
                  component="h3"
                  sx={{ fontSize: '1.2rem', fontWeight: 800, color: '#FFFFFF', mb: 1 }}
                >
                  {diff.title}
                </Typography>
                <Typography sx={{ color: 'rgba(255,255,255,0.82)', fontSize: '0.94rem', lineHeight: 1.62 }}>
                  {diff.description}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
