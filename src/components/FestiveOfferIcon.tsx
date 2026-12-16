import { motion } from 'framer-motion';

interface FestiveOfferIconProps {
  size?: number;
}

/**
 * Detailed vector gift-box illustration with ribbon, bow, and animated sparkle
 * for Christmas & New Year promotional badges.
 */
export function FestiveOfferIcon({ size = 22 }: FestiveOfferIconProps) {
  return (
    <motion.span
      aria-hidden="true"
      animate={{ y: [0, -1.8, 0], rotate: [-2.5, 2.5, -2.5] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        width: size,
        height: size,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="giftBoxBody" x1="5" y1="13" x2="27" y2="29" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EF4444" />
            <stop offset="100%" stopColor="#991B1B" />
          </linearGradient>
          <linearGradient id="giftBoxLid" x1="4" y1="9" x2="28" y2="15" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F87171" />
            <stop offset="100%" stopColor="#DC2626" />
          </linearGradient>
          <linearGradient id="giftRibbon" x1="12" y1="3" x2="20" y2="29" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
        </defs>

        {/* Box base */}
        <rect x="5" y="13.5" width="22" height="15" rx="3" fill="url(#giftBoxBody)" />
        {/* Lid shadow */}
        <rect x="5" y="13.5" width="22" height="2.4" fill="rgba(0,0,0,0.2)" />
        {/* Box lid */}
        <rect x="3.5" y="9.5" width="25" height="5" rx="2" fill="url(#giftBoxLid)" />
        {/* Glossy lid highlight */}
        <line
          x1="6"
          y1="11"
          x2="25"
          y2="11"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Vertical gold ribbon */}
        <rect x="13.5" y="9.5" width="5" height="19" rx="0.8" fill="url(#giftRibbon)" />
        {/* Horizontal subtle ribbon band */}
        <rect x="5" y="19.5" width="22" height="3.2" fill="url(#giftRibbon)" opacity="0.92" />

        {/* Left & right satin bow loops */}
        <path
          d="M16 9.5C13.8 5.2 9.2 4.2 8.2 6.8C7.4 9 11.4 10.2 16 9.5Z"
          fill="url(#giftRibbon)"
        />
        <path
          d="M16 9.5C18.2 5.2 22.8 4.2 23.8 6.8C24.6 9 20.6 10.2 16 9.5Z"
          fill="url(#giftRibbon)"
        />
        <circle cx="16" cy="9.2" r="2.1" fill="#FDE68A" stroke="#B45309" strokeWidth="0.8" />

        {/* Animated festive sparkle */}
        <motion.path
          d="M27 2.5L27.7 4.4L29.6 5.1L27.7 5.8L27 7.7L26.3 5.8L24.4 5.1L26.3 4.4L27 2.5Z"
          fill="#FEF08A"
          animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.65, 1, 0.65] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '27px 5.1px' }}
        />
      </svg>
    </motion.span>
  );
}
