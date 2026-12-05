import {
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from 'react';
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glareOpacity?: number;
  fullHeight?: boolean;
}

/**
 * Interactive 3D perspective card with pointer-tracking tilt and subtle burnished-copper sheen.
 * Uses GPU-composited transforms and automatically falls back to static elevation when reduced motion is preferred.
 */
export function TiltCard({
  children,
  className = '',
  maxTilt = 6,
  glareOpacity = 0.14,
  fullHeight = false,
}: TiltCardProps) {
  const prefersReduced = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0.5);
  const rawY = useMotionValue(0.5);
  const hovering = useMotionValue(0);

  const springConfig = { stiffness: 260, damping: 24, mass: 0.6 };
  const smoothX = useSpring(rawX, springConfig);
  const smoothY = useSpring(rawY, springConfig);
  const smoothHover = useSpring(hovering, { stiffness: 300, damping: 28 });

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);
  const scale = useTransform(smoothHover, [0, 1], [1, 1.014]);

  const glareX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(smoothY, [0, 1], ['0%', '100%']);
  const glareBackground = useMotionTemplate`radial-gradient(420px circle at ${glareX} ${glareY}, rgba(214, 141, 102, ${glareOpacity}), transparent 65%)`;

  const handleMouseMove = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    rawX.set(x);
    rawY.set(y);
    hovering.set(1);
  };

  const handleMouseLeave = () => {
    rawX.set(0.5);
    rawY.set(0.5);
    hovering.set(0);
  };

  const heightClass = fullHeight ? 'h-full' : '';

  if (prefersReduced) {
    return <div className={`${heightClass} ${className}`.trim()}>{children}</div>;
  }

  return (
    <div style={{ perspective: 1100 }} className={heightClass || undefined}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          scale,
          transformStyle: 'preserve-3d',
        }}
        className={`relative ${heightClass} will-change-transform ${className}`.trim()}
      >
        <motion.div
          aria-hidden="true"
          style={{
            background: glareBackground,
            opacity: smoothHover,
          }}
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-200"
        />
        {children}
      </motion.div>
    </div>
  );
}

interface MagneticActionProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Tactile magnetic wrapper that gently pulls interactive buttons and links toward the cursor.
 */
export function MagneticAction({
  children,
  className = '',
  strength = 0.28,
}: MagneticActionProps) {
  const prefersReduced = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);

  const offsetX = useMotionValue(0);
  const offsetY = useMotionValue(0);

  const springX = useSpring(offsetX, { stiffness: 320, damping: 22, mass: 0.4 });
  const springY = useSpring(offsetY, { stiffness: 320, damping: 22, mass: 0.4 });

  const handleMouseMove = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    offsetX.set(Math.max(-10, Math.min(10, dx * strength)));
    offsetY.set(Math.max(-7, Math.min(7, dy * strength)));
  };

  const handleMouseLeave = () => {
    offsetX.set(0);
    offsetY.set(0);
  };

  if (prefersReduced) {
    return <div className={`inline-block ${className}`}>{children}</div>;
  }

  return (
    <motion.div
      ref={wrapperRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.98 }}
      className={`inline-block will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedMetricValueProps {
  value: string;
}

/**
 * Animates every numeric token inside a metric string (e.g., "8 Books · 35+ Papers") on viewport entry.
 */
export function AnimatedMetricValue({ value }: AnimatedMetricValueProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });
  const [progress, setProgress] = useState(prefersReduced ? 1 : 0);

  useEffect(() => {
    if (prefersReduced) {
      setProgress(1);
      return;
    }
    if (!inView) return;

    let rafId = 0;
    const duration = 900;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(eased);
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [inView, prefersReduced]);

  const formatted = value.replace(/\d+/g, (match) => {
    const target = Number(match);
    if (!Number.isFinite(target)) return match;
    const current = Math.round(target * progress);
    return String(current);
  });

  return (
    <span ref={ref} aria-label={value} className="tabular-nums">
      {formatted}
    </span>
  );
}

interface RevealBlockProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function RevealBlock({ children, delay = 0, className = '' }: RevealBlockProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.35, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.02 }}
      transition={{ duration: 0.35, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
