/**
 * Client-side export helpers for the `$ cat SCHEDULE.txt` experience.
 * Zero external dependencies — generates files directly in the browser.
 */

function escapeIcsText(value = '') {
  return String(value)
    .replaceAll('\\', '\\\\')
    .replaceAll(';', '\\;')
    .replaceAll(',', '\\,')
    .replaceAll('\n', '\\n');
}

function formatIcsUtc(date) {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function triggerDownload(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Downloads a plain-text terminal-formatted SCHEDULE.txt matching the design theme.
 */
export function downloadScheduleTxt(events) {
  const divider = '═'.repeat(64);
  const thinDivider = '─'.repeat(64);

  const lines = [
    divider,
    "THE MATRIX CLUB (VIT BHOPAL) — TATVA '27 SCHEDULE.txt",
    '24-Hour Hackathon · 23–24 January 2027 · AB-2 Auditorium 1 & 2',
    'Note: Timings are tentative and may adjust by team count.',
    divider,
    '',
  ];

  let currentPhase = null;
  for (const item of events) {
    if (item.phase !== currentPhase) {
      currentPhase = item.phase;
      const heading =
        currentPhase === 'day-1'
          ? 'DAY 1 — 23 JANUARY 2027'
          : currentPhase === 'day-2'
            ? 'DAY 2 — 24 JANUARY 2027'
            : currentPhase.toUpperCase().replace('-', ' ');
      lines.push(`[ ${heading} ]`);
      lines.push(thinDivider);
    }

    const status = item.confirmed ? 'CONFIRMED' : 'TENTATIVE';
    lines.push(`${item.dateLabel}  |  ${item.title}  [${item.category} · ${status}]`);
    lines.push(`  Time   : ${item.time} (${item.duration})`);
    lines.push(`  Venue  : ${item.venue}`);
    lines.push(`  Format : ${item.format}`);
    lines.push(`  About  : ${item.description}`);
    lines.push('');
  }

  lines.push(divider);
  lines.push("Generated from $ V1. SCHEDULE.yml — The Matrix Club · Tatva '27");

  triggerDownload(lines.join('\n'), 'TATVA27_SCHEDULE.txt', 'text/plain;charset=utf-8');
}

/**
 * Downloads a single calendar .ics invite for scheduled events (23–24 Jan 2027).
 * Includes a tentative note when timestamps are still subject to adjustment.
 */
export function downloadEventIcs(event) {
  if (!event?.icsStart || !event?.icsEnd) {
    return false;
  }

  const start = formatIcsUtc(new Date(event.icsStart));
  const end = formatIcsUtc(new Date(event.icsEnd));
  const now = formatIcsUtc(new Date());
  const note = event.confirmed
    ? event.description
    : `${event.description} (Tentative timing — may adjust depending on registered teams.)`;

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    "PRODID:-//The Matrix Club//Tatva 27 Schedule//EN",
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${event.id}@matrixclub-vitbhopal.local`,
    `DTSTAMP:${now}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${escapeIcsText(`${event.title} — Tatva '27 (The Matrix Club)`)}`,
    `DESCRIPTION:${escapeIcsText(note)}`,
    `LOCATION:${escapeIcsText(event.venue)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  triggerDownload(ics, `${event.id}.ics`, 'text/calendar;charset=utf-8');
  return true;
}
