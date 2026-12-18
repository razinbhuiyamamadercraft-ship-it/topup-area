export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <path d="M32 2 60 18v28L32 62 4 46V18Z" fill="#087b35" />
      <path d="M32 8 54 21v22L32 56 10 43V21Z" fill="#16c943" />
      <path d="M32 16 45 31h-8v15H27V31h-8Z" fill="#fff" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2 whitespace-nowrap">
      <LogoMark />
      <span className="text-xl font-bold leading-none tracking-tight">
        TopUp <span className="text-brand">ARea</span>
      </span>
    </span>
  );
}
