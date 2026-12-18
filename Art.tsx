// TopUp ARea-র নিজস্ব অরিজিনাল আর্টওয়ার্ক (কোনো গেমের কপিরাইটেড ছবি নয়)
export type ArtKind = 'diamonds' | 'pass' | 'trophy' | 'blocks' | 'sale';

const Gem = ({ x, y, s }: { x: number; y: number; s: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-14-8 -7-16H7L14-8 0 14Z" fill="#38bdf8" />
    <path d="M-14-8H14L0 14Z" fill="#0ea5e9" />
    <path d="M-7-16 -5-8H5L7-16Z" fill="#bae6fd" />
  </g>
);

export function Art({ kind, title, className = '' }: { kind: ArtKind; title?: string; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label={title ?? kind} preserveAspectRatio="xMidYMid slice">
      <rect width="100" height="100" fill="#06381a" />
      <circle cx="50" cy="40" r="34" fill="#16c943" opacity=".28" />
      <circle cx="50" cy="40" r="22" fill="#4ade80" opacity=".28" />
      {kind === 'diamonds' && (<><Gem x={50} y={36} s={1.5} /><Gem x={28} y={50} s={0.9} /><Gem x={72} y={50} s={0.9} /></>)}
      {kind === 'pass' && (<>
        <rect x="22" y="22" width="42" height="30" rx="5" fill="#f59e0b" transform="rotate(-9 43 37)" />
        <rect x="36" y="30" width="42" height="30" rx="5" fill="#7c3aed" /><Gem x={57} y={46} s={0.8} /></>)}
      {kind === 'trophy' && (<g fill="#facc15">
        <path d="M34 18h32v14c0 11-7 18-16 18s-16-7-16-18Z" /><path d="M34 23H23c0 10 5 15 13 16M66 23h11c0 10-5 15-13 16" fill="none" stroke="#facc15" strokeWidth="4" />
        <path d="M46 49h8v9h9v6H37v-6h9Z" /></g>)}
      {kind === 'blocks' && (<g stroke="#064e24" strokeWidth="1.5">
        <path d="M50 14 70 24 50 34 30 24Z" fill="#e2e8f0" /><path d="M30 24 50 34V58L30 48Z" fill="#94a3b8" /><path d="M70 24 50 34V58L70 48Z" fill="#cbd5e1" /></g>)}
      {kind === 'sale' && (<>
        <path d="M50 12 58 22 71 20 70 33 82 40 72 49 76 61 63 61 57 72 48 63 36 69 34 56 21 52 30 43 24 30 37 30 40 17Z" fill="#f97316" />
        <text x="51" y="50" textAnchor="middle" fontSize="22" fontWeight="800" fill="#fff">%</text></>)}
      {title && (<text x="50" y="86" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#fde047">{title}</text>)}
    </svg>
  );
}
