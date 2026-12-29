import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, Heart, RotateCcw, Sparkles } from 'lucide-react';

const VIBE_PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  angle: (i / 14) * Math.PI * 2,
  distance: 70 + (i % 3) * 30,
  size: i % 2 === 0 ? 16 : 12,
  isSparkle: i % 3 === 0,
}));

export default function FinalMessage({ onRestart }) {
  const [sent, setSent] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="final-message"
      aria-labelledby="final-message-heading"
      className="relative mx-auto max-w-3xl px-6 pb-24 pt-16 sm:pb-32 sm:pt-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="glass-card relative overflow-hidden rounded-[2rem] px-8 py-12 text-center sm:px-14 sm:py-16"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-blush-200/40 blur-3xl"
        />

        <div className="relative z-10">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-blush-500">
            Always With Care
          </p>

          <h2
            id="final-message-heading"
            className="mt-3 font-serif text-3xl font-semibold text-plum-900 sm:text-4xl"
          >
            That&apos;s all I wanted to say...
          </h2>

          <div className="mx-auto mt-7 max-w-lg space-y-4 text-base leading-relaxed text-plum-800 sm:text-lg">
            <p className="font-serif text-2xl font-medium text-blush-500 sm:text-[1.65rem]">
              I&apos;m sorry for yesterday. ❤️
            </p>
            <p>
              Whenever you&apos;re ready, I&apos;d like to talk, listen and make
              things better.
            </p>
            <p className="text-sm font-medium text-plum-700 sm:text-base">
              No pressure. Take your time.
            </p>
          </div>

          <div className="relative mt-10 flex flex-col items-center justify-center gap-4">
            {/* Gentle celebration particles when sent */}
            <AnimatePresence>
              {sent &&
                !shouldReduceMotion &&
                VIBE_PARTICLES.map((p) => (
                  <motion.div
                    key={p.id}
                    aria-hidden="true"
                    initial={{ opacity: 1, x: 0, y: 0, scale: 0.5 }}
                    animate={{
                      opacity: 0,
                      x: Math.cos(p.angle) * p.distance,
                      y: Math.sin(p.angle) * p.distance - 20,
                      scale: 1.15,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.15, ease: 'easeOut' }}
                    className={`pointer-events-none absolute ${
                      p.isSparkle ? 'text-lavender-400' : 'text-blush-400'
                    }`}
                  >
                    {p.isSparkle ? (
                      <Sparkles style={{ width: p.size, height: p.size }} />
                    ) : (
                      <Heart
                        style={{ width: p.size, height: p.size }}
                        fill="currentColor"
                      />
                    )}
                  </motion.div>
                ))}
            </AnimatePresence>

            <motion.button
              type="button"
              onClick={() => setSent(true)}
              whileHover={shouldReduceMotion ? undefined : { scale: 1.03, y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              className={`inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-4 text-sm font-semibold tracking-wide transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blush-400 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-100 sm:text-base ${
                sent
                  ? 'bg-gradient-to-r from-lavender-400 to-blush-400 text-white shadow-soft'
                  : 'bg-gradient-to-r from-blush-500 to-lavender-400 text-white shadow-glow hover:shadow-lg'
              }`}
            >
              {sent ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Good Vibes Sent ✨</span>
                </>
              ) : (
                <span>Sending You Good Vibes ❤️</span>
              )}
            </motion.button>

            <AnimatePresence>
              {sent && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="mt-2 flex flex-col items-center gap-3"
                >
                  <p className="text-sm text-plum-700">
                    Wishing you a calm, gentle rest of your day.
                  </p>
                  <button
                    type="button"
                    onClick={onRestart}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-plum-700/80 underline-offset-4 hover:text-blush-500 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blush-400 rounded px-2 py-1"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Read again from the beginning</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
