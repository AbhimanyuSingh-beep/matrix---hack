import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { ArrowUp, Download } from 'lucide-react';
import { SCHEDULE_EVENTS, SCHEDULE_PHASES } from '../data/schedule';
import { downloadScheduleTxt } from '../utils/calendar';
import GlowingTimeline from './GlowingTimeline';
import ScheduleHero from './ScheduleHero';
import { SPRING_BEAM, SPRING_TACTILE } from './motionPresets';

const PHASE_PILL_STYLE = {
  all: 'border-[#5ce1ff]/75 bg-[#5ce1ff]/16 shadow-[0_0_16px_rgba(92,225,255,0.22)]',
  'pre-event': 'border-[#4da3ff]/75 bg-[#4da3ff]/16 shadow-[0_0_16px_rgba(77,163,255,0.22)]',
  'day-1': 'border-[#b57cff]/75 bg-[#b57cff]/16 shadow-[0_0_16px_rgba(181,124,255,0.22)]',
  'day-2': 'border-[#ffae42]/75 bg-[#ffae42]/16 shadow-[0_0_16px_rgba(255,174,66,0.22)]',
};

/**
 * Drop-in Schedule / Timeline section (`#schedule`) matching `V1. PRIZES.yml`.
 */
export default function TimelineSection({ events = SCHEDULE_EVENTS }) {
  const [activePhase, setActivePhase] = useState('all');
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
        setActivePhase('all');
        setExpandedId(targetId);
        window.setTimeout(() => {
          document.getElementById(hash.slice(1))?.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
          });
        }, 250);
      }
    }
  }, [events]);

  const filteredEvents = useMemo(() => {
    if (activePhase === 'all') return events;
    return events.filter((item) => item.phase === activePhase);
  }, [events, activePhase]);

  const stats = useMemo(() => {
    const preCount = events.filter((e) => e.phase === 'pre-event').length;
    const day1Count = events.filter((e) => e.phase === 'day-1').length;
    const day2Count = events.filter((e) => e.phase === 'day-2').length;
    return {
      total: events.length,
      preCount,
      day1Count,
      day2Count,
      hackCount: day1Count + day2Count,
    };
  }, [events]);

  const handlePhaseSelect = (phaseId) => {
    setActivePhase(phaseId);
    const nextList =
      phaseId === 'all'
        ? events
        : events.filter((item) => item.phase === phaseId);
    if (nextList.length > 0 && !nextList.some((e) => e.id === expandedId)) {
      setExpandedId(nextList[0].id);
    }
    const track = document.getElementById('timeline-controls');
    if (track && window.scrollY > track.offsetTop + 120) {
      track.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="schedule" aria-labelledby="schedule-heading" className="relative">
      <ScheduleHero stats={stats} />

      {/* Sticky stage filter HUD */}
      <div
        id="timeline-controls"
        className="sticky top-16 z-30 border-b border-dashed border-[#8b94c2]/25 bg-[#0e0b20]/94 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2.5 px-3.5 py-2.5 sm:gap-3 sm:px-8 sm:py-3">
          <div
            role="group"
            aria-label="Filter schedule by stage"
            className="mmc-no-scrollbar flex min-w-0 flex-1 flex-nowrap items-center gap-1.5 overflow-x-auto py-0.5"
          >
            {SCHEDULE_PHASES.map((phase) => {
              const isSelected = activePhase === phase.id;
              return (
                <button
                  key={phase.id}
                  type="button"
                  onClick={() => handlePhaseSelect(phase.id)}
                  aria-pressed={isSelected}
                  className={`relative min-h-[36px] shrink-0 whitespace-nowrap rounded-md px-3 py-1.5 text-[11px] font-semibold tracking-wider transition active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5ce1ff] sm:text-xs ${
                    isSelected
                      ? 'text-[#f7f8ff]'
                      : 'text-[#c2c8e4] hover:text-[#f7f8ff]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeStagePill"
                      transition={SPRING_TACTILE}
                      aria-hidden="true"
                      className={`absolute inset-0 rounded-md border border-dashed ${
                        PHASE_PILL_STYLE[phase.id] ?? PHASE_PILL_STYLE.all
                      }`}
                    />
                  )}
                  <span className="relative z-10">{phase.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => downloadScheduleTxt(filteredEvents)}
            aria-label="Download SCHEDULE.txt"
            className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-md border border-dashed border-[#5ce1ff]/55 bg-[#5ce1ff]/10 px-2.5 py-1.5 text-[11px] font-medium text-[#f7f8ff] transition hover:border-[#5ce1ff] hover:bg-[#5ce1ff]/20 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5ce1ff] sm:px-3"
          >
            <Download className="h-3.5 w-3.5 text-[#5ce1ff]" aria-hidden="true" />
            <span className="hidden sm:inline">SCHEDULE.txt</span>
            <span className="sm:hidden">.txt</span>
          </button>
        </div>

        {/* Scroll progress bar matching Blue -> Purple -> Amber tier gradient */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothPageProgress, transformOrigin: 'left' }}
          className="h-[2px] w-full origin-left will-change-transform bg-gradient-to-r from-[#4da3ff] via-[#b57cff] to-[#ffae42] shadow-[0_0_10px_rgba(92,225,255,0.65)]"
        />
      </div>

      <GlowingTimeline
        events={filteredEvents}
        showChapterBanners={activePhase === 'all'}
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
