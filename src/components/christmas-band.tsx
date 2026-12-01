import { live } from "@/lib/live";
import { isDecember } from "@/lib/season";

const STRIPES = ["#e4b15a", "#c2185b", "#1f6b45"];

export async function ChristmasBand() {
  await live();
  if (!isDecember()) return null;

  return (
    <div className="flex h-2" aria-hidden="true">
      {STRIPES.map((color) => (
        <span key={color} className="h-full flex-1" style={{ backgroundColor: color }} />
      ))}
    </div>
  );
}
