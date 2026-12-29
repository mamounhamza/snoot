/** Nez: mostly nose. The eyes close while thinking, as noses do. */
export function NezFace({ size, thinking = false }: { size: number; thinking?: boolean }) {
  const ink = { fill: "none", stroke: "#1d1226", strokeWidth: 5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true" className={thinking ? "waiting" : undefined}>
      <circle cx="60" cy="60" r="58" fill="#ffffff" />
      {thinking ? <path d="M24 48q9 8 18 0M78 48q9 8 18 0" {...ink} /> : <><circle cx="33" cy="47" r="6" fill="#1d1226" /><circle cx="87" cy="47" r="6" fill="#1d1226" /></>}
      <path d="M22 33q10-8 20-3M78 30q10-5 20 3" {...ink} />
      <path d="M53 38C52 54 38 62 38 74c0 10 12 13 18 7 3 3 9 3 12 0 6 6 18 3 18-7 0-12-16-20-17-36" fill="#ff9d7a" stroke="#1d1226" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M46 97q14 8 28 0" {...ink} />
    </svg>
  );
}
