import { motion } from 'motion/react';
import {
  Award,
  Briefcase,
  Cpu,
  ExternalLink,
  Gift,
  KeyRound,
  Shirt,
  Sparkles,
  Trophy,
  Zap,
} from 'lucide-react';
import {
  BONUS_TIERS,
  HEADLINE_REWARD,
  LOOT_SHOWCASE,
  PODIUM_SHOWCASE,
  SOAIVERSE_OPPORTUNITIES,
  SPONSORS,
} from '../data/prizes';
import doomPrizes from '../assets/doom-prizes.png';
import ruinsSunsetBg from '../assets/ruins-sunset-bg.jpg';
import SponsorLogo from './SponsorLogo';
import { EASE_OUT_EXPO, VIEWPORT_MILESTONE } from './motionPresets';

const LOOT_ICONS = {
  briefcase: Briefcase,
  cpu: Cpu,
  trophy: Trophy,
  award: Award,
  sparkles: Sparkles,
  gift: Gift,
  shirt: Shirt,
  key: KeyRound,
  zap: Zap,
};

const PRIZE_SPARKLES = [
  { x: '6%', y: '7%', color: '#ffd154', size: 15, delay: '0.1s', dur: '3.6s' },
  { x: '92%', y: '9%', color: '#5ce1ff', size: 14, delay: '1.1s', dur: '4.4s' },
  { x: '4%', y: '34%', color: '#b57cff', size: 13, delay: '2.0s', dur: '4.0s' },
  { x: '94%', y: '41%', color: '#ffd154', size: 14, delay: '0.8s', dur: '4.8s' },
  { x: '7%', y: '70%', color: '#5ce1ff', size: 13, delay: '1.7s', dur: '4.2s' },
  { x: '91%', y: '76%', color: '#ffae42', size: 14, delay: '2.3s', dur: '4.6s' },
];

const PRIZE_STARS = [
  { x: '15%', y: '5%', size: 2, delay: '0.4s', dur: '4.2s' },
  { x: '39%', y: '4%', size: 2, delay: '1.8s', dur: '4.7s' },
  { x: '73%', y: '6%', size: 3, delay: '0.9s', dur: '3.8s' },
  { x: '84%', y: '27%', size: 2, delay: '2.3s', dur: '4.5s' },
  { x: '11%', y: '56%', size: 2, delay: '1.1s', dur: '5.0s' },
  { x: '88%', y: '84%', size: 3, delay: '0.5s', dur: '4.1s' },
];

function PixelSparkle({ color = '#5ce1ff', size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M7 0V14M0 7H14" stroke={color} strokeWidth="1.6" strokeLinecap="square" />
      <rect x="5.5" y="5.5" width="3" height="3" fill="#f7f8ff" />
    </svg>
  );
}

const showcaseReveal = {
  hidden: { opacity: 0, y: 26, scale: 0.96 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.48, ease: EASE_OUT_EXPO, delay },
  }),
};

/**
 * Showstopper "jo dikhega wo bikega" Prizes Showcase (`$ V1. PRIZES.yml`):
 * 1. Hero trophy pedestal + shimmering ₹10–12 LAKHS+ value bomb + proof counters
 * 2. Infinite marquee strip of all 7 real official sponsor logos
 * 3. Elevated 3-tier Champion / Runner-Up / 2nd Runner-Up podium
 * 4. Visual 3×3 Loot Box bento showcasing every reward category
 * 5. Top 10 & All Participants banner callouts
 * 6. Full Official Sponsors & Partners grid (6 partners)
 */
export default function PrizesSection() {
  return (
    <section
      id="prizes"
      aria-labelledby="prizes-heading"
      className="relative overflow-hidden bg-[#0e0b20] pb-36 pt-12 sm:pt-16 md:pb-44"
    >
      {/* Night-sky gradient + zero-blur Android-friendly glow orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #0a0818 0%, #100c26 18%, #150f30 56%, #1a1236 88%, #110d24 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="mmc-nebula mmc-orb-amber pointer-events-none absolute left-1/2 top-[-8%] h-[580px] w-[580px] -translate-x-1/2 rounded-full sm:h-[780px] sm:w-[780px]"
      />
      <div
        aria-hidden="true"
        className="mmc-nebula mmc-orb-blue pointer-events-none absolute -left-40 top-[30%] h-[520px] w-[520px] rounded-full sm:h-[700px] sm:w-[700px]"
      />
      <div
        aria-hidden="true"
        className="mmc-nebula mmc-orb-purple pointer-events-none absolute -right-40 top-[56%] h-[540px] w-[540px] rounded-full sm:h-[720px] sm:w-[720px]"
        style={{ '--nebula-duration': '24s' }}
      />

      <div
        aria-hidden="true"
        className="mmc-dot-grid pointer-events-none absolute inset-0 opacity-38"
        style={{
          WebkitMaskImage:
            'radial-gradient(ellipse 78% 88% at 50% 42%, rgba(0,0,0,0.85) 0%, transparent 100%)',
          maskImage:
            'radial-gradient(ellipse 78% 88% at 50% 42%, rgba(0,0,0,0.85) 0%, transparent 100%)',
        }}
      />
      <div aria-hidden="true" className="mmc-scanlines hidden sm:block pointer-events-none absolute inset-0 opacity-40" />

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

      {/* ─── 1. HERO VALUE-BOMB SHOWCASE ────────────────────────────────────── */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
          className="inline-flex items-center gap-2 rounded-full border border-dashed border-[#ffd154]/65 bg-[#ffd154]/12 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#ffe9a8]"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#ffd154]" aria-hidden="true" />
          <span>{HEADLINE_REWARD.eyebrow}</span>
        </motion.div>

        <motion.h1
          id="prizes-heading"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO, delay: 0.06 }}
          className="mmc-pixel-glow mt-5 flex flex-wrap items-center justify-center gap-x-2 text-[clamp(1.15rem,3.2vw,2rem)] leading-[1.35] tracking-wide text-[#f7f8ff]"
          style={{ fontFamily: 'var(--font-pixel)' }}
        >
          <span className="text-[#5ce1ff]" aria-hidden="true">
            $
          </span>
          <span>WHATEVER IT</span>
          <span className="text-[#b57cff]">TAKES</span>
          <span
            aria-hidden="true"
            className="mmc-cursor-blink ml-1 inline-block h-[0.92em] w-[0.45em] translate-y-[1px] bg-[#ffd154]"
          />
        </motion.h1>

        {/* Spotlight Trophy Stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO, delay: 0.1 }}
          className="relative mx-auto mt-6 flex max-w-xl flex-col items-center"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 h-56 w-56 -translate-y-1/2 rounded-full sm:h-72 sm:w-72"
            style={{
              background:
                'radial-gradient(circle closest-side, rgba(255, 209, 84, 0.34) 0%, rgba(181, 124, 255, 0.14) 52%, transparent 100%)',
            }}
          />
          <div className="relative z-10 flex items-end justify-center gap-1 sm:gap-4">
            <div className="relative inline-flex select-none items-end justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[130%] w-[142%] -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{
                  background:
                    'radial-gradient(circle closest-side, rgba(45, 224, 83, 0.22) 0%, rgba(255, 206, 85, 0.14) 48%, transparent 100%)',
                }}
              />
              <img
                src={doomPrizes}
                alt="Vintage cartoon Doom mascot beside the gold first place trophy"
                className="mmc-float relative z-10 h-32 w-auto object-contain drop-shadow-[0_14px_24px_rgba(255,206,85,0.28)] sm:h-44"
              />
            </div>
            <img
              src={HEADLINE_REWARD.image}
              alt={HEADLINE_REWARD.alt}
              className="mmc-pixel-art mmc-float h-auto w-[165px] select-none object-contain drop-shadow-[0_18px_32px_rgba(255,209,84,0.34)] sm:w-[225px]"
            />
          </div>
          {/* Illuminated stage floor plate */}
          <div
            aria-hidden="true"
            className="-mt-1 h-[3px] w-64 rounded-full bg-gradient-to-r from-transparent via-[#ffd154] to-transparent shadow-[0_0_22px_rgba(255,209,84,0.8)] sm:w-96"
          />
        </motion.div>

        {/* Giant Shimmer Headline Value */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO, delay: 0.16 }}
          className="mmc-gold-text mt-6 text-[clamp(2.35rem,7.2vw,4.75rem)] font-extrabold leading-[1.06] tracking-tight"
        >
          {HEADLINE_REWARD.headline}
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO, delay: 0.22 }}
          className="mx-auto mt-3 max-w-[54ch] text-[15px] font-semibold leading-relaxed text-[#f0f3ff] sm:text-lg"
        >
          {HEADLINE_REWARD.headlineSub}
        </motion.p>

        {/* Punchy 3-Metric Proof Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO, delay: 0.28 }}
          className="mx-auto mt-8 grid max-w-2xl grid-cols-3 gap-2.5 sm:gap-4"
        >
          {HEADLINE_REWARD.stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`mmc-card-glass rounded-xl border-2 border-dashed px-2.5 py-3.5 sm:px-5 sm:py-4 ${
                idx === 0 ? 'border-[#ffd154]/80 bg-[#ffd154]/8' : 'border-[#ffd154]/45'
              }`}
            >
              <span
                className={`block text-lg font-extrabold sm:text-3xl ${
                  idx === 0 ? 'text-[#ffe394]' : 'text-[#f7f8ff]'
                }`}
              >
                {stat.value}
              </span>
              <span className="mt-1 block text-[10.5px] font-semibold uppercase tracking-wider text-[#d2d8f0] sm:text-xs">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ─── 2. INFINITE OFFICIAL SPONSOR TRUST MARQUEE ─────────────────────── */}
      <div className="mmc-marquee-wrap relative z-10 mt-12 border-y border-dashed border-[#8b94c2]/28 bg-[#0a0818]/78 py-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0e0b20] to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0e0b20] to-transparent sm:w-28"
        />
        <div className="overflow-hidden">
          <div className="mmc-marquee-track items-center gap-10 pr-10 sm:gap-14 sm:pr-14">
            {[...SPONSORS, ...SPONSORS].map((sponsor, idx) => (
              <div
                key={`${sponsor.id}-${idx}`}
                className="shrink-0 opacity-90 transition-opacity hover:opacity-100"
              >
                <SponsorLogo id={sponsor.id} name={sponsor.name} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8">
        {/* ─── 3. ELEVATED 3-TIER TROPHY PODIUM ─────────────────────────────── */}
        <div className="mt-16 sm:mt-20">
          <div className="mb-8 text-center sm:mb-10">
            <h2
              className="text-sm tracking-wide text-[#f7f8ff] sm:text-lg"
              style={{ fontFamily: 'var(--font-pixel)' }}
            >
              <span className="text-[#ffd154]">★</span> WINNER PODIUM
            </h2>
            <p className="mt-2.5 text-xs text-[#c2c8e4]">
              # stage hardware, internships &amp; top-tier credits for winning squads
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-3 md:gap-6">
            {PODIUM_SHOWCASE.map((card, idx) => (
              <motion.article
                key={card.id}
                custom={idx * 0.08}
                variants={showcaseReveal}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_MILESTONE}
                className={`mmc-card-glass group relative flex flex-col overflow-hidden rounded-2xl border-2 border-dashed p-6 text-center transition-[border-color,transform] duration-200 hover:-translate-y-1 sm:p-7 ${card.border} ${card.mobileOrder} ${
                  card.featured
                    ? 'shadow-[0_22px_60px_rgba(10,8,24,0.85),0_0_44px_rgba(255,209,84,0.24)]'
                    : 'shadow-[0_14px_40px_rgba(10,8,24,0.75)]'
                }`}
              >
                {/* Glowing top ribbon bar on Champion card */}
                {card.featured && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-[#ffd154] to-transparent"
                  />
                )}

                <div className="flex items-center justify-between gap-2 text-[10px]">
                  <span
                    className={`rounded-sm border px-2.5 py-0.5 font-bold tracking-[0.14em] ${card.badgeClass}`}
                  >
                    {card.badgeLabel}
                  </span>
                  <span className="font-mono text-[#8b94c2]">{card.rank}</span>
                </div>

                {/* Trophy Spotlight */}
                <div
                  className={`relative my-6 flex items-center justify-center ${
                    card.featured ? 'h-36 sm:h-44' : 'h-32 sm:h-36'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute h-40 w-40 rounded-full sm:h-48 sm:w-48"
                    style={{
                      background: `radial-gradient(circle closest-side, ${card.glowColor} 0%, transparent 100%)`,
                    }}
                  />
                  <img
                    src={card.image}
                    alt={card.alt}
                    decoding="async"
                    className={`mmc-pixel-art relative z-10 h-full w-auto select-none object-contain transition-transform duration-300 group-hover:scale-105 ${
                      card.featured ? 'max-w-[260px]' : 'max-w-[140px]'
                    }`}
                  />
                </div>

                <h3
                  className="text-xl font-extrabold uppercase tracking-wider sm:text-2xl"
                  style={{ color: card.accent }}
                >
                  {card.title}
                </h3>
                <p className="mt-2 text-[13px] font-extrabold tracking-wide text-[#f7f8ff] sm:text-sm">
                  {card.highlight}
                </p>
                <p className="mt-3 text-[13px] leading-relaxed text-[#d6dcf5]">
                  {card.perks}
                </p>
                <p className="mt-auto border-t border-dashed border-[#8b94c2]/25 pt-3.5 text-[11px] font-medium text-[#e6e9fa]">
                  + {card.extra}
                </p>
              </motion.article>
            ))}
          </div>
        </div>

        {/* ─── 4. "WHAT'S IN THE LOOT BOX" VISUAL SHOWCASE GRID ──────────────── */}
        <div className="mt-20 sm:mt-24">
          <div className="mb-8 text-center sm:mb-10">
            <h2
              className="text-sm tracking-wide text-[#f7f8ff] sm:text-lg"
              style={{ fontFamily: 'var(--font-pixel)' }}
            >
              <span className="text-[#5ce1ff]">$</span> RIP{' '}
              <span className="text-[#ffae42]">&amp;</span> SHIP
            </h2>
            <p className="mt-2.5 text-xs text-[#c2c8e4]">
              # what you win &middot; internships, credits, hardware, swags &amp; more
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {LOOT_SHOWCASE.map((item, idx) => {
              const Icon = LOOT_ICONS[item.icon] ?? Sparkles;
              return (
                <motion.article
                  key={item.id}
                  custom={Math.min(idx * 0.04, 0.24)}
                  variants={showcaseReveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_MILESTONE}
                  style={{ borderColor: `${item.accent}70` }}
                  className="mmc-card-glass group flex items-start gap-4 rounded-xl border-2 border-dashed p-5 shadow-[0_12px_30px_rgba(10,8,24,0.68)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border"
                    style={{
                      borderColor: `${item.accent}80`,
                      backgroundColor: `${item.accent}18`,
                      color: item.accent,
                      boxShadow: `0 0 18px ${item.accent}24`,
                    }}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-extrabold uppercase tracking-wide text-[#f7f8ff] sm:text-base">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#d4daf0] sm:text-[13px]">
                      {item.detail}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* ─── 5. TOP 10 & ALL PARTICIPANTS BANNER STRIP ─────────────────────── */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {BONUS_TIERS.map((tier, idx) => (
            <motion.article
              key={tier.id}
              custom={idx * 0.06}
              variants={showcaseReveal}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_MILESTONE}
              className={`mmc-card-glass rounded-xl border-2 border-dashed px-6 py-5 shadow-[0_12px_34px_rgba(10,8,24,0.72)] transition-transform duration-200 hover:-translate-y-0.5 ${tier.border}`}
            >
              <span className={`block text-[10px] font-semibold tracking-widest ${tier.accent}`}>
                {tier.tag}
              </span>
              <h3 className="mt-1 text-base font-extrabold uppercase tracking-wide text-[#f7f8ff] sm:text-lg">
                {tier.title}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-[#d4daf0]">
                {tier.detail}
              </p>
            </motion.article>
          ))}
        </div>

        {/* ─── 5.5 SOAIVERSE & MEDIA LTD EXCLUSIVE OPPORTUNITIES ─────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_MILESTONE}
          transition={{ duration: 0.48, ease: EASE_OUT_EXPO }}
          className="mmc-card-glass mt-12 rounded-2xl border-2 border-dashed border-[#5ce1ff]/65 p-5 shadow-[0_16px_44px_rgba(10,8,24,0.78),0_0_28px_rgba(92,225,255,0.12)] sm:mt-14 sm:p-7"
        >
          <div className="mb-6 flex flex-col items-center justify-between gap-3 border-b border-dashed border-[#8b94c2]/28 pb-4 text-center sm:flex-row sm:text-left">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#5ce1ff]">
                $ {SOAIVERSE_OPPORTUNITIES.eyebrow}
              </span>
              <h3 className="mt-1 text-base font-extrabold uppercase tracking-wide text-[#f7f8ff] sm:text-lg">
                Powered by {SOAIVERSE_OPPORTUNITIES.sponsorName}
              </h3>
            </div>
            <div className="shrink-0 scale-90 sm:scale-95">
              <SponsorLogo id="soaiverse" name="SoAIverse" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
            {SOAIVERSE_OPPORTUNITIES.items.map((item) => (
              <article
                key={item.id}
                style={{ borderColor: `${item.accent}75` }}
                className="flex flex-col rounded-xl border border-dashed bg-[#0a0818]/65 p-4 sm:p-5"
              >
                <div className="flex items-center justify-between gap-2 text-[10px]">
                  <span
                    style={{
                      color: item.accent,
                      borderColor: `${item.accent}65`,
                      backgroundColor: `${item.accent}14`,
                    }}
                    className="rounded-sm border px-2 py-0.5 font-extrabold tracking-[0.14em]"
                  >
                    {item.audience}
                  </span>
                  <span className="font-mono text-[#7e8ab8]">{item.num}</span>
                </div>

                <h4 className="mt-3 text-sm font-extrabold leading-snug text-[#f7f8ff] sm:text-[15px]">
                  {item.title}
                </h4>
                <p className="mt-2 flex-1 text-[12.5px] leading-relaxed text-[#d4daf0]">
                  {item.detail}
                </p>

                {item.companies.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.companies.map((company) => (
                      <span
                        key={company}
                        className="rounded-sm border border-[#5ce1ff]/35 bg-[#5ce1ff]/10 px-2 py-0.5 text-[10px] font-semibold text-[#c9f4ff]"
                      >
                        {company}
                      </span>
                    ))}
                  </div>
                )}

                {item.linkPortal && (
                  <a
                    href={SOAIVERSE_OPPORTUNITIES.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex w-fit items-center gap-1 text-[11px] font-bold text-[#9beeff] transition hover:text-[#f7f8ff]"
                  >
                    <span>{SOAIVERSE_OPPORTUNITIES.portalLabel}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </article>
            ))}
          </div>
        </motion.div>

        {/* ─── 6. FULL OFFICIAL SPONSORS & PARTNERS SHOWCASE ─────────────────── */}
        <div className="mt-20 sm:mt-24">
          <div className="mb-8 text-center sm:mb-10">
            <h2
              className="text-sm tracking-wide text-[#f7f8ff] sm:text-lg"
              style={{ fontFamily: 'var(--font-pixel)' }}
            >
              <span className="text-[#5ce1ff]">$</span> SPONSORS{' '}
              <span className="text-[#ffae42]">&amp;</span> PARTNERS
            </h2>
            <p className="mt-2.5 text-xs text-[#c2c8e4]">
              # powering tatva_27 with credits, internships, swags &amp; mentorship
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {SPONSORS.map((sponsor, idx) => (
              <motion.article
                key={sponsor.id}
                custom={Math.min(idx * 0.04, 0.24)}
                variants={showcaseReveal}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_MILESTONE}
                style={{ borderColor: `${sponsor.accent}88` }}
                className="mmc-card-glass flex w-full flex-col justify-start gap-3 rounded-xl border-2 border-dashed p-5 shadow-[0_12px_30px_rgba(10,8,24,0.68)] transition-transform duration-200 hover:-translate-y-0.5 sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]"
              >
                <SponsorLogo id={sponsor.id} name={sponsor.name} />
                <p className="border-t border-dashed border-[#8b94c2]/25 pt-3 text-xs leading-relaxed text-[#c2c8e4]">
                  {sponsor.perk}
                </p>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Subtle Terminal Footer Note */}
        <p className="mt-14 text-center text-xs text-[#c2c8e4] sm:mt-16 sm:text-sm">
          <span className="font-bold text-[#5ce1ff]" aria-hidden="true">
            $
          </span>{' '}
          echo &quot;build bold. ship pixel-perfect.&quot;
        </p>
      </div>

      {/* Stepped Pixel-Art Mountain Horizon + subtle ruined-temple vista behind bottom cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[380px] overflow-hidden sm:h-[520px]"
      >
        <img
          src={ruinsSunsetBg}
          alt=""
          className="mmc-pixel-art h-full w-full object-cover object-[50%_68%] opacity-38 contrast-[1.06] saturate-[1.1]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #130e29 0%, rgba(19,14,41,0.48) 38%, rgba(17,13,36,0.68) 88%, #110d24 100%)',
          }}
        />
      </div>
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
