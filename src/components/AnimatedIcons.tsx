import { motion } from 'framer-motion';
import type { WhyChooseItem } from '../data/business';

interface AnimatedIconProps {
  iconKey: WhyChooseItem['iconKey'];
}

export function AnimatedWhyIcon({ iconKey }: AnimatedIconProps) {
  switch (iconKey) {
    case 'truck':
      return (
        <motion.svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
        >
          <motion.g
            animate={{ x: [-1.5, 2, -1.5], y: [0, -0.8, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <rect x="3" y="9" width="16" height="12" rx="2.5" stroke="currentColor" strokeWidth="2.2" />
            <path d="M19 13H24.2L28 16.8V21H19V13Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
            <circle cx="9.5" cy="23.5" r="2.3" fill="currentColor" />
            <circle cx="23.5" cy="23.5" r="2.3" fill="currentColor" />
          </motion.g>
          <motion.line
            x1="2"
            y1="27"
            x2="30"
            y2="27"
            stroke="#00E05A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="4 4"
            animate={{ strokeDashoffset: [0, -16] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
          />
        </motion.svg>
      );

    case 'care':
      return (
        <motion.svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <motion.path
            d="M16 4L26 8.2V15.5C26 21.8 21.7 26.8 16 28.5C10.3 26.8 6 21.8 6 15.5V8.2L16 4Z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '16px 16px' }}
          />
          <motion.path
            d="M11.8 16.2L14.7 19.1L20.5 13.3"
            stroke="#00E05A"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0.6 }}
            animate={{ pathLength: [0.6, 1, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 1.2 }}
          />
        </motion.svg>
      );

    case 'clock':
      return (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="2.2" />
          <line x1="16" y1="16" x2="16" y2="10.5" stroke="#00E05A" strokeWidth="2.4" strokeLinecap="round" />
          <motion.line
            x1="16"
            y1="16"
            x2="21.5"
            y2="16"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '16px 16px' }}
          />
          <circle cx="16" cy="16" r="1.6" fill="currentColor" />
        </svg>
      );

    case 'custom':
      return (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <line x1="5" y1="10" x2="27" y2="10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="5" y1="16" x2="27" y2="16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="5" y1="22" x2="27" y2="22" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <motion.circle
            cx="11"
            cy="10"
            r="3"
            fill="#00E05A"
            stroke="currentColor"
            strokeWidth="2"
            animate={{ x: [0, 10, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.circle
            cx="21"
            cy="16"
            r="3"
            fill="#FFFFFF"
            stroke="currentColor"
            strokeWidth="2"
            animate={{ x: [0, -9, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.circle
            cx="14"
            cy="22"
            r="3"
            fill="#00E05A"
            stroke="currentColor"
            strokeWidth="2"
            animate={{ x: [0, 8, 0] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>
      );

    case 'pricing':
    case 'rates':
      return (
        <motion.svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          animate={{ rotate: [-4, 4, -4] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '8px 8px' }}
        >
          <path
            d="M5 14.5V6.5C5 5.67 5.67 5 6.5 5H14.5L26.5 17C27.28 17.78 27.28 19.05 26.5 19.83L19.83 26.5C19.05 27.28 17.78 27.28 17 26.5L5 14.5Z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="10.5" cy="10.5" r="2" fill="#00E05A" />
          <path d="M14.5 18.5L18.5 14.5" stroke="#00E05A" strokeWidth="2.2" strokeLinecap="round" />
        </motion.svg>
      );

    case 'satisfaction':
      return (
        <motion.svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          animate={{ scale: [1, 1.09, 1], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '16px 16px' }}
        >
          <path
            d="M16 4.5L19.4 11.4L27 12.5L21.5 17.9L22.8 25.5L16 21.9L9.2 25.5L10.5 17.9L5 12.5L12.6 11.4L16 4.5Z"
            fill="rgba(0, 224, 90, 0.2)"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </motion.svg>
      );

    case 'booking':
      return (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="5" y="6" width="22" height="20" rx="4" stroke="currentColor" strokeWidth="2.2" />
          <line x1="5" y1="12" x2="27" y2="12" stroke="currentColor" strokeWidth="2.2" />
          <line x1="11" y1="4" x2="11" y2="8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="21" y1="4" x2="21" y2="8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <motion.path
            d="M11.5 18.8L14.5 21.8L20.5 15.8"
            stroke="#00E05A"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={{ scale: [0.92, 1.08, 0.92] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '16px 18px' }}
          />
        </svg>
      );

    case 'melbourne':
      return (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <motion.circle
            cx="16"
            cy="13"
            r="9"
            stroke="#00E05A"
            strokeWidth="1.5"
            animate={{ scale: [0.75, 1.25], opacity: [0.85, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
            style={{ transformOrigin: '16px 13px' }}
          />
          <motion.path
            d="M16 27C16 27 24 19.6 24 13C24 8.58 20.42 5 16 5C11.58 5 8 8.58 8 13C8 19.6 16 27 16 27Z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <circle cx="16" cy="13" r="3" fill="#00E05A" />
        </svg>
      );
  }
}
