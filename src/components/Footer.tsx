import { Box, Divider, IconButton, Typography } from '@mui/material';
import { Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { MEDIA } from '../data/media';
import { SERVICES } from '../data/services';

export function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#083A1E',
        color: '#FFFFFF',
        pt: { xs: 6, md: 8 },
        pb: { xs: 10, md: 6 },
        borderTop: '4px solid #00E05A',
      }}
    >
      <Box className="container-shell">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: '1fr 1.15fr',
              lg: '1.02fr 0.72fr 0.88fr 1.38fr',
            },
            gap: { xs: 4, md: 4 },
            mb: 5,
          }}
        >
          {/* Brand Column */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box component="a" href="#top" sx={{ display: 'inline-flex', width: 'fit-content' }}>
              <img
                src={MEDIA.logoLight.src}
                width={MEDIA.logoLight.width}
                height={MEDIA.logoLight.height}
                alt={MEDIA.logoLight.alt}
                loading="lazy"
                style={{ height: 54, width: 'auto' }}
              />
            </Box>

            <Typography sx={{ fontWeight: 700, color: '#00E05A', fontSize: '1rem' }}>
              {BUSINESS.tagline}
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.94rem', lineHeight: 1.65 }}>
              {BUSINESS.subTagline}
            </Typography>

            <Box sx={{ display: 'flex', gap: 1, pt: 0.5 }}>
              <IconButton
                component="a"
                href={BUSINESS.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="House Movers Melbourne on Facebook"
                sx={{
                  width: 44,
                  height: 44,
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  color: '#FFFFFF',
                  '&:hover': { backgroundColor: '#00E05A', color: '#062C17' },
                }}
              >
                <Facebook size={19} />
              </IconButton>

              <IconButton
                component="a"
                href={BUSINESS.social.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="House Movers Melbourne on X"
                sx={{
                  width: 44,
                  height: 44,
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  color: '#FFFFFF',
                  '&:hover': { backgroundColor: '#00E05A', color: '#062C17' },
                }}
              >
                <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 22.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </IconButton>

              <IconButton
                component="a"
                href={BUSINESS.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="House Movers Melbourne on Instagram"
                sx={{
                  width: 44,
                  height: 44,
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  color: '#FFFFFF',
                  '&:hover': { backgroundColor: '#00E05A', color: '#062C17' },
                }}
              >
                <Instagram size={19} />
              </IconButton>
            </Box>
          </Box>

          {/* Quick Links */}
          <Box>
            <Typography
              component="h3"
              sx={{
                fontSize: '0.88rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color: '#00E05A',
                mb: 2,
              }}
            >
              Quick Links
            </Typography>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'grid', gap: 1.25 }}>
              {[
                { label: 'About Us', href: '#about' },
                { label: 'Why Choose Us', href: '#why-us' },
                { label: 'Transparent Pricing', href: '#pricing' },
                { label: 'Customer Reviews', href: '#reviews' },
                { label: 'Suburbs We Serve', href: '#areas' },
                { label: 'FAQs', href: '#faq' },
                { label: 'Get a Free Quote', href: '#contact' },
              ].map((link) => (
                <li key={link.label}>
                  <Box
                    component="a"
                    href={link.href}
                    sx={{
                      color: 'rgba(255,255,255,0.84)',
                      fontSize: '0.94rem',
                      fontWeight: 600,
                      display: 'inline-block',
                      py: 0.25,
                      '&:hover': { color: '#00E05A' },
                    }}
                  >
                    {link.label}
                  </Box>
                </li>
              ))}
            </Box>
          </Box>

          {/* Exact Services */}
          <Box>
            <Typography
              component="h3"
              sx={{
                fontSize: '0.88rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color: '#00E05A',
                mb: 2,
              }}
            >
              Our Services
            </Typography>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'grid', gap: 1.25 }}>
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Box
                    component="a"
                    href="#services"
                    sx={{
                      color: 'rgba(255,255,255,0.84)',
                      fontSize: '0.94rem',
                      fontWeight: 600,
                      display: 'inline-block',
                      py: 0.25,
                      '&:hover': { color: '#00E05A' },
                    }}
                  >
                    {service.title}
                  </Box>
                </li>
              ))}
            </Box>
          </Box>

          {/* Contact */}
          <Box sx={{ minWidth: 0 }}>
            <Typography
              component="h3"
              sx={{
                fontSize: '0.88rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color: '#00E05A',
                mb: 2,
              }}
            >
              Contact Melbourne Team
            </Typography>

            <Box
              sx={{
                display: 'grid',
                gap: 1.75,
                fontSize: '0.92rem',
                color: 'rgba(255,255,255,0.88)',
                alignItems: 'start',
              }}
            >
              <Box
                component="a"
                href={BUSINESS.phoneHref}
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1.25,
                  fontWeight: 700,
                  color: '#FFFFFF',
                  whiteSpace: 'nowrap',
                  minHeight: 32,
                  '&:hover': { color: '#00E05A' },
                }}
              >
                <Phone size={18} color="#00E05A" style={{ flexShrink: 0 }} />
                <span>{BUSINESS.phoneDisplay}</span>
              </Box>

              <Box
                component="a"
                href={BUSINESS.emailHref}
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1.25,
                  minHeight: 32,
                  fontSize: { xs: '0.8125rem', sm: '0.875rem', lg: '0.9rem' },
                  whiteSpace: 'nowrap',
                  '@media (max-width: 340px)': {
                    whiteSpace: 'normal',
                    overflowWrap: 'anywhere',
                  },
                  '&:hover': { color: '#00E05A' },
                }}
              >
                <Mail size={17} color="#00E05A" style={{ flexShrink: 0 }} />
                <span>{BUSINESS.email}</span>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                <MapPin size={18} color="#00E05A" style={{ flexShrink: 0 }} />
                <span>{BUSINESS.address.display}</span>
              </Box>

              <Box
                sx={{
                  fontSize: '0.85rem',
                  color: 'rgba(255,255,255,0.74)',
                  lineHeight: 1.6,
                  pl: '30px',
                }}
              >
                <div>{BUSINESS.hours.weekdays}</div>
                <div>{BUSINESS.hours.weekends}</div>
              </Box>
            </Box>
          </Box>
        </Box>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.14)', mb: 3 }} />

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: { xs: 'flex-start', sm: 'center' },
            justifyContent: 'space-between',
            gap: 1.5,
            fontSize: '0.85rem',
            color: 'rgba(255,255,255,0.72)',
          }}
        >
          <Typography component="p" sx={{ fontSize: 'inherit' }}>
            © 2026 {BUSINESS.name}. All rights reserved.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2.5 }}>
            <Box
              component="a"
              href={`${BUSINESS.siteUrl}/terms-and-conditions`}
              target="_blank"
              rel="noopener noreferrer"
              sx={{ '&:hover': { color: '#00E05A' } }}
            >
              Terms and Conditions
            </Box>
            <Box component="a" href="#contact" sx={{ '&:hover': { color: '#00E05A' } }}>
              Request Free Quote
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
