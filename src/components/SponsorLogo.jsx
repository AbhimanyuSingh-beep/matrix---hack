import gfgLogo from '../assets/sponsors/gfg-official.svg';
import hack2skillLogo from '../assets/sponsors/hack2skill.png';
import interviewBuddyLogo from '../assets/sponsors/interviewbuddy.svg';
import mojoAuthLogo from '../assets/sponsors/mojoauth.png';
import osenLogo from '../assets/sponsors/osen-white.png';
import prakshaLogo from '../assets/sponsors/praksha.png';
import soaiverseLogo from '../assets/sponsors/soaiverse.png';
import unstopLogo from '../assets/sponsors/unstop-white.svg';

/**
 * Renders the REAL official logo assets downloaded from each sponsor's
 * website / brand guidelines and bundled locally under `src/assets/sponsors/`.
 */
export default function SponsorLogo({ id, name }) {
  switch (id) {
    case 'soaiverse':
      return (
        <div className="flex h-12 shrink-0 items-center gap-3">
          <img
            src={soaiverseLogo}
            alt={`${name} official logo`}
            className="h-10 w-10 shrink-0 rounded-lg border border-[#f7f8ff]/15 object-cover"
          />
          <span className="whitespace-nowrap text-base font-extrabold tracking-tight text-[#f7f8ff]">
            SoAIverse
          </span>
        </div>
      );

    case 'osen':
      return (
        <div className="flex h-12 shrink-0 items-center">
          <img
            src={osenLogo}
            alt={`${name} official logo`}
            className="h-10 w-auto shrink-0 object-contain"
          />
        </div>
      );

    case 'hack2skill':
      return (
        <div className="flex h-12 shrink-0 items-center gap-2.5">
          <img
            src={hack2skillLogo}
            alt={`${name} official logo`}
            className="h-8 w-[84px] shrink-0 object-contain"
          />
          <span className="whitespace-nowrap text-xs font-bold tracking-wide text-[#c2c8e4]">
            Hack2Skill
          </span>
        </div>
      );

    case 'gfg':
      return (
        <div className="flex h-12 shrink-0 items-center gap-2.5">
          <img
            src={gfgLogo}
            alt={`${name} official logo`}
            className="h-7 w-auto shrink-0 object-contain"
          />
          <span className="whitespace-nowrap text-sm font-bold tracking-tight text-[#62d67c]">
            GeeksforGeeks
          </span>
        </div>
      );

    case 'unstop':
      return (
        <div className="flex h-12 shrink-0 items-center">
          <img
            src={unstopLogo}
            alt={`${name} official logo`}
            className="h-9 w-auto shrink-0 object-contain"
          />
        </div>
      );

    case 'praksha':
      return (
        <div className="flex h-12 shrink-0 items-center gap-3">
          <img
            src={prakshaLogo}
            alt={`${name} official logo`}
            className="h-10 w-10 shrink-0 rounded-lg object-cover"
          />
          <span className="whitespace-nowrap text-base font-extrabold tracking-tight text-[#f7f8ff]">
            Praksha
          </span>
        </div>
      );

    case 'mojoauth':
      return (
        <div className="flex h-12 shrink-0 items-center">
          <img
            src={mojoAuthLogo}
            alt={`${name} official logo`}
            className="h-9 w-auto shrink-0 object-contain brightness-0 invert"
          />
        </div>
      );

    case 'interviewbuddy':
    default:
      return (
        <div className="flex h-12 shrink-0 items-center">
          <div className="inline-flex shrink-0 items-center rounded-md bg-white px-2.5 py-1.5">
            <img
              src={interviewBuddyLogo}
              alt={`${name} official logo`}
              className="h-7 w-auto shrink-0 object-contain"
            />
          </div>
        </div>
      );
  }
}
