import {
  Box,
  Button,
  MenuItem,
  TextField,
  Typography,
} from '@mui/material';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { BUSINESS } from '../data/business';
import { SERVICES } from '../data/services';

gsap.registerPlugin(ScrollTrigger);

interface QuoteFormProps {
  preselectedService: string;
  preselectedSuburb: string;
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  movingFrom: string;
  movingTo: string;
  date: string;
  service: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

export function QuoteForm({ preselectedService, preselectedSuburb }: QuoteFormProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    movingFrom: '',
    movingTo: '',
    date: '',
    service: SERVICES[0].title,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedSuburb) {
      setForm((prev) => ({ ...prev, movingFrom: `${preselectedSuburb}, VIC` }));
    }
  }, [preselectedSuburb]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.quote-reveal',
        { y: 20, opacity: 1 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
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

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!/^[\d\s+()-]{8,16}$/.test(form.phone.trim())) {
      next.phone = 'Enter a valid Australian phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (!form.movingFrom.trim()) next.movingFrom = 'Enter pickup suburb or address.';
    if (!form.movingTo.trim()) next.movingTo = 'Enter drop-off suburb or address.';
    if (!form.date.trim()) next.date = 'Select your preferred moving date.';
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Frontend-only submission state. Connect BUSINESS.formActionEndpoint when backend is ready.
    setSubmitted(true);
  };

  return (
    <Box
      id="contact"
      ref={sectionRef}
      component="section"
      className="section-pad section-anchor"
      sx={{ backgroundColor: '#F3F4F4' }}
    >
      <Box className="container-shell">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '0.88fr 1.12fr' },
            gap: { xs: 4, lg: 5 },
            alignItems: 'start',
          }}
        >
          {/* Left: Direct Office Info from live /contact page */}
          <Box className="quote-reveal">
            <span className="eyebrow-pill">Free Fixed Quote</span>
            <Typography
              component="h2"
              sx={{
                fontSize: { xs: '1.85rem', sm: '2.35rem', md: '2.7rem' },
                lineHeight: 1.12,
                color: '#111613',
                mb: 1.5,
              }}
            >
              Get Your{' '}
              <Box component="span" className="accent-highlight-lightbg">
                Free Quote
              </Box>
            </Typography>
            <Typography sx={{ color: '#4D5852', fontSize: '1.02rem', lineHeight: 1.65, mb: 3.5 }}>
              Whether you are planning a residential move, relocating an office, or need professional
              packing and storage in Melbourne, our dispatch coordinators are ready to help. We
              usually reply in less than 15 minutes.
            </Typography>

            <Box sx={{ display: 'grid', gap: 2 }}>
              <Box
                component="a"
                href={BUSINESS.phoneHref}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  p: 2.25,
                  borderRadius: '20px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E2E6E3',
                  transition: 'border-color 0.2s, transform 0.2s',
                  '&:hover': { borderColor: '#0B4B27', transform: 'translateY(-2px)' },
                }}
              >
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: '14px',
                    backgroundColor: '#0B4B27',
                    color: '#00E05A',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Phone size={22} />
                </Box>
                <Box>
                  <Typography sx={{ fontSize: '0.8rem', color: '#4D5852', fontWeight: 600 }}>
                    Call Directly
                  </Typography>
                  <Typography
                    sx={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.15rem', color: '#111613' }}
                  >
                    {BUSINESS.phoneDisplay}
                  </Typography>
                </Box>
              </Box>

              <Box
                component="a"
                href={BUSINESS.emailHref}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  p: 2.25,
                  borderRadius: '20px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E2E6E3',
                  transition: 'border-color 0.2s, transform 0.2s',
                  '&:hover': { borderColor: '#0B4B27', transform: 'translateY(-2px)' },
                }}
              >
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: '14px',
                    backgroundColor: '#EBF7EF',
                    color: '#0B4B27',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Mail size={22} />
                </Box>
                <Box sx={{ minWidth: 0 }}>
                  <Typography sx={{ fontSize: '0.8rem', color: '#4D5852', fontWeight: 600 }}>
                    Email Address
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      fontSize: '0.98rem',
                      color: '#111613',
                      wordBreak: 'break-word',
                    }}
                  >
                    {BUSINESS.email}
                  </Typography>
                </Box>
              </Box>

              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 2,
                  p: 2.25,
                  borderRadius: '20px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E2E6E3',
                }}
              >
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: '14px',
                    backgroundColor: '#EBF7EF',
                    color: '#0B4B27',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <MapPin size={22} />
                </Box>
                <Box>
                  <Typography sx={{ fontSize: '0.8rem', color: '#4D5852', fontWeight: 600 }}>
                    Melbourne Office
                  </Typography>
                  <Typography
                    sx={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.98rem', color: '#111613', mb: 0.75 }}
                  >
                    {BUSINESS.address.display}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, color: '#4D5852', fontSize: '0.86rem' }}>
                    <Clock size={15} color="#0B4B27" />
                    <span>
                      {BUSINESS.hours.weekdays} | {BUSINESS.hours.weekends}
                    </span>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>

          {/* Right: MUI Validated Quote Form */}
          <Box
            className="quote-reveal"
            sx={{
              backgroundColor: '#FFFFFF',
              borderRadius: '28px',
              p: { xs: 2.5, sm: 4 },
              border: '1px solid #E2E6E3',
              boxShadow: '0 20px 44px -22px rgba(8, 58, 30, 0.2)',
            }}
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="quote-success"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  style={{
                    textAlign: 'center',
                    padding: '28px 12px',
                  }}
                >
                  <Box
                    sx={{
                      width: 68,
                      height: 68,
                      mx: 'auto',
                      mb: 2,
                      borderRadius: '50%',
                      backgroundColor: '#EBF7EF',
                      color: '#00C44E',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <CheckCircle2 size={36} />
                  </Box>
                  <Typography component="h3" sx={{ fontSize: '1.5rem', fontWeight: 800, color: '#111613', mb: 1 }}>
                    Quote Request Ready!
                  </Typography>
                  <Typography sx={{ color: '#4D5852', maxWidth: 460, mx: 'auto', mb: 3 }}>
                    Thank you, <strong>{form.name}</strong>. Your move details from{' '}
                    <strong>{form.movingFrom}</strong> to <strong>{form.movingTo}</strong> ({form.service})
                    have been validated. For immediate dispatch confirmation, call{' '}
                    <Box component="a" href={BUSINESS.phoneHref} sx={{ color: '#0B4B27', fontWeight: 800 }}>
                      {BUSINESS.phoneDisplay}
                    </Box>
                    .
                  </Typography>
                  <Button
                    variant="outlined"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        name: '',
                        phone: '',
                        email: '',
                        movingFrom: '',
                        movingTo: '',
                        date: '',
                        service: SERVICES[0].title,
                        message: '',
                      });
                    }}
                    sx={{ borderColor: '#0B4B27', color: '#0B4B27' }}
                  >
                    Submit Another Quote Request
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="quote-form"
                  noValidate
                  action={BUSINESS.formActionEndpoint || undefined}
                  method="POST"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <Typography component="h3" sx={{ fontSize: '1.35rem', fontWeight: 800, color: '#111613', mb: 0.5 }}>
                    Request Your Fixed-Rate Quote
                  </Typography>
                  <Typography sx={{ fontSize: '0.9rem', color: '#4D5852', mb: 2.75 }}>
                    Mention our Christmas & New Year 10% OFF Special for festive bookings.
                  </Typography>

                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' },
                      gap: 2,
                    }}
                  >
                    <TextField
                      label="Full Name"
                      name="name"
                      required
                      value={form.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      error={Boolean(errors.name)}
                      helperText={errors.name}
                      autoComplete="name"
                    />

                    <TextField
                      label="Phone Number"
                      name="phone"
                      type="tel"
                      required
                      placeholder="0452 111 011"
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      error={Boolean(errors.phone)}
                      helperText={errors.phone}
                      autoComplete="tel"
                    />

                    <TextField
                      label="Email Address"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      error={Boolean(errors.email)}
                      helperText={errors.email}
                      autoComplete="email"
                    />

                    <TextField
                      select
                      label="Service Needed"
                      name="service"
                      value={form.service}
                      onChange={(e) => updateField('service', e.target.value)}
                    >
                      {SERVICES.map((s) => (
                        <MenuItem key={s.id} value={s.title}>
                          {s.title}
                        </MenuItem>
                      ))}
                    </TextField>

                    <TextField
                      label="Moving From (Suburb / Address)"
                      name="movingFrom"
                      required
                      placeholder="e.g. Richmond VIC"
                      value={form.movingFrom}
                      onChange={(e) => updateField('movingFrom', e.target.value)}
                      error={Boolean(errors.movingFrom)}
                      helperText={errors.movingFrom}
                    />

                    <TextField
                      label="Moving To (Suburb / Address)"
                      name="movingTo"
                      required
                      placeholder="e.g. South Yarra VIC"
                      value={form.movingTo}
                      onChange={(e) => updateField('movingTo', e.target.value)}
                      error={Boolean(errors.movingTo)}
                      helperText={errors.movingTo}
                    />

                    <Box sx={{ gridColumn: { sm: 'span 2' } }}>
                      <TextField
                        label="Preferred Moving Date"
                        name="date"
                        type="date"
                        required
                        value={form.date}
                        onChange={(e) => updateField('date', e.target.value)}
                        error={Boolean(errors.date)}
                        helperText={errors.date}
                        slotProps={{ inputLabel: { shrink: true } }}
                      />
                    </Box>

                    <Box sx={{ gridColumn: { sm: 'span 2' } }}>
                      <TextField
                        label="Move Details (Bedrooms, Stairs, Packing, Special Items)"
                        name="message"
                        multiline
                        rows={3}
                        value={form.message}
                        onChange={(e) => updateField('message', e.target.value)}
                        placeholder="Tell us about stairs, lift access, heavy furniture, or packing requirements..."
                      />
                    </Box>
                  </Box>

                  <Box sx={{ mt: 2.75 }}>
                    <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.99 }}>
                      <Button
                        type="submit"
                        fullWidth
                        variant="contained"
                        endIcon={<ArrowUpRight size={19} />}
                        sx={{
                          minHeight: 54,
                          backgroundColor: '#00E05A',
                          color: '#062C17',
                          fontWeight: 800,
                          fontSize: '1rem',
                          boxShadow: '0 12px 28px rgba(0, 224, 90, 0.34)',
                          '&:hover': { backgroundColor: '#29ED78' },
                        }}
                      >
                        Get My Free Quote & Claim 10% Off
                      </Button>
                    </motion.div>
                  </Box>
                </motion.form>
              )}
            </AnimatePresence>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
