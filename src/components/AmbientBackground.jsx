import { motion, useReducedMotion } from 'framer-motion';

const FLOATING_HEARTS = [
  { id: 1, left: '8%', size: 16, duration: 16, delay: 0, opacity: 0.22 },
  { id: 2, left: '22%', size: 12, duration: 20, delay: 3, opacity: 0.18 },
  { id: 3, left: '38%', size: 18, duration: 18, delay: 6, opacity: 0.2 },
  { id: 4, left: '62%', size: 14, duration: 22, delay: 2, opacity: 0.18 },
  { id: 5, left: '78%', size: 16, duration: 17, delay: 5, opacity: 0.22 },
  { id: 6, left: '91%', size: 13, duration: 19, delay: 8, opacity: 0.16 },
];

const SPARKLES = [
  { id: 1, top: '14%', left: '16%', size: 10, delay: 0.4, duration: 4.5 },
  { id: 2, top: '26%', left: '82%', size: 12, delay: 1.2, duration: 5.2 },
  { id: 3, top: '48%', left: '10%', size: 9, delay: 2.1, duration: 4.8 },
  { id: 4, top: '62%', left: '88%', size: 11, delay: 0.8, duration: 5.5 },
  { id: 5, top: '78%', left: '24%', size: 10, delay: 1.8, duration: 4.6 },
  { id: 6, top: '84%', left: '74%', size: 12, delay: 2.7, duration: 5.0 },
];

export default function AmbientBackground() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Soft pastel base gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 15% 15%, rgba(250, 209, 226, 0.48) 0%, transparent 48%), radial-gradient(circle at 85% 20%, rgba(227, 213, 250, 0.52) 0%, transparent 46%), radial-gradient(circle at 50% 85%, rgba(253, 241, 232, 0.9) 0%, transparent 55%), linear-gradient(180deg, #FFF8F3 0%, #FFF5F7 50%, #FAF7FF 100%)',
        }}
      />

      {/* Ambient glowing orbs */}
      <motion.div
        className="absolute -left-24 top-16 h-80 w-80 rounded-full bg-blush-200/40 blur-3xl"
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [0, 28, 0], y: [0, 18, 0], scale: [1, 1.06, 1] }
        }
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -right-24 top-1/3 h-96 w-96 rounded-full bg-lavender-200/45 blur-3xl"
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [0, -24, 0], y: [0, -20, 0], scale: [1, 1.08, 1] }
        }
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-blush-100/50 blur-3xl"
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [0, 18, 0], y: [0, -16, 0] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Subtle floating hearts */}
      {!shouldReduceMotion &&
        FLOATING_HEARTS.map((heart) => (
          <motion.div
            key={heart.id}
            className="absolute -bottom-8 text-blush-400"
            style={{ left: heart.left, opacity: heart.opacity }}
            animate={{
              y: ['0vh', '-112vh'],
              x: [0, 14, -12, 6, 0],
              rotate: [-6, 8, -4, 0],
            }}
            transition={{
              duration: heart.duration,
              delay: heart.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            <svg
              width={heart.size}
              height={heart.size}
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </motion.div>
        ))}

      {/* Subtle twinkling sparkles */}
      {!shouldReduceMotion &&
        SPARKLES.map((sparkle) => (
          <motion.div
            key={sparkle.id}
            className="absolute text-lavender-400"
            style={{ top: sparkle.top, left: sparkle.left }}
            animate={{
              opacity: [0.15, 0.65, 0.15],
              scale: [0.85, 1.18, 0.85],
            }}
            transition={{
              duration: sparkle.duration,
              delay: sparkle.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <svg
              width={sparkle.size}
              height={sparkle.size}
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
            </svg>
          </motion.div>
        ))}
    </div>
  );
}
