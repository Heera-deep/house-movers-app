import { Box, Button, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  Home,
  PackageCheck,
  Sofa,
  Warehouse,
} from 'lucide-react';
import { useEffect, useRef } from 'react';
import { SERVICES, SERVICES_META, type ServiceItem } from '../data/services';

gsap.registerPlugin(ScrollTrigger);

interface ServicesProps {
  onSelectService: (serviceName: string) => void;
}

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  switch (name) {
    case 'home':
      return <Home size={22} />;
    case 'building':
      return <Building2 size={22} />;
    case 'briefcase':
      return <Briefcase size={22} />;
    case 'sofa':
      return <Sofa size={22} />;
    case 'package':
      return <PackageCheck size={22} />;
    case 'warehouse':
      return <Warehouse size={22} />;
  }
}

export function Services({ onSelectService }: ServicesProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.service-reveal-head',
        { y: 20, opacity: 1 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 86%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.service-card-item',
        { y: 24, opacity: 1 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power2.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: '.services-grid',
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <Box
      id="services"
      ref={sectionRef}
      component="section"
      className="section-pad section-anchor"
      sx={{ backgroundColor: '#F3F4F4' }}
    >
      <Box className="container-shell">
        {/* Heading */}
        <Box
          className="service-reveal-head"
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: { xs: 'flex-start', md: 'flex-end' },
            justifyContent: 'space-between',
            gap: 2.5,
            mb: { xs: 4, md: 5.5 },
          }}
        >
          <Box sx={{ maxWidth: 660 }}>
            <span className="eyebrow-pill">{SERVICES_META.eyebrow}</span>
            <Typography
              component="h2"
              sx={{
                fontSize: { xs: '1.85rem', sm: '2.35rem', md: '2.75rem' },
                lineHeight: 1.12,
                color: '#111613',
                mb: 1.5,
              }}
            >
              {SERVICES_META.headingPrefix}
              <Box component="span" className="accent-highlight-lightbg">
                {SERVICES_META.headingHighlight}
              </Box>
            </Typography>
            <Typography sx={{ color: '#4D5852', fontSize: { xs: '1rem', md: '1.0625rem' } }}>
              {SERVICES_META.subtitle}
            </Typography>
          </Box>

          <Button
            component="a"
            href="#contact"
            variant="contained"
            endIcon={<ArrowUpRight size={18} />}
            sx={{
              backgroundColor: '#00E05A',
              color: '#062C17',
              fontWeight: 800,
              minHeight: 48,
              px: 3,
              flexShrink: 0,
              '&:hover': { backgroundColor: '#00C44E' },
            }}
          >
            Get A Free Quote
          </Button>
        </Box>

        {/* 6 Services Grid */}
        <Box
          className="services-grid"
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, minmax(0, 1fr))',
              lg: 'repeat(3, minmax(0, 1fr))',
            },
            gap: { xs: 2.5, md: 3 },
          }}
        >
          {SERVICES.map((service) => (
            <motion.article
              key={service.id}
              className="service-card-item"
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '24px',
                overflow: 'hidden',
                border: '1px solid #E2E6E3',
                boxShadow: '0 12px 30px -18px rgba(8, 58, 30, 0.16)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <Box
                sx={{
                  position: 'relative',
                  aspectRatio: '16 / 10',
                  overflow: 'hidden',
                  backgroundColor: '#0B4B27',
                }}
              >
                <img
                  src={service.image.src}
                  width={service.image.width}
                  height={service.image.height}
                  alt={service.image.alt}
                  loading="lazy"
                  decoding="async"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.45s ease',
                  }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    left: 16,
                    bottom: 14,
                    width: 46,
                    height: 46,
                    borderRadius: '14px',
                    backgroundColor: '#0B4B27',
                    color: '#00E05A',
                    border: '2px solid rgba(255,255,255,0.9)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 8px 20px rgba(0,0,0,0.22)',
                  }}
                >
                  <ServiceIcon name={service.iconName} />
                </Box>
              </Box>

              <Box
                sx={{
                  p: { xs: 2.5, md: 3 },
                  display: 'flex',
                  flexDirection: 'column',
                  flexGrow: 1,
                  justifyContent: 'space-between',
                  gap: 2,
                }}
              >
                <Box>
                  <Typography
                    component="h3"
                    sx={{
                      fontSize: '1.25rem',
                      fontWeight: 800,
                      color: '#111613',
                      mb: 1,
                    }}
                  >
                    {service.title}
                  </Typography>
                  <Typography sx={{ color: '#4D5852', fontSize: '0.9625rem', lineHeight: 1.62 }}>
                    {service.description}
                  </Typography>
                </Box>

                <Box sx={{ pt: 1, borderTop: '1px solid #EEF1EF' }}>
                  <Button
                    component="a"
                    href="#contact"
                    onClick={() => onSelectService(service.title)}
                    endIcon={<ArrowUpRight size={17} />}
                    sx={{
                      px: 0,
                      minHeight: 44,
                      color: '#0B4B27',
                      fontWeight: 800,
                      fontSize: '0.95rem',
                      '&:hover': {
                        backgroundColor: 'transparent',
                        color: '#00C44E',
                      },
                    }}
                  >
                    Get Quote
                  </Button>
                </Box>
              </Box>
            </motion.article>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
