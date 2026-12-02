import { live } from "@/lib/live";
import { isDecember } from "@/lib/season";

const STRIPES = ["#e4b15a", "#c2185b", "#1f6b45"];

export async function ChristmasBand() {
  await live();
  if (!isDecember()) return null;

  return (
    <>
      <div className="bg-[#c2185b] text-paper">
        <p className="flex items-center justify-center gap-3 px-5 py-2 text-center font-display text-2xl tracking-wide">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/sitsafe/bell.png" alt="" className="h-10 w-auto" />
          Happy Christmas.
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/sitsafe/bell.png" alt="" className="h-10 w-auto" />
        </p>
        <div className="flex h-1.5" aria-hidden="true">
          {STRIPES.map((color) => (
            <span key={color} className="h-full flex-1" style={{ backgroundColor: color }} />
          ))}
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/sitsafe/santa.png" alt="Santa Claus" className="christmas-santa" />
    </>
  );
}
