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
    'MATRIX MULTIMEDIA CLUB (VIT BHOPAL) — SCHEDULE.txt',
    'Note: Items marked (TBC) are provisional until confirmed.',
    divider,
    '',
  ];

  let currentPhase = null;
  for (const item of events) {
    if (item.phase !== currentPhase) {
      currentPhase = item.phase;
      const heading = currentPhase.toUpperCase().replace('-', ' ');
      lines.push(`[ ${heading} ]`);
      lines.push(thinDivider);
    }

    const status = item.confirmed ? 'CONFIRMED' : 'TBC';
    lines.push(`${item.dateLabel}  |  ${item.title}  [${item.category} · ${status}]`);
    lines.push(`  Time   : ${item.time} (${item.duration})`);
    lines.push(`  Venue  : ${item.venue}`);
    lines.push(`  Format : ${item.format}`);
    lines.push(`  About  : ${item.description}`);
    lines.push('');
  }

  lines.push(divider);
  lines.push('Generated from $ cat SCHEDULE.txt — Matrix Multimedia Club');

  triggerDownload(lines.join('\n'), 'SCHEDULE.txt', 'text/plain;charset=utf-8');
}

/**
 * Downloads a single calendar .ics invite when confirmed ISO timestamps are provided.
 * Returns `false` if the event still has TBC timestamps.
 */
export function downloadEventIcs(event) {
  if (!event?.confirmed || !event?.icsStart || !event?.icsEnd) {
    return false;
  }

  const start = formatIcsUtc(new Date(event.icsStart));
  const end = formatIcsUtc(new Date(event.icsEnd));
  const now = formatIcsUtc(new Date());

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Matrix Multimedia Club//Schedule Timeline//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${event.id}@mmc-vitbhopal.local`,
    `DTSTAMP:${now}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${escapeIcsText(`${event.title} — Matrix Multimedia Club`)}`,
    `DESCRIPTION:${escapeIcsText(event.description)}`,
    `LOCATION:${escapeIcsText(event.venue)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  triggerDownload(ics, `${event.id}.ics`, 'text/calendar;charset=utf-8');
  return true;
}
