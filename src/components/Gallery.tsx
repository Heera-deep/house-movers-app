import { Box, Dialog, IconButton, Typography } from '@mui/material';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { MEDIA, type MediaAsset } from '../data/media';

gsap.registerPlugin(ScrollTrigger);

interface GalleryItem {
  id: string;
  asset: MediaAsset;
  caption: string;
  tag: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'truck',
    asset: MEDIA.truckMelbourne,
    caption: 'Equipped removal truck loading in leafy suburban Melbourne',
    tag: 'Fleet & Loading',
  },
  {
    id: 'packing-room',
    asset: MEDIA.galleryPacking,
    caption: 'Careful box packing and fragile wrapping in an inner Melbourne terrace',
    tag: 'Packing Care',
  },
  {
    id: 'crew-sofa',
    asset: MEDIA.crewSofa,
    caption: 'Two-person crew moving a sofa safely across timber floors',
    tag: 'Furniture Handling',
  },
  {
    id: 'house-carry',
    asset: MEDIA.serviceHouse,
    caption: 'Door-to-door residential relocation across Greater Melbourne',
    tag: 'House Removals',
  },
  {
    id: 'glassware',
    asset: MEDIA.servicePackers,
    caption: 'Delicate kitchenware & glassware wrapped with protective paper',
    tag: 'Fragile Items',
  },
  {
    id: 'apartment-view',
    asset: MEDIA.livingRoomBoxes,
    caption: 'Organized labeled boxes ready for Melbourne apartment settlement',
    tag: 'Apartment Moves',
  },
  {
    id: 'office-move',
    asset: MEDIA.serviceOffice,
    caption: 'Commercial desks, IT stations, and labeled office relocation boxes',
    tag: 'Office Removals',
  },
  {
    id: 'family-move',
    asset: MEDIA.familyBoxes,
    caption: 'Settled in on moving day with neatly stacked household boxes',
    tag: 'Happy Families',
  },
];

export function Gallery() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gallery-tile',
        { y: 18, scale: 0.97, opacity: 1 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.5,
          stagger: 0.05,
          ease: 'power2.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: '.gallery-bento',
            start: 'top 90%',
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

  const handlePrev = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
  };

  const handleNext = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length);
  };

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <Box
      id="gallery"
      ref={sectionRef}
      component="section"
      className="section-pad"
      sx={{ backgroundColor: '#FFFFFF' }}
    >
      <Box className="container-shell">
        <Box sx={{ textAlign: 'center', maxWidth: 640, mx: 'auto', mb: { xs: 4, md: 5.5 } }}>
          <span className="eyebrow-pill">Our Gallery</span>
          <Typography
            component="h2"
            sx={{
              fontSize: { xs: '1.85rem', sm: '2.35rem', md: '2.75rem' },
              lineHeight: 1.12,
              color: '#111613',
              mb: 1.25,
            }}
          >
            See Our Team at{' '}
            <Box component="span" className="accent-highlight-lightbg">
              Work
            </Box>
          </Typography>
          <Typography sx={{ color: '#4D5852', fontSize: { xs: '1rem', md: '1.05rem' } }}>
            Real Melbourne residential, apartment, packing, and commercial relocations handled by
            our local crews. Tap any photo to enlarge.
          </Typography>
        </Box>

        {/* Full-bleed Bento Grid with zero empty cells across mobile, tablet, and desktop */}
        <Box
          className="gallery-bento"
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(2, minmax(0, 1fr))',
              sm: 'repeat(6, minmax(0, 1fr))',
              lg: 'repeat(12, minmax(0, 1fr))',
            },
            gridAutoFlow: 'dense',
            gridAutoRows: { xs: '165px', sm: '205px', lg: '220px' },
            gap: { xs: 1.5, sm: 2, lg: 2.25 },
          }}
        >
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              className="gallery-tile"
              onClick={() => setActiveIndex(idx)}
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.99 }}
              aria-label={`Open gallery image: ${item.caption}`}
              style={{
                position: 'relative',
                border: 'none',
                padding: 0,
                borderRadius: '22px',
                overflow: 'hidden',
                cursor: 'pointer',
                backgroundColor: '#0B4B27',
                opacity: 1,
              }}
            >
              <Box
                sx={{
                  position: 'relative',
                  width: '100%',
                  height: '100%',
                  '&:hover .gallery-overlay': { opacity: 1 },
                  '&:hover img': { transform: 'scale(1.05)' },
                }}
              >
                <img
                  src={item.asset.src}
                  width={item.asset.width}
                  height={item.asset.height}
                  alt={item.asset.alt}
                  loading="lazy"
                  decoding="async"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.4s ease',
                  }}
                />
                <Box
                  className="gallery-overlay"
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(180deg, rgba(6,44,23,0.12) 20%, rgba(6,44,23,0.82) 100%)',
                    opacity: { xs: 0.88, lg: 0 },
                    transition: 'opacity 0.25s ease',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    p: 1.75,
                    textAlign: 'left',
                    color: '#FFFFFF',
                  }}
                >
                  <Box
                    sx={{
                      alignSelf: 'flex-end',
                      width: 34,
                      height: 34,
                      borderRadius: '50%',
                      backgroundColor: 'rgba(255,255,255,0.2)',
                      backdropFilter: 'blur(6px)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Expand size={16} color="#FFFFFF" />
                  </Box>
                  <Box>
                    <Typography
                      sx={{
                        fontSize: '0.7rem',
                        fontWeight: 800,
                        textTransform: 'uppercase',
                        letterSpacing: '0.04em',
                        color: '#00E05A',
                      }}
                    >
                      {item.tag}
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: 'var(--font-display)',
                        fontSize: { xs: '0.78rem', sm: '0.88rem' },
                        fontWeight: 700,
                        lineHeight: 1.25,
                      }}
                    >
                      {item.caption}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </motion.button>
          ))}
        </Box>

        {/* Breakpoint-exact bento placement rules (no inline override conflicts) */}
        <style>{`
          @media (min-width: 600px) and (max-width: 1199px) {
            .gallery-bento > :nth-child(1) { grid-column: span 4; grid-row: span 2; }
            .gallery-bento > :nth-child(2) { grid-column: span 2; grid-row: span 1; }
            .gallery-bento > :nth-child(3) { grid-column: span 2; grid-row: span 1; }
            .gallery-bento > :nth-child(4) { grid-column: span 2; grid-row: span 1; }
            .gallery-bento > :nth-child(5) { grid-column: span 2; grid-row: span 1; }
            .gallery-bento > :nth-child(6) { grid-column: span 2; grid-row: span 1; }
            .gallery-bento > :nth-child(7) { grid-column: span 3; grid-row: span 1; }
            .gallery-bento > :nth-child(8) { grid-column: span 3; grid-row: span 1; }
          }
          @media (min-width: 1200px) {
            .gallery-bento > :nth-child(1) { grid-column: span 6; grid-row: span 2; }
            .gallery-bento > :nth-child(2) { grid-column: span 3; grid-row: span 1; }
            .gallery-bento > :nth-child(3) { grid-column: span 3; grid-row: span 1; }
            .gallery-bento > :nth-child(4) { grid-column: span 3; grid-row: span 1; }
            .gallery-bento > :nth-child(5) { grid-column: span 3; grid-row: span 1; }
            .gallery-bento > :nth-child(6) { grid-column: span 4; grid-row: span 1; }
            .gallery-bento > :nth-child(7) { grid-column: span 4; grid-row: span 1; }
            .gallery-bento > :nth-child(8) { grid-column: span 4; grid-row: span 1; }
          }
        `}</style>
      </Box>

      {/* Framer Motion + MUI Dialog Lightbox */}
      <Dialog
        open={activeIndex !== null}
        onClose={() => setActiveIndex(null)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: '24px',
            backgroundColor: '#062C17',
            color: '#FFFFFF',
            overflow: 'hidden',
            m: 2,
          },
        }}
      >
        <AnimatePresence mode="wait">
          {activeItem && (
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.22 }}
            >
              <Box sx={{ position: 'relative' }}>
                <IconButton
                  aria-label="Close image preview"
                  onClick={() => setActiveIndex(null)}
                  sx={{
                    position: 'absolute',
                    top: 12,
                    right: 12,
                    zIndex: 5,
                    width: 44,
                    height: 44,
                    backgroundColor: 'rgba(6, 44, 23, 0.78)',
                    color: '#FFFFFF',
                    '&:hover': { backgroundColor: '#00E05A', color: '#062C17' },
                  }}
                >
                  <X size={20} />
                </IconButton>

                <Box sx={{ maxHeight: '70vh', overflow: 'hidden', backgroundColor: '#041E0F' }}>
                  <img
                    src={activeItem.asset.src}
                    width={activeItem.asset.width}
                    height={activeItem.asset.height}
                    alt={activeItem.asset.alt}
                    style={{
                      width: '100%',
                      maxHeight: '68vh',
                      objectFit: 'contain',
                    }}
                  />
                </Box>

                <Box
                  sx={{
                    px: { xs: 2, sm: 3 },
                    py: 2,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 2,
                  }}
                >
                  <Box>
                    <Typography
                      sx={{
                        fontSize: '0.75rem',
                        fontWeight: 800,
                        textTransform: 'uppercase',
                        color: '#00E05A',
                      }}
                    >
                      {activeItem.tag}
                    </Typography>
                    <Typography sx={{ fontSize: { xs: '0.92rem', sm: '1rem' }, fontWeight: 600 }}>
                      {activeItem.caption}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', gap: 1, flexShrink: 0 }}>
                    <IconButton
                      aria-label="Previous photo"
                      onClick={handlePrev}
                      sx={{
                        width: 44,
                        height: 44,
                        backgroundColor: 'rgba(255,255,255,0.12)',
                        color: '#FFFFFF',
                        '&:hover': { backgroundColor: '#00E05A', color: '#062C17' },
                      }}
                    >
                      <ChevronLeft size={20} />
                    </IconButton>
                    <IconButton
                      aria-label="Next photo"
                      onClick={handleNext}
                      sx={{
                        width: 44,
                        height: 44,
                        backgroundColor: 'rgba(255,255,255,0.12)',
                        color: '#FFFFFF',
                        '&:hover': { backgroundColor: '#00E05A', color: '#062C17' },
                      }}
                    >
                      <ChevronRight size={20} />
                    </IconButton>
                  </Box>
                </Box>
              </Box>
            </motion.div>
          )}
        </AnimatePresence>
      </Dialog>
    </Box>
  );
}
