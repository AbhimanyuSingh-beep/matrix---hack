import { Fragment, useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { PixelTimelineRocket } from './BackgroundVehicles';
import PhaseBanner from './PhaseBanner';
import SafeBoundary from './SafeBoundary';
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

        {/* Scroll-drawn rocket exhaust beam flowing Blue -> Purple -> Amber matching stage tiers */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-32 left-[34px] top-10 z-[15] w-[6px] -translate-x-1/2 sm:left-[50px] md:left-1/2"
        >
          {/* Soft plasma bloom halo (desktop/tablet) */}
          <motion.div
            style={{ scaleY: smoothProgress, transformOrigin: 'top' }}
            className="hidden h-full w-full origin-top will-change-transform rounded-full bg-gradient-to-b from-[#4da3ff] via-[#b57cff] to-[#ffae42] opacity-70 blur-[8px] md:block"
          />
          {/* Outer exhaust stream */}
          <motion.div
            style={{ scaleY: smoothProgress, transformOrigin: 'top' }}
            className="absolute inset-0 h-full w-full origin-top will-change-transform rounded-full bg-gradient-to-b from-[#4da3ff]/90 via-[#b57cff] to-[#ffae42] shadow-[0_0_18px_rgba(181,124,255,0.75)]"
          />
          {/* Hot white-gold rocket core */}
          <motion.div
            style={{ scaleY: smoothProgress, transformOrigin: 'top' }}
            className="absolute inset-y-0 left-1/2 h-full w-[2px] -translate-x-1/2 origin-top will-change-transform rounded-full bg-gradient-to-b from-[#5ce1ff]/75 via-[#f7f8ff]/90 to-[#fff4cc]"
          />

          {/* Downward pixel rocket blazing along the scroll-drawn beam */}
          <motion.div
            style={{ top: beaconTop }}
            className="absolute left-1/2 -translate-x-1/2 will-change-transform"
          >
            <SafeBoundary
              fallback={
                <span className="-mt-2 block h-4 w-4 rounded-full bg-[#f7f8ff] shadow-[0_0_14px_4px_rgba(92,225,255,0.85),0_0_26px_8px_rgba(181,124,255,0.55)]" />
              }
            >
              <PixelTimelineRocket />
            </SafeBoundary>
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
          <p className="mt-2.5 max-w-[54ch] text-[11px] text-[#8b94c2]">
            # timings are tentative and may be adjusted depending on the number
            of registered teams
          </p>
        </motion.div>
      </div>
    </div>
  );
}
