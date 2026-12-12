import type { Timeline } from "./timeline";

/** Readable insert only during the narration that reads these three amounts. */
export function LedgerInsert({ tl, f }: { tl: Timeline; f: number }) {
  if (tl.story.key !== "film-c20-ledger-found") return null;
  const cue = tl.narr.find(n => n.text.includes("জালালের দুই মৌসুমের ফসলের ভাগ"));
  if (!cue || f < cue.f0 || f > cue.f1) return null;
  const opacity = Math.min(1, (f - cue.f0) / 12, (cue.f1 - f) / 12);
  return <g opacity={Math.max(0, opacity)} transform="translate(-1030,0)">
    <rect x={1110} y={170} width={690} height={550} rx={18} fill="#f8efd7" stroke="#2b1d33" strokeWidth={9} />
    <rect x={1110} y={170} width={35} height={550} fill="#396698" />
    <text x={1200} y={265} fontFamily="Hind Siliguri" fontSize={48} fontWeight={700} fill="#2b1d33">জালালের ফসলের হিসাব</text>
    {[['মোট পাওনা', '৮ মণ'], ['দেওয়া হয়েছে', '২ মণ'], ['বাকি', '৬ মণ']].map(([label, value], i) => <g key={label}>
      <line x1={1185} x2={1745} y1={375 + i * 110} y2={375 + i * 110} stroke="#9fb7d6" strokeWidth={3} />
      <text x={1200} y={355 + i * 110} fontFamily="Hind Siliguri" fontSize={46} fill="#2b1d33">{label}</text>
      <text x={1715} y={355 + i * 110} textAnchor="end" fontFamily="Hind Siliguri" fontSize={52} fontWeight={700} fill="#2b1d33">{value}</text>
    </g>)}
  </g>;
}
