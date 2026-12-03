const FLAKES = [
  { left: "4%", delay: "0s", duration: "18s", size: "6px", drift: "12px" },
  { left: "12%", delay: "3s", duration: "22s", size: "4px", drift: "-10px" },
  { left: "21%", delay: "1.2s", duration: "16s", size: "8px", drift: "16px" },
  { left: "29%", delay: "4.4s", duration: "20s", size: "5px", drift: "8px" },
  { left: "38%", delay: "0.8s", duration: "19s", size: "4px", drift: "-14px" },
  { left: "47%", delay: "2.6s", duration: "17s", size: "7px", drift: "10px" },
  { left: "56%", delay: "5.1s", duration: "21s", size: "4px", drift: "-8px" },
  { left: "64%", delay: "1.6s", duration: "18s", size: "6px", drift: "13px" },
  { left: "73%", delay: "3.8s", duration: "16s", size: "5px", drift: "-12px" },
  { left: "82%", delay: "0.4s", duration: "20s", size: "8px", drift: "9px" },
  { left: "91%", delay: "2.2s", duration: "17s", size: "4px", drift: "-6px" },
  { left: "16%", delay: "6s", duration: "23s", size: "5px", drift: "7px" },
];

const SPARKLES = [
  { top: "14%", left: "8%", delay: "0s" },
  { top: "22%", left: "78%", delay: "1.1s" },
  { top: "38%", left: "18%", delay: "0.4s" },
  { top: "46%", left: "88%", delay: "1.6s" },
];

export function ChristmasAtmosphere() {
  return (
    <div className="christmas-sky" aria-hidden="true">
      {FLAKES.map((flake) => (
        <span
          key={flake.left}
          className="christmas-flake"
          style={{
            left: flake.left,
            animationDelay: flake.delay,
            animationDuration: flake.duration,
            width: flake.size,
            height: flake.size,
            ["--drift" as string]: flake.drift,
          }}
        />
      ))}
      {SPARKLES.map((sparkle) => (
        <span
          key={`${sparkle.top}-${sparkle.left}`}
          className="christmas-sparkle"
          style={{ top: sparkle.top, left: sparkle.left, animationDelay: sparkle.delay }}
        />
      ))}
    </div>
  );
}

export function ChristmasLights({ count = 12 }: { count?: number }) {
  return (
    <div className="christmas-garland" aria-hidden="true">
      <div className="christmas-lights">
        {Array.from({ length: count }, (_, index) => (
          <span key={index} style={{ animationDelay: `${index * 0.28}s` }} />
        ))}
      </div>
    </div>
  );
}

export function HeroDecor() {
  return (
    <div className="pointer-events-none absolute inset-0 hidden sm:block" aria-hidden="true">
      <svg className="absolute right-[6%] top-8 h-16 w-16 text-gold" viewBox="0 0 64 64" fill="none">
        <path d="M32 6v8" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="32" cy="8" r="2" fill="currentColor" />
        <circle cx="32" cy="38" r="16" stroke="currentColor" strokeWidth="1.4" />
        <path d="M22 34c4 3 16 3 20-1" stroke="currentColor" strokeWidth="1" />
        <circle cx="26" cy="32" r="1.4" fill="#f7d5e4" />
        <circle cx="38" cy="42" r="1.2" fill="#fff6f8" />
      </svg>
      <svg className="absolute left-[4%] top-16 h-8 w-8 text-gold" viewBox="0 0 32 32" fill="currentColor">
        <path d="M16 1.5 19.2 12H30l-8.6 6.2L24.4 29 16 22.6 7.6 29l3-10.8L2 12h10.8L16 1.5Z" />
      </svg>
      <svg className="absolute bottom-10 right-[8%] h-7 w-7 text-gold/80" viewBox="0 0 32 32" fill="currentColor">
        <path d="M16 2 18.4 12.2 28 16l-9.6 3.8L16 30l-2.4-10.2L4 16l9.6-3.8L16 2Z" />
      </svg>
    </div>
  );
}
