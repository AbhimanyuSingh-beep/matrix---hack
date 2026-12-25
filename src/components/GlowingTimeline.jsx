import { Fragment, useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import PhaseBanner from './PhaseBanner';
import TimelineAtmosphere from './TimelineAtmosphere';
import TimelineMilestone from './TimelineMilestone';
import { SPRING_BEAM } from './motionPresets';

/**
 * Scroll-driven glowing vertical timeline styled to match `V1. PRIZES.yml`:
 * dashed blue / purple / amber tier cards, matching laser beam gradient,
 * starry night sky, and stepped pixel-art mountain horizon.
 */
export default function GlowingTimeline({
  events,
  showChapterBanners,
  expandedId,
  onToggleExpand,
}) {
  const trackRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 72%', 'end 68%'],
  });

  const smoothProgress = useSpring(scrollYProgress, SPRING_BEAM);
  const beaconTop = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  let lastPhase = null;

  return (
    <div id="timeline-track" className="relative overflow-x-clip bg-[#0e0b20]">
      <TimelineAtmosphere scrollYProgress={smoothProgress} />

      <div
        ref={trackRef}
        className="relative z-10 mx-auto max-w-6xl px-4 pb-36 pt-6 sm:px-8 md:pb-44 md:pt-10"
      >
        {/* Base dashed spine (34px at px-4, 50px at sm:px-8, center at md+) */}
        <div
          aria-hidden="true"
          className="mmc-dashed-spine-v pointer-events-none absolute bottom-32 left-[34px] top-10 w-[2px] -translate-x-1/2 sm:left-[50px] md:left-1/2"
        />

        {/* Scroll-drawn neon beam flowing Blue -> Purple -> Amber matching stage tiers */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-32 left-[34px] top-10 w-[4px] -translate-x-1/2 sm:left-[50px] md:left-1/2"
        >
          <motion.div
            style={{ scaleY: smoothProgress, transformOrigin: 'top' }}
            className="hidden md:block h-full w-full origin-top will-change-transform rounded-full bg-gradient-to-b from-[#4da3ff] via-[#b57cff] to-[#ffae42] opacity-65 blur-[8px]"
          />
          <motion.div
            style={{ scaleY: smoothProgress, transformOrigin: 'top' }}
            className="absolute inset-0 h-full w-full origin-top will-change-transform rounded-full bg-gradient-to-b from-[#4da3ff] via-[#b57cff] to-[#ffae42] shadow-[0_0_16px_rgba(181,124,255,0.7)]"
          />

          <motion.div
            style={{ top: beaconTop }}
            className="absolute left-1/2 will-change-transform -translate-x-1/2 -translate-y-1/2"
          >
            <span className="block h-4 w-4 rounded-full bg-[#f7f8ff] shadow-[0_0_14px_4px_rgba(92,225,255,0.85),0_0_26px_8px_rgba(181,124,255,0.55)]" />
          </motion.div>
        </div>

        {/* Alternating stage gates & dashed milestone cards */}
        <ol className="relative space-y-2 md:space-y-4">
          {events.map((item, idx) => {
            const insertBanner = showChapterBanners && item.phase !== lastPhase;
            lastPhase = item.phase;
            const isLeft = idx % 2 === 0;

            return (
              <Fragment key={item.id}>
                {insertBanner && <PhaseBanner phase={item.phase} />}
                <TimelineMilestone
                  item={item}
                  index={idx}
                  isLeft={isLeft}
                  isExpanded={expandedId === item.id}
                  onToggle={() =>
                    onToggleExpand(expandedId === item.id ? null : item.id)
                  }
                />
              </Fragment>
            );
          })}
        </ol>

        {/* Subtle terminal echo note matching V1. PRIZES.yml footer */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="relative z-20 mx-auto mt-16 flex flex-col items-start pl-12 md:mt-20 md:items-center md:pl-0 md:text-center"
        >
          <p className="text-xs text-[#c2c8e4] sm:text-sm">
            <span className="font-bold text-[#5ce1ff]" aria-hidden="true">
              $
            </span>{' '}
            echo &quot;track every milestone. ship on time.&quot;
          </p>
          <p className="mt-2.5 max-w-[48ch] text-[11px] text-[#8b94c2]">
            # items marked tbc are provisional &middot; edit{' '}
            <code className="rounded bg-[#f7f8ff]/8 px-1.5 py-0.5 text-[#c2c8e4]">
              src/data/schedule.js
            </code>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
