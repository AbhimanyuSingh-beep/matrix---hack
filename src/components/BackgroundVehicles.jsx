import gfgLogo from '../assets/sponsors/gfg-official.svg';
import hack2skillLogo from '../assets/sponsors/hack2skill.png';
import osenLogo from '../assets/sponsors/osen-white.png';
import soaiverseLogo from '../assets/sponsors/soaiverse.png';
import unstopLogo from '../assets/sponsors/unstop-white.svg';

/**
 * Doom / Latverian armored pixel-art vehicles matching the emerald green,
 * bronze-gold, gunmetal steel & toxic-plasma aesthetic across both pages:
 * - Zero external image requests (bundled local sponsor assets only)
 * - GPU-only `transform: translate3d(...)` animations
 * - Automatically paused & cleanly static under `prefers-reduced-motion`
 */

const FLAG_SPONSORS = [
  { id: 'soaiverse', name: 'SoAIverse' },
  { id: 'osen', name: 'OSEN' },
  { id: 'unstop', name: 'Unstop' },
  { id: 'gfg', name: 'GeeksforGeeks' },
  { id: 'hack2skill', name: 'Hack2Skill' },
];

function FlagLogo({ id, name }) {
  switch (id) {
    case 'soaiverse':
      return (
        <span className="flex shrink-0 items-center gap-1.5">
          <img
            src={soaiverseLogo}
            alt={name}
            className="h-4.5 w-4.5 shrink-0 rounded-[3px] border border-[#f7f8ff]/20 object-cover"
          />
          <span className="whitespace-nowrap text-[10px] font-extrabold tracking-tight text-[#f7f8ff]">
            SoAIverse
          </span>
        </span>
      );
    case 'osen':
      return (
        <img
          src={osenLogo}
          alt={name}
          className="h-4.5 w-auto shrink-0 object-contain"
        />
      );
    case 'unstop':
      return (
        <img
          src={unstopLogo}
          alt={name}
          className="h-4 w-auto shrink-0 object-contain"
        />
      );
    case 'gfg':
      return (
        <span className="flex shrink-0 items-center gap-1">
          <img
            src={gfgLogo}
            alt={name}
            className="h-3.5 w-auto shrink-0 object-contain"
          />
          <span className="whitespace-nowrap text-[10px] font-bold tracking-tight text-[#62d67c]">
            GeeksforGeeks
          </span>
        </span>
      );
    case 'hack2skill':
    default:
      return (
        <span className="flex shrink-0 items-center gap-1.5">
          <img
            src={hack2skillLogo}
            alt={name}
            className="h-4 w-[42px] shrink-0 object-contain"
          />
          <span className="whitespace-nowrap text-[9.5px] font-bold tracking-wide text-[#d4daf0]">
            Hack2Skill
          </span>
        </span>
      );
  }
}

/** Armored Doom / Latverian gunmetal-emerald war-rover cruising along the ruined ridge */
export function PixelRoadVan({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    >
      <div
        className="mmc-highway-cruise flex items-end"
        style={{ width: 'max-content' }}
      >
        <div className="relative flex items-end">
          {/* Toxic emerald & gold plasma exhaust puffs trailing left */}
          <span className="mmc-exhaust-puff mr-1 mb-2.5 h-2 w-2 rounded-[1px] bg-[#39ff75]/65" />
          <span
            className="mmc-exhaust-puff mr-1 mb-4 h-1.5 w-1.5 rounded-[1px] bg-[#ffce55]/55"
            style={{ animationDelay: '0.35s' }}
          />

          {/* Pure pixel-art SVG armored Doom war-rover */}
          <svg
            width="112"
            height="56"
            viewBox="0 0 112 56"
            fill="none"
            className="mmc-pixel-art shrink-0 drop-shadow-[0_6px_16px_rgba(57,255,117,0.28)]"
          >
            {/* Armored roof turret & exhaust pipes */}
            <rect x="26" y="4" width="26" height="6" fill="#2d3b33" />
            <rect x="30" y="6" width="14" height="4" fill="#1b7d37" />
            <rect x="52" y="6" width="12" height="3" fill="#8f7245" />
            <rect x="12" y="2" width="4" height="12" fill="#46524b" />
            <rect x="11" y="2" width="6" height="3" fill="#ffce55" />

            {/* Heavy sloped steel-and-emerald hull */}
            <rect x="8" y="13" width="60" height="27" fill="#25302a" />
            <rect x="10" y="15" width="54" height="9" fill="#186b32" />
            <rect x="68" y="16" width="24" height="24" fill="#1f2923" />
            <rect x="92" y="24" width="12" height="16" fill="#141c17" />

            {/* Bronze-gold armor belt & rivets (matches Doom's clasps/buckle) */}
            <rect x="6" y="25" width="60" height="5" fill="#c7953c" />
            <rect x="14" y="27" width="4" height="2" fill="#422a08" />
            <rect x="28" y="27" width="4" height="2" fill="#422a08" />
            <rect x="42" y="27" width="4" height="2" fill="#422a08" />
            <rect x="56" y="27" width="4" height="2" fill="#422a08" />

            {/* Glowing emerald side vent & cockpit visor */}
            <rect x="16" y="17" width="14" height="5" fill="#0d1f14" />
            <rect x="18" y="18" width="10" height="3" fill="#39ff75" />
            <rect x="38" y="17" width="18" height="5" fill="#0d1f14" />
            <rect x="40" y="18" width="14" height="3" fill="#28cc5b" />
            {/* Doom-mask style angled glowing visor */}
            <rect x="72" y="19" width="16" height="9" fill="#09140e" />
            <rect x="74" y="21" width="12" height="4" fill="#4dff74" />
            <rect x="75" y="21" width="4" height="2" fill="#e0ffe6" />

            {/* Lower emerald skirt & bronze bull-bar ram */}
            <rect x="8" y="34" width="82" height="5" fill="#114722" />
            <rect x="94" y="34" width="14" height="5" fill="#b88635" />
            <rect x="104" y="28" width="4" height="10" fill="#ffce55" />

            {/* Glowing toxic-amber headlight & red tail lamp */}
            <rect x="98" y="26" width="5" height="5" fill="#e3ff99" />
            <rect x="5" y="26" width="3" height="7" fill="#ff3b4e" />

            {/* Heavy armored wheels with brass-gold rims */}
            <rect x="16" y="35" width="18" height="16" rx="2" fill="#0b0f0d" />
            <rect x="20" y="39" width="10" height="8" fill="#46524b" />
            <rect x="23" y="41" width="4" height="4" fill="#ffce55" />

            <rect x="42" y="37" width="14" height="14" rx="2" fill="#0b0f0d" />
            <rect x="45" y="40" width="8" height="8" fill="#3b4740" />
            <rect x="47" y="42" width="4" height="4" fill="#39ff75" />

            <rect x="70" y="35" width="18" height="16" rx="2" fill="#0b0f0d" />
            <rect x="74" y="39" width="10" height="8" fill="#46524b" />
            <rect x="77" y="41" width="4" height="4" fill="#ffce55" />
          </svg>

          {/* Fierce emerald-gold tactical headlight beam */}
          <div
            className="mb-[15px] -ml-1 h-8 w-32 sm:w-44"
            style={{
              background:
                'linear-gradient(90deg, rgba(162, 255, 117, 0.34) 0%, rgba(255, 206, 85, 0.1) 52%, transparent 100%)',
              clipPath: 'polygon(0 40%, 100% 0%, 100% 100%, 0 60%)',
            }}
          />
        </div>
      </div>
    </div>
  );
}

/** Doom gunmetal-emerald plasma interceptor towing a waving emerald/gold sponsors flag */
export function PixelSkyShip({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden py-2.5 ${className}`}
    >
      <div className="mmc-sky-fly flex items-center">
        {/* Waving trailing banner flag displaying real official major sponsor logos */}
        <div className="mmc-flag-wave relative flex items-center">
          {/* Two pixel swallowtail ribbon tails in Latverian emerald & gold */}
          <div className="mr-[-1px] flex flex-col justify-between gap-2.5">
            <span className="block h-1.5 w-3 rounded-l-[1px] bg-[#39ff75]/75 shadow-[0_0_6px_rgba(57,255,117,0.55)]" />
            <span className="block h-1.5 w-2 rounded-l-[1px] bg-[#ffce55]/75 shadow-[0_0_6px_rgba(255,206,85,0.5)]" />
          </div>

          {/* Dashed Latverian emerald & obsidian sponsor flag body */}
          <div className="relative flex items-center gap-2.5 rounded-sm border border-dashed border-[#34e058]/82 bg-[#07140d]/94 px-3 py-1.5 shadow-[0_0_18px_rgba(45,224,83,0.24),0_4px_14px_rgba(10,8,24,0.68)]">
            <span className="absolute -top-[7px] left-2.5 bg-[#0e0b20] px-1.5 text-[7px] font-bold uppercase tracking-[0.2em] text-[#4dff74]">
              sponsors
            </span>
            {FLAG_SPONSORS.map((sponsor, idx) => (
              <span key={sponsor.id} className="flex shrink-0 items-center gap-2.5">
                {idx > 0 && (
                  <span className="h-3.5 w-[1px] border-l border-dashed border-[#ffce55]/38" />
                )}
                <FlagLogo id={sponsor.id} name={sponsor.name} />
              </span>
            ))}
          </div>

          {/* Brass-gold vertical spreader bar */}
          <span className="h-8 w-[3px] shrink-0 rounded-[1px] bg-[#ffce55] shadow-[0_0_8px_rgba(255,206,85,0.65)]" />
        </div>

        {/* Twin emerald & gold energy tow cables */}
        <svg
          width="28"
          height="32"
          viewBox="0 0 28 32"
          fill="none"
          className="-ml-[1px] -mr-[2px] shrink-0"
        >
          <line
            x1="0"
            y1="2"
            x2="28"
            y2="9"
            stroke="#39ff75"
            strokeWidth="1.2"
            strokeOpacity="0.82"
          />
          <line
            x1="0"
            y1="30"
            x2="28"
            y2="23"
            stroke="#ffce55"
            strokeWidth="1.2"
            strokeOpacity="0.82"
          />
        </svg>

        {/* Armored emerald-steel Doom plasma interceptor pulling the banner */}
        <div className="relative flex shrink-0 items-center">
          <span
            className="mr-[-2px] h-2.5 w-3 rounded-l-full opacity-95"
            style={{
              background:
                'linear-gradient(90deg, rgba(57,255,117,0.18) 0%, rgba(57,255,117,0.92) 65%, #e2ffe8 100%)',
              boxShadow: '0 0 10px rgba(57,255,117,0.8)',
            }}
          />
          <svg
            width="48"
            height="22"
            viewBox="0 0 42 18"
            fill="none"
            className="mmc-pixel-art shrink-0 drop-shadow-[0_0_12px_rgba(57,255,117,0.6)]"
          >
            {/* Swept dark-emerald armored wing fins */}
            <rect x="0" y="1" width="8" height="4" fill="#1b7d37" />
            <rect x="0" y="13" width="8" height="4" fill="#1b7d37" />
            <rect x="2" y="0" width="4" height="2" fill="#ffce55" />
            <rect x="2" y="16" width="4" height="2" fill="#ffce55" />
            {/* Plasma thruster core */}
            <rect x="0" y="7" width="4" height="4" fill="#4dff74" />
            {/* Gunmetal & bronze fuselage */}
            <rect x="4" y="4" width="24" height="10" fill="#2d3b33" />
            <rect x="8" y="4" width="14" height="3" fill="#229944" />
            <rect x="6" y="11" width="18" height="2" fill="#c7953c" />
            {/* Glowing emerald visor slit */}
            <rect x="19" y="6" width="7" height="4" fill="#09140e" />
            <rect x="20" y="7" width="5" height="2" fill="#4dff74" />
            {/* Sharp armored steel-gold nose cone */}
            <rect x="28" y="5" width="7" height="8" fill="#4d5c54" />
            <rect x="35" y="7" width="7" height="4" fill="#ffce55" />
          </svg>
        </div>
      </div>
    </div>
  );
}

/**
 * Downward-pointing Doom armored emerald/gold drop-pod riding the glowing vertical
 * scroll line in `GlowingTimeline.jsx`.
 */
export function PixelTimelineRocket() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative flex select-none flex-col items-center"
      style={{ marginTop: '-18px' }}
    >
      {/* Flickering plasma exhaust plume blending upward into the timeline beam */}
      <div className="mmc-flame-flicker relative -mb-[2px] flex flex-col items-center">
        <span
          className="block h-5 w-2.5 rounded-t-full opacity-95"
          style={{
            background:
              'linear-gradient(180deg, rgba(57,255,117,0.22) 0%, rgba(255,174,66,0.88) 45%, rgba(255,206,85,0.96) 78%, #fff6d1 100%)',
            boxShadow: '0 0 12px 3px rgba(57,255,117,0.58)',
          }}
        />
      </div>

      {/* Pure pixel-art SVG armored Doom drop-pod / plasma missile pointing straight down */}
      <svg
        width="32"
        height="44"
        viewBox="0 0 32 44"
        fill="none"
        className="mmc-pixel-art shrink-0 drop-shadow-[0_0_12px_rgba(57,255,117,0.62)]"
      >
        {/* Heavy thruster bell */}
        <rect x="12" y="0" width="8" height="4" fill="#4dff74" />
        <rect x="9" y="2" width="14" height="3" fill="#25302a" />

        {/* Swept Latverian emerald & gold armor fins */}
        <rect x="2" y="6" width="6" height="10" fill="#187a34" />
        <rect x="0" y="10" width="3" height="6" fill="#0d4a1e" />
        <rect x="4" y="6" width="2" height="10" fill="#ffce55" />

        <rect x="24" y="6" width="6" height="10" fill="#187a34" />
        <rect x="29" y="10" width="3" height="6" fill="#0d4a1e" />
        <rect x="26" y="6" width="2" height="10" fill="#ffce55" />

        {/* Gunmetal steel hull */}
        <rect x="8" y="5" width="16" height="23" fill="#324038" />
        <rect x="8" y="5" width="3" height="23" fill="#4e6156" />
        <rect x="21" y="5" width="3" height="23" fill="#1b241f" />

        {/* Emerald armor chest plate & gold belt band */}
        <rect x="10" y="19" width="12" height="5" fill="#1f9941" />
        <rect x="8" y="24" width="16" height="3" fill="#c7953c" />

        {/* Doom-mask angled glowing emerald visor */}
        <rect x="10" y="10" width="12" height="7" fill="#08120c" />
        <rect x="11" y="12" width="4" height="3" fill="#4dff74" />
        <rect x="17" y="12" width="4" height="3" fill="#4dff74" />
        <rect x="15" y="11" width="2" height="5" fill="#1f2923" />

        {/* Armored bronze-steel piercing nose cone pointing down */}
        <rect x="10" y="27" width="12" height="5" fill="#48574f" />
        <rect x="12" y="32" width="8" height="6" fill="#c7953c" />
        <rect x="14" y="38" width="4" height="6" fill="#4dff74" />
      </svg>

      {/* Leading emerald plasma core at nose tip */}
      <span
        className="-mt-1 h-2.5 w-2.5 rounded-full bg-[#4dff74]/90"
        style={{ boxShadow: '0 0 12px 4px rgba(57,255,117,0.72)' }}
      />
    </div>
  );
}
