import { Box, Typography } from '@mui/material';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckSquare, ClipboardList, Truck } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { BUSINESS, type ProcessStep } from '../data/business';
import { MEDIA } from '../data/media';

gsap.registerPlugin(ScrollTrigger);

function StepIcon({ iconKey, active }: { iconKey: ProcessStep['iconKey']; active: boolean }) {
  const color = active ? '#FFFFFF' : '#0B4B27';
  switch (iconKey) {
    case 'request':
      return <ClipboardList size={26} color={color} />;
    case 'confirm':
      return <CheckSquare size={26} color={color} />;
    case 'crew':
      return <Truck size={26} color={color} />;
  }
}

export function Process() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.process-step-card',
        { y: 22, opacity: 1 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.14,
          ease: 'power2.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: '.process-steps-row',
            start: 'top 86%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.process-arrow-path',
        { strokeDashoffset: 180 },
        {
          strokeDashoffset: 0,
          duration: 1.1,
          stagger: 0.25,
          ease: 'power2.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: '.process-steps-row',
            start: 'top 84%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.process-person-wrap',
        { x: 24, opacity: 1 },
        {
          x: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power2.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 84%',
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
      id="process"
      ref={sectionRef}
      component="section"
      className="section-pad"
      sx={{ backgroundColor: '#F3F4F4' }}
    >
      <Box className="container-shell">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '1.35fr 0.65fr' },
            gap: { xs: 4, lg: 4.5 },
            alignItems: 'center',
          }}
        >
          {/* Left: Heading + 3-Step Flow with Curved Animated Arrows */}
          <Box>
            <span className="eyebrow-pill">{BUSINESS.process.eyebrow}</span>
            <Typography
              component="h2"
              sx={{
                fontSize: { xs: '1.85rem', sm: '2.35rem', md: '2.7rem' },
                lineHeight: 1.12,
                color: '#111613',
                mb: 1.5,
              }}
            >
              {BUSINESS.process.headingPrefix}
              <Box component="span" className="accent-highlight-lightbg">
                {BUSINESS.process.headingHighlight}
              </Box>
              {BUSINESS.process.headingSuffix}
            </Typography>
            <Typography sx={{ color: '#4D5852', fontSize: '1.02rem', mb: { xs: 3.5, md: 4.5 } }}>
              {BUSINESS.process.subtitle}
            </Typography>

            <Box
              className="process-steps-row"
              sx={{
                position: 'relative',
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' },
                gap: { xs: 2.5, md: 3.75 },
              }}
            >
              {BUSINESS.process.steps.map((step, index) => {
                const isFirst = index === 0;
                return (
                  <Box
                    key={step.stepNumber}
                    className="process-step-card"
                    sx={{
                      position: 'relative',
                      zIndex: 10 - index,
                      backgroundColor: '#FFFFFF',
                      borderRadius: '22px',
                      p: 2.75,
                      border: '1px solid #E2E6E3',
                      boxShadow: '0 10px 26px -18px rgba(8, 58, 30, 0.16)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: { xs: 'flex-start', md: 'center' },
                      textAlign: { xs: 'left', md: 'center' },
                      gap: 1.5,
                    }}
                  >
                    {/* Step Icon Circle */}
                    <Box sx={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
                      <Box
                        sx={{
                          width: 68,
                          height: 68,
                          borderRadius: '50%',
                          backgroundColor: isFirst ? '#00C44E' : '#FFFFFF',
                          border: isFirst ? '4px solid #D7F9E4' : '2px solid #DCE3DE',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow: isFirst
                            ? '0 12px 24px -8px rgba(0, 196, 78, 0.45)'
                            : '0 6px 16px rgba(0,0,0,0.06)',
                        }}
                      >
                        <StepIcon iconKey={step.iconKey} active={isFirst} />
                      </Box>

                      <Box
                        sx={{
                          position: 'absolute',
                          top: -4,
                          right: -6,
                          width: 26,
                          height: 26,
                          borderRadius: '50%',
                          backgroundColor: '#083A1E',
                          color: '#00E05A',
                          fontFamily: 'var(--font-display)',
                          fontWeight: 800,
                          fontSize: '0.78rem',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {step.stepNumber}
                      </Box>
                    </Box>

                    {/* Animated Curved Arrow to Next Step (desktop only, always above cards) */}
                    {index < BUSINESS.process.steps.length - 1 && (
                      <Box
                        aria-hidden="true"
                        sx={{
                          display: { xs: 'none', md: 'flex' },
                          alignItems: 'center',
                          justifyContent: 'center',
                          position: 'absolute',
                          top: 40,
                          right: -46,
                          width: 62,
                          height: 32,
                          zIndex: 25,
                          pointerEvents: 'none',
                        }}
                      >
                        <svg width="62" height="32" viewBox="0 0 62 32" fill="none">
                          <path
                            className="process-arrow-path"
                            d="M4 20C18 4 42 4 56 18"
                            stroke="#0B4B27"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeDasharray="180"
                            strokeDashoffset="0"
                          />
                          <path
                            d="M49 11L57.5 18.5L48 21.5"
                            stroke="#00C44E"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </Box>
                    )}

                    <Typography
                      component="h3"
                      sx={{ fontSize: '1.15rem', fontWeight: 800, color: '#111613' }}
                    >
                      {step.title}
                    </Typography>
                    <Typography sx={{ fontSize: '0.92rem', color: '#4D5852', lineHeight: 1.6 }}>
                      {step.description}
                    </Typography>
                  </Box>
                );
              })}
            </Box>
          </Box>

          {/* Right: Friendly Mover Photo Card matching reference */}
          <Box
            className="process-person-wrap"
            sx={{
              position: 'relative',
              borderRadius: '28px',
              overflow: 'hidden',
              backgroundColor: '#0B4B27',
              aspectRatio: { xs: '4 / 3', lg: '4 / 4.8' },
              boxShadow: '0 24px 48px -18px rgba(8, 58, 30, 0.3)',
            }}
          >
            <img
              src={MEDIA.processMover.src}
              width={MEDIA.processMover.width}
              height={MEDIA.processMover.height}
              alt={MEDIA.processMover.alt}
              loading="lazy"
              decoding="async"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center top',
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                left: 16,
                right: 16,
                bottom: 16,
                borderRadius: '18px',
                backgroundColor: 'rgba(8, 58, 30, 0.9)',
                backdropFilter: 'blur(8px)',
                color: '#FFFFFF',
                px: 2,
                py: 1.5,
                border: '1px solid rgba(0, 224, 90, 0.35)',
              }}
            >
              <Typography
                sx={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: '0.92rem',
                  color: '#00E05A',
                }}
              >
                Background-Checked Local Crews
              </Typography>
              <Typography sx={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.86)' }}>
                Equipped trucks, protective blankets & punctual door-to-door service.
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
