import { Box, IconButton, Rating, Typography } from '@mui/material';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BadgeCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { Swiper as SwiperInstance } from 'swiper';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { REVIEWS, REVIEWS_META } from '../data/reviews';

gsap.registerPlugin(ScrollTrigger);

export function Reviews() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const swiperRef = useRef<SwiperInstance | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.reviews-reveal',
        { y: 20, opacity: 1 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
            once: true,
          },
        }
      );
    }, sectionRef);

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
      swiperRef.current?.update();
    }, 250);

    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, []);

  return (
    <Box
      id="reviews"
      ref={sectionRef}
      component="section"
      className="section-pad section-anchor"
      sx={{ backgroundColor: '#F3F4F4' }}
    >
      <Box className="container-shell reviews-reveal" sx={{ opacity: 1 }}>
        {/* Heading + Arrows */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: { xs: 'flex-start', sm: 'flex-end' },
            justifyContent: 'space-between',
            gap: 2.5,
            mb: { xs: 3.5, md: 5 },
          }}
        >
          <Box sx={{ maxWidth: 620 }}>
            <span className="eyebrow-pill">{REVIEWS_META.eyebrow}</span>
            <Typography
              component="h2"
              sx={{
                fontSize: { xs: '1.85rem', sm: '2.35rem', md: '2.75rem' },
                lineHeight: 1.12,
                color: '#111613',
                mb: 1,
              }}
            >
              {REVIEWS_META.headingPrefix}
              <Box component="span" className="accent-highlight-lightbg">
                {REVIEWS_META.headingHighlight}
              </Box>
              {REVIEWS_META.headingSuffix}
            </Typography>
            <Typography sx={{ color: '#4D5852', fontSize: { xs: '1rem', md: '1.05rem' } }}>
              {REVIEWS_META.subtitle}
            </Typography>
          </Box>

          {/* Slider Arrows */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
            <IconButton
              aria-label="Previous customer reviews"
              onClick={() => swiperRef.current?.slidePrev()}
              sx={{
                width: 46,
                height: 46,
                backgroundColor: '#FFFFFF',
                border: '1px solid #DCE3DE',
                color: '#083A1E',
                '&:hover': {
                  backgroundColor: '#0B4B27',
                  color: '#FFFFFF',
                },
              }}
            >
              <ChevronLeft size={22} />
            </IconButton>

            <IconButton
              aria-label="Next customer reviews"
              onClick={() => swiperRef.current?.slideNext()}
              sx={{
                width: 46,
                height: 46,
                backgroundColor: '#0B4B27',
                color: '#FFFFFF',
                '&:hover': {
                  backgroundColor: '#00C44E',
                  color: '#062C17',
                },
              }}
            >
              <ChevronRight size={22} />
            </IconButton>
          </Box>
        </Box>

        {/* Swiper Carousel: 1 mobile, 2 tablet (768px), 3 desktop (1024px+), 3s autoplay, pause on hover */}
        <Swiper
          className="reviews-swiper"
          modules={[Autoplay, Navigation, Pagination]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          observer
          observeParents
          watchSlidesProgress
          grabCursor
          speed={750}
          slidesPerGroup={1}
          loopAdditionalSlides={2}
          spaceBetween={20}
          slidesPerView={1}
          loop
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          pagination={{
            clickable: true,
            el: '.reviews-pagination',
          }}
          breakpoints={{
            768: {
              slidesPerView: 2,
              spaceBetween: 22,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 24,
            },
          }}
        >
          {REVIEWS.map((review) => (
            <SwiperSlide key={review.id} style={{ height: 'auto', display: 'flex' }}>
              <Box
                component="article"
                sx={{
                  width: '100%',
                  flex: 1,
                  backgroundColor: '#FFFFFF',
                  borderRadius: '24px',
                  p: { xs: 2.75, md: 3.25 },
                  border: '1px solid #E2E6E3',
                  boxShadow: '0 12px 28px -18px rgba(8, 58, 30, 0.14)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 2.5,
                }}
              >
                <Box>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      mb: 1.75,
                    }}
                  >
                    <Rating
                      value={review.rating}
                      readOnly
                      size="small"
                      aria-label={`${review.rating} out of 5 stars`}
                      sx={{ color: '#F5B400' }}
                    />
                    <Typography sx={{ fontSize: '0.78rem', color: '#6F7C75', fontWeight: 500 }}>
                      {review.dateLabel}
                    </Typography>
                  </Box>

                  <Typography
                    sx={{
                      color: '#2C3530',
                      fontSize: '0.96rem',
                      lineHeight: 1.68,
                    }}
                  >
                    “{review.text}”
                  </Typography>
                </Box>

                <Box
                  sx={{
                    pt: 2,
                    borderTop: '1px solid #EEF1EF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 1.5,
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.4 }}>
                    <Box
                      sx={{
                        width: 42,
                        height: 42,
                        borderRadius: '12px',
                        backgroundColor: review.accentColor,
                        color: '#FFFFFF',
                        fontFamily: 'var(--font-display)',
                        fontWeight: 800,
                        fontSize: '0.9rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {review.initials}
                    </Box>
                    <Box>
                      <Typography
                        sx={{
                          fontFamily: 'var(--font-display)',
                          fontWeight: 800,
                          fontSize: '0.95rem',
                          color: '#111613',
                          lineHeight: 1.2,
                        }}
                      >
                        {review.author}
                      </Typography>
                      <Typography sx={{ fontSize: '0.8rem', color: '#4D5852' }}>
                        {review.location}
                      </Typography>
                    </Box>
                  </Box>

                  <BadgeCheck size={20} color="#00C44E" aria-label="Verified review" />
                </Box>
              </Box>
            </SwiperSlide>
          ))}
        </Swiper>

        <Box
          className="reviews-pagination"
          sx={{
            display: 'flex',
            justifyContent: 'center',
            gap: 0.5,
            mt: 3.5,
          }}
        />
      </Box>
    </Box>
  );
}
