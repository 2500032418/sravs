import { motion } from 'framer-motion';
import { Feather } from 'lucide-react';

const LETTER_PARAGRAPHS = [
  "I know yesterday wasn't our best day. I know I overreacted, and I am genuinely sorry for the way I handled things.",
  "Sometimes emotions get the better of me, but that doesn't make my reaction right.",
  "I never wanted to hurt you or make you feel bad. I understand that I made a mistake, and I want to learn from it.",
  "You deserve understanding, respect and honest communication.",
  "I'm not expecting everything to become okay instantly. I just wanted you to know that I recognize my mistake and sincerely apologize.",
];

export default function ApologyLetter() {
  return (
    <section
      id="apology"
      aria-labelledby="apology-heading"
      className="relative mx-auto max-w-3xl px-6 py-16 sm:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="glass-card relative overflow-hidden rounded-[2rem] px-7 py-10 sm:px-14 sm:py-14"
      >
        {/* Subtle decorative corner glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blush-200/35 blur-2xl"
        />

        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blush-100/90 text-blush-500 border border-blush-200/60">
            <Feather className="h-4 w-4" />
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-blush-500">
              From the Heart
            </p>
            <h2
              id="apology-heading"
              className="font-serif text-3xl font-semibold text-plum-900 sm:text-4xl"
            >
              A Little Apology
            </h2>
          </div>
        </div>

        <div className="space-y-5 border-l-2 border-blush-200/80 pl-5 sm:pl-7">
          {LETTER_PARAGRAPHS.map((paragraph, index) => (
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-base leading-[1.85] text-plum-800 sm:text-[1.0625rem]"
            >
              {paragraph}
            </motion.p>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
