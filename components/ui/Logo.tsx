interface LogoProps {
  className?: string;
  /** Use on dark backgrounds (header, footer). */
  inverse?: boolean;
  showWordmark?: boolean;
}

/**
 * ChairAdviser mark: a chair silhouette in profile (backrest with a
 * lumbar notch, seat and two legs) plus a two-tone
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
        <rect x="-11.5" y="-15" width="6.5" height="18.5" rx="2.6" fill={accent} />
        <rect x="-10.3" y="-5.5" width="4.1" height="2.6" rx="1.3" fill={inverse ? "#1F2A33" : "#FFFFFF"} />
        <rect x="-11.5" y="3" width="22.5" height="5.5" rx="2.2" fill={accent} />
        <rect x="-11.5" y="8.5" width="6" height="8.5" rx="2.2" fill={ink} />
        <rect x="5" y="8.5" width="6" height="8.5" rx="2.2" fill={ink} />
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
