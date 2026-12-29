import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import AmbientBackground from './components/AmbientBackground.jsx';
import WelcomeScreen from './components/WelcomeScreen.jsx';
import ApologyLetter from './components/ApologyLetter.jsx';
import LittleThingsMatter from './components/LittleThingsMatter.jsx';
import SmallPromise from './components/SmallPromise.jsx';
import InteractiveHeart from './components/InteractiveHeart.jsx';
import FinalMessage from './components/FinalMessage.jsx';

const NAV_ITEMS = [
  { href: '#apology', label: 'Apology' },
  { href: '#little-things', label: 'Little Things' },
  { href: '#promise', label: 'Promise' },
  { href: '#interactive-heart', label: 'Grow' },
  { href: '#final-message', label: 'Note' },
];

export default function App() {
  const [started, setStarted] = useState(false);

  const handleStart = () => {
    setStarted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRestart = () => {
    setStarted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden text-plum-900">
      <AmbientBackground />

      <AnimatePresence mode="wait">
        {!started ? (
          <WelcomeScreen key="welcome" onStart={handleStart} />
        ) : (
          <motion.div
            key="story"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10"
          >
            {/* Subtle floating navigation */}
            <header className="sticky top-4 z-30 mx-auto flex max-w-fit justify-center px-4 pt-4">
              <nav
                aria-label="Sections"
                className="glass-pill flex items-center gap-1 rounded-full px-3 py-1.5 shadow-soft sm:gap-2 sm:px-4"
              >
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="rounded-full px-3 py-1 text-xs font-medium text-plum-700 transition-colors hover:bg-blush-100/80 hover:text-blush-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blush-400 sm:text-[0.8125rem]"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </header>

            <main>
              <ApologyLetter />
              <LittleThingsMatter />
              <SmallPromise />
              <InteractiveHeart />
              <FinalMessage onRestart={handleRestart} />
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
