import { useEffect, useState } from 'react';

const EVENT_START_MS = new Date('2027-01-23T11:00:00+05:30').getTime();
const EVENT_END_MS = new Date('2027-01-24T16:00:00+05:30').getTime();

function getTimeLeft() {
  const now = Date.now();
  if (now >= EVENT_END_MS) return { mode: 'ended' };
  if (now >= EVENT_START_MS) return { mode: 'live' };

  const diff = EVENT_START_MS - now;
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);
  const seconds = Math.floor((diff % 60_000) / 1000);

  return { mode: 'countdown', days, hours, minutes, seconds };
}

/**
 * Live ticking retro-terminal countdown echoing Figma node 457:2 (`Hurry Up! 12D : 18H : 22M : 42S`).
 * Targets Tatva '27 official start: 23 Jan 2027, 10:00 AM IST.
 */
export default function LiveCountdown() {
  const [time, setTime] = useState(getTimeLeft);

  useEffect(() => {
    const id = window.setInterval(() => setTime(getTimeLeft()), 1000);
    return () => window.clearInterval(id);
  }, []);

  if (time.mode === 'ended') {
    return (
      <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-dashed border-[#5ce1ff]/55 bg-[#5ce1ff]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#a8eeff]">
        <span>Event Concluded &middot; See You Next Year</span>
      </div>
    );
  }

  if (time.mode === 'live') {
    return (
      <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-dashed border-[#ffae42]/75 bg-[#ffae42]/15 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#ffd599] shadow-[0_0_20px_rgba(255,174,66,0.28)]">
        <span className="h-2 w-2 animate-pulse rounded-full bg-[#ffae42]" aria-hidden="true" />
        <span>Hackathon Is Live</span>
      </div>
    );
  }

  const units = [
    { value: time.days, label: 'D', color: '#4da3ff' },
    { value: time.hours, label: 'H', color: '#5ce1ff' },
    { value: time.minutes, label: 'M', color: '#b57cff' },
    { value: time.seconds, label: 'S', color: '#ffae42' },
  ];

  return (
    <div className="mt-4 flex flex-col items-center gap-2" aria-label="Countdown to Tatva '27">
      <span className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#ffbe5c]">
        ★ Hurry Up &middot; Starts In
      </span>
      <div className="flex items-center gap-1.5 sm:gap-2.5">
        {units.map((u, idx) => (
          <div key={u.label} className="flex items-center gap-1.5 sm:gap-2.5">
            <div
              style={{ borderColor: `${u.color}aa` }}
              className="mmc-card-glass flex min-w-[56px] items-baseline justify-center gap-0.5 rounded-lg border-2 border-dashed px-2.5 py-2 tabular-nums sm:min-w-[68px] sm:px-3 sm:py-2"
            >
              <span className="text-xl font-extrabold text-[#f7f8ff] sm:text-2xl">
                {String(u.value).padStart(2, '0')}
              </span>
              <span className="text-[11px] font-extrabold" style={{ color: u.color }}>
                {u.label}
              </span>
            </div>
            {idx < units.length - 1 && (
              <span aria-hidden="true" className="text-sm font-bold text-[#8b94c2]">
                :
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
