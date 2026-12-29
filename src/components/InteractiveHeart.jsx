import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Heart } from 'lucide-react';

const MAX_GROWTH_CLICKS = 6;

const GROWTH_LABELS = [
  'Tap the heart',
  'Learning',
  'Listening',
  'Understanding',
  'Growing together',
  'Stronger than yesterday',
  'Always worth the effort ❤️',
];

export default function InteractiveHeart() {
  const [clicks, setClicks] = useState(0);
  const [bursts, setBursts] = useState([]);
  const shouldReduceMotion = useReducedMotion();

  const scale = 1 + Math.min(clicks, MAX_GROWTH_CLICKS) * 0.14;
  const label = GROWTH_LABELS[Math.min(clicks, MAX_GROWTH_CLICKS)];

  const handleHeartClick = () => {
    setClicks((prev) => (prev < MAX_GROWTH_CLICKS ? prev + 1 : prev));
    const id = Date.now() + Math.random();
    setBursts((prev) => [...prev.slice(-6), id]);
  };

  return (
    <section
      id="interactive-heart"
      aria-labelledby="interactive-heart-heading"
      className="relative mx-auto max-w-3xl px-6 py-16 sm:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="glass-card flex flex-col items-center rounded-[2rem] px-8 py-12 text-center sm:px-14 sm:py-16"
      >
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-blush-500">
          Growing Together
        </p>
        <h2
          id="interactive-heart-heading"
          className="mt-2 font-serif text-3xl font-semibold text-plum-900 sm:text-4xl"
        >
          Every Step Counts
        </h2>

        {/* Interactive Growing Heart */}
        <div className="relative my-10 flex h-44 w-44 items-center justify-center sm:h-48 sm:w-48">
          {/* Expanding soft glow */}
          <motion.div
            aria-hidden="true"
            animate={{ scale: scale * 1.15, opacity: 0.35 + clicks * 0.08 }}
            transition={{ type: 'spring', stiffness: 220, damping: 18 }}
            className="absolute h-28 w-28 rounded-full bg-gradient-to-tr from-blush-300/60 to-lavender-300/60 blur-2xl"
          />

          {/* Floating mini-hearts on click */}
          <AnimatePresence>
            {!shouldReduceMotion &&
              bursts.map((burstId, i) => (
                <motion.div
                  key={burstId}
                  aria-hidden="true"
                  initial={{ opacity: 0.9, y: 0, x: 0, scale: 0.6 }}
                  animate={{
                    opacity: 0,
                    y: -75 - (i % 3) * 12,
                    x: (i % 2 === 0 ? 1 : -1) * (18 + (i % 3) * 14),
                    scale: 1.1,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                  onAnimationComplete={() =>
                    setBursts((prev) => prev.filter((item) => item !== burstId))
                  }
                  className="pointer-events-none absolute text-blush-400"
                >
                  <Heart className="h-5 w-5" fill="currentColor" />
                </motion.div>
              ))}
          </AnimatePresence>

          <motion.button
            type="button"
            onClick={handleHeartClick}
            aria-label={`Grow heart (${clicks} of ${MAX_GROWTH_CLICKS})`}
            animate={{ scale }}
            whileHover={shouldReduceMotion ? undefined : { scale: scale * 1.06 }}
            whileTap={shouldReduceMotion ? undefined : { scale: scale * 0.94 }}
            transition={{ type: 'spring', stiffness: 280, damping: 16 }}
            className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-blush-100 via-white to-lavender-100 text-blush-500 shadow-glow border border-white/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-blush-400"
          >
            <Heart
              className="h-11 w-11"
              fill="currentColor"
              strokeWidth={1.5}
            />
          </motion.button>
        </div>

        <motion.span
          key={label}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 inline-block rounded-full bg-blush-50 px-4 py-1 text-xs font-medium text-blush-500 border border-blush-200/70"
        >
          {label}
        </motion.span>

        <p className="max-w-xl text-base leading-relaxed text-plum-800 sm:text-lg">
          One argument doesn&apos;t have to define everything. What matters is
          how we learn and grow from it.
        </p>
      </motion.div>
    </section>
  );
}
