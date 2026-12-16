import {
  AppBar,
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
  Typography,
} from '@mui/material';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BUSINESS } from '../data/business';
import { MEDIA } from '../data/media';

export function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('#top');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['top', 'about', 'services', 'areas', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.05 }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <Box component="header" sx={{ position: 'relative', zIndex: 50 }}>
      {/* Top Info Bar matching reference rounded forest-green header bar */}
      <Box
        sx={{
          backgroundColor: '#0B4B27',
          color: '#FFFFFF',
          borderBottom: '1px solid rgba(255,255,255,0.12)',
        }}
      >
        <Box
          className="container-shell"
          sx={{
            py: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 1.5,
            flexWrap: 'wrap',
            fontSize: { xs: '0.78rem', sm: '0.84rem' },
          }}
        >
          <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.85, color: 'rgba(255,255,255,0.92)' }}>
            <MapPin size={15} color="#00E05A" aria-hidden="true" />
            <span>{BUSINESS.address.display}</span>
          </Box>

          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: { xs: 1.5, sm: 2.5 },
              flexWrap: 'wrap',
            }}
          >
            <Box
              component="a"
              href={BUSINESS.emailHref}
              sx={{
                display: { xs: 'none', sm: 'inline-flex' },
                alignItems: 'center',
                gap: 0.75,
                color: 'rgba(255,255,255,0.92)',
                '&:hover': { color: '#00E05A' },
              }}
            >
              <Mail size={15} color="#00E05A" aria-hidden="true" />
              <span>{BUSINESS.email}</span>
            </Box>

            <Box
              component="a"
              href={BUSINESS.phoneHref}
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 0.75,
                fontWeight: 700,
                color: '#FFFFFF',
                '&:hover': { color: '#00E05A' },
              }}
            >
              <Phone size={15} color="#00E05A" aria-hidden="true" />
              <span>{BUSINESS.phoneDisplay}</span>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Sticky Floating Pill Navbar */}
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          top: 0,
          backgroundColor: 'transparent',
          py: scrolled ? 1 : 1.5,
          transition: 'padding 0.25s ease',
        }}
      >
        <Box className="container-shell">
          <motion.div
            animate={{
              scale: scrolled ? 0.992 : 1,
            }}
            transition={{ duration: 0.2 }}
          >
            <Toolbar
              disableGutters
              sx={{
                minHeight: { xs: 60, md: scrolled ? 64 : 72 },
                px: { xs: 1.75, sm: 2.5, md: 3 },
                borderRadius: '9999px',
                backgroundColor: scrolled ? 'rgba(8, 58, 30, 0.96)' : 'rgba(8, 58, 30, 0.9)',
                backdropFilter: 'blur(14px)',
                border: '1px solid rgba(255, 255, 255, 0.14)',
                boxShadow: scrolled
                  ? '0 14px 36px rgba(6, 44, 23, 0.28)'
                  : '0 8px 24px rgba(6, 44, 23, 0.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 2,
                transition: 'min-height 0.25s ease, background-color 0.25s ease',
              }}
            >
              {/* Brand Logo */}
              <Box
                component="a"
                href="#top"
                aria-label={`${BUSINESS.name} Home`}
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  minHeight: 44,
                  flexShrink: 0,
                }}
              >
                <img
                  src={MEDIA.logoLight.src}
                  width={MEDIA.logoLight.width}
                  height={MEDIA.logoLight.height}
                  alt={MEDIA.logoLight.alt}
                  style={{ height: 42, width: 'auto' }}
                />
              </Box>

              {/* Desktop Pill Navigation */}
              <Box
                component="nav"
                aria-label="Primary navigation"
                sx={{
                  display: { xs: 'none', lg: 'flex' },
                  alignItems: 'center',
                  gap: 0.5,
                  backgroundColor: 'rgba(255,255,255,0.08)',
                  p: 0.5,
                  borderRadius: '9999px',
                }}
              >
                {BUSINESS.navLinks.map((link) => {
                  const isActive = activeHref === link.href;
                  return (
                    <Box
                      key={link.href}
                      component="a"
                      href={link.href}
                      onClick={() => setActiveHref(link.href)}
                      sx={{
                        position: 'relative',
                        px: 2,
                        py: 1,
                        minHeight: 40,
                        display: 'inline-flex',
                        alignItems: 'center',
                        borderRadius: '9999px',
                        fontFamily: 'var(--font-display)',
                        fontSize: '0.875rem',
                        fontWeight: isActive ? 700 : 600,
                        color: isActive ? '#083A1E' : 'rgba(255,255,255,0.9)',
                        backgroundColor: isActive ? '#FFFFFF' : 'transparent',
                        transition: 'color 0.2s ease, background-color 0.2s ease',
                        '&:hover': {
                          color: isActive ? '#083A1E' : '#00E05A',
                        },
                      }}
                    >
                      {link.label}
                    </Box>
                  );
                })}
              </Box>

              {/* Desktop Quote CTA */}
              <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1.25 }}>
                <motion.div whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    component="a"
                    href="#contact"
                    variant="contained"
                    endIcon={<ArrowUpRight size={17} />}
                    sx={{
                      backgroundColor: '#00E05A',
                      color: '#062C17',
                      fontWeight: 800,
                      px: 2.75,
                      minHeight: 46,
                      boxShadow: '0 8px 20px rgba(0, 224, 90, 0.3)',
                      '&:hover': {
                        backgroundColor: '#29ED78',
                      },
                    }}
                  >
                    Get A Free Quote
                  </Button>
                </motion.div>
              </Box>

              {/* Mobile Actions: Quick Call + Drawer Toggle */}
              <Box sx={{ display: { xs: 'flex', lg: 'none' }, alignItems: 'center', gap: 0.75 }}>
                <IconButton
                  component="a"
                  href={BUSINESS.phoneHref}
                  aria-label={`Call ${BUSINESS.phoneDisplay}`}
                  sx={{
                    width: 44,
                    height: 44,
                    backgroundColor: '#00E05A',
                    color: '#062C17',
                    '&:hover': { backgroundColor: '#29ED78' },
                  }}
                >
                  <Phone size={20} />
                </IconButton>

                <IconButton
                  aria-label="Open navigation menu"
                  aria-expanded={drawerOpen}
                  onClick={() => setDrawerOpen(true)}
                  sx={{
                    width: 44,
                    height: 44,
                    color: '#FFFFFF',
                    border: '1px solid rgba(255,255,255,0.22)',
                  }}
                >
                  <Menu size={22} />
                </IconButton>
              </Box>
            </Toolbar>
          </motion.div>
        </Box>
      </AppBar>

      {/* Mobile MUI Navigation Drawer with Animated Menu Items */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: '84vw',
            maxWidth: 340,
            p: 2.5,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          },
        }}
      >
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2.5 }}>
            <img
              src={MEDIA.logoLight.src}
              width={MEDIA.logoLight.width}
              height={MEDIA.logoLight.height}
              alt={MEDIA.logoLight.alt}
              style={{ height: 40, width: 'auto' }}
            />
            <IconButton
              aria-label="Close navigation menu"
              onClick={() => setDrawerOpen(false)}
              sx={{ width: 44, height: 44, color: '#FFFFFF' }}
            >
              <X size={22} />
            </IconButton>
          </Box>

          <Divider sx={{ borderColor: 'rgba(255,255,255,0.14)', mb: 1.5 }} />

          <List component="nav" aria-label="Mobile navigation">
            {BUSINESS.navLinks.map((link, idx) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * idx, duration: 0.25 }}
              >
                <ListItemButton
                  component="a"
                  href={link.href}
                  onClick={() => {
                    setActiveHref(link.href);
                    setDrawerOpen(false);
                  }}
                  sx={{
                    borderRadius: '14px',
                    mb: 0.75,
                    minHeight: 48,
                    backgroundColor:
                      activeHref === link.href ? 'rgba(0, 224, 90, 0.16)' : 'transparent',
                    '&:hover': {
                      backgroundColor: 'rgba(255,255,255,0.08)',
                    },
                  }}
                >
                  <ListItemText
                    primary={link.label}
                    primaryTypographyProps={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: activeHref === link.href ? 700 : 600,
                      color: activeHref === link.href ? '#00E05A' : '#FFFFFF',
                    }}
                  />
                </ListItemButton>
              </motion.div>
            ))}
          </List>
        </Box>

        <Box sx={{ pt: 2, borderTop: '1px solid rgba(255,255,255,0.14)', display: 'grid', gap: 1.5 }}>
          <Box sx={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.82)', display: 'grid', gap: 0.75 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <MapPin size={16} color="#00E05A" />
              <span>{BUSINESS.address.display}</span>
            </Box>
            <Box
              component="a"
              href={BUSINESS.emailHref}
              sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#FFFFFF' }}
            >
              <Mail size={16} color="#00E05A" />
              <Typography component="span" sx={{ fontSize: '0.84rem', wordBreak: 'break-word' }}>
                {BUSINESS.email}
              </Typography>
            </Box>
          </Box>

          <Button
            component="a"
            href={BUSINESS.phoneHref}
            variant="outlined"
            startIcon={<Phone size={18} />}
            sx={{
              borderColor: 'rgba(255,255,255,0.35)',
              color: '#FFFFFF',
              minHeight: 48,
            }}
          >
            Call {BUSINESS.phoneDisplay}
          </Button>

          <Button
            component="a"
            href="#contact"
            onClick={() => setDrawerOpen(false)}
            variant="contained"
            endIcon={<ArrowUpRight size={18} />}
            sx={{
              backgroundColor: '#00E05A',
              color: '#062C17',
              fontWeight: 800,
              minHeight: 48,
            }}
          >
            Get A Free Quote
          </Button>
        </Box>
      </Drawer>
    </Box>
  );
}
