import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { useEffect, useRef, useState } from 'react';
import { BUSINESS } from '../data/business';
import { MEDIA } from '../data/media';

interface LoaderProps {
  onComplete: () => void;
}

export function Loader({ onComplete }: LoaderProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const truckRef = useRef<HTMLDivElement | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
          onComplete();
        },
      });

      tl.fromTo(
        barRef.current,
        { scaleX: 0.08 },
        { scaleX: 1, duration: 0.62, ease: 'power2.inOut' }
      )
        .to(
          truckRef.current,
          { x: 18, duration: 0.62, ease: 'power2.inOut' },
          '<'
        )
        .to(overlayRef.current, {
          yPercent: -100,
          opacity: 0,
          duration: 0.42,
          ease: 'power3.inOut',
        });
    }, overlayRef);

    return () => ctx.revert();
  }, [onComplete]);

  if (done) return null;

  return (
    <Box
      ref={overlayRef}
      aria-label="Loading House Movers Melbourne"
      role="status"
      sx={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(155deg, #062C17 0%, #0B4B27 55%, #0F5B2E 100%)',
        color: '#FFFFFF',
        px: 3,
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
          width: '100%',
          maxWidth: 320,
        }}
      >
        <img
          src={MEDIA.logoLight.src}
          width={MEDIA.logoLight.width}
          height={MEDIA.logoLight.height}
          alt={MEDIA.logoLight.alt}
          style={{ width: 210, height: 'auto' }}
        />

        {/* Animated truck + boxes icon */}
        <Box
          ref={truckRef}
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            color: '#00E05A',
          }}
        >
          <svg width="56" height="34" viewBox="0 0 56 34" fill="none" aria-hidden="true">
            <rect x="2" y="12" width="8" height="8" rx="1.5" fill="#F5B400" />
            <rect x="6" y="5" width="7" height="7" rx="1.5" fill="#00E05A" />
            <rect x="14" y="6" width="24" height="19" rx="3" stroke="#FFFFFF" strokeWidth="2.4" />
            <path d="M38 11H46.5L52 16.5V25H38V11Z" stroke="#FFFFFF" strokeWidth="2.4" strokeLinejoin="round" />
            <circle cx="22" cy="27.5" r="3.5" fill="#00E05A" />
            <circle cx="45" cy="27.5" r="3.5" fill="#00E05A" />
          </svg>
        </Box>

        {/* Progress track */}
        <Box
          sx={{
            width: '100%',
            height: 6,
            borderRadius: '999px',
            backgroundColor: 'rgba(255,255,255,0.16)',
            overflow: 'hidden',
          }}
        >
          <Box
            ref={barRef}
            sx={{
              width: '100%',
              height: '100%',
              transformOrigin: 'left center',
              background: 'linear-gradient(90deg, #00E05A 0%, #29ED78 100%)',
              borderRadius: '999px',
            }}
          />
        </Box>

        <Typography
          sx={{
            fontSize: '0.8125rem',
            color: 'rgba(255,255,255,0.78)',
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            fontWeight: 600,
          }}
        >
          {BUSINESS.tagline}
        </Typography>
      </motion.div>
    </Box>
  );
}
