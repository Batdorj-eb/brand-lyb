export function HomeMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <rect width="36" height="36" rx="8" className="fill-[#fff1e8] dark:fill-[#3a2418]" />
      <path
        fill="#ff6a00"
        d="M6.8 17.2c1.1-4.6 4.2-5.1 6.1-1.8 1.2-3.6 4.7-4.4 6.4-1.1 1.5-3.4 5.1-3.2 6.6.2 1.3 2.6 2.4 3.5 1.7 4.9l-.2.8H8.2l-1.4-3z"
      />
      <path
        fill="#ff6a00"
        fillRule="evenodd"
        d="M8.7 19.1 8.1 27.6c-.1 1.4 1 2.6 2.5 2.6h15.1c1.5 0 2.6-1.2 2.5-2.7l-.7-8.4H8.7zm6.2 11.1v-7.2c0-1.5 1.2-2.5 2.8-2.4 1.5.1 2.6 1.1 2.6 2.6v7h-5.4z"
      />
      <circle cx="12.3" cy="23.1" r="1.15" className="fill-[#fff1e8] dark:fill-[#3a2418]" />
    </svg>
  );
}
