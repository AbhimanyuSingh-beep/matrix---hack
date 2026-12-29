import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import doomDeskBg from './assets/doom-desk-bg.png';
import matrixLogo from './assets/matrix-logo.png';
import CoordinatorsSection from './components/CoordinatorsSection';
import { EASE_OUT_EXPO, SPRING_TACTILE } from './components/motionPresets';
import SafeBoundary from './components/SafeBoundary';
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
 * Unified The Matrix Club (Tatva '27) preview app hosting both `SchedulePage`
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
              className="flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5ce1ff]"
            >
              <img
                src={matrixLogo}
                alt="The Matrix Club official logo"
                className="h-9 w-auto shrink-0 object-contain drop-shadow-[0_0_12px_rgba(92,225,255,0.4)] sm:h-10"
              />
              <span className="hidden text-[10px] font-semibold uppercase tracking-[0.2em] text-[#c2c8e4] sm:inline">
                The Matrix Club
              </span>
            </button>

            <nav
              aria-label="Primary navigation"
              className="flex items-center gap-6 text-[11px] uppercase tracking-[0.16em] sm:gap-8"
            >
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
            </nav>

            <span className="hidden rounded-sm border border-dashed border-[#b57cff]/65 bg-[#b57cff]/12 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#e2cbff] sm:inline-flex">
              Tatva &apos;27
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
              {page === 'prizes' ? (
                <SafeBoundary fallback={<div className="p-10 text-center text-sm text-[#c2c8e4]">Prizes view could not load — please refresh.</div>}>
                  <PrizesPage />
                </SafeBoundary>
              ) : (
                <SafeBoundary fallback={<div className="p-10 text-center text-sm text-[#c2c8e4]">Schedule view could not load — please refresh.</div>}>
                  <SchedulePage />
                </SafeBoundary>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Shared Faculty & Student Coordinators contact section */}
        <CoordinatorsSection />

        {/* Shared cinematic pixel Doom-desk footer (replaces old red-mascot camp banner) */}
        <footer
          style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
          className="relative overflow-hidden border-t border-dashed border-[#ffae42]/28 bg-[#0a0818]"
        >
          <div className="relative h-60 w-full overflow-hidden sm:h-80 lg:h-[420px]">
            <img
              src={doomDeskBg}
              alt="Doom Slayer hacking at a retro pixel CRT desk overlooking a sunset valley"
              className="mmc-pixel-art h-full w-full object-cover object-[50%_54%] opacity-92 contrast-[1.06] saturate-[1.06]"
            />
            {/* Seamless twilight purple/indigo blend into page above & credit bar below */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, #110d24 0%, rgba(17,13,36,0.12) 18%, rgba(10,8,24,0.08) 70%, #0a0818 100%)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 80% 90% at 50% 50%, transparent 45%, rgba(10,8,24,0.58) 100%)',
              }}
            />
            {/* Floating terminal caption badge inside the scene */}
            <div className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 sm:bottom-5">
              <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-dashed border-[#ffae42]/65 bg-[#0a0818]/86 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#ffd599] shadow-[0_0_20px_rgba(255,174,66,0.24)] sm:text-[11px]">
                <span className="text-[#5ce1ff]" aria-hidden="true">
                  $
                </span>
                <span>24 hours &middot; build bold &middot; ship tatva &apos;27</span>
              </span>
            </div>
          </div>
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 bg-[#0a0818] px-5 py-5 text-[11px] text-[#8b94c2] sm:flex-row sm:px-8 lg:px-10">
            <span className="inline-flex items-center gap-2">
              <img
                src={matrixLogo}
                alt=""
                aria-hidden="true"
                className="h-5 w-auto shrink-0 object-contain opacity-90"
              />
              <span>The Matrix Club &middot; VIT Bhopal University</span>
            </span>
            <span>Tatva &apos;27 &middot; 24-Hour Hackathon</span>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
