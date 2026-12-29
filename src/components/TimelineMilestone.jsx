import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'motion/react';
import {
  ArrowUpRight,
  CalendarPlus,
  Check,
  ChevronDown,
  Link2,
} from 'lucide-react';
import { downloadEventIcs } from '../utils/calendar';
import FlourishDivider from './FlourishDivider';
import {
  EASE_OUT_EXPO,
  SPRING_CARD_REVEAL,
  VIEWPORT_ACTIVE,
  VIEWPORT_MILESTONE,
} from './motionPresets';

/**
 * Tier visual themes echoing the dashed blue / purple / amber cards in `V1. PRIZES.yml`.
 */
const PHASE_STYLES = {
  'day-1': {
    hex: '#4da3ff',
    glowRgb: '77, 163, 255',
    borderActive: 'border-[#4da3ff]',
    borderIdle: 'border-[#4da3ff]/55 hover:border-[#4da3ff]/90',
    badge: 'border-[#4da3ff]/70 bg-[#4da3ff]/15 text-[#9fd0ff]',
    dateText: 'text-[#66b8ff]',
    branchFrom: 'from-[#4da3ff]',
    spotlightRgba: 'rgba(77, 163, 255, 0.14)',
    watermarkActive: 'text-[#4da3ff]/[0.14]',
    shadowActive:
      'shadow-[0_16px_44px_rgba(10,8,24,0.82),0_0_26px_rgba(77,163,255,0.2)]',
  },
  'day-2': {
    hex: '#ffae42',
    glowRgb: '255, 174, 66',
    borderActive: 'border-[#ffae42]',
    borderIdle: 'border-[#ffae42]/55 hover:border-[#ffae42]/90',
    badge: 'border-[#ffae42]/70 bg-[#ffae42]/15 text-[#ffd599]',
    dateText: 'text-[#ffbe63]',
    branchFrom: 'from-[#ffae42]',
    spotlightRgba: 'rgba(255, 174, 66, 0.14)',
    watermarkActive: 'text-[#ffae42]/[0.14]',
    shadowActive:
      'shadow-[0_16px_44px_rgba(10,8,24,0.82),0_0_26px_rgba(255,174,66,0.2)]',
  },
};

/**
 * Dashed retro-terminal alternating milestone card styled to match `V1. PRIZES.yml`,
 * retaining scroll-driven reveal, center-viewport node ignition, mouse-only 3D tilt,
 * and expandable YAML details drawer.
 */
export default function TimelineMilestone({
  item,
  index,
  isLeft,
  isExpanded,
  onToggle,
}) {
  const rowRef = useRef(null);
  const [copied, setCopied] = useState(false);

  const isIlluminated = useInView(rowRef, VIEWPORT_ACTIVE);
  const style = PHASE_STYLES[item.phase] ?? PHASE_STYLES['day-1'];

  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothTiltX = useSpring(tiltX, { stiffness: 260, damping: 24 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 260, damping: 24 });

  const spotlight = useMotionTemplate`radial-gradient(300px circle at ${mouseX}% ${mouseY}%, ${style.spotlightRgba}, transparent 68%)`;

  const canExportIcs = Boolean(item.icsStart && item.icsEnd);
  const slotBadge = `SLOT_${String(index + 1).padStart(2, '0')}`;
  const stepNum = String(index + 1).padStart(2, '0');
  const yamlType = item.category.toLowerCase().replace(/[^a-z0-9]+/g, '_');

  // Guard 3D tilt + spotlight strictly to mouse pointers (zero touch-scroll jank on Android)
  const handlePointerMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    mouseX.set(px);
    mouseY.set(py);
    tiltX.set(((50 - py) / 50) * 3);
    tiltY.set(((px - 50) / 50) * 3);
  };

  const handlePointerLeave = (e) => {
    if (e.pointerType !== 'mouse') return;
    tiltX.set(0);
    tiltY.set(0);
  };

  const handleCopyLink = async (e) => {
    e.stopPropagation();
    const url = new URL(window.location.href);
    url.hash = `event-${item.id}`;
    try {
      await navigator.clipboard.writeText(url.toString());
    } catch {
      window.history.replaceState(null, '', `#event-${item.id}`);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const active = isIlluminated || isExpanded;
  const isKeyMoment =
    item.id === 'day1-speaker-theme' ||
    item.id === 'day1-drill-begins' ||
    item.id === 'day2-submission' ||
    item.id === 'day2-results';

  return (
    <motion.li
      ref={rowRef}
      id={`event-${item.id}`}
      className="relative grid grid-cols-1 items-start py-4 pl-12 md:grid-cols-2 md:gap-14 md:py-6 md:pl-0"
    >
      {/* Glowing spine node locked near card header */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[18px] top-[50px] z-20 -translate-x-1/2 -translate-y-1/2 md:left-1/2 md:top-[58px]"
      >
        <div className="relative flex h-9 w-9 items-center justify-center">
          {active && (
            <span
              className="mmc-beacon-ring absolute inset-0 rounded-full border"
              style={{
                borderColor: `rgba(${style.glowRgb}, 0.78)`,
                backgroundColor: `rgba(${style.glowRgb}, 0.22)`,
              }}
            />
          )}
          <motion.span
            animate={{
              scale: active ? 1.22 : 0.88,
              backgroundColor: active ? style.hex : '#221b46',
              boxShadow: active
                ? `0 0 20px 5px rgba(${style.glowRgb}, 0.65), 0 0 6px 2px rgba(247, 248, 255, 0.55)`
                : `0 0 0px 0px rgba(${style.glowRgb}, 0)`,
            }}
            transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
            className={`relative flex h-5 w-5 items-center justify-center rounded-full ring-2 ${
              active ? 'ring-[#f7f8ff]' : 'ring-[#c2c8e4]/50'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                active ? 'bg-[#f7f8ff]' : 'bg-[#c2c8e4]/70'
              }`}
            />
          </motion.span>
        </div>
      </div>

      {/* Horizontal branch connector */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: active ? 1 : 0.35, scaleX: active ? 1 : 0.75 }}
        transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
        className={`pointer-events-none absolute top-[58px] z-10 hidden h-[2px] w-8 -translate-y-1/2 md:block ${
          isLeft
            ? `right-1/2 origin-right bg-gradient-to-l ${style.branchFrom} to-transparent`
            : `left-1/2 origin-left bg-gradient-to-r ${style.branchFrom} to-transparent`
        }`}
      />
      <motion.div
        aria-hidden="true"
        animate={{ opacity: active ? 1 : 0.35 }}
        className={`pointer-events-none absolute left-[24px] top-[50px] z-10 h-[2px] w-6 -translate-y-1/2 bg-gradient-to-r ${style.branchFrom} to-transparent md:hidden`}
      />

      {/* Alternating dashed terminal card */}
      <div
        className={`relative [perspective:900px] ${
          isLeft ? 'md:col-start-1 md:pr-2' : 'md:col-start-2 md:pl-2'
        }`}
      >
        <motion.div
          initial={{
            opacity: 0,
            x: isLeft ? -56 : 56,
            y: 24,
            scale: 0.95,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
          }}
          viewport={VIEWPORT_MILESTONE}
          transition={SPRING_CARD_REVEAL}
          style={{
            rotateX: smoothTiltX,
            rotateY: smoothTiltY,
            transformStyle: 'preserve-3d',
          }}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className={`mmc-card-glass group relative overflow-hidden rounded-xl border-2 border-dashed transition-[border-color,box-shadow,transform] duration-200 active:scale-[0.99] ${
            active
              ? `${style.borderActive} ${style.shadowActive}`
              : `${style.borderIdle} shadow-[0_12px_32px_rgba(10,8,24,0.65)]`
          }`}
        >
          {/* Hover cursor spotlight */}
          <motion.div
            aria-hidden="true"
            style={{ background: spotlight }}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />

          {/* Faint step number watermark */}
          <span
            aria-hidden="true"
            className={`pointer-events-none select-none absolute -right-1 -top-3 text-6xl font-bold leading-none transition-colors duration-300 ${
              active ? style.watermarkActive : 'text-[#c2c8e4]/[0.05]'
            }`}
          >
            {stepNum}
          </span>

          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isExpanded}
            className="relative z-10 flex w-full flex-col gap-2.5 p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#5ce1ff] sm:p-6"
          >
            {/* Split YAML meta row directly mirroring V1. PRIZES.yml */}
            <div className="flex flex-wrap items-center justify-between gap-2 pr-8 text-[10px]">
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className={`rounded-sm border px-2 py-0.5 font-bold tracking-[0.14em] ${style.badge}`}
                >
                  {slotBadge}
                </span>
                {isKeyMoment && (
                  <span className="rounded-sm border border-[#ffd154] bg-[#ffd154]/20 px-2 py-0.5 font-extrabold tracking-[0.12em] text-[#fff1bd] shadow-[0_0_12px_rgba(255,209,84,0.25)]">
                    ★ KEY
                  </span>
                )}
              </div>
              <span className="text-[#8b94c2]">
                type: <span className="text-[#c2c8e4]">{yamlType}</span>
              </span>
            </div>

            {/* Subtle Figma flourish tinted to stage tier */}
            <FlourishDivider active={active} color={style.hex} className="mt-0.5 h-2.5 w-16 opacity-80" />

            {/* Bold uppercase title echoing FIRST PRIZE / SECOND PRIZE */}
            <h4 className="text-lg font-extrabold uppercase tracking-wide text-[#f7f8ff] sm:text-xl lg:text-[1.35rem]">
              {item.title}
            </h4>

            {/* Prominent date/time readout matching prize-amount accent */}
            <p className={`text-[15px] font-extrabold tracking-wide sm:text-[1.08rem] ${style.dateText}`}>
              {item.dateLabel}
              {!item.confirmed && (
                <span className="ml-2 rounded-sm border border-[#8b94c2]/45 bg-[#f7f8ff]/8 px-1.5 py-0.5 align-middle text-[9.5px] font-semibold uppercase tracking-widest text-[#d6dcf5]">
                  tentative
                </span>
              )}
            </p>

            {/* Concise description */}
            <p className="text-[13px] leading-relaxed text-[#d2d8f0] sm:text-[13.5px]">
              {item.description}
            </p>

            {/* Highlighted inline time & venue line */}
            <div className="mt-1 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-[#8b94c2]/25 pt-3 text-xs">
              <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[#eef1ff]">
                <span>
                  <span className="font-normal text-[#9aa4d2]">time:</span>{' '}
                  <span className="font-bold">{item.time}</span>
                </span>
                <span>
                  <span className="font-normal text-[#9aa4d2]">venue:</span>{' '}
                  <span className="font-bold">{item.venue}</span>
                </span>
              </div>

              <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#c2c8e4] transition-colors group-hover:text-[#f7f8ff]">
                <span>{isExpanded ? 'hide' : 'more'}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-4 w-4 transition-transform duration-300 ${
                    isExpanded ? 'rotate-180' : ''
                  }`}
                />
              </span>
            </div>
          </button>

          {/* Expandable YAML manifest drawer */}
          <AnimatePresence initial={false}>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{
                  height: 'auto',
                  opacity: 1,
                  transition: { duration: 0.3, ease: EASE_OUT_EXPO },
                }}
                exit={{
                  height: 0,
                  opacity: 0,
                  transition: { duration: 0.2, ease: EASE_OUT_EXPO },
                }}
                className="relative z-10 overflow-hidden"
              >
                <div className="space-y-3.5 border-t border-dashed border-[#8b94c2]/30 bg-[#0a0818]/75 px-4 py-4 text-xs sm:px-6 sm:py-5">
                  {item.highlights?.length > 0 && (
                    <div>
                      <p className="mb-2 text-[11px] font-semibold text-[#8b94c2]">
                        highlights:
                      </p>
                      <ul className="space-y-1.5 pl-2">
                        {item.highlights.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2 leading-relaxed text-[#e6e9fa]"
                          >
                            <span aria-hidden="true" style={{ color: style.hex }}>
                              -
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-x-5 gap-y-1.5 border-t border-dashed border-[#8b94c2]/22 pt-3 text-[11px] text-[#c2c8e4]">
                    <span>
                      <span className="text-[#8b94c2]">lead:</span> {item.lead}
                    </span>
                    <span>
                      <span className="text-[#8b94c2]">format:</span> {item.format}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={handleCopyLink}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-dashed border-[#5ce1ff]/60 bg-[#5ce1ff]/10 px-3 py-1.5 text-[11px] font-medium text-[#f7f8ff] transition hover:border-[#5ce1ff] hover:bg-[#5ce1ff]/20 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5ce1ff]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#5ce1ff]" aria-hidden="true" />
                          <span className="text-[#a8eeff]">copied</span>
                        </>
                      ) : (
                        <>
                          <Link2 className="h-3.5 w-3.5 text-[#5ce1ff]" aria-hidden="true" />
                          <span>copy_link</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        downloadEventIcs(item);
                      }}
                      disabled={!canExportIcs}
                      title={
                        canExportIcs
                          ? 'Download .ics invite (tentative timing)'
                          : 'Calendar dates unavailable'
                      }
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-dashed border-[#8b94c2]/40 bg-[#130e29]/70 px-3 py-1.5 text-[11px] font-medium text-[#c2c8e4] transition hover:border-[#ffae42]/70 hover:text-[#f7f8ff] active:scale-95 disabled:opacity-50"
                    >
                      <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{canExportIcs ? 'add_ics' : 'ics: locked'}</span>
                    </button>

                    {item.id === 'day2-results' && (
                      <a
                        href="#prizes"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex min-h-[38px] items-center gap-1 rounded-md border border-dashed border-[#ffd154]/65 bg-[#ffd154]/14 px-3 py-1.5 text-[11px] font-semibold text-[#ffe9a8] transition hover:border-[#ffd154] hover:bg-[#ffd154]/24 active:scale-95"
                      >
                        <span>view_prizes</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.li>
  );
}
