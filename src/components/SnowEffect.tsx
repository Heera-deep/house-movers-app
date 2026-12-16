import { Box, Typography } from '@mui/material';
import { Snowflake } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface Flake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftAmp: number;
  driftSpeed: number;
  opacity: number;
  phase: number;
}

interface NavigatorMemory extends Navigator {
  deviceMemory?: number;
}

function isLowEndHardware(): boolean {
  if (typeof navigator === 'undefined') return false;
  const nav = navigator as NavigatorMemory;
  return (
    (typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2) ||
    (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2)
  );
}

function createFlake(width: number, height: number, randomY: boolean): Flake {
  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -10,
    // 2px to 6px diameter (radius 1 to 3)
    radius: 1 + Math.random() * 2,
    speedY: 0.55 + Math.random() * 1.05,
    driftAmp: 0.25 + Math.random() * 0.55,
    driftSpeed: 0.012 + Math.random() * 0.018,
    opacity: 0.48 + Math.random() * 0.44,
    phase: Math.random() * Math.PI * 2,
  };
}

/**
 * Full-viewport Christmas snowfall overlay across all sections (header to footer).
 * Enabled by default across desktop and mobile, pauses when tab is hidden,
 * adapts flake density on lower-core hardware, and includes a bottom-left toggle.
 */
export function SnowEffect() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [snowEnabled, setSnowEnabled] = useState<boolean>(true);

  useEffect(() => {
    if (!snowEnabled) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const lowEnd = isLowEndHardware();
    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let isPaused = document.hidden;

    const getTargetCount = (vw: number) => {
      if (lowEnd) return vw < 768 ? 36 : 56;
      return vw < 768 ? 48 : 96;
    };

    let flakes: Flake[] = [];

    const setupCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.visualViewport ? window.visualViewport.height : window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = getTargetCount(width);
      if (flakes.length === 0) {
        flakes = Array.from({ length: target }, () => createFlake(width, height, true));
      } else if (flakes.length < target) {
        while (flakes.length < target) flakes.push(createFlake(width, height, true));
      } else if (flakes.length > target) {
        flakes = flakes.slice(0, target);
      }
    };

    setupCanvas();

    const renderFrame = () => {
      if (isPaused) return;

      ctx.clearRect(0, 0, width, height);

      for (const flake of flakes) {
        flake.phase += flake.driftSpeed;
        flake.y += flake.speedY;
        flake.x += Math.sin(flake.phase) * flake.driftAmp;

        if (flake.y > height + 10) {
          flake.y = -10;
          flake.x = Math.random() * width;
        }
        if (flake.x > width + 10) flake.x = -10;
        if (flake.x < -10) flake.x = width + 10;

        // Subtle cool frosted halo so snowflakes remain crisp on white, grey, and dark green sections
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius + 1.15, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(11, 75, 39, ${flake.opacity * 0.16})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
        ctx.fill();
      }

      animationFrameId = window.requestAnimationFrame(renderFrame);
    };

    const handleVisibilityChange = () => {
      isPaused = document.hidden;
      window.cancelAnimationFrame(animationFrameId);
      if (!isPaused) {
        animationFrameId = window.requestAnimationFrame(renderFrame);
      }
    };

    window.addEventListener('resize', setupCanvas, { passive: true });
    window.visualViewport?.addEventListener('resize', setupCanvas, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    if (!isPaused) {
      animationFrameId = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', setupCanvas);
      window.visualViewport?.removeEventListener('resize', setupCanvas);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      ctx.clearRect(0, 0, width, height);
    };
  }, [snowEnabled]);

  return (
    <>
      {snowEnabled && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          style={{
            position: 'fixed',
            inset: 0,
            width: '100vw',
            height: '100dvh',
            pointerEvents: 'none',
            zIndex: 65,
          }}
        />
      )}

      <Box
        component="button"
        type="button"
        aria-pressed={snowEnabled}
        aria-label={snowEnabled ? 'Turn snow effect off' : 'Turn snow effect on'}
        onClick={() => setSnowEnabled((prev) => !prev)}
        sx={{
          position: 'fixed',
          left: { xs: 14, md: 18 },
          bottom: { xs: 84, md: 20 },
          zIndex: 70,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 0.75,
          minHeight: 38,
          px: 1.5,
          py: 0.65,
          borderRadius: '9999px',
          border: '1px solid rgba(255, 255, 255, 0.28)',
          backgroundColor: snowEnabled ? 'rgba(8, 58, 30, 0.92)' : 'rgba(255, 255, 255, 0.94)',
          color: snowEnabled ? '#FFFFFF' : '#083A1E',
          boxShadow: '0 8px 20px rgba(6, 44, 23, 0.22)',
          cursor: 'pointer',
          backdropFilter: 'blur(8px)',
          transition: 'transform 0.2s ease, background-color 0.2s ease',
          '&:hover': {
            transform: 'translateY(-2px)',
          },
        }}
      >
        <Snowflake size={15} color={snowEnabled ? '#00E05A' : '#0B4B27'} aria-hidden="true" />
        <Typography
          component="span"
          sx={{
            fontFamily: 'var(--font-display)',
            fontSize: '0.75rem',
            fontWeight: 700,
            lineHeight: 1,
            whiteSpace: 'nowrap',
          }}
        >
          {snowEnabled ? 'Snow On' : 'Snow Off'}
        </Typography>
      </Box>
    </>
  );
}
