import { live } from "@/lib/live";
import { isDecember } from "@/lib/season";

const STRIPES = ["#e4b15a", "#c2185b", "#1f6b45"];

export async function ChristmasBand() {
  await live();
  if (!isDecember()) return null;

  return (
    <>
      <div className="bg-[#c2185b] text-paper">
        <p className="flex flex-wrap items-center justify-center gap-2 px-5 py-2 text-center font-display text-2xl tracking-wide sm:gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/sitsafe/santa.png" alt="" className="h-16 w-auto" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/sitsafe/bell.png" alt="" className="hidden h-10 w-auto sm:block" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/sitsafe/bell.png" alt="" className="h-10 w-auto" />
          Happy Christmas.
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/sitsafe/bell.png" alt="" className="h-10 w-auto" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/sitsafe/bell.png" alt="" className="hidden h-10 w-auto sm:block" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/sitsafe/tree.png" alt="" className="h-16 w-auto" />
        </p>
        <div className="flex justify-center gap-3 pb-1" aria-hidden="true">
          {Array.from({ length: 8 }, (_, index) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={index} src="/sitsafe/bell.png" alt="" className="h-7 w-auto" />
          ))}
        </div>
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
