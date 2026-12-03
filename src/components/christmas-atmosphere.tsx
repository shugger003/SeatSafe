const FLAKES = [
  { left: "6%", delay: "0s", duration: "17s", size: "4px", drift: "10px" },
  { left: "14%", delay: "2.4s", duration: "19s", size: "3px", drift: "-8px" },
  { left: "23%", delay: "1.1s", duration: "15s", size: "5px", drift: "14px" },
  { left: "31%", delay: "4s", duration: "21s", size: "3px", drift: "6px" },
  { left: "42%", delay: "0.6s", duration: "18s", size: "4px", drift: "-12px" },
  { left: "53%", delay: "3.2s", duration: "16s", size: "3px", drift: "9px" },
  { left: "61%", delay: "1.8s", duration: "20s", size: "5px", drift: "-6px" },
  { left: "72%", delay: "5s", duration: "17s", size: "3px", drift: "11px" },
  { left: "81%", delay: "2.8s", duration: "19s", size: "4px", drift: "-10px" },
  { left: "90%", delay: "0.9s", duration: "15s", size: "3px", drift: "7px" },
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
    <div className="christmas-lights" aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <span key={index} style={{ animationDelay: `${index * 0.22}s` }} />
      ))}
    </div>
  );
}
