/**
 * Ornamental horizontal bracket divider matching Figma node 457:2 (`SCHEDULE.txt`),
 * tinted dynamically to match each stage's dashed border accent.
 */
export default function FlourishDivider({
  active = false,
  color = '#4da3ff',
  className = '',
}) {
  return (
    <svg
      width="68"
      height="10"
      viewBox="0 0 68 10"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M2 5.5C2 3.8 3.6 2.8 5.2 2.8C6.8 2.8 7.8 4 7.8 5.5H31.5"
        stroke={color}
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeOpacity={active ? 0.95 : 0.6}
      />
      <path
        d="M34 1.5V8.5"
        stroke={active ? '#f7f8ff' : color}
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeOpacity={active ? 1 : 0.72}
      />
      <path
        d="M31 5.5H37"
        stroke={color}
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M36.5 5.5H60.2C60.2 4 61.2 2.8 62.8 2.8C64.4 2.8 66 3.8 66 5.5"
        stroke={color}
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeOpacity={active ? 0.95 : 0.6}
      />
    </svg>
  );
}
