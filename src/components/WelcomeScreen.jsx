import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Heart, Sparkles } from 'lucide-react';

export default function WelcomeScreen({ onStart }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      key="welcome"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="glass-card relative max-w-lg w-full rounded-[2rem] px-8 py-12 sm:px-12 sm:py-14"
      >
        {/* Subtle top pill */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full bg-blush-50/90 px-4 py-1.5 text-xs font-medium tracking-wide text-blush-500 border border-blush-200/70"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>A Little Something for You</span>
        </motion.div>

        {/* Animated Heart */}
        <div className="relative mx-auto mb-8 flex h-24 w-24 items-center justify-center">
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-gradient-to-tr from-blush-200/70 to-lavender-200/70 blur-xl"
            animate={
              shouldReduceMotion
                ? undefined
                : { scale: [1, 1.22, 1], opacity: [0.65, 0.95, 0.65] }
            }
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            animate={
              shouldReduceMotion
                ? undefined
                : { scale: [1, 1.12, 1, 1.08, 1] }
            }
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-blush-100 to-lavender-100 shadow-soft border border-white/90"
          >
            <Heart
              className="h-9 w-9 text-blush-500"
              fill="currentColor"
              strokeWidth={1.5}
            />
          </motion.div>
        </div>

        {/* Heading & Subheading */}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="font-serif text-4xl font-semibold tracking-tight text-plum-900 sm:text-5xl"
        >
          Hey You... ❤️
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.7 }}
          className="mt-4 text-base leading-relaxed text-plum-700 sm:text-lg"
        >
          I made a little something for you.
        </motion.p>

        {/* Start Button */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="mt-10"
        >
          <motion.button
            type="button"
            onClick={onStart}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.03, y: -2 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-blush-500 to-lavender-400 px-8 py-3.5 text-sm font-semibold tracking-wide text-white shadow-glow transition-shadow hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-blush-400 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-100 sm:text-base"
          >
            <span>Start</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
