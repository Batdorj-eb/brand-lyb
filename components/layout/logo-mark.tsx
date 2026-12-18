export function LogoMark({ className = "h-8 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 176 72" className={className} aria-hidden="true">
      <path fill="currentColor" d="M4 4h22v42h28v22H4z" />
      <path fill="currentColor" d="M66 4h36L84 68z" />
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M114 4h26c20 0 28 8 28 18 0 10-10 16-22 18 14 2 24 8 24 18 0 10-10 10-24 10h-32V4zm16 12h12c8 0 12 3 12 7s-4 7-12 7h-12V16zm0 30h16c9 0 13 3 13 8s-4 8-13 8h-16V46z"
      />
    </svg>
  );
}
