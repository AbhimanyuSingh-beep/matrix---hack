import gfgLogo from '../assets/sponsors/gfg-official.svg';
import hack2skillLogo from '../assets/sponsors/hack2skill.png';
import osenLogo from '../assets/sponsors/osen-white.png';
import soaiverseLogo from '../assets/sponsors/soaiverse.png';
import unstopLogo from '../assets/sponsors/unstop-white.svg';

/**
 * Pure inline SVG + CSS pixel-art vehicles matching the Figma camper-van /
 * retro hackathon vibe (`footer-camp-scene.png`, node 457:2465):
 * - Zero external image requests (bundled local assets only)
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

/** Retro purple/white/orange pixel camper-van cruising along the horizon highway */
export function PixelRoadVan({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    >
      {/* Dashed road lane sitting directly under tires */}
      <div
        className="mmc-highway-cruise flex items-end"
        style={{ width: 'max-content' }}
      >
        <div className="relative flex items-end">
          {/* Exhaust pixel puffs trailing left */}
          <span className="mmc-exhaust-puff mr-1 mb-2.5 h-2 w-2 rounded-[1px] bg-[#b57cff]/55" />
          <span
            className="mmc-exhaust-puff mr-1 mb-3.5 h-1.5 w-1.5 rounded-[1px] bg-[#5ce1ff]/45"
            style={{ animationDelay: '0.35s' }}
          />

          {/* Pure pixel-art SVG camper van */}
          <svg
            width="104"
            height="54"
            viewBox="0 0 104 54"
            fill="none"
            className="mmc-pixel-art shrink-0 drop-shadow-[0_6px_14px_rgba(92,225,255,0.22)]"
          >
            {/* Roof rack (orange-red accent from Figma van) */}
            <rect x="10" y="6" width="46" height="5" fill="#e54b38" />
            <rect x="14" y="2" width="38" height="4" fill="#ff7355" />
            {/* Main body (white side + purple front cab) */}
            <rect x="6" y="11" width="56" height="29" fill="#f3effa" />
            <rect x="62" y="14" width="24" height="26" fill="#7c56c8" />
            <rect x="86" y="22" width="10" height="18" fill="#5e3fa3" />
            {/* Rear side window */}
            <rect x="14" y="17" width="32" height="14" fill="#2c1d59" />
            <rect x="14" y="17" width="32" height="3" fill="#ff6b3d" />
            <rect x="20" y="22" width="12" height="5" fill="#5ce1ff" fillOpacity="0.45" />
            {/* Front windshield & cab window */}
            <rect x="66" y="18" width="14" height="10" fill="#1e1340" />
            <rect x="82" y="18" width="7" height="10" fill="#5ce1ff" fillOpacity="0.42" />
            {/* Orange bumper & fender stripes */}
            <rect x="8" y="34" width="50" height="5" fill="#ff7b29" />
            <rect x="86" y="35" width="12" height="4" fill="#ff7b29" />
            {/* Glowing headlight */}
            <rect x="94" y="27" width="4" height="5" fill="#ffe985" />
            {/* Tail light */}
            <rect x="4" y="28" width="3" height="6" fill="#ff4f6e" />
            {/* Rear wheel */}
            <rect x="18" y="36" width="16" height="14" rx="2" fill="#16112b" />
            <rect x="22" y="40" width="8" height="6" fill="#7ce8ff" />
            {/* Front wheel */}
            <rect x="68" y="36" width="16" height="14" rx="2" fill="#16112b" />
            <rect x="72" y="40" width="8" height="6" fill="#7ce8ff" />
          </svg>

          {/* Warm headlight beam projecting forward */}
          <div
            className="mb-[13px] -ml-1 h-7 w-28 sm:w-40"
            style={{
              background:
                'linear-gradient(90deg, rgba(255, 233, 133, 0.34) 0%, rgba(255, 233, 133, 0.08) 55%, transparent 100%)',
              clipPath: 'polygon(0 38%, 100% 0%, 100% 100%, 0 62%)',
            }}
          />
        </div>
      </div>
    </div>
  );
}

/** Retro pixel rocket towing a waving banner/flag of the 5 major official sponsors */
export function PixelSkyShip({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden py-2.5 ${className}`}
    >
      <div className="mmc-sky-fly flex items-center">
        {/* Waving trailing banner flag displaying real official major sponsor logos */}
        <div className="mmc-flag-wave relative flex items-center">
          {/* Two pixel swallowtail ribbon tails streaming off the back edge */}
          <div className="mr-[-1px] flex flex-col justify-between gap-2.5">
            <span className="block h-1.5 w-3 rounded-l-[1px] bg-[#5ce1ff]/70 shadow-[0_0_6px_rgba(92,225,255,0.5)]" />
            <span className="block h-1.5 w-2 rounded-l-[1px] bg-[#b57cff]/70 shadow-[0_0_6px_rgba(181,124,255,0.5)]" />
          </div>

          {/* Dashed retro-terminal sponsor flag body */}
          <div className="relative flex items-center gap-2.5 rounded-sm border border-dashed border-[#5ce1ff]/80 bg-[#100b28]/92 px-3 py-1.5 shadow-[0_0_18px_rgba(92,225,255,0.22),0_4px_14px_rgba(10,8,24,0.65)]">
            <span
              className="absolute -top-[7px] left-2.5 bg-[#0e0b20] px-1.5 text-[7px] font-bold uppercase tracking-[0.2em] text-[#5ce1ff]"
            >
              sponsors
            </span>
            {FLAG_SPONSORS.map((sponsor, idx) => (
              <span key={sponsor.id} className="flex shrink-0 items-center gap-2.5">
                {idx > 0 && (
                  <span className="h-3.5 w-[1px] border-l border-dashed border-[#8b94c2]/40" />
                )}
                <FlagLogo id={sponsor.id} name={sponsor.name} />
              </span>
            ))}
          </div>

          {/* Vertical spreader bar locking the flag to the tow cables */}
          <span className="h-8 w-[3px] shrink-0 rounded-[1px] bg-[#b57cff] shadow-[0_0_8px_rgba(181,124,255,0.65)]" />
        </div>

        {/* Twin tow lines linking banner spreader bar to rocket tail fins */}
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
            stroke="#5ce1ff"
            strokeWidth="1.2"
            strokeOpacity="0.82"
          />
          <line
            x1="0"
            y1="30"
            x2="28"
            y2="23"
            stroke="#b57cff"
            strokeWidth="1.2"
            strokeOpacity="0.82"
          />
        </svg>

        {/* Retro pixel rocket pulling the sponsor banner */}
        <div className="relative flex shrink-0 items-center">
          <span
            className="mr-[-2px] h-2 w-2.5 rounded-l-full opacity-90"
            style={{
              background:
                'linear-gradient(90deg, rgba(92,225,255,0.2) 0%, rgba(255,174,66,0.95) 65%, #fff5cc 100%)',
              boxShadow: '0 0 8px rgba(255,174,66,0.75)',
            }}
          />
          <svg
            width="44"
            height="22"
            viewBox="0 0 38 18"
            fill="none"
            className="mmc-pixel-art shrink-0 drop-shadow-[0_0_12px_rgba(92,225,255,0.65)]"
          >
            {/* Tail fins */}
            <rect x="0" y="1" width="6" height="4" fill="#ff4f6e" />
            <rect x="0" y="13" width="6" height="4" fill="#ff4f6e" />
            {/* Thruster flame tip */}
            <rect x="0" y="7" width="4" height="4" fill="#ffd154" />
            {/* Fuselage */}
            <rect x="4" y="4" width="22" height="10" fill="#f7f8ff" />
            <rect x="8" y="4" width="12" height="3" fill="#b57cff" />
            {/* Cockpit glass */}
            <rect x="18" y="6" width="6" height="5" fill="#5ce1ff" />
            <rect x="19" y="6" width="2" height="2" fill="#ffffff" />
            {/* Nose cone */}
            <rect x="26" y="5" width="6" height="8" fill="#4da3ff" />
            <rect x="32" y="7" width="6" height="4" fill="#5ce1ff" />
          </svg>
        </div>
      </div>
    </div>
  );
}

/**
 * Downward-pointing pixel rocket riding the glowing scroll line in `GlowingTimeline.jsx`
 * so the blue -> purple -> amber beam reads as its plasma exhaust trail.
 */
export function PixelTimelineRocket() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative flex select-none flex-col items-center"
      style={{ marginTop: '-18px' }}
    >
      {/* Flickering pixel exhaust plume merging upward into the glowing timeline beam */}
      <div className="mmc-flame-flicker relative -mb-[2px] flex flex-col items-center">
        <span
          className="block h-5 w-2.5 rounded-t-full opacity-95"
          style={{
            background:
              'linear-gradient(180deg, rgba(92,225,255,0.2) 0%, rgba(181,124,255,0.68) 32%, rgba(255,174,66,0.96) 76%, #fff5cc 100%)',
            boxShadow: '0 0 12px 3px rgba(255,174,66,0.68)',
          }}
        />
      </div>

      {/* Pure pixel-art SVG rocket pointing straight down along the spine */}
      <svg
        width="30"
        height="42"
        viewBox="0 0 30 42"
        fill="none"
        className="mmc-pixel-art shrink-0 drop-shadow-[0_0_12px_rgba(92,225,255,0.68)]"
      >
        {/* Engine nozzle & hot core */}
        <rect x="11" y="0" width="8" height="4" fill="#ffd154" />
        <rect x="9" y="2" width="12" height="3" fill="#473873" />
        {/* Side red pixel fins */}
        <rect x="3" y="5" width="5" height="9" fill="#ff4f6e" />
        <rect x="1" y="9" width="3" height="5" fill="#d93253" />
        <rect x="22" y="5" width="5" height="9" fill="#ff4f6e" />
        <rect x="26" y="9" width="3" height="5" fill="#d93253" />
        {/* Fuselage */}
        <rect x="8" y="5" width="14" height="22" fill="#f7f8ff" />
        <rect x="8" y="5" width="3" height="22" fill="#d5dbf5" />
        {/* Purple stripe band */}
        <rect x="8" y="20" width="14" height="4" fill="#b57cff" />
        {/* Glowing cyan cockpit porthole */}
        <rect x="11" y="10" width="8" height="7" fill="#1e1340" />
        <rect x="12" y="11" width="6" height="5" fill="#5ce1ff" />
        <rect x="13" y="11" width="2" height="2" fill="#ffffff" />
        {/* Nose cone pointing down */}
        <rect x="9" y="27" width="12" height="5" fill="#4da3ff" />
        <rect x="11" y="32" width="8" height="5" fill="#5ce1ff" />
        <rect x="13" y="37" width="4" height="5" fill="#f7f8ff" />
      </svg>

      {/* Leading glow right at the nose tip */}
      <span
        className="-mt-1 h-2.5 w-2.5 rounded-full bg-[#5ce1ff]/80"
        style={{ boxShadow: '0 0 12px 4px rgba(92,225,255,0.65)' }}
      />
    </div>
  );
}
