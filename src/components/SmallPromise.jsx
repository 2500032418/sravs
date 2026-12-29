import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function SmallPromise() {
  return (
    <section
      id="promise"
      aria-labelledby="promise-heading"
      className="relative mx-auto max-w-3xl px-6 py-16 sm:py-24"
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
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-lavender-100/45 via-transparent to-blush-100/45"
        />

        <div className="relative z-10">
          <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-lavender-100 text-lavender-400 border border-lavender-200/80">
            <Sparkles className="h-5 w-5" />
          </div>

          <p className="text-xs font-medium uppercase tracking-[0.2em] text-lavender-400">
            Moving Forward
          </p>
          <h2
            id="promise-heading"
            className="mt-2 font-serif text-3xl font-semibold text-plum-900 sm:text-4xl"
          >
            A Small Promise
          </h2>

          <blockquote className="mx-auto mt-7 max-w-2xl font-serif text-2xl italic leading-relaxed text-plum-800 sm:text-[1.75rem]">
            &ldquo;I cannot promise that we will never disagree, but I can
            promise to work on communicating better, listening more and
            understanding your feelings.&rdquo;
          </blockquote>
        </div>
      </motion.div>
    </section>
  );
}
