import { motion } from 'motion/react';
import { FIRST_PRIZE, PODIUM_PRIZES, TRACK_PRIZES } from '../data/prizes';
import { EASE_OUT_EXPO, VIEWPORT_MILESTONE } from './motionPresets';

const PRIZE_SPARKLES = [
  { x: '7%', y: '10%', color: '#5ce1ff', size: 14, delay: '0.2s', dur: '4.0s' },
  { x: '91%', y: '12%', color: '#5ce1ff', size: 12, delay: '1.3s', dur: '4.6s' },
  { x: '5%', y: '48%', color: '#b57cff', size: 14, delay: '2.0s', dur: '3.9s' },
  { x: '93%', y: '56%', color: '#4da3ff', size: 13, delay: '0.9s', dur: '4.9s' },
  { x: '11%', y: '80%', color: '#ffae42', size: 13, delay: '1.6s', dur: '4.3s' },
];

const PRIZE_STARS = [
  { x: '14%', y: '7%', size: 2, delay: '0.4s', dur: '4.2s' },
  { x: '42%', y: '5%', size: 2, delay: '1.8s', dur: '4.7s' },
  { x: '74%', y: '8%', size: 3, delay: '0.9s', dur: '3.8s' },
  { x: '84%', y: '31%', size: 2, delay: '2.3s', dur: '4.5s' },
  { x: '9%', y: '64%', size: 2, delay: '1.1s', dur: '5.0s' },
  { x: '88%', y: '79%', size: 3, delay: '0.5s', dur: '4.1s' },
];

function PixelSparkle({ color = '#5ce1ff', size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M7 0V14M0 7H14" stroke={color} strokeWidth="1.6" strokeLinecap="square" />
      <rect x="5.5" y="5.5" width="3" height="3" fill="#f7f8ff" />
    </svg>
  );
}

const cardReveal = {
  hidden: { opacity: 0, y: 26, scale: 0.97 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: EASE_OUT_EXPO, delay },
  }),
};

/**
 * React + motion/react version of `V1. PRIZES.yml`, using local Figma trophy PNGs
 * (background removed) and matching the exact starry night-mountain aesthetic.
 */
export default function PrizesSection() {
  return (
    <section
      id="prizes"
      aria-labelledby="prizes-heading"
      className="relative overflow-hidden bg-[#0e0b20] px-4 pb-36 pt-14 sm:px-8 sm:pt-20 md:pb-44"
    >
      {/* Night-sky gradient + zero-blur Android-friendly glow orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #0a0818 0%, #0e0b20 26%, #140f2e 64%, #191233 90%, #110d24 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="mmc-nebula mmc-orb-blue pointer-events-none absolute -left-40 top-[-6%] h-[540px] w-[540px] rounded-full sm:h-[700px] sm:w-[700px]"
      />
      <div
        aria-hidden="true"
        className="mmc-nebula mmc-orb-purple pointer-events-none absolute -right-40 top-[30%] h-[540px] w-[540px] rounded-full sm:h-[700px] sm:w-[700px]"
        style={{ '--nebula-duration': '24s' }}
      />
      <div
        aria-hidden="true"
        className="mmc-nebula mmc-orb-amber pointer-events-none absolute left-[18%] bottom-[8%] h-[460px] w-[460px] rounded-full sm:h-[620px] sm:w-[620px]"
        style={{ '--nebula-duration': '22s' }}
      />

      {/* Subtle dot grid + scanlines */}
      <div
        aria-hidden="true"
        className="mmc-dot-grid pointer-events-none absolute inset-0 opacity-40"
        style={{
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 88% at 50% 45%, rgba(0,0,0,0.85) 0%, transparent 100%)',
          maskImage:
            'radial-gradient(ellipse 75% 88% at 50% 45%, rgba(0,0,0,0.85) 0%, transparent 100%)',
        }}
      />
      <div aria-hidden="true" className="mmc-scanlines hidden sm:block pointer-events-none absolute inset-0 opacity-40" />

      {/* Pixel sparkles + night-sky star dots */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {PRIZE_SPARKLES.map((s, idx) => (
          <span
            key={`ps-${idx}`}
            className={`mmc-star-twinkle absolute opacity-85 ${
              idx % 2 === 1 ? 'hidden sm:block' : ''
            }`}
            style={{
              left: s.x,
              top: s.y,
              '--twinkle-delay': s.delay,
              '--twinkle-duration': s.dur,
            }}
          >
            <PixelSparkle color={s.color} size={s.size} />
          </span>
        ))}
        {PRIZE_STARS.map((star, idx) => (
          <span
            key={`pdot-${idx}`}
            className="mmc-star-twinkle absolute rounded-[1px] bg-[#f7f8ff]"
            style={{
              left: star.x,
              top: star.y,
              width: `${star.size}px`,
              height: `${star.size}px`,
              '--twinkle-delay': star.delay,
              '--twinkle-duration': star.dur,
            }}
          />
        ))}
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Terminal Heading */}
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="text-center"
        >
          <h1
            id="prizes-heading"
            className="mmc-pixel-glow flex flex-wrap items-center justify-center gap-x-2 text-[clamp(1.25rem,3.8vw,2.35rem)] leading-[1.35] tracking-wide text-[#f7f8ff]"
            style={{ fontFamily: 'var(--font-pixel)' }}
          >
            <span className="text-[#5ce1ff]" aria-hidden="true">
              $
            </span>
            <span>V1. PRIZES</span>
            <span className="text-[#b57cff]">.yml</span>
            <span
              aria-hidden="true"
              className="mmc-cursor-blink ml-1 inline-block h-[0.92em] w-[0.45em] translate-y-[1px] bg-[#5ce1ff]"
            />
          </h1>

          <p className="mt-4 text-xs tracking-wide text-[#8b94c2] sm:text-[13px]">
            # rewards_manifest: hackathon_v1 &middot; all amounts in INR
          </p>
        </motion.header>

        {/* Bento Grid */}
        <div className="mt-10 space-y-5 sm:mt-12 sm:space-y-6">
          {/* ROW 1: Full-width FIRST PRIZE (Dashed Blue Border) */}
          <motion.article
            custom={0.05}
            variants={cardReveal}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_MILESTONE}
            className="mmc-card-glass group relative grid grid-cols-1 items-center gap-6 overflow-hidden rounded-xl border-2 border-dashed border-[#4da3ff]/80 p-6 shadow-[0_16px_48px_rgba(10,8,24,0.8),0_0_32px_rgba(77,163,255,0.16)] transition-[border-color,transform] duration-200 hover:border-[#4da3ff] md:grid-cols-12 md:p-9"
          >
            <div className="md:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5 text-[10px]">
                <span className="rounded-sm border border-[#4da3ff]/70 bg-[#4da3ff]/15 px-2.5 py-0.5 font-bold tracking-[0.14em] text-[#9fd0ff]">
                  {FIRST_PRIZE.rank}
                </span>
                <span className="text-[#8b94c2]">{FIRST_PRIZE.tier}</span>
              </div>

              <h2 className="mt-4 text-xl font-extrabold uppercase tracking-wider text-[#a8d4ff] sm:text-2xl">
                {FIRST_PRIZE.title}
              </h2>

              <p
                className="mt-3 text-[clamp(2rem,5vw,3.3rem)] font-extrabold leading-none tracking-tight text-[#f7f8ff]"
                style={{
                  textShadow: '0 0 24px rgba(255, 210, 82, 0.35)',
                }}
              >
                {FIRST_PRIZE.amount}
              </p>

              <p className="mt-4 text-xs leading-relaxed text-[#c2c8e4] sm:text-[13px]">
                <span className="font-semibold text-[#5ce1ff]">perks:</span>{' '}
                {FIRST_PRIZE.perks}
              </p>
            </div>

            <div className="relative flex items-center justify-center md:col-span-5">
              {/* Zero-blur gold radial glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-52 w-52 rounded-full sm:h-64 sm:w-64"
                style={{
                  background:
                    'radial-gradient(circle closest-side, rgba(255, 206, 68, 0.28) 0%, transparent 100%)',
                }}
              />
              <img
                src={FIRST_PRIZE.image}
                alt={FIRST_PRIZE.alt}
                width={FIRST_PRIZE.width}
                height={FIRST_PRIZE.height}
                decoding="async"
                className="mmc-pixel-art mmc-float relative z-10 h-auto w-full max-w-[300px] select-none object-contain drop-shadow-[0_14px_24px_rgba(255,196,46,0.28)] sm:max-w-[360px]"
              />
            </div>
          </motion.article>

          {/* ROW 2: 2-Column Podium — SECOND & THIRD PRIZE (Dashed Purple Borders) */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
            {PODIUM_PRIZES.map((prize, idx) => (
              <motion.article
                key={prize.id}
                custom={0.1 + idx * 0.08}
                variants={cardReveal}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_MILESTONE}
                className="mmc-card-glass group relative flex flex-col overflow-hidden rounded-xl border-2 border-dashed border-[#b57cff]/80 p-6 shadow-[0_14px_40px_rgba(10,8,24,0.75),0_0_26px_rgba(181,124,255,0.14)] transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[#b57cff] sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[10px]">
                  <span className="rounded-sm border border-[#b57cff]/70 bg-[#b57cff]/15 px-2.5 py-0.5 font-bold tracking-[0.14em] text-[#e2cbff]">
                    {prize.rank}
                  </span>
                  <span className="text-[#8b94c2]">{prize.tier}</span>
                </div>

                <div className="relative my-6 flex h-36 items-center justify-center sm:h-44">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute h-40 w-40 rounded-full"
                    style={{
                      background: `radial-gradient(circle closest-side, ${prize.glowColor} 0%, transparent 100%)`,
                    }}
                  />
                  <img
                    src={prize.image}
                    alt={prize.alt}
                    width={prize.width}
                    height={prize.height}
                    decoding="async"
                    className="mmc-pixel-art relative z-10 h-full w-auto max-w-[168px] select-none object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="mt-auto text-center">
                  <h2 className="text-base font-extrabold uppercase tracking-wider text-[#dfc4ff] sm:text-lg">
                    {prize.title}
                  </h2>
                  <p className="mt-2 text-2xl font-extrabold tracking-tight text-[#f7f8ff] sm:text-3xl">
                    {prize.amount}
                  </p>
                  <p className="mt-3 text-[11px] leading-relaxed text-[#c2c8e4] sm:text-xs">
                    <span className="font-semibold text-[#b57cff]">perks:</span>{' '}
                    {prize.perks}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>

          {/* ROW 3: 2-Column Track Prizes (Dashed Amber/Orange Borders) */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
            {TRACK_PRIZES.map((track, idx) => (
              <motion.article
                key={track.id}
                custom={0.18 + idx * 0.06}
                variants={cardReveal}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_MILESTONE}
                className="mmc-card-glass flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-dashed border-[#ffae42]/80 px-5 py-5 shadow-[0_12px_34px_rgba(10,8,24,0.72),0_0_24px_rgba(255,174,66,0.14)] transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[#ffae42] sm:px-7 sm:py-6"
              >
                <div>
                  <span className="block text-[10px] font-semibold tracking-widest text-[#ffae42]">
                    {track.tag}
                  </span>
                  <h3 className="mt-1 text-base font-extrabold uppercase tracking-wide text-[#f7f8ff] sm:text-lg">
                    {track.name}
                  </h3>
                </div>
                <span className="text-xl font-extrabold tracking-tight text-[#ffd599] sm:text-2xl">
                  {track.amount}
                </span>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Subtle Terminal Footer Note */}
        <p className="mt-12 text-center text-xs text-[#c2c8e4] sm:mt-14 sm:text-sm">
          <span className="font-bold text-[#5ce1ff]" aria-hidden="true">
            $
          </span>{' '}
          echo &quot;build bold. ship pixel-perfect.&quot;
        </p>
      </div>

      {/* Stepped Pixel-Art Mountain Horizon (pure SVG) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-28 sm:h-36">
        <svg
          viewBox="0 0 1440 140"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
        >
          <path
            fill="#1b1433"
            d="M0,140 L0,96 L60,96 L60,72 L120,72 L120,56 L180,56 L180,72 L240,72 L240,88 L300,88 L300,64 L360,64 L360,40 L420,40 L420,56 L480,56 L480,80 L540,80 L540,96 L600,96 L600,72 L660,72 L660,56 L720,56 L720,80 L780,80 L780,96 L840,96 L840,64 L900,64 L900,32 L960,32 L960,48 L1020,48 L1020,72 L1080,72 L1080,88 L1140,88 L1140,56 L1200,56 L1200,40 L1260,40 L1260,64 L1320,64 L1320,80 L1380,80 L1380,96 L1440,96 L1440,140 Z"
          />
          <path
            fill="#110d24"
            d="M0,140 L0,112 L90,112 L90,96 L180,96 L180,80 L270,80 L270,104 L360,104 L360,88 L450,88 L450,112 L540,112 L540,96 L630,96 L630,112 L720,112 L720,88 L810,88 L810,104 L900,104 L900,80 L990,80 L990,96 L1080,96 L1080,112 L1170,112 L1170,88 L1260,88 L1260,104 L1350,104 L1350,96 L1440,96 L1440,140 Z"
          />
        </svg>
      </div>
    </section>
  );
}
