import { Box } from '@mui/material';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(pct);
      setVisible(scrollTop > 320);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const radius = 21;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 12 }}
          transition={{ duration: 0.22 }}
          style={{
            position: 'fixed',
            right: 18,
            bottom: 88,
            zIndex: 55,
          }}
          className="back-to-top-anchor"
        >
          <Box
            component="button"
            type="button"
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            sx={{
              position: 'relative',
              width: 52,
              height: 52,
              borderRadius: '50%',
              border: 'none',
              backgroundColor: '#083A1E',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 10px 26px rgba(6, 44, 23, 0.35)',
              transition: 'transform 0.2s ease, background-color 0.2s ease',
              '&:hover': {
                transform: 'translateY(-3px)',
                backgroundColor: '#0B4B27',
              },
              '@media (min-width: 900px)': {
                bottom: 'auto',
              },
            }}
          >
            <svg
              width="52"
              height="52"
              viewBox="0 0 52 52"
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                transform: 'rotate(-90deg)',
              }}
            >
              <circle
                cx="26"
                cy="26"
                r={radius}
                fill="none"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="3"
              />
              <circle
                cx="26"
                cy="26"
                r={radius}
                fill="none"
                stroke="#00E05A"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
              />
            </svg>
            <ArrowUp size={20} strokeWidth={2.4} />
          </Box>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
