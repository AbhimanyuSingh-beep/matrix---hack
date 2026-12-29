import { ArrowUpRight } from 'lucide-react';
import { SPONSORS } from '../data/prizes';
import SponsorLogo from './SponsorLogo';

/**
 * Only the MAJOR sponsors/partners shown on the Schedule page strip
 * (all 7 remain showcased on `#prizes`).
 */
const MAJOR_SPONSOR_IDS = [
  'soaiverse',
  'osen',
  'unstop',
  'gfg',
  'hack2skill',
];

const SHORT_PERK = {
  soaiverse: 'Internships',
  osen: '₹10–12L AI Credits',
  unstop: 'Platform & Goodies',
  gfg: 'Certificates & Vouchers',
  hack2skill: 'Goodies',
};

/**
 * Moving widget marquee featuring only major sponsor official logos.
 * - Pure CSS GPU transform (never crashes if JS motion is paused)
 * - Pauses on hover & respects `prefers-reduced-motion`
 * - Clicking any widget opens the full Prizes & Sponsors showcase (`#prizes`)
 */
export default function SponsorWidgetStrip() {
  const majorSponsors = SPONSORS.filter((s) => MAJOR_SPONSOR_IDS.includes(s.id));
  // Repeat 2× for seamless infinite horizontal loop
  const trackItems = [...majorSponsors, ...majorSponsors];

  return (
    <div
      aria-label="Major event sponsors and partners"
      className="mmc-marquee-wrap relative z-20 overflow-hidden border-b border-dashed border-[#8b94c2]/22 bg-[#0a0818]/88 py-4"
    >
      <div className="mx-auto mb-3 flex max-w-6xl items-center justify-between gap-3 px-4 sm:px-8">
        <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#c2c8e4]">
          <span className="text-[#5ce1ff]">#</span> major_sponsors
        </span>
        <a
          href="#prizes"
          className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#ffd599] transition hover:text-[#f7f8ff]"
        >
          <span>All 7 partners &amp; rewards</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#0a0818] to-transparent sm:w-24"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#0a0818] to-transparent sm:w-24"
      />

      {/* Smooth moving widget track */}
      <div className="overflow-hidden py-1">
        <div className="mmc-marquee-track items-center gap-4 pr-4 sm:gap-5 sm:pr-5">
          {trackItems.map((sponsor, idx) => (
            <a
              key={`${sponsor.id}-${idx}`}
              href="#prizes"
              style={{
                borderColor: `${sponsor.accent}78`,
                animationDelay: `${(idx % 3) * 0.45}s`,
              }}
              className="mmc-widget-bob mmc-card-glass group flex shrink-0 items-center gap-3.5 rounded-xl border border-dashed px-4 py-2 transition-[border-color,box-shadow] duration-200 hover:shadow-[0_0_20px_rgba(92,225,255,0.2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5ce1ff]"
            >
              <div className="origin-left scale-[0.84] -mr-2">
                <SponsorLogo id={sponsor.id} name={sponsor.name} />
              </div>
              <span
                style={{
                  color: sponsor.accent,
                  borderColor: `${sponsor.accent}45`,
                  backgroundColor: `${sponsor.accent}14`,
                }}
                className="whitespace-nowrap rounded-sm border px-2 py-0.5 text-[10px] font-bold tracking-wide"
              >
                {SHORT_PERK[sponsor.id] ?? 'Major Partner'}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
