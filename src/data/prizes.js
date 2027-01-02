import firstPrizeImg from '../assets/firstprize.png';
import secondPrizeImg from '../assets/secondprize.png';
import thirdPrizeImg from '../assets/thirdprize.png';

/**
 * Single source of truth for Tatva '27 — `V1. PRIZES.yml` showcase layout.
 * Reflects lead's notes, Unstop listing (`unstop.com/p/tatva27`), and sponsor breakdown.
 */

export const HEADLINE_REWARD = {
  eyebrow: "TATVA '27 · REWARDS SHOWCASE",
  headline: '₹10–12 LAKHS+',
  headlineSub: 'Worth of AI credits, internships, swags & exclusive rewards',
  image: firstPrizeImg,
  alt: 'Pixel art gold first place trophy',
  stats: [
    { value: '₹10–12L+', label: 'AI Credits Pool' },
    { value: '07', label: 'Partner Brands' },
    { value: 'TOP 30+', label: 'Rewarded Students' },
  ],
};

/**
 * 3-card elevated podium (`displayOrder`: 2nd left, 1st center elevated, 3rd right;
 * on mobile CSS `order` puts 1st Champion on top).
 */
export const PODIUM_SHOWCASE = [
  {
    id: 'second',
    rank: 'RANK_02',
    badgeLabel: '2ND PLACE',
    title: 'RUNNER UP',
    highlight: 'Trophy · Medal · AI Credits',
    perks: 'Internship opportunity, silver trophy, medal, certificates, AI credits & goodies',
    extra: 'Moderate InterviewBuddy practice credits',
    image: secondPrizeImg,
    alt: 'Pixel art silver second place trophy',
    accent: '#b57cff',
    border: 'border-[#b57cff]/85 hover:border-[#b57cff]',
    badgeClass: 'border-[#b57cff]/70 bg-[#b57cff]/18 text-[#ebd8ff]',
    glowColor: 'rgba(181, 124, 255, 0.28)',
    featured: false,
    mobileOrder: 'order-2 md:order-1 md:mt-8',
  },
  {
    id: 'first',
    rank: 'RANK_01',
    badgeLabel: '★ CHAMPION',
    title: 'GRAND WINNER',
    highlight: 'Internship · Gold Trophy · Top Credits',
    perks: 'Soaiverse & Media Ltd internship chance (Indore office, AI software for US clients), gold trophy, medals, certificates, AI credits & exclusive goodies',
    extra: 'High-value InterviewBuddy credits, AWS swags, tees & book',
    image: firstPrizeImg,
    alt: 'Pixel art gold first place trophy',
    accent: '#ffd154',
    border: 'border-[#ffd154] hover:border-[#ffe58f]',
    badgeClass: 'border-[#ffd154]/80 bg-[#ffd154]/18 text-[#ffe9a8]',
    glowColor: 'rgba(255, 209, 84, 0.34)',
    featured: true,
    mobileOrder: 'order-1 md:order-2',
  },
  {
    id: 'third',
    rank: 'RANK_03',
    badgeLabel: '3RD PLACE',
    title: '2ND RUNNER UP',
    highlight: 'Internship · Trophy · Medal · Goodies',
    perks: 'Internship opportunity, bronze trophy, medal, certificates, AI credits, partner vouchers & goodies',
    extra: 'InterviewBuddy practice credits & partner perks',
    image: thirdPrizeImg,
    alt: 'Pixel art bronze third place trophy',
    accent: '#ffae42',
    border: 'border-[#ffae42]/85 hover:border-[#ffae42]',
    badgeClass: 'border-[#ffae42]/70 bg-[#ffae42]/18 text-[#ffdda8]',
    glowColor: 'rgba(255, 174, 66, 0.28)',
    featured: false,
    mobileOrder: 'order-3 md:order-3 md:mt-8',
  },
];

/**
 * High-impact visual loot bento highlighting every reward named by the lead.
 */
export const LOOT_SHOWCASE = [
  {
    id: 'internship',
    icon: 'briefcase',
    title: 'Internships',
    detail: 'Chance of Indore office internships (AI-based software for US clients) via Soaiverse & Media Ltd.',
    accent: '#5ce1ff',
  },
  {
    id: 'ai-credits',
    icon: 'cpu',
    title: '₹10–12L AI Credits',
    detail: 'Massive AI & build credits pool sponsored by OSEN.',
    accent: '#ffd154',
  },
  {
    id: 'trophies',
    icon: 'trophy',
    title: 'Trophies & Medals',
    detail: 'Stage podium hardware for the Top 3 winning teams.',
    accent: '#ffae42',
  },
  {
    id: 'certificates',
    icon: 'award',
    title: 'Certificates',
    detail: 'Official certificates via GeeksforGeeks & The Matrix Club.',
    accent: '#62d67c',
  },
  {
    id: 'swags',
    icon: 'sparkles',
    title: 'AWS & GitHub Swags',
    detail: 'Developer stickers, AWS swag drops & event collectibles.',
    accent: '#b57cff',
  },
  {
    id: 'goodies',
    icon: 'gift',
    title: 'Goodies & Tees',
    detail: 'T-shirts, books & surprise drops from OSEN & Unstop.',
    accent: '#ff6b9d',
  },
  {
    id: 'merch',
    icon: 'shirt',
    title: 'Merchandise',
    detail: 'Exclusive merchandise for Top 10 performer teams.',
    accent: '#4da3ff',
  },
  {
    id: 'licenses',
    icon: 'key',
    title: 'Licenses & Vouchers',
    detail: '1-year SSOJet business plan licenses + GeeksforGeeks vouchers.',
    accent: '#8ca0ff',
  },
  {
    id: 'more',
    icon: 'zap',
    title: '& Much More',
    detail: 'InterviewBuddy credits (all tiers), 1-on-1 mentors & judges.',
    accent: '#ec4899',
  },
];

export const BONUS_TIERS = [
  {
    id: 'top-ten',
    tag: 'top_10_performers:',
    title: 'TOP 10 PERFORMER TEAMS',
    detail:
      'Certificates, AI credits, swags, goodies, exclusive merchandise & moderate InterviewBuddy practice credits.',
    border: 'border-[#4da3ff]/80 hover:border-[#4da3ff]',
    accent: 'text-[#66b8ff]',
  },
  {
    id: 'all-participants',
    tag: 'every_participant:',
    title: 'CERTIFICATE + PARTNER PERKS',
    detail:
      'Certificate of Participation for every eligible builder, plus InterviewBuddy discount coupons & organizer thank-you credits.',
    border: 'border-[#5ce1ff]/75 hover:border-[#5ce1ff]',
    accent: 'text-[#5ce1ff]',
  },
];

export const SOAIVERSE_OPPORTUNITIES = {
  sponsorName: 'Soaiverse & Media Ltd',
  eyebrow: 'CAREER & INTERVIEW OPPORTUNITIES',
  portalLabel: '99interview.com',
  portalUrl: 'https://99interview.com',
  items: [
    {
      id: 'top-10-mock',
      num: '01',
      audience: 'TOP 10 STUDENTS',
      title: 'Mock Interviews with Real IT Engineers',
      detail:
        'Free mock interviews with Real IT engineers on 99interview.com, opening up job opportunities at partner companies.',
      companies: [
        'Clecotech International Ltd',
        'Devsvilla Ltd',
        'InfoBeans',
        'Soaiverse & Media Ltd',
      ],
      accent: '#5ce1ff',
      linkPortal: true,
    },
    {
      id: 'top-30-sia',
      num: '02',
      audience: 'TOP 30 STUDENTS',
      title: 'Free Sia AI Interviews',
      detail:
        'Free Sia AI interviews on 99interview.com to practice and sharpen technical interview readiness.',
      companies: [],
      accent: '#b57cff',
      linkPortal: true,
    },
    {
      id: 'winning-internships',
      num: '03',
      audience: 'WINNING TEAMS',
      title: 'Indore Office AI Internships',
      detail:
        'A chance of internships at the Soaiverse & Media Ltd Indore office, working on AI-based software development for US clients.',
      companies: [],
      accent: '#ffd154',
      linkPortal: false,
    },
  ],
};

export const SPONSORS = [
  {
    id: 'soaiverse',
    name: 'SoAIverse',
    perk: 'Indore office internship chance (AI dev for US clients), mock interviews with Real IT engineers (Top 10) & Sia AI interviews (Top 30) on 99interview.com',
    accent: '#5ce1ff',
  },
  {
    id: 'osen',
    name: 'OSEN',
    perk: '₹10–12L AI credits, 1 Judge, 1 Mentor, GitHub stickers, AWS swags, tees & book',
    accent: '#ffae42',
  },
  {
    id: 'gfg',
    name: 'GeeksforGeeks',
    perk: 'Certificates & vouchers',
    accent: '#2f8d46',
  },
  {
    id: 'unstop',
    name: 'Unstop',
    perk: 'Goodies',
    accent: '#f1c035',
  },
  {
    id: 'mojoauth',
    name: 'MojoAuth',
    perk: 'SSOJet business plan licenses (1 year)',
    accent: '#6f85ff',
  },
  {
    id: 'interviewbuddy',
    name: 'InterviewBuddy',
    perk: 'Winner & runner-up credits, participant coupons & organizer credits',
    accent: '#ec4899',
  },
  {
    id: 'craftora',
    name: 'Craftora',
    perk: 'Community Partner',
    accent: '#38bdf8',
  },
];
