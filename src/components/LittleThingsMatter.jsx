import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { MessageCircle, Smile, Sparkles } from 'lucide-react';

const MOMENTS = [
  {
    id: 'smile',
    title: 'Your Smile 😊',
    icon: Smile,
    accent: 'from-blush-100 to-blush-50 text-blush-500 border-blush-200/70',
    message:
      "Seeing you smile always softens my day. I never want to be the reason it fades, and I'm truly sorry for yesterday.",
  },
  {
    id: 'conversations',
    title: 'Our Conversations 💬',
    icon: MessageCircle,
    accent: 'from-lavender-100 to-lavender-50 text-lavender-400 border-lavender-200/70',
    message:
      'Even when things are not easy, talking with you means everything to me. I value your thoughts, your voice, and how you see the world.',
  },
  {
    id: 'moments',
    title: 'The Little Moments ✨',
    icon: Sparkles,
    accent: 'from-cream-200 to-blush-50 text-blush-500 border-blush-200/60',
    message:
      'It is the quiet, everyday moments we share that matter most to me. I appreciate your patience and the warmth you bring into my life.',
  },
];

export default function LittleThingsMatter() {
  const [openIds, setOpenIds] = useState({});
  const shouldReduceMotion = useReducedMotion();

  const toggleCard = (id) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="little-things"
      aria-labelledby="little-things-heading"
      className="relative mx-auto max-w-5xl px-6 py-16 sm:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="mb-12 text-center"
      >
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-blush-500">
          What I Cherish
        </p>
        <h2
          id="little-things-heading"
          className="mt-2 font-serif text-3xl font-semibold text-plum-900 sm:text-4xl"
        >
          Little Things Matter
        </h2>
        <p className="mt-3 text-sm text-plum-700 sm:text-base">
          Tap each card to open a small note.
        </p>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-3">
        {MOMENTS.map((item, index) => {
          const Icon = item.icon;
          const isOpen = Boolean(openIds[item.id]);

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: index * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <motion.button
                type="button"
                onClick={() => toggleCard(item.id)}
                aria-expanded={isOpen}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
                className="glass-card group flex h-full w-full flex-col items-start rounded-3xl p-7 text-left transition-shadow duration-300 hover:shadow-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-blush-400"
              >
                <div
                  className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border bg-gradient-to-br ${item.accent}`}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="font-serif text-2xl font-semibold text-plum-900">
                  {item.title}
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      key="content"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="mt-4 border-t border-blush-200/60 pt-4 text-sm leading-relaxed text-plum-700 sm:text-[0.95rem]">
                        {item.message}
                      </p>
                    </motion.div>
                  ) : (
                    <motion.p
                      key="hint"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="mt-3 text-xs font-medium tracking-wide text-blush-500/90 group-hover:text-blush-500"
                    >
                      Click to read →
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.button>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
