import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowUpRight, Calendar } from 'lucide-react';
import gfgLogo from '../assets/sponsors/gfg-official.svg';
import hack2skillLogo from '../assets/sponsors/hack2skill.png';
import osenLogo from '../assets/sponsors/osen-white.png';
import soaiverseLogo from '../assets/sponsors/soaiverse.png';
import unstopLogo from '../assets/sponsors/unstop-white.svg';
import matrixLogo from '../assets/matrix-logo.png';
import pixelMoonClouds from '../assets/pixel-moon-clouds.png';
import { PixelSkyShip } from './BackgroundVehicles';
import DoomMascot from './DoomMascot';
import LiveCountdown from './LiveCountdown';
import SafeBoundary from './SafeBoundary';
import { heroRevealVariants } from './motionPresets';

const HERO_SPONSORS = [
  { id: 'soaiverse', name: 'SoAIverse' },
  { id: 'osen', name: 'OSEN' },
  { id: 'unstop', name: 'Unstop' },
  { id: 'gfg', name: 'GeeksforGeeks' },
  { id: 'hack2skill', name: 'Hack2Skill' },
];

function HeroSponsorMini({ id, name }) {
  switch (id) {
    case 'soaiverse':
      return (
        <span className="inline-flex shrink-0 items-center gap-1">
          <img
            src={soaiverseLogo}
            alt={name}
            className="h-3.5 w-3.5 rounded-[2px] border border-[#f7f8ff]/20 object-cover"
          />
          <span className="text-[10px] font-bold text-[#f7f8ff]">SoAIverse</span>
        </span>
      );
    case 'osen':
      return (
        <img
          src={osenLogo}
          alt={name}
          className="h-3.5 w-auto shrink-0 object-contain"
        />
      );
    case 'unstop':
      return (
        <img
          src={unstopLogo}
          alt={name}
          className="h-3.5 w-auto shrink-0 object-contain"
        />
      );
    case 'gfg':
      return (
        <span className="inline-flex shrink-0 items-center gap-1">
          <img
            src={gfgLogo}
            alt={name}
            className="h-3 w-auto shrink-0 object-contain"
          />
          <span className="text-[10px] font-bold text-[#62d67c]">GFG</span>
        </span>
      );
    case 'hack2skill':
    default:
      return (
        <span className="inline-flex shrink-0 items-center gap-1">
          <img
            src={hack2skillLogo}
            alt={name}
            className="h-3 w-[32px] shrink-0 object-contain"
          />
          <span className="text-[10px] font-bold text-[#d4daf0]">Hack2Skill</span>
        </span>
      );
  }
}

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
      className="relative flex min-h-[min(66svh,600px)] items-center justify-center overflow-hidden bg-[#0e0b20] px-5 pt-20 pb-8 sm:px-8 sm:pt-[92px] sm:pb-10"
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

      {/* Retro pixel rocket ship towing major sponsors flag cleanly above headline (tablet/desktop) */}
      <SafeBoundary>
        <PixelSkyShip className="absolute inset-x-0 top-[10px] z-[6] hidden sm:block" />
      </SafeBoundary>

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
        {/* Classic pixel-terminal Hackathon Title Heading */}
        <motion.h1
          id="schedule-heading"
          custom={0}
          variants={heroRevealVariants}
          initial="hidden"
          animate="visible"
          className="mmc-pixel-glow flex flex-wrap items-center justify-center gap-x-2.5 text-[clamp(1.7rem,5.2vw,3.2rem)] leading-[1.24] tracking-wide text-[#f7f8ff]"
          style={{ fontFamily: 'var(--font-pixel)' }}
        >
          <span className="text-[#5ce1ff]" aria-hidden="true">
            $
          </span>
          <span>TATVA</span>
          <span className="text-[#b57cff]">&apos;27</span>
          <span
            aria-hidden="true"
            className="mmc-cursor-blink ml-0.5 inline-block h-[0.86em] w-[0.42em] translate-y-[1px] bg-[#5ce1ff]"
          />
        </motion.h1>

        {/* Official Matrix Club Logo + Name directly below Hackathon Name */}
        <motion.p
          custom={0.05}
          variants={heroRevealVariants}
          initial="hidden"
          animate="visible"
          className="mt-2.5 inline-flex items-center justify-center gap-2 text-sm font-extrabold uppercase tracking-[0.2em] text-[#f7f8ff] sm:text-[15px]"
        >
          <img
            src={matrixLogo}
            alt="The Matrix Club logo"
            className="h-5 w-auto shrink-0 object-contain drop-shadow-[0_0_8px_rgba(92,225,255,0.45)] sm:h-6"
          />
          <span>
            The Matrix Club <span className="text-[#5ce1ff]">&middot;</span>{' '}
            <span className="font-semibold text-[#c9d1ee]">VIT Bhopal</span>
          </span>
        </motion.p>

        {/* Major Sponsors row directly below Club Name */}
        <motion.a
          href="#prizes"
          custom={0.09}
          variants={heroRevealVariants}
          initial="hidden"
          animate="visible"
          className="mt-2.5 inline-flex max-w-full flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 rounded-full border border-dashed border-[#5ce1ff]/45 bg-[#0e0b24]/75 px-3.5 py-1.5 transition hover:border-[#5ce1ff]/80 hover:bg-[#130f30]/90"
        >
          <span className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#8b94c2]">
            powered by
          </span>
          <span className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
            {HERO_SPONSORS.map((sponsor, idx) => (
              <span key={sponsor.id} className="inline-flex items-center gap-2.5">
                {idx > 0 && (
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-[1px] bg-[#8b94c2]/35"
                  />
                )}
                <HeroSponsorMini id={sponsor.id} name={sponsor.name} />
              </span>
            ))}
          </span>
        </motion.a>

        {/* Centered clean full-body chibi Doom mascot */}
        <motion.div
          style={{ y: mascotY, rotate: mascotRotate }}
          className="mt-2.5 mb-0.5 sm:mt-3 will-change-transform"
        >
          <motion.div
            custom={0.12}
            variants={heroRevealVariants}
            initial="hidden"
            animate="visible"
          >
            <DoomMascot imgClassName="h-32 sm:h-40" />
          </motion.div>
        </motion.div>

        {/* Live countdown echoing Figma `Hurry Up!` urgency widget */}
        <motion.div custom={0.15} variants={heroRevealVariants} initial="hidden" animate="visible">
          <LiveCountdown />
        </motion.div>

        {/* Highlighted event date ONCE — huge, unmistakable & high-contrast */}
        <motion.a
          href="#timeline-controls"
          custom={0.16}
          variants={heroRevealVariants}
          initial="hidden"
          animate="visible"
          className="mt-4 inline-flex items-center gap-3 rounded-xl border-2 border-dashed border-[#5ce1ff] bg-[#5ce1ff]/16 px-6 py-3 text-xl font-extrabold tracking-[0.07em] text-[#f7f8ff] shadow-[0_0_30px_rgba(92,225,255,0.34)] transition hover:bg-[#5ce1ff]/24 active:scale-95 sm:px-8 sm:py-3.5 sm:text-3xl md:text-[2.15rem]"
        >
          <Calendar className="h-6 w-6 shrink-0 text-[#5ce1ff] sm:h-7 sm:w-7 md:h-8 md:w-8" aria-hidden="true" />
          <span>23–24 JAN 2027</span>
        </motion.a>

        {/* Venue, scale & prize pool (no repeated date) */}
        <motion.p
          custom={0.18}
          variants={heroRevealVariants}
          initial="hidden"
          animate="visible"
          className="mt-3.5 flex max-w-[66ch] flex-wrap items-center justify-center gap-x-2 gap-y-2 text-[13px] leading-relaxed text-[#dce2f7] sm:text-[15px]"
        >
          <span className="font-bold text-[#f7f8ff]">AB-2 Auditorium 1 &amp; 2</span>
          <span aria-hidden="true" className="text-[#8b94c2]">&middot;</span>
          <span className="font-bold text-[#d8baff]">200+ squads</span>
          <span className="w-full" aria-hidden="true" />
          <span className="inline-block whitespace-nowrap rounded-sm border border-[#ffd154]/60 bg-[#ffd154]/14 px-2.5 py-0.5 font-extrabold text-[#ffe394] shadow-[0_0_16px_rgba(255,209,84,0.22)]">
            ₹10–12L+ in AI credits
          </span>
          <span className="font-semibold text-[#f7f8ff]">
            &middot; internships, trophies &amp; more.
          </span>
        </motion.p>

        {/* Milestones shortcut (no duplicate date) + highlighted Prizes CTA */}
        <motion.div
          custom={0.2}
          variants={heroRevealVariants}
          initial="hidden"
          animate="visible"
          className="mt-4 flex flex-wrap items-center justify-center gap-2.5 text-xs sm:text-[13px]"
        >
          <a
            href="#timeline-controls"
            className="rounded-md border border-dashed border-[#4da3ff]/80 bg-[#4da3ff]/12 px-3.5 py-1.5 font-semibold text-[#b8dcff] transition hover:border-[#4da3ff] hover:bg-[#4da3ff]/20 active:scale-95"
          >
            <span className="font-extrabold text-[#f7f8ff]">
              {String(stats.totalCount ?? 5).padStart(2, '0')}
            </span>{' '}
            milestones
          </a>
          <a
            href="#prizes"
            className="inline-flex items-center gap-1 rounded-md border border-dashed border-[#ffd154] bg-[#ffd154]/18 px-3.5 py-1.5 font-extrabold text-[#fff0bd] shadow-[0_0_18px_rgba(255,209,84,0.22)] transition hover:bg-[#ffd154]/28 active:scale-95"
          >
            <span>view_prizes</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </motion.div>

        {/* Scroll CTA */}
        <motion.a
          href="#timeline-track"
          custom={0.24}
          variants={heroRevealVariants}
          initial="hidden"
          animate="visible"
          className="group mt-5 inline-flex flex-col items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#c2c8e4] transition hover:text-[#f7f8ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5ce1ff]"
        >
          <span>scroll_down()</span>
          <span className="mmc-scroll-bounce flex h-10 w-10 items-center justify-center rounded-full border border-dashed border-[#5ce1ff]/70 bg-[#5ce1ff]/10 text-[#f7f8ff] shadow-[0_0_20px_rgba(92,225,255,0.28)] transition group-hover:border-[#5ce1ff] group-hover:bg-[#5ce1ff]/20 active:scale-95">
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </span>
        </motion.a>
      </motion.div>
    </div>
  );
}
