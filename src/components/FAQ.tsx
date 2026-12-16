import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Typography,
} from '@mui/material';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Minus, Plus } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { FAQS, FAQS_META } from '../data/faqs';

gsap.registerPlugin(ScrollTrigger);

export function FAQ() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [expanded, setExpanded] = useState<string | false>(FAQS[0].id);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.faq-item-anim',
        { y: 18, opacity: 1 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.06,
          ease: 'power2.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 86%',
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
      id="faq"
      ref={sectionRef}
      component="section"
      className="section-pad section-anchor"
      sx={{ backgroundColor: '#F3F4F4' }}
    >
      <Box className="container-shell" sx={{ maxWidth: 920 }}>
        <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 5.5 } }}>
          <span className="eyebrow-pill">{FAQS_META.eyebrow}</span>
          <Typography
            component="h2"
            sx={{
              fontSize: { xs: '1.85rem', sm: '2.35rem', md: '2.75rem' },
              lineHeight: 1.12,
              color: '#111613',
              mb: 1.25,
            }}
          >
            {FAQS_META.headingPrefix}
            <Box component="span" className="accent-highlight-lightbg">
              {FAQS_META.headingHighlight}
            </Box>
          </Typography>
          <Typography sx={{ color: '#4D5852', fontSize: { xs: '1rem', md: '1.05rem' } }}>
            {FAQS_META.subtitle}
          </Typography>
        </Box>

        <Box>
          {FAQS.map((faq) => {
            const isOpen = expanded === faq.id;
            return (
              <Accordion
                key={faq.id}
                className="faq-item-anim"
                expanded={isOpen}
                onChange={(_, nextExpanded) => setExpanded(nextExpanded ? faq.id : false)}
                sx={{
                  borderColor: isOpen ? '#0B4B27' : '#E2E6E3',
                  transition: 'border-color 0.2s ease',
                }}
              >
                <AccordionSummary
                  expandIcon={
                    <Box
                      sx={{
                        width: 34,
                        height: 34,
                        borderRadius: '50%',
                        backgroundColor: isOpen ? '#00E05A' : '#EBF7EF',
                        color: isOpen ? '#062C17' : '#0B4B27',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'background-color 0.2s ease',
                      }}
                    >
                      {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                    </Box>
                  }
                  aria-controls={`${faq.id}-content`}
                  id={`${faq.id}-header`}
                  sx={{
                    minHeight: 64,
                    px: { xs: 2.25, sm: 3 },
                    py: 1,
                    '& .MuiAccordionSummary-content': { my: 1.25 },
                  }}
                >
                  <Typography
                    component="h3"
                    sx={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      fontSize: { xs: '1.02rem', sm: '1.12rem' },
                      color: '#111613',
                      pr: 1.5,
                    }}
                  >
                    {faq.question}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ px: { xs: 2.25, sm: 3 }, pb: 2.75, pt: 0 }}>
                  <Typography sx={{ color: '#4D5852', fontSize: '0.98rem', lineHeight: 1.7 }}>
                    {faq.answer}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
}
