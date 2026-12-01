interface LogoProps {
  className?: string;
  /** Use on dark backgrounds (header, footer). */
  inverse?: boolean;
  showWordmark?: boolean;
}

/**
 * ChairAdviser mark: a task-chair silhouette in profile (backrest with a
 * lumbar notch, seat, cylinder, base and casters) plus a two-tone
 * "Chair" / "Adviser" wordmark. Pure SVG, no image asset.
 */
export function Logo({ className, inverse = false, showWordmark = true }: LogoProps) {
  const ink = inverse ? "#F6F4F0" : "#1F2A33";
  const accent = inverse ? "#5FA98F" : "#2F6F5E";

  return (
    <svg
      viewBox={showWordmark ? "0 0 200 36" : "0 0 36 36"}
      className={className}
      role="img"
      aria-label="ChairAdviser"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g transform="translate(18 18)">
        <rect x="-11" y="-15" width="7.5" height="17" rx="3.4" fill={accent} />
        <rect x="-9.6" y="-6.5" width="4.7" height="3" rx="1.5" fill={inverse ? "#1F2A33" : "#FFFFFF"} />
        <rect x="-11" y="2" width="20" height="5" rx="2.4" fill={accent} />
        <rect x="-1.9" y="7" width="3.8" height="6" rx="1.6" fill={ink} />
        <rect x="-10.5" y="12.4" width="21" height="3.2" rx="1.6" fill={ink} />
        <circle cx="-9" cy="16.2" r="1.9" fill={accent} />
        <circle cx="9" cy="16.2" r="1.9" fill={accent} />
      </g>
      {showWordmark && (
        <text x="44" y="25" fontFamily="Space Grotesk, system-ui, sans-serif" fontWeight="700" fontSize="20" letterSpacing="-0.02em">
          <tspan fill={ink}>Chair</tspan>
          <tspan fill={accent}>Adviser</tspan>
        </text>
      )}
    </svg>
  );
}
