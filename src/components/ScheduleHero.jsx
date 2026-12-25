import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import mmcMascot from '../assets/mmc-mascot.png';
import pixelMoonClouds from '../assets/pixel-moon-clouds.png';
import { heroRevealVariants } from './motionPresets';

const HERO_SPARKS = [
  { x: '8%', y: '20%', color: '#5ce1ff', size: 6, delay: '0.2s', dur: '3.8s' },
  { x: '18%', y: '68%', color: '#b57cff', size: 5, delay: '1.2s', dur: '4.4s' },
  { x: '30%', y: '14%', color: '#4da3ff', size: 4, delay: '2.0s', dur: '4.1s' },
  { x: '72%', y: '16%', color: '#ffae42', size: 6, delay: '0.7s', dur: '4.8s' },
  { x: '86%', y: '34%', color: '#5ce1ff', size: 5, delay: '1.7s', dur: '3.9s' },
  { x: '91%', y: '72%', color: '#b57cff', size: 4, delay: '2.5s', dur: '4.6s' },
];

/**
 * Pixel-terminal hero echoing `V1. PRIZES.yml`:
 * `$ V1. SCHEDULE.yml` + `# timeline_manifest: ...` + mascot + starry night moon.
 */
export default function ScheduleHero({ stats }) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const moonY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const moonScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.82], [1, 0]);
  const mascotY = useTransform(scrollYProgress, [0, 1], ['0%', '-20%']);
  const mascotRotate = useTransform(scrollYProgress, [0, 1], [0, -6]);

  return (
    <div
      ref={heroRef}
      className="relative flex min-h-[min(70svh,640px)] items-center justify-center overflow-hidden bg-[#0e0b20] px-5 pt-12 pb-14 sm:px-8 sm:pt-14 sm:pb-16"
    >
      {/* Subtle color-graded pixel moon & clouds (`457:2487`) */}
      <motion.div
        aria-hidden="true"
        style={{ y: moonY, scale: moonScale }}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <img
          src={pixelMoonClouds}
          alt=""
          className="mmc-pixel-art h-full w-full object-cover object-[50%_48%] opacity-38 brightness-[0.82] contrast-[1.15] saturate-[1.12]"
        />
      </motion.div>

      {/* Seamless blend down into `#0e0b20` starry mountain sky */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(10, 8, 24, 0.7) 0%, rgba(14, 11, 32, 0.44) 40%, rgba(14, 11, 32, 0.84) 78%, #0e0b20 100%)',
        }}
      />

      {/* Focused radial scrim behind headline so terminal typography is razor-sharp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(48% 50% at 50% 48%, rgba(10, 8, 24, 0.82) 0%, rgba(181, 124, 255, 0.08) 54%, transparent 84%)',
        }}
      />

      {/* Zero-blur ambient glow orbs in cyan / purple */}
      <div
        aria-hidden="true"
        className="mmc-nebula mmc-orb-blue pointer-events-none absolute -left-32 top-[4%] h-[420px] w-[420px] rounded-full"
      />
      <div
        aria-hidden="true"
        className="mmc-nebula mmc-orb-purple pointer-events-none absolute -right-32 bottom-[-6%] h-[420px] w-[420px] rounded-full"
        style={{ '--nebula-duration': '22s' }}
      />

      {/* Sweeping shooting star */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <span
          className="mmc-shooting-star absolute right-[12%] top-[18%] h-[2px] w-28 rounded-full bg-gradient-to-l from-transparent via-[#f7f8ff] to-[#5ce1ff] shadow-[0_0_12px_rgba(92,225,255,0.85)]"
          style={{ '--shoot-delay': '1.0s', '--shoot-duration': '10s' }}
        />
      </div>

      {/* Square pixel sparkles matching V1. PRIZES.yml sparkle accents */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {HERO_SPARKS.map((s, i) => (
          <span
            key={i}
            className="mmc-star-twinkle absolute rounded-[1px]"
            style={{
              left: s.x,
              top: s.y,
              width: `${s.size}px`,
              height: `${s.size}px`,
              backgroundColor: s.color,
              boxShadow: `0 0 10px ${s.color}`,
              '--twinkle-delay': s.delay,
              '--twinkle-duration': s.dur,
            }}
          />
        ))}
      </div>

      {/* Subtle retro scanlines (desktop/tablet) */}
      <div
        aria-hidden="true"
        className="mmc-scanlines hidden sm:block pointer-events-none absolute inset-0 opacity-45"
      />

      {/* Foreground Content */}
      <motion.div
        style={{ y: titleY, opacity: titleOpacity }}
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center will-change-transform"
      >
        {/* Terminal YAML Heading directly mirroring `$ V1. PRIZES.yml` */}
        <motion.h1
          id="schedule-heading"
          custom={0}
          variants={heroRevealVariants}
          initial="hidden"
          animate="visible"
          className="mmc-pixel-glow flex flex-wrap items-center justify-center gap-x-2 text-[clamp(1.18rem,3.8vw,2.35rem)] leading-[1.35] tracking-wide text-[#f7f8ff]"
          style={{ fontFamily: 'var(--font-pixel)' }}
        >
          <span className="text-[#5ce1ff]" aria-hidden="true">
            $
          </span>
          <span>V1. SCHEDULE</span>
          <span className="text-[#b57cff]">.yml</span>
          <span
            aria-hidden="true"
            className="mmc-cursor-blink ml-1 inline-block h-[0.92em] w-[0.45em] translate-y-[1px] bg-[#5ce1ff]"
          />
        </motion.h1>

        {/* YAML comment line echoing `# rewards_manifest: hackathon_v1` */}
        <motion.p
          custom={0.07}
          variants={heroRevealVariants}
          initial="hidden"
          animate="visible"
          className="mt-4 text-xs tracking-wide text-[#8b94c2] sm:text-[13px]"
        >
          # timeline_manifest: hackathon_v1 &middot; all times in IST (TBC)
        </motion.p>

        {/* Floating red-hooded pixel mascot (`457:2449` — matches firstprize.png mascot!) */}
        <motion.div
          style={{ y: mascotY, rotate: mascotRotate }}
          className="mt-6 mb-1 will-change-transform"
        >
          <motion.img
            custom={0.12}
            variants={heroRevealVariants}
            initial="hidden"
            animate="visible"
            src={mmcMascot}
            alt="Matrix Multimedia Club red-hooded pixel mascot"
            className="mmc-pixel-art mmc-float h-24 w-auto select-none drop-shadow-[0_14px_24px_rgba(77,163,255,0.34)] sm:h-28"
          />
        </motion.div>

        {/* 3 dashed mini-manifest counters mirroring the blue / purple / amber tier colors */}
        <motion.div
          custom={0.18}
          variants={heroRevealVariants}
          initial="hidden"
          animate="visible"
          className="mt-5 flex flex-wrap items-center justify-center gap-2.5 text-[11px] sm:text-xs"
        >
          <span className="rounded-md border border-dashed border-[#4da3ff]/75 bg-[#4da3ff]/10 px-3 py-1.5 text-[#a8d4ff]">
            <span className="font-bold text-[#f7f8ff]">
              {String(stats.preCount).padStart(2, '0')}
            </span>{' '}
            pre_event
          </span>
          <span className="rounded-md border border-dashed border-[#b57cff]/75 bg-[#b57cff]/10 px-3 py-1.5 text-[#e2cbff]">
            <span className="font-bold text-[#f7f8ff]">
              {String(stats.day1Count).padStart(2, '0')}
            </span>{' '}
            23_jan
          </span>
          <span className="rounded-md border border-dashed border-[#ffae42]/75 bg-[#ffae42]/10 px-3 py-1.5 text-[#ffd599]">
            <span className="font-bold text-[#f7f8ff]">
              {String(stats.day2Count).padStart(2, '0')}
            </span>{' '}
            24_jan
          </span>
        </motion.div>

        {/* Scroll CTA */}
        <motion.a
          href="#timeline-track"
          custom={0.24}
          variants={heroRevealVariants}
          initial="hidden"
          animate="visible"
          className="group mt-7 inline-flex flex-col items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#c2c8e4] transition hover:text-[#f7f8ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5ce1ff]"
        >
          <span>scroll_down()</span>
          <span className="mmc-scroll-bounce flex h-11 w-11 items-center justify-center rounded-full border border-dashed border-[#5ce1ff]/70 bg-[#5ce1ff]/10 text-[#f7f8ff] shadow-[0_0_20px_rgba(92,225,255,0.28)] transition group-hover:border-[#5ce1ff] group-hover:bg-[#5ce1ff]/20 active:scale-95">
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </span>
        </motion.a>
      </motion.div>
    </div>
  );
}
