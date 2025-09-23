export function ImperiumLogo({ className = "w-16 h-16" }: { className?: string }) {
  return (
    <div className={`${className} flex items-center justify-center`}>
      <div className="relative">
        <svg viewBox="0 0 64 64" className="w-full h-full">
          {/* QR Code pattern */}
          <rect x="4" y="4" width="12" height="12" fill="#059669" rx="1" />
          <rect x="6" y="6" width="8" height="8" fill="white" rx="1" />
          <rect x="8" y="8" width="4" height="4" fill="#059669" rx="1" />

          <rect x="48" y="4" width="12" height="12" fill="#059669" rx="1" />
          <rect x="50" y="6" width="8" height="8" fill="white" rx="1" />
          <rect x="52" y="8" width="4" height="4" fill="#059669" rx="1" />

          <rect x="4" y="48" width="12" height="12" fill="#059669" rx="1" />
          <rect x="6" y="50" width="8" height="8" fill="white" rx="1" />
          <rect x="8" y="52" width="4" height="4" fill="#059669" rx="1" />

          {/* Shop/Store icon */}
          <g transform="translate(32, 20)">
            <path d="M-8 8 L8 8 L6 0 L-6 0 Z" fill="#10b981" />
            <rect x="-8" y="8" width="16" height="12" fill="#059669" rx="1" />
            <rect x="-6" y="10" width="3" height="8" fill="#10b981" />
            <rect x="-1" y="10" width="3" height="8" fill="#10b981" />
            <rect x="4" y="10" width="3" height="8" fill="#10b981" />
            <path d="M-8 8 Q-8 6 -6 6 L6 6 Q8 6 8 8" fill="#34d399" />
          </g>

          {/* Decorative QR elements */}
          <rect x="20" y="20" width="2" height="2" fill="#059669" />
          <rect x="24" y="20" width="2" height="2" fill="#059669" />
          <rect x="20" y="24" width="2" height="2" fill="#059669" />
          <rect x="42" y="20" width="2" height="2" fill="#059669" />
          <rect x="42" y="24" width="2" height="2" fill="#059669" />
          <rect x="20" y="42" width="2" height="2" fill="#059669" />
          <rect x="24" y="42" width="2" height="2" fill="#059669" />
          <rect x="42" y="42" width="2" height="2" fill="#059669" />
        </svg>
      </div>
    </div>
  )
}
