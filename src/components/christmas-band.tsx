import type { CSSProperties } from "react";
import { live } from "@/lib/live";
import { isDecember } from "@/lib/season";

const BULBS = ["#f4d27a", "#fff6e8", "#e24b78", "#f4d27a", "#fff6e8", "#e24b78", "#f4d27a", "#fff6e8"];

export async function ChristmasBand() {
  await live();
  if (!isDecember()) return null;

  return (
    <div className="bg-[#143528] text-[#f6e7b4]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-4 gap-y-1 px-5 py-2 sm:px-8">
        <span className="christmas-lights" aria-hidden="true">
          {BULBS.map((color, index) => (
            <span key={color + index} style={{ "--bulb": color, animationDelay: `${index * 0.18}s` } as CSSProperties} />
          ))}
        </span>
        <p className="text-sm tracking-wide">Happy Christmas from Accra.</p>
      </div>
    </div>
  );
}
