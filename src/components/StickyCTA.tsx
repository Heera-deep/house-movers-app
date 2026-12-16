import { Box, Button } from '@mui/material';
import { ArrowUpRight, Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';

export function StickyCTA() {
  return (
    <Box
      component="nav"
      aria-label="Quick mobile actions"
      sx={{
        display: { xs: 'flex', md: 'none' },
        position: 'fixed',
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 60,
        px: 1.5,
        py: 1.15,
        gap: 1.15,
        backgroundColor: 'rgba(255, 255, 255, 0.96)',
        backdropFilter: 'blur(12px)',
        borderTop: '1px solid #DCE3DE',
        boxShadow: '0 -8px 24px rgba(8, 58, 30, 0.12)',
        paddingBottom: 'max(10px, env(safe-area-inset-bottom))',
      }}
    >
      <Button
        component="a"
        href={BUSINESS.phoneHref}
        fullWidth
        variant="contained"
        startIcon={<Phone size={17} />}
        sx={{
          minHeight: 46,
          px: 1.5,
          whiteSpace: 'nowrap',
          backgroundColor: '#0B4B27',
          color: '#FFFFFF',
          fontSize: { xs: '0.875rem', sm: '0.9375rem' },
          '&:hover': {
            backgroundColor: '#083A1E',
          },
        }}
      >
        Call Now
      </Button>

      <Button
        component="a"
        href="#contact"
        fullWidth
        variant="contained"
        endIcon={<ArrowUpRight size={17} />}
        sx={{
          minHeight: 46,
          px: 1.5,
          whiteSpace: 'nowrap',
          backgroundColor: '#00E05A',
          color: '#062C17',
          fontWeight: 800,
          fontSize: { xs: '0.875rem', sm: '0.9375rem' },
          '&:hover': {
            backgroundColor: '#00C44E',
          },
        }}
      >
        Get a Quote
      </Button>
    </Box>
  );
}
