import doomHero from '../assets/doom-hero.png';

/**
 * Clean, watermark-free full-body angry chibi Doom mascot.
 * - Rendered with subtle emerald + warm-gold night-sky glow so he blends smoothly
 *   into `#0e0b20` on both `#schedule` and `#prizes`.
 */
export default function DoomMascot({
  className = '',
  imgClassName = 'h-36 sm:h-48',
}) {
  return (
    <div
      className={`relative inline-flex select-none items-end justify-center ${className}`}
    >
      {/* Emerald + warm-gold ambient aura matching Doom's hood, clasps & Tatva logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[130%] w-[142%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(circle closest-side, rgba(45, 224, 83, 0.24) 0%, rgba(255, 206, 85, 0.1) 46%, rgba(92, 225, 255, 0.08) 68%, transparent 100%)',
        }}
      />

      <img
        src={doomHero}
        alt="Chibi Doom mascot beside Tatva '27 Hackathon"
        className={`mmc-float relative z-10 w-auto object-contain drop-shadow-[0_14px_24px_rgba(32,224,78,0.34)] ${imgClassName}`}
      />
    </div>
  );
}
