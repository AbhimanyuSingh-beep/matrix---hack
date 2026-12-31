import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import matrixGroup from './assets/matrix-group.jpg';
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
          <div className="mx-auto flex h-full max-w-6xl items-center justify-between pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:px-8 lg:px-10">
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

        {/* Shared Matrix Club group photo footer */}
        <footer
          style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
          className="relative overflow-hidden border-t border-dashed border-[#8b94c2]/25 bg-[#0a0818]"
        >
          <div className="relative w-full overflow-hidden bg-[#0a0818]">
            <img
              src={matrixGroup}
              alt="The Matrix Club team group photo at VIT Bhopal University"
              width="2000"
              height="454"
              className="block h-auto w-full object-cover"
            />
            {/* Gentle top/bottom edge fades so faces stay bright & unobstructed */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(11,8,27,0.62) 0%, rgba(11,8,27,0) 13%, rgba(10,8,24,0) 86%, rgba(10,8,24,0.82) 100%)',
              }}
            />
          </div>
          {/* Unique terminal-highlighted tagline strip below the group photo */}
          <div className="border-y border-dashed border-[#5ce1ff]/30 bg-gradient-to-r from-[#0a0818] via-[#131032] to-[#0a0818] px-4 py-5 text-center sm:px-8 sm:py-6">
            <div className="mx-auto inline-flex max-w-full flex-col items-center gap-2 rounded-xl border border-dashed border-[#5ce1ff]/50 bg-[#0d0a22]/85 px-5 py-3 shadow-[0_0_28px_rgba(92,225,255,0.16),0_0_48px_rgba(181,124,255,0.12)] sm:px-8 sm:py-3.5">
              <p
                className="flex flex-wrap items-center justify-center gap-x-2 text-[11px] uppercase tracking-[0.12em] text-[#f7f8ff] sm:text-[13px] md:text-[15px]"
                style={{ fontFamily: 'var(--font-pixel)' }}
              >
                <span className="text-[#5ce1ff]" aria-hidden="true">
                  $
                </span>
                <span className="mmc-gold-text">Team Behind</span>
                <span className="text-[#f7f8ff]">Tatva &apos;27</span>
              </p>
              <p className="text-[11px] tracking-wide text-[#c2c8e4] sm:text-xs">
                <span className="text-[#b57cff]">//</span> the builders, dreamers &amp; late-night crew of{' '}
                <span className="font-semibold text-[#f0f3ff]">The Matrix Club</span>
              </p>
            </div>
          </div>

          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 bg-[#0a0818] py-5 pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] text-[11px] text-[#8b94c2] sm:flex-row sm:px-8 lg:px-10">
            <span className="inline-flex items-center gap-2">
              <img
                src={matrixLogo}
                alt=""
                aria-hidden="true"
                className="h-5 w-auto shrink-0 object-contain opacity-90"
              />
              <span>The Matrix Club &middot; VIT Bhopal University</span>
            </span>
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#c2c8e4]">
              <span className="text-[#5ce1ff]" aria-hidden="true">
                $
              </span>{' '}
              24 hours &middot; build bold &middot; ship tatva &apos;27
            </span>
            <span>Tatva &apos;27 &middot; 24-Hour Hackathon</span>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
