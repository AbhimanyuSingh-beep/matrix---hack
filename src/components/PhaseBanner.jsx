import { motion } from 'motion/react';
import { VIEWPORT_MILESTONE, chapterBannerVariants } from './motionPresets';

const PHASE_COPY = {
  'pre-event': {
    badge: 'STAGE_00',
    yaml: 'tier: pre_event',
    title: 'PRE-EVENT',
    subtitle: '# workshops, screenings & warmups from Figma',
    border: 'border-[#4da3ff]/80',
    badgeClass: 'border-[#4da3ff]/65 bg-[#4da3ff]/15 text-[#9fd0ff]',
    glow: 'shadow-[0_0_32px_rgba(77,163,255,0.18)]',
    titleColor: 'text-[#a8d4ff]',
  },
  'day-1': {
    badge: 'STAGE_01',
    yaml: 'date: 23_january',
    title: 'DAY 01',
    subtitle: '# speaker session, inauguration, round 1 & round 2',
    border: 'border-[#b57cff]/80',
    badgeClass: 'border-[#b57cff]/65 bg-[#b57cff]/15 text-[#e2cbff]',
    glow: 'shadow-[0_0_32px_rgba(181,124,255,0.18)]',
    titleColor: 'text-[#dfc4ff]',
  },
  'day-2': {
    badge: 'STAGE_02',
    yaml: 'date: 24_january',
    title: 'DAY 02',
    subtitle: '# final submission, code freeze, demos & closing',
    border: 'border-[#ffae42]/80',
    badgeClass: 'border-[#ffae42]/65 bg-[#ffae42]/15 text-[#ffd599]',
    glow: 'shadow-[0_0_32px_rgba(255,174,66,0.18)]',
    titleColor: 'text-[#ffd599]',
  },
};

/**
 * Dashed retro-terminal stage gate matching the tier cards in `V1. PRIZES.yml`
 * (blue for Pre-Event, purple for Day 1, amber for Day 2).
 */
export default function PhaseBanner({ phase }) {
  const meta = PHASE_COPY[phase] ?? PHASE_COPY['pre-event'];

  return (
    <motion.div
      id={`chapter-${phase}`}
      variants={chapterBannerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_MILESTONE}
      className="relative z-20 mx-auto my-8 flex flex-col items-start pl-12 first:mt-2 md:my-14 md:items-center md:pl-0 md:text-center"
    >
      <div
        className={`relative w-full max-w-md overflow-hidden rounded-xl border-2 border-dashed bg-[#130e29]/95 px-5 py-4 sm:px-7 sm:py-5 md:backdrop-blur-md ${meta.border} ${meta.glow}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-[10px]">
          <span
            className={`rounded-sm border px-2 py-0.5 font-bold tracking-[0.14em] ${meta.badgeClass}`}
          >
            {meta.badge}
          </span>
          <span className="text-[#8b94c2]">{meta.yaml}</span>
        </div>

        <h3
          className={`mt-3 text-base tracking-wide sm:text-lg ${meta.titleColor}`}
          style={{ fontFamily: 'var(--font-pixel)' }}
        >
          {meta.title}
        </h3>
        <p className="mt-2 text-xs text-[#c2c8e4]">{meta.subtitle}</p>
      </div>
    </motion.div>
  );
}
