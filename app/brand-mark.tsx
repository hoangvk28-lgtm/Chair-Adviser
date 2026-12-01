// Shared ChairAdviser chair marks. Written as ImageResponse-safe JSX
// (plain SVG primitives only, no CSS beyond fills).
//
// Both marks draw the same chair in profile: backrest, seat, back leg, front
// leg. A legged silhouette was chosen over an office-chair pedestal because at
// favicon size a pedestal reads as two stacked bars, while legs still read as
// a chair.

/** Two-tone mark for large placements (opengraph image, header logo). */
export function ChairMark({ size, ink = "#1F2A33", accent = "#2F6F5E" }: { size: number; ink?: string; accent?: string }) {
  return (
    <svg width={size} height={size} viewBox="-18 -18 36 36" xmlns="http://www.w3.org/2000/svg">
      {/* backrest */}
      <rect x="-11.5" y="-15" width="6.5" height="18.5" rx="2.6" fill={accent} />
      {/* lumbar notch */}
      <rect x="-10.3" y="-5.5" width="4.1" height="2.6" rx="1.3" fill="#FFFFFF" opacity="0.85" />
      {/* seat */}
      <rect x="-11.5" y="3" width="22.5" height="5.5" rx="2.2" fill={accent} />
      {/* back leg */}
      <rect x="-11.5" y="8.5" width="6" height="8.5" rx="2.2" fill={ink} />
      {/* front leg */}
      <rect x="5" y="8.5" width="6" height="8.5" rx="2.2" fill={ink} />
    </svg>
  );
}

/**
 * Favicon glyph: the same chair in ONE colour with thicker members and no
 * lumbar notch. A favicon is read at 16px in a browser tab, where a two-tone
 * mark with 2px parts turns to mush.
 */
export function ChairGlyph({ size, fill = "#F6F4F0" }: { size: number; fill?: string }) {
  return (
    <svg width={size} height={size} viewBox="-18 -18 36 36" xmlns="http://www.w3.org/2000/svg">
      <rect x="-12" y="-15" width="7.5" height="19" rx="2.6" fill={fill} />
      <rect x="-12" y="3" width="24" height="6" rx="2.2" fill={fill} />
      <rect x="-12" y="9" width="7" height="8.5" rx="2.2" fill={fill} />
      <rect x="5" y="9" width="7" height="8.5" rx="2.2" fill={fill} />
    </svg>
  );
}
