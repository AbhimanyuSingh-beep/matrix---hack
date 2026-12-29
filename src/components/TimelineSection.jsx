import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { SCHEDULE_EVENTS } from '../data/schedule';
import GlowingTimeline from './GlowingTimeline';
import SafeBoundary from './SafeBoundary';
import ScheduleHero from './ScheduleHero';
import SponsorWidgetStrip from './SponsorWidgetStrip';
import { SPRING_BEAM } from './motionPresets';

/**
 * Unified 23–24 Jan 2027 Schedule / Timeline section (`#schedule`).
 */
export default function TimelineSection({ events = SCHEDULE_EVENTS }) {
  const [expandedId, setExpandedId] = useState(() => events[0]?.id ?? null);
  const [showTop, setShowTop] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothPageProgress = useSpring(scrollYProgress, SPRING_BEAM);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 560);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash.startsWith('#event-')) {
      const targetId = hash.slice('#event-'.length);
      if (events.some((item) => item.id === targetId)) {
        setExpandedId(targetId);
        window.setTimeout(() => {
          document.getElementById(hash.slice(1))?.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
          });
        }, 120);
      }
    }
  }, [events]);

  return (
    <section id="schedule" aria-labelledby="schedule-heading" className="relative">
      <ScheduleHero stats={{ totalCount: events.length }} />

      {/* Sticky unified timeline header HUD */}
      <div
        id="timeline-controls"
        className="sticky top-16 z-30 border-b border-dashed border-[#8b94c2]/25 bg-[#0e0b20]/94 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-8">
          <div className="flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#f7f8ff] sm:text-[13px]">
            <span className="text-[#5ce1ff]" aria-hidden="true">
              $
            </span>
            <span>23–24 Jan 2027</span>
            <span className="hidden text-[#8b94c2] sm:inline">&middot;</span>
            <span className="hidden font-semibold text-[#c2c8e4] sm:inline">
              Timeline
            </span>
          </div>

          <span className="rounded-md border border-dashed border-[#5ce1ff]/60 bg-[#5ce1ff]/12 px-3 py-1 text-[11px] font-bold tracking-wider text-[#b8efff]">
            {String(events.length).padStart(2, '0')} MILESTONES
          </span>
        </div>

        {/* Scroll progress bar matching Blue -> Purple -> Amber tier gradient */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothPageProgress, transformOrigin: 'left' }}
          className="h-[2px] w-full origin-left will-change-transform bg-gradient-to-r from-[#4da3ff] via-[#b57cff] to-[#ffae42] shadow-[0_0_10px_rgba(92,225,255,0.65)]"
        />
      </div>

      <SafeBoundary>
        <SponsorWidgetStrip />
      </SafeBoundary>

      <GlowingTimeline
        events={events}
        showChapterBanners={false}
        expandedId={expandedId}
        onToggleExpand={setExpandedId}
      />

      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 18, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.85 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            style={{ bottom: 'calc(1.25rem + env(safe-area-inset-bottom, 0px))' }}
            className="fixed right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border-2 border-dashed border-[#5ce1ff]/70 bg-[#0e0b20]/95 text-[#f7f8ff] shadow-[0_0_20px_rgba(92,225,255,0.3)] transition hover:scale-105 hover:bg-[#5ce1ff]/18 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5ce1ff] sm:right-6"
          >
            <ArrowUp className="h-5 w-5" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </section>
  );
}
