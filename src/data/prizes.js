import firstPrizeImg from '../assets/firstprize.png';
import secondPrizeImg from '../assets/secondprize.png';
import thirdPrizeImg from '../assets/thirdprize.png';

/**
 * Single source of truth for the `V1. PRIZES.yml` section.
 * Edit amounts, perks, or track names right here without touching JSX.
 */
export const FIRST_PRIZE = {
  id: 'first',
  rank: 'RANK_01',
  tier: 'tier: grand_winner',
  title: 'FIRST PRIZE',
  amount: '₹50,000',
  perks: '[trophy, certificates, swags, goodies]',
  image: firstPrizeImg,
  alt: 'Pixel art gold first place trophy beside the red-hooded mascot',
  width: 446,
  height: 256,
};

export const PODIUM_PRIZES = [
  {
    id: 'second',
    rank: 'RANK_02',
    tier: 'tier: runner_up',
    title: 'SECOND PRIZE',
    amount: '₹30,000',
    perks: '[trophy, certificates, swags]',
    image: secondPrizeImg,
    alt: 'Pixel art silver second place trophy',
    width: 192,
    height: 174,
    glowColor: 'rgba(205, 214, 244, 0.24)',
  },
  {
    id: 'third',
    rank: 'RANK_03',
    tier: 'tier: 2nd_runner_up',
    title: 'THIRD PRIZE',
    amount: '₹15,000',
    perks: '[trophy, certificates, swags]',
    image: thirdPrizeImg,
    alt: 'Pixel art bronze third place trophy',
    width: 190,
    height: 173,
    glowColor: 'rgba(255, 166, 77, 0.26)',
  },
];

export const TRACK_PRIZES = [
  {
    id: 'track-1',
    tag: 'track_01:',
    name: 'BEST INNOVATION',
    amount: '₹7,500',
  },
  {
    id: 'track-2',
    tag: 'track_02:',
    name: 'BEST UI / UX',
    amount: '₹7,500',
  },
];
