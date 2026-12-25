/**
 * Single source of truth for the Matrix Multimedia Club (VIT Bhopal)
 * Schedule & Timeline page.
 *
 * - The first 3 entries under `pre-event` come directly from the Figma mockup
 *   (`Gemini_Generated_Image_3cfb6d0e90e4462e 1`, node 457:2 — `$ cat SCHEDULE.txt`).
 * - Entries marked `confirmed: false` are provisional hackathon placeholders.
 *   // TODO: Confirm final dates, times, venues, and leads with the MMC core team.
 */

export const SCHEDULE_PHASES = [
  { id: 'all', label: 'ALL', shortLabel: 'All' },
  { id: 'pre-event', label: 'PRE-EVENT', shortLabel: 'Pre-Event' },
  { id: 'day-1', label: 'DAY 1', shortLabel: 'Day 1' },
  { id: 'day-2', label: 'DAY 2', shortLabel: 'Day 2' },
];

export const CATEGORY_META = {
  Workshop: {
    label: 'Workshop',
    badgeClass: 'border-[#e1b3ff]/48 bg-[#e1b3ff]/12 text-[#f0d8ff]',
  },
  Screening: {
    label: 'Screening',
    badgeClass: 'border-[#67e8ff]/45 bg-[#67e8ff]/12 text-[#b8f4ff]',
  },
  Showcase: {
    label: 'Showcase',
    badgeClass: 'border-[#ff4fd8]/52 bg-[#ff4fd8]/14 text-[#ffbef2]',
  },
  Registration: {
    label: 'Registration',
    badgeClass: 'border-[#c6cde8]/40 bg-[#c6cde8]/12 text-[#e6eafb]',
  },
  Ceremony: {
    label: 'Ceremony',
    badgeClass: 'border-[#ff4fd8]/52 bg-[#ff4fd8]/14 text-[#ffbef2]',
  },
  Hacking: {
    label: 'Build Sprint',
    badgeClass: 'border-[#67e8ff]/48 bg-[#67e8ff]/12 text-[#b8f4ff]',
  },
  Mentoring: {
    label: 'Mentoring',
    badgeClass: 'border-[#e1b3ff]/48 bg-[#e1b3ff]/12 text-[#f0d8ff]',
  },
  Break: {
    label: 'Break',
    badgeClass: 'border-[#ff9c7e]/45 bg-[#ff9c7e]/12 text-[#ffd3c4]',
  },
  Review: {
    label: 'Checkpoint',
    badgeClass: 'border-[#e1b3ff]/50 bg-[#e1b3ff]/14 text-[#f5e3ff]',
  },
  Deadline: {
    label: 'Deadline',
    badgeClass: 'border-[#ff4fd8]/65 bg-[#ff4fd8]/20 text-[#ffd1f6]',
  },
  Judging: {
    label: 'Judging',
    badgeClass: 'border-[#67e8ff]/48 bg-[#67e8ff]/12 text-[#b8f4ff]',
  },
};

export const SCHEDULE_EVENTS = [
  // ─── Pre-Event Roadmap (from Figma node 457:2 mockup) ─────────────────────
  {
    id: 'multimedia-workshop',
    slug: 'multimedia-workshop.log',
    phase: 'pre-event',
    dateLabel: 'Apr 15',
    time: 'TBD', // TODO: Confirm exact time with core team
    duration: '2–3 hrs (TBC)',
    title: 'Multimedia Workshop',
    description:
      'Hands-on kickoff session introducing editing workflows, motion design fundamentals, and creative pipelines used across Matrix Multimedia Club tracks.',
    venue: 'VIT Bhopal Auditorium (TBC)',
    lead: 'MMC Creative Leads (TBC)',
    format: 'In-Person · Hands-On',
    category: 'Workshop',
    highlights: [
      'Starter assets & project templates shared live',
      'Track briefings for Film, VFX, Audio, and Design',
      'Open Q&A for first-time hackathon participants',
    ],
    source: 'figma',
    confirmed: false,
    icsStart: null,
    icsEnd: null,
  },
  {
    id: 'cinefest-screening',
    slug: 'cinefest-screening.log',
    phase: 'pre-event',
    dateLabel: 'May 5',
    time: 'TBD', // TODO: Confirm exact time with core team
    duration: '2 hrs (TBC)',
    title: 'CineFest Screening',
    description:
      'Curated evening showcase featuring standout student short films, experimental visual edits, and past club productions to spark hackathon ideas.',
    venue: 'MPH / Screening Hall (TBC)',
    lead: 'MMC Film & Curation Team (TBC)',
    format: 'In-Person · Showcase',
    category: 'Screening',
    highlights: [
      'Director & editor commentary after featured reels',
      'Breakdown of cinematography and grading choices',
      'Informal team-forming mixer right after screening',
    ],
    source: 'figma',
    confirmed: false,
    icsStart: null,
    icsEnd: null,
  },
  {
    id: 'vfx-animation-showdown',
    slug: 'vfx-animation-showdown.log',
    phase: 'pre-event',
    dateLabel: 'May 22',
    time: 'TBD', // TODO: Confirm exact time with core team
    duration: '3 hrs (TBC)',
    title: 'VFX & Animation Showdown',
    description:
      'High-energy creative face-off where participants present rapid VFX breakdowns, 3D sequences, and stylized motion pieces ahead of the main event.',
    venue: 'Academic Block Studio (TBC)',
    lead: 'VFX & 3D Art Track Leads (TBC)',
    format: 'Hybrid · Live Critique',
    category: 'Showcase',
    highlights: [
      'Rapid breakdown rounds judged on craft & story',
      'Live shader, compositing, and animation feedback',
      'Fast-track highlights leading into the main sprint',
    ],
    source: 'figma',
    confirmed: false,
    icsStart: null,
    icsEnd: null,
  },

  // ─── Day 1 · Hackathon Run-of-Show (Provisional placeholders) ─────────────
  {
    id: 'checkin-registration',
    slug: 'day1-checkin.log',
    phase: 'day-1',
    dateLabel: 'Day 1 · 09:00',
    time: '09:00 – 10:15',
    duration: '1 hr 15 min',
    title: 'Check-In & Kit Drop',
    description:
      'Participant verification, team confirmation, desk allocation, and distribution of event badges, Wi-Fi credentials, and starter resources.',
    venue: 'Main Lobby Desk (TBC)',
    lead: 'Operations & Hospitality Team',
    format: 'On-Site Check-In',
    category: 'Registration',
    highlights: [
      'Bring college ID & team registration confirmation',
      'Power strip & network setup check per table',
      'Late arrival window closes before opening keynote',
    ],
    source: 'placeholder',
    confirmed: false,
    icsStart: null,
    icsEnd: null,
  },
  {
    id: 'opening-ceremony',
    slug: 'day1-opening.log',
    phase: 'day-1',
    dateLabel: 'Day 1 · 10:30',
    time: '10:30 – 11:30',
    duration: '1 hr',
    title: 'Opening Ceremony',
    description:
      'Official welcome from VIT Bhopal faculty and MMC organizers, problem statement reveal, judging rubric walkthrough, and rules briefing.',
    venue: 'Main Auditorium (TBC)',
    lead: 'MMC Core Team & Faculty Coordinators',
    format: 'Keynote · Live Briefing',
    category: 'Ceremony',
    highlights: [
      'Track themes & bonus challenge categories revealed',
      'Submission portal and licensing rules explained',
      'Mentor roster and support channel introductions',
    ],
    source: 'placeholder',
    confirmed: false,
    icsStart: null,
    icsEnd: null,
  },
  {
    id: 'hacking-kickoff',
    slug: 'day1-kickoff.log',
    phase: 'day-1',
    dateLabel: 'Day 1 · 11:30',
    time: '11:30 Onward',
    duration: 'Sprint Start',
    title: 'Hacking Begins',
    description:
      'The timer starts. Teams lock their concept, assign roles across storyboarding, editing, VFX, audio, or code, and start building prototypes.',
    venue: 'Hacking Arena (TBC)',
    lead: 'All Registered Teams',
    format: 'Active Build Sprint',
    category: 'Hacking',
    highlights: [
      'Initial concept pitch sheet due within first 2 hours',
      'Shared Discord channels open for asset/tech help',
      'Lunch break window announced on site',
    ],
    source: 'placeholder',
    confirmed: false,
    icsStart: null,
    icsEnd: null,
  },
  {
    id: 'mentor-office-hours',
    slug: 'day1-mentoring.log',
    phase: 'day-1',
    dateLabel: 'Day 1 · 16:00',
    time: '16:00 – 18:00',
    duration: '2 hrs',
    title: 'Mentor Check-In Round',
    description:
      'One-on-one table visits from industry mentors, alumni, and track leads to review rough cuts, architecture choices, and scope risks.',
    venue: 'Hacking Arena (TBC)',
    lead: 'Mentors & Alumni Panel',
    format: '1:1 Table Reviews',
    category: 'Mentoring',
    highlights: [
      'Feedback focused on feasibility and storytelling',
      'Optional technical debugging for render/web issues',
      'Sign-up queue managed in event Discord',
    ],
    source: 'placeholder',
    confirmed: false,
    icsStart: null,
    icsEnd: null,
  },
  {
    id: 'dinner-arcade-jam',
    slug: 'day1-dinner.log',
    phase: 'day-1',
    dateLabel: 'Day 1 · 20:30',
    time: '20:30 – 22:00',
    duration: '1 hr 30 min',
    title: 'Dinner & Side Quest',
    description:
      'Refuel before the overnight stretch with dinner and a quick community mini-challenge designed to keep creative energy high.',
    venue: 'Dining Zone (TBC)',
    lead: 'Community & Events Team',
    format: 'Meal · Community Break',
    category: 'Break',
    highlights: [
      'Dinner served in staggered batches to avoid queues',
      'Optional rapid meme/frame-edit mini-contest',
      'Overnight quiet-work zones open afterward',
    ],
    source: 'placeholder',
    confirmed: false,
    icsStart: null,
    icsEnd: null,
  },

  // ─── Day 2 · Final Stretch & Judging (Provisional placeholders) ───────────
  {
    id: 'midnight-checkpoint',
    slug: 'day2-checkpoint.log',
    phase: 'day-2',
    dateLabel: 'Day 2 · 00:30',
    time: '00:30 – 02:00',
    duration: '1 hr 30 min',
    title: 'Mid-Point Evaluation',
    description:
      'Quick progress check ensuring every team has a working build or rough timeline, clear remaining milestones, and no export blockers.',
    venue: 'Hacking Arena (TBC)',
    lead: 'Evaluation Panel',
    format: 'Short Progress Demo',
    category: 'Review',
    highlights: [
      '2-minute status walkthrough per team',
      'Early export/render compatibility check',
      'Late-night coffee & snacks counter open',
    ],
    source: 'placeholder',
    confirmed: false,
    icsStart: null,
    icsEnd: null,
  },
  {
    id: 'breakfast-final-polish',
    slug: 'day2-breakfast.log',
    phase: 'day-2',
    dateLabel: 'Day 2 · 08:00',
    time: '08:00 – 09:00',
    duration: '1 hr',
    title: 'Breakfast & Final Polish',
    description:
      'Morning reset before locking assets, color grades, audio mixes, documentation, and slide decks for final judging.',
    venue: 'Dining Zone & Arena (TBC)',
    lead: 'Hospitality & Ops Team',
    format: 'Meal · Final Prep',
    category: 'Break',
    highlights: [
      'Start final exports at least 90 min before freeze',
      'Double-check credits & third-party asset licenses',
      'Prepare a 3-minute live pitch backup file',
    ],
    source: 'placeholder',
    confirmed: false,
    icsStart: null,
    icsEnd: null,
  },
  {
    id: 'final-submission',
    slug: 'day2-submission.log',
    phase: 'day-2',
    dateLabel: 'Day 2 · 11:30',
    time: '11:30 Sharp',
    duration: 'Hard Freeze',
    title: 'Final Submission',
    description:
      'Hard deadline for uploading final builds, demo reels, source repositories, and brief project write-ups to the submission portal.',
    venue: 'Submission Portal (Online)',
    lead: 'Judging & Tech Team',
    format: 'Portal Freeze',
    category: 'Deadline',
    highlights: [
      'Verify playable links in an incognito window',
      'Attach thumbnail, summary, and team member list',
      'Late uploads cannot be scored for main tracks',
    ],
    source: 'placeholder',
    confirmed: false,
    icsStart: null,
    icsEnd: null,
  },
  {
    id: 'demos-and-judging',
    slug: 'day2-judging.log',
    phase: 'day-2',
    dateLabel: 'Day 2 · 13:00',
    time: '13:00 – 15:30',
    duration: '2 hrs 30 min',
    title: 'Live Demos & Judging',
    description:
      'Shortlisted teams pitch and screen their final creations live before judges evaluating creativity, technical craft, polish, and impact.',
    venue: 'Main Auditorium (TBC)',
    lead: 'Jury & Industry Guests',
    format: 'Stage Pitch · Q&A',
    category: 'Judging',
    highlights: [
      'Strict demo timer + short judge Q&A per team',
      'Best Film, Best VFX, Best Audio & Best Design scored',
      'Audience showcase reel loops between rounds',
    ],
    source: 'placeholder',
    confirmed: false,
    icsStart: null,
    icsEnd: null,
  },
  {
    id: 'closing-prizes',
    slug: 'day2-closing.log',
    phase: 'day-2',
    dateLabel: 'Day 2 · 16:30',
    time: '16:30 – 17:30',
    duration: '1 hr',
    title: 'Closing & Prize Ceremony',
    description:
      'Winner announcements across all categories, sponsor shout-outs, certificate distribution, closing remarks, and official group photo.',
    venue: 'Main Auditorium (TBC)',
    lead: 'MMC Core Team & Judges',
    format: 'Awards · Wrap-Up',
    category: 'Ceremony',
    highlights: [
      'Category trophies, certificates & swag distribution',
      'Winning projects featured in MatrixGallery/',
      'Club wrap-up & community Discord sign-off',
    ],
    source: 'placeholder',
    confirmed: false,
    icsStart: null,
    icsEnd: null,
  },
];
