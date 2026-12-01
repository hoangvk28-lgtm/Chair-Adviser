// Shared ChairAdviser chair mark for icon / apple-icon / opengraph-image.
// Written as ImageResponse-safe JSX (plain SVG primitives only).
export function ChairMark({ size, ink = "#1F2A33", accent = "#2F6F5E" }: { size: number; ink?: string; accent?: string }) {
  return (
    <svg width={size} height={size} viewBox="-18 -18 36 36" xmlns="http://www.w3.org/2000/svg">
      {/* backrest */}
      <rect x="-11" y="-15" width="7.5" height="17" rx="3.4" fill={accent} />
      {/* lumbar notch */}
      <rect x="-9.6" y="-6.5" width="4.7" height="3" rx="1.5" fill="#FFFFFF" opacity="0.85" />
      {/* seat */}
      <rect x="-11" y="2" width="20" height="5" rx="2.4" fill={accent} />
      {/* gas cylinder */}
      <rect x="-1.9" y="7" width="3.8" height="6" rx="1.6" fill={ink} />
      {/* base */}
      <rect x="-10.5" y="12.4" width="21" height="3.2" rx="1.6" fill={ink} />
      {/* casters */}
      <circle cx="-9" cy="16.2" r="1.9" fill={accent} />
      <circle cx="9" cy="16.2" r="1.9" fill={accent} />
    </svg>
  );
}
