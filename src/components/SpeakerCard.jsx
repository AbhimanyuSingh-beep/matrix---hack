import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import speakerPhoto from '../assets/speaker-anoushka.jpg';
import { SPEAKER } from '../data/schedule';
import { EASE_OUT_EXPO, VIEWPORT_MILESTONE } from './motionPresets';

export function InstagramIcon({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function LinkedInIcon({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

/**
 * Quiet, understated companion profile anchored to the right side of SLOT_01
 * ("Speaker Session & Theme Release") so it reads as a linked detail rather
 * than a loud standalone banner above the timeline.
 */
export default function SpeakerCompanion({ active = false }) {
  return (
    <motion.aside
      aria-label={`Guest speaker: ${SPEAKER.name}`}
      initial={{ opacity: 0, x: 24, y: 12 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={VIEWPORT_MILESTONE}
      transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT_EXPO }}
      className={`mt-3 rounded-xl border border-dashed bg-[#0c0a1e]/86 px-3.5 py-3.5 transition-colors duration-300 sm:px-4 md:mt-1 md:max-w-full md:bg-[#0c0a1e]/68 md:backdrop-blur-xs lg:p-5 ${
        active
          ? 'border-[#4da3ff]/42 hover:border-[#4da3ff]/65'
          : 'border-[#8b94c2]/28 hover:border-[#4da3ff]/50'
      }`}
    >
      <div className="mb-3 flex items-center justify-between gap-2 text-[9.5px] font-medium tracking-[0.14em] text-[#7e8ab8]">
        <span># guest_speaker</span>
        <span className="uppercase text-[#6e7aa8]">slot_01</span>
      </div>

      <div className="flex items-start gap-3.5 sm:gap-4 lg:gap-5">
        <figure className="w-20 shrink-0 sm:w-24 md:w-32 lg:w-40">
          <img
            src={speakerPhoto}
            alt={`${SPEAKER.name} — ${SPEAKER.role}`}
            width="1240"
            height="1114"
            className="h-20 w-20 rounded-lg object-cover object-[50%_20%] ring-1 ring-[#8b94c2]/35 sm:h-24 sm:w-24 md:h-32 md:w-32 lg:h-40 lg:w-40 lg:rounded-xl"
          />
          <figcaption className="mt-2 border-t border-dashed border-[#8b94c2]/25 pt-1.5 text-center leading-tight">
            <span className="block text-[9.5px] font-medium text-[#d8def5] sm:text-[10px] lg:text-[10.5px]">
              {SPEAKER.achievementTitle}
            </span>
            <span className="mt-0.5 block text-[9px] text-[#8b94c2] lg:text-[9.5px]">
              {SPEAKER.achievementOrg}
            </span>
          </figcaption>
        </figure>

        <div className="min-w-0 flex-1 self-center">
          <p className="text-[14px] font-semibold leading-snug tracking-wide text-[#e6eafa] sm:text-[15px] lg:text-[17px]">
            {SPEAKER.name}
          </p>
          <p className="mt-0.5 text-[11px] leading-snug text-[#94a0c9] lg:mt-1 lg:text-[12px]">
            {SPEAKER.role} &middot; Theme Release
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-1.5 sm:gap-2 lg:mt-4">
            <a
              href={SPEAKER.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-dashed border-[#8b94c2]/35 bg-[#f7f8ff]/[0.03] px-2.5 py-1 text-[10.5px] font-medium text-[#c8d0ec] transition hover:border-[#e879f9]/65 hover:bg-[#e879f9]/10 hover:text-[#f5d0fe] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e879f9] md:min-h-[34px] lg:px-3 lg:text-[11px]"
            >
              <InstagramIcon className="h-3.5 w-3.5 shrink-0 opacity-85" />
              <span>Instagram</span>
              <ArrowUpRight className="h-3 w-3 opacity-65" aria-hidden="true" />
            </a>
            <a
              href={SPEAKER.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-dashed border-[#8b94c2]/35 bg-[#f7f8ff]/[0.03] px-2.5 py-1 text-[10.5px] font-medium text-[#c8d0ec] transition hover:border-[#4da3ff]/65 hover:bg-[#4da3ff]/10 hover:text-[#cfe7ff] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4da3ff] md:min-h-[34px] lg:px-3 lg:text-[11px]"
            >
              <LinkedInIcon className="h-3.5 w-3.5 shrink-0 opacity-85" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3 w-3 opacity-65" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </motion.aside>
  );
}
