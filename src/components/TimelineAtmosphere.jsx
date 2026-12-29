import { motion, useTransform } from 'motion/react';
import ruinsSunsetBg from '../assets/ruins-sunset-bg.jpg';
import { PixelRoadVan } from './BackgroundVehicles';
import SafeBoundary from './SafeBoundary';

/**
 * Starry night sky + pixel sparkles (cyan, purple, blue, amber) + zero-blur orbs
 * + stepped pixel-art mountain horizon SVG echoing `V1. PRIZES.yml`.
 */
const SPARKLES = [
  { x: '6%', y: '7%', color: '#5ce1ff', size: 12, delay: '0.2s', dur: '4.1s' },
  { x: '91%', y: '10%', color: '#4da3ff', size: 14, delay: '1.4s', dur: '4.8s' },
  { x: '4%', y: '29%', color: '#b57cff', size: 12, delay: '2.1s', dur: '3.7s' },
  { x: '94%', y: '35%', color: '#ffae42', size: 13, delay: '0.8s', dur: '5.2s' },
  { x: '7%', y: '53%', color: '#5ce1ff', size: 12, delay: '1.9s', dur: '4.4s' },
  { x: '92%', y: '59%', color: '#b57cff', size: 14, delay: '0.4s', dur: '4.9s' },
  { x: '5%', y: '76%', color: '#ffae42', size: 12, delay: '2.5s', dur: '3.9s' },
  { x: '93%', y: '82%', color: '#5ce1ff', size: 14, delay: '1.1s', dur: '4.6s' },
];

const STAR_DOTS = [
  { x: '11%', y: '14%', size: 2, delay: '0.3s', dur: '4.2s' },
  { x: '84%', y: '19%', size: 3, delay: '1.6s', dur: '4.9s' },
  { x: '16%', y: '41%', size: 2, delay: '2.4s', dur: '3.8s' },
  { x: '87%', y: '47%', size: 2, delay: '0.9s', dur: '5.1s' },
  { x: '12%', y: '67%', size: 3, delay: '1.3s', dur: '4.4s' },
  { x: '86%', y: '73%', size: 2, delay: '2.0s', dur: '4.0s' },
  { x: '9%', y: '88%', size: 2, delay: '0.5s', dur: '4.7s' },
  { x: '90%', y: '89%', size: 3, delay: '1.8s', dur: '3.9s' },
];

function PixelSparkle({ color = '#5ce1ff', size = 12 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M7 0V14M0 7H14"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="square"
      />
      <rect x="5.5" y="5.5" width="3" height="3" fill="#f7f8ff" />
    </svg>
  );
}

export default function TimelineAtmosphere({ scrollYProgress }) {
  const orbBlueY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const orbPurpleY = useTransform(scrollYProgress, [0, 1], ['0%', '-14%']);
  const orbAmberY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* 1. Starry night-sky gradient directly harmonized with V1. PRIZES.yml */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #0e0b20 0%, #100c26 30%, #140f2e 62%, #191233 88%, #110d24 100%)',
        }}
      />

      {/* 2. Atmospheric ruined-temple purple mountains & golden sunset pixel vista anchored cleanly at horizon */}
      <div className="absolute inset-x-0 bottom-0 h-[560px] w-full overflow-hidden sm:h-[720px]">
        <img
          src={ruinsSunsetBg}
          alt=""
          className="mmc-pixel-art h-full w-full object-cover object-[50%_72%] opacity-46 contrast-[1.08] saturate-[1.1]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #100c26 0%, rgba(16,12,38,0.42) 34%, rgba(17,13,36,0.52) 72%, #110d24 100%)',
          }}
        />
      </div>

      {/* 3. Subtle retro dot grid centered around spine */}
      <div
        className="mmc-dot-grid absolute inset-0 opacity-45"
        style={{
          WebkitMaskImage:
            'radial-gradient(ellipse 68% 88% at 50% 50%, rgba(0,0,0,0.85) 0%, transparent 100%)',
          maskImage:
            'radial-gradient(ellipse 68% 88% at 50% 50%, rgba(0,0,0,0.85) 0%, transparent 100%)',
        }}
      />

      {/* 4. Zero-blur radial glow orbs matching stage tiers (Blue -> Purple -> Amber) */}
      <motion.div
        style={{ y: orbBlueY }}
        className="mmc-nebula mmc-orb-blue absolute -left-44 top-[5%] h-[560px] w-[560px] rounded-full sm:h-[740px] sm:w-[740px]"
      />
      <motion.div
        style={{ y: orbPurpleY, '--nebula-duration': '24s' }}
        className="mmc-nebula mmc-orb-purple absolute -right-44 top-[36%] h-[560px] w-[560px] rounded-full sm:h-[760px] sm:w-[760px]"
      />
      <motion.div
        style={{ y: orbAmberY, '--nebula-duration': '22s' }}
        className="mmc-nebula mmc-orb-amber absolute left-[12%] bottom-[8%] h-[520px] w-[520px] rounded-full sm:h-[700px] sm:w-[700px]"
      />

      {/* 5. Sweeping shooting stars */}
      <span
        className="mmc-shooting-star absolute right-[12%] top-[9%] h-[2px] w-28 rounded-full bg-gradient-to-l from-transparent via-[#f7f8ff] to-[#4da3ff] shadow-[0_0_10px_rgba(77,163,255,0.85)]"
        style={{ '--shoot-delay': '1.4s', '--shoot-duration': '12s' }}
      />
      <span
        className="mmc-shooting-star hidden sm:block absolute right-[24%] top-[46%] h-[2px] w-28 rounded-full bg-gradient-to-l from-transparent via-[#f7f8ff] to-[#b57cff] shadow-[0_0_10px_rgba(181,124,255,0.85)]"
        style={{ '--shoot-delay': '5.5s', '--shoot-duration': '14s' }}
      />
      <span
        className="mmc-shooting-star hidden md:block absolute right-[10%] top-[77%] h-[2px] w-24 rounded-full bg-gradient-to-l from-transparent via-[#f7f8ff] to-[#ffae42] shadow-[0_0_10px_rgba(255,174,66,0.85)]"
        style={{ '--shoot-delay': '3.4s', '--shoot-duration': '13s' }}
      />

      {/* 6. Pixel sparkles (cyan / purple / blue / amber matching V1. PRIZES.yml) */}
      {SPARKLES.map((s, idx) => (
        <span
          key={`spark-${idx}`}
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

      {/* 7. Crisp night-sky star dots */}
      {STAR_DOTS.map((star, idx) => (
        <span
          key={`dot-${idx}`}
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

      {/* 8. Subtle scanlines */}
      <div className="mmc-scanlines hidden sm:block absolute inset-0 opacity-40" />

      {/* 9. Animated retro pixel camper-van cruising along the mountain ridge */}
      <SafeBoundary>
        <PixelRoadVan className="absolute inset-x-0 bottom-[66px] z-10 sm:bottom-[86px]" />
      </SafeBoundary>

      {/* 10. Stepped Pixel-Art Mountain Horizon (exact motif from V1. PRIZES.yml!) */}
      <div className="absolute inset-x-0 bottom-0 h-28 sm:h-36">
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
    </div>
  );
}
