interface SunMarkProps {
  size?: number;
}

export function SunMark({ size = 28 }: SunMarkProps) {
  const gradientId = `sun-grad-${size}`;
  return (
    <svg width={size} height={size} viewBox="0 0 96 96" aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FF6F61" />
          <stop offset="60%" stopColor="#F9D5A0" />
          <stop offset="100%" stopColor="#A2C2E0" />
        </linearGradient>
      </defs>
      <circle cx="48" cy="48" r="32" fill={`url(#${gradientId})`} />
      <rect x="10" y="62" width="76" height="2.5" rx="1.25" fill="currentColor" />
    </svg>
  );
}
