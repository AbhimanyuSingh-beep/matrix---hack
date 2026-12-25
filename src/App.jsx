import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import footerCampScene from './assets/footer-camp-scene.png';
import { EASE_OUT_EXPO, SPRING_TACTILE } from './components/motionPresets';
import PrizesPage from './pages/PrizesPage';
import SchedulePage from './pages/SchedulePage';

const NAV_PAGES = [
  { id: 'schedule', label: 'Schedule' },
  { id: 'prizes', label: 'Prizes' },
];

function getInitialPage() {
  return window.location.hash === '#prizes' ? 'prizes' : 'schedule';
}

/**
 * Unified Matrix Multimedia Club preview app hosting both `SchedulePage`
 * (`$ V1. SCHEDULE.yml`) and `PrizesPage` (`$ V1. PRIZES.yml`).
 */
export default function App() {
  const [page, setPage] = useState(getInitialPage);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#prizes') {
        setPage('prizes');
      } else if (
        window.location.hash === '#schedule' ||
        window.location.hash.startsWith('#event-')
      ) {
        setPage('schedule');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (nextPage) => {
    setPage(nextPage);
    window.history.replaceState(null, '', `#${nextPage}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-[100svh] flex-col bg-[#0a0818] text-[#f7f8ff]">
        {/* Sticky Navigation Bar with live Schedule / Prizes switching */}
        <header className="sticky top-0 z-40 h-16 border-b border-dashed border-[#8b94c2]/22 bg-[#0a0818]/92 backdrop-blur-md">
          <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-4 sm:px-8 lg:px-10">
            <button
              type="button"
              onClick={() => navigate('schedule')}
              className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5ce1ff]"
            >
              <span
                className="text-sm tracking-wide text-[#f7f8ff]"
                style={{
                  fontFamily: 'var(--font-pixel)',
                  textShadow: '0 0 16px rgba(92, 225, 255, 0.45)',
                }}
              >
                MMC
              </span>
              <span className="hidden text-[10px] uppercase tracking-[0.2em] text-[#c2c8e4] sm:inline">
                Matrix Multimedia Club
              </span>
            </button>

            <nav
              aria-label="Primary navigation"
              className="flex items-center gap-4 text-[11px] uppercase tracking-[0.16em] sm:gap-6"
            >
              <span className="hidden text-[#8b94c2] md:inline">Events</span>

              {NAV_PAGES.map((item) => {
                const isActive = page === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigate(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative py-2 uppercase transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5ce1ff] ${
                      isActive
                        ? 'font-semibold text-[#f7f8ff]'
                        : 'text-[#c2c8e4] hover:text-[#f7f8ff]'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="navActiveUnderline"
                        transition={SPRING_TACTILE}
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[#5ce1ff] shadow-[0_0_10px_rgba(92,225,255,0.85)]"
                      />
                    )}
                  </button>
                );
              })}

              <span className="hidden text-[#8b94c2] md:inline">Tracks</span>
              <span className="hidden text-[#8b94c2] md:inline">FAQ</span>
            </nav>

            <span className="hidden rounded-sm border border-dashed border-[#b57cff]/65 bg-[#b57cff]/12 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#e2cbff] sm:inline-flex">
              VIT Bhopal
            </span>
          </div>
        </header>

        {/* Active Page View */}
        <div className="flex-1">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={page}
              initial={{ opacity: 0, y: 10 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { duration: 0.28, ease: EASE_OUT_EXPO },
              }}
              exit={{
                opacity: 0,
                y: -8,
                transition: { duration: 0.16, ease: EASE_OUT_EXPO },
              }}
            >
              {page === 'prizes' ? <PrizesPage /> : <SchedulePage />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Shared pixel campfire footer */}
        <footer
          style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
          className="relative overflow-hidden bg-[#110d24]"
        >
          <div className="relative h-44 w-full overflow-hidden sm:h-64 lg:h-72">
            <img
              src={footerCampScene}
              alt="Matrix Multimedia Club pixel mascot by a campfire next to a camper van under a full moon"
              decoding="async"
              className="mmc-pixel-art h-full w-full object-cover object-[50%_68%] opacity-88 contrast-[1.08] saturate-[1.1]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0818] via-[#110d24]/15 to-[#110d24]/92"
            />
          </div>
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 bg-[#0a0818] px-5 py-5 text-[11px] text-[#8b94c2] sm:flex-row sm:px-8 lg:px-10">
            <span>Matrix Multimedia Club &middot; VIT Bhopal</span>
            <span>Schedule &amp; Prizes &middot; Hackathon v1</span>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
