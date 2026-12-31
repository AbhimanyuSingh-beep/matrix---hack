/**
 * Single source of truth for Tatva '27 (24-Hour Hackathon)
 * Organized by The Matrix Club, VIT Bhopal University.
 *
 * Scoped strictly to the Vice President's concise timeline:
 * - Day 1 (23 Jan 2027): 11 AM Speaker Session & Theme Release, 2 PM The Drill Begins,
 *   Three Evaluation Phases
 * - Day 2 (24 Jan 2027): 2:00 PM Submission, 3:00 PM Results
 *
 * Note: Timings are tentative and may be adjusted depending on the number of
 * registered teams. All `.ics` exports use IST (+05:30).
 */

export const EVENT_META = {
  club: 'The Matrix Club',
  event: "Tatva '27",
  subtitle: '24-Hour Hackathon',
  dates: '23–24 Jan 2027',
  venue: 'AB-2 Auditorium 1 & 2',
  expectedTeams: '200+',
  teamSize: '4 Members / Team',
  speaker: 'Anoushka Arun',
};

export const SPEAKER = {
  name: 'Anoushka Arun',
  role: 'Guest Speaker',
  achievementTitle: 'Government client interaction expert',
  achievementOrg: 'Tagglabs · Full-time',
  session: 'Speaker Session & Theme Release',
  dateTime: '23 Jan 2027 · 11:00 AM',
  venue: 'AB-2 Auditorium 1 & 2',
  instagram: 'https://www.instagram.com/justt.anoushkaarun/',
  linkedin: 'https://www.linkedin.com/in/anoushka-arun-b78553280/',
};

export const SCHEDULE_PHASES = [
  { id: 'all', label: 'ALL', shortLabel: 'All' },
  { id: 'day-1', label: 'DAY 1 · 23 JAN', shortLabel: 'Day 1' },
  { id: 'day-2', label: 'DAY 2 · 24 JAN', shortLabel: 'Day 2' },
];

export const SCHEDULE_EVENTS = [
  // ─── Day 1 – 23 January 2027 ──────────────────────────────────────────────
  {
    id: 'day1-speaker-theme',
    slug: 'day1-speaker-theme.log',
    phase: 'day-1',
    dateLabel: '23 Jan 2027 · 11:00 AM',
    time: '11:00 AM',
    duration: 'Session',
    title: 'Speaker Session & Theme Release',
    description:
      'Guest speaker session followed by the official Tatva \'27 theme release.',
    venue: 'AB-2 Auditorium 1 & 2',
    lead: 'Anoushka Arun',
    format: 'In-Person · Speaker & Launch',
    category: 'Launch',
    highlights: [
      'Speaker session by Anoushka Arun',
      'Official theme release',
    ],
    source: 'vp-update',
    confirmed: false,
    icsStart: '2027-01-23T11:00:00+05:30',
    icsEnd: '2027-01-23T13:00:00+05:30',
  },
  {
    id: 'day1-drill-begins',
    slug: 'day1-drill-begins.log',
    phase: 'day-1',
    dateLabel: '23 Jan 2027 · 2:00 PM',
    time: '2:00 PM',
    duration: '24 hrs',
    title: 'The Drill Begins',
    description:
      'The 24-hour hackathon officially kicks off — teams start building.',
    venue: 'AB-2 Auditorium 1 & 2',
    lead: 'The Matrix Club',
    format: 'In-Person · 24-Hour Build',
    category: 'Hackathon',
    highlights: [
      '24-hour build sprint begins at 2:00 PM',
      'Team size: 4 members per squad',
    ],
    source: 'vp-update',
    confirmed: false,
    icsStart: '2027-01-23T14:00:00+05:30',
    icsEnd: '2027-01-24T14:00:00+05:30',
  },
  {
    id: 'day1-three-evaluations',
    slug: 'day1-evaluations.log',
    phase: 'day-1',
    dateLabel: 'During the Drill · 3 Phases',
    time: 'TBD (Across 24 hrs)',
    duration: '3 Phases',
    title: 'Three Evaluation Phases',
    description:
      'Progress will be reviewed across three evaluation phases throughout the hackathon.',
    venue: 'AB-2 Auditorium 1 & 2',
    lead: 'Judges & Mentors',
    format: 'In-Person · Evaluation',
    category: 'Evaluation',
    highlights: [
      'Three checkpoint evaluation phases',
      'Exact round timings announced during the drill',
    ],
    source: 'vp-update',
    confirmed: false,
    icsStart: null,
    icsEnd: null,
  },

  // ─── Day 2 – 24 January 2027 ──────────────────────────────────────────────
  {
    id: 'day2-submission',
    slug: 'day2-submission.log',
    phase: 'day-2',
    dateLabel: '24 Jan 2027 · 2:00 PM',
    time: '2:00 PM',
    duration: 'Deadline',
    title: 'Submission',
    description:
      'Final project submission window closes for all participating teams.',
    venue: 'AB-2 Auditorium 1 & 2',
    lead: 'The Matrix Club',
    format: 'In-Person · Final Submission',
    category: 'Deadline',
    highlights: [
      'Hard submission cutoff at 2:00 PM (next day)',
    ],
    source: 'vp-update',
    confirmed: false,
    icsStart: '2027-01-24T14:00:00+05:30',
    icsEnd: '2027-01-24T14:30:00+05:30',
  },
  {
    id: 'day2-results',
    slug: 'day2-results.log',
    phase: 'day-2',
    dateLabel: '24 Jan 2027 · 3:00 PM',
    time: '3:00 PM',
    duration: 'Closing',
    title: 'Results',
    description:
      'Winners announced — ₹10–12L+ in AI credits, internships, trophies, medals, certificates, swags & more.',
    venue: 'AB-2 Auditorium 1 & 2',
    lead: 'The Matrix Club & Guests',
    format: 'In-Person · Results & Awards',
    category: 'Results',
    highlights: [
      'Winner announcements at 3:00 PM',
      'Trophies, medals, internships, AI credits & goodies',
    ],
    source: 'vp-update',
    confirmed: false,
    icsStart: '2027-01-24T15:00:00+05:30',
    icsEnd: '2027-01-24T16:00:00+05:30',
  },
];
