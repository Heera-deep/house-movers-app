import { Box, Button, Chip, Collapse, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ChevronDown, ChevronUp, MapPin, Phone } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ALL_VICTORIA_SUBURBS, AREAS_META, FEATURED_SUBURBS } from '../data/areas';
import { BUSINESS } from '../data/business';

gsap.registerPlugin(ScrollTrigger);

interface AreasProps {
  onSelectSuburb: (suburb: string) => void;
}

export function Areas({ onSelectSuburb }: AreasProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [showAllSuburbs, setShowAllSuburbs] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.suburb-card',
        { y: 20, opacity: 1 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.07,
          ease: 'power2.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: '.suburbs-grid',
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
      id="areas"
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
            mb: { xs: 4, md: 5 },
          }}
        >
          <Box sx={{ maxWidth: 640 }}>
            <span className="eyebrow-pill">{AREAS_META.eyebrow}</span>
            <Typography
              component="h2"
              sx={{
                fontSize: { xs: '1.85rem', sm: '2.35rem', md: '2.75rem' },
                lineHeight: 1.12,
                color: '#111613',
                mb: 1.25,
              }}
            >
              {AREAS_META.headingPrefix}
              <Box component="span" className="accent-highlight-lightbg">
                {AREAS_META.headingHighlight}
              </Box>
            </Typography>
            <Typography sx={{ color: '#4D5852', fontSize: { xs: '1rem', md: '1.0625rem' } }}>
              {AREAS_META.subtitle}
            </Typography>
          </Box>

          <Button
            variant="outlined"
            onClick={() => setShowAllSuburbs((prev) => !prev)}
            endIcon={showAllSuburbs ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            sx={{
              minHeight: 46,
              borderColor: '#0B4B27',
              color: '#0B4B27',
              fontWeight: 700,
              flexShrink: 0,
              '&:hover': { backgroundColor: '#EBF7EF', borderColor: '#083A1E' },
            }}
          >
            {showAllSuburbs ? 'Hide Full Suburb List' : 'View All Victoria Suburbs'}
          </Button>
        </Box>

        {/* Featured 6 Suburbs from Homepage */}
        <Box
          className="suburbs-grid"
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, minmax(0, 1fr))',
              lg: 'repeat(3, minmax(0, 1fr))',
            },
            gap: 2.25,
            mb: 3.5,
          }}
        >
          {FEATURED_SUBURBS.map((suburb) => (
            <motion.div
              key={suburb.id}
              className="suburb-card"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              style={{
                backgroundColor: '#F3F4F4',
                borderRadius: '22px',
                padding: '22px',
                border: '1px solid #E2E6E3',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '14px',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 1.5 }}>
                <Box>
                  <Typography
                    sx={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                      color: '#0B4B27',
                      mb: 0.4,
                    }}
                  >
                    {suburb.region}
                  </Typography>
                  <Typography component="h3" sx={{ fontSize: '1.25rem', fontWeight: 800, color: '#111613' }}>
                    {suburb.name}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    width: 42,
                    height: 42,
                    borderRadius: '14px',
                    backgroundColor: '#0B4B27',
                    color: '#00E05A',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <MapPin size={20} />
                </Box>
              </Box>

              <Typography sx={{ fontSize: '0.92rem', color: '#4D5852', lineHeight: 1.55 }}>
                {suburb.blurb}
              </Typography>

              <Button
                component="a"
                href="#contact"
                onClick={() => onSelectSuburb(suburb.name)}
                endIcon={<ArrowUpRight size={16} />}
                sx={{
                  alignSelf: 'flex-start',
                  px: 0,
                  minHeight: 40,
                  color: '#0B4B27',
                  fontWeight: 800,
                  '&:hover': { backgroundColor: 'transparent', color: '#00C44E' },
                }}
              >
                Quote for {suburb.name}
              </Button>
            </motion.div>
          ))}
        </Box>

        {/* Expandable Full Victoria Coverage */}
        <Collapse in={showAllSuburbs}>
          <Box
            sx={{
              mb: 3.5,
              p: { xs: 2.5, sm: 3.5 },
              borderRadius: '24px',
              backgroundColor: '#F8F9F9',
              border: '1px solid #E2E6E3',
              display: 'grid',
              gap: 3,
            }}
          >
            {ALL_VICTORIA_SUBURBS.map((group) => (
              <Box key={group.region}>
                <Typography
                  component="h3"
                  sx={{ fontSize: '1.05rem', fontWeight: 800, color: '#0B4B27', mb: 1.25 }}
                >
                  {group.region}
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {group.suburbs.map((name) => (
                    <Chip
                      key={name}
                      label={name}
                      component="a"
                      href="#contact"
                      clickable
                      onClick={() => onSelectSuburb(name)}
                      sx={{
                        backgroundColor: '#FFFFFF',
                        border: '1px solid #D8DFDA',
                        fontWeight: 600,
                        minHeight: 36,
                        '&:hover': {
                          backgroundColor: '#EBF7EF',
                          borderColor: '#0B4B27',
                        },
                      }}
                    />
                  ))}
                </Box>
              </Box>
            ))}
          </Box>
        </Collapse>

        {/* Full Victoria Coverage Banner */}
        <Box
          sx={{
            borderRadius: '24px',
            backgroundColor: '#083A1E',
            color: '#FFFFFF',
            p: { xs: 2.75, sm: 4 },
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: { xs: 'flex-start', md: 'center' },
            justifyContent: 'space-between',
            gap: 3,
          }}
        >
          <Box sx={{ maxWidth: 640 }}>
            <Box
              component="span"
              sx={{
                display: 'inline-block',
                px: 1.5,
                py: 0.45,
                mb: 1.25,
                borderRadius: '999px',
                backgroundColor: 'rgba(0, 224, 90, 0.16)',
                border: '1px solid rgba(0, 224, 90, 0.4)',
                color: '#8CFFBA',
                fontSize: '0.78rem',
                fontWeight: 700,
              }}
            >
              {AREAS_META.ctaBadge}
            </Box>
            <Typography component="h3" sx={{ fontSize: { xs: '1.35rem', sm: '1.65rem' }, fontWeight: 800, mb: 0.75 }}>
              {AREAS_META.ctaHeading}
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.84)', fontSize: '0.97rem' }}>
              {AREAS_META.ctaText}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, flexShrink: 0 }}>
            <Button
              component="a"
              href="#contact"
              variant="contained"
              endIcon={<ArrowUpRight size={18} />}
              sx={{
                minHeight: 48,
                px: 3,
                backgroundColor: '#00E05A',
                color: '#062C17',
                fontWeight: 800,
                '&:hover': { backgroundColor: '#29ED78' },
              }}
            >
              Get Free Quote
            </Button>

            <Button
              component="a"
              href={BUSINESS.phoneHref}
              variant="outlined"
              startIcon={<Phone size={18} />}
              sx={{
                minHeight: 48,
                px: 2.5,
                borderColor: 'rgba(255,255,255,0.35)',
                color: '#FFFFFF',
                '&:hover': { borderColor: '#00E05A', color: '#00E05A' },
              }}
            >
              {BUSINESS.phoneDisplay}
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
