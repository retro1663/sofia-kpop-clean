export function Rune({ className = "", size = 200 }: { className?: string; size?: number }) {
  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="0.6"
    >
      <circle cx="100" cy="100" r="98" />
      <circle cx="100" cy="100" r="80" strokeDasharray="2 4" />
      <circle cx="100" cy="100" r="60" />
      <polygon points="100,20 169,140 31,140" />
      <polygon points="100,180 31,60 169,60" />
      <circle cx="100" cy="100" r="35" strokeDasharray="6 3" />
      <text x="100" y="15" textAnchor="middle" fontSize="9" fill="currentColor" stroke="none" fontFamily="serif">✦ HUNTR/X ✦</text>
      <text x="100" y="195" textAnchor="middle" fontSize="9" fill="currentColor" stroke="none" fontFamily="serif">✦ 헌트릭스 ✦</text>
    </svg>
  );
}
