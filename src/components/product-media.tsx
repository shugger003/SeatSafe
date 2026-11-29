import Image from "next/image";
import { cn } from "@/lib/cn";

export function ProductMedia({
  src,
  alt,
  logo,
  priority = false,
  tone = "stone",
  fit = "cover",
  className,
}: {
  src?: string | null;
  alt: string;
  logo?: string;
  priority?: boolean;
  tone?: "stone" | "stage" | "square" | "pack";
  fit?: "cover" | "contain";
  className?: string;
}) {
  const stage = tone === "stage";
  const frame = cn(
    "relative overflow-hidden rounded-lg",
    tone === "square" ? "aspect-square w-full bg-mist" : tone === "pack" ? "aspect-[4/5] w-full bg-mist" : stage ? "aspect-[4/3] w-full max-w-full bg-pine lg:aspect-[4/5]" : "aspect-[4/3] max-h-[28rem] bg-pine",
    className,
  );
  const sizes = stage ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 33vw, 100vw";

  if (!src) {
    return (
      <div role="img" aria-label={alt} className={cn(frame, "flex items-center justify-center")}>
        {logo ? (
          <span className={cn("relative flex items-center justify-center overflow-hidden rounded-full bg-white", stage ? "size-40 sm:size-52" : "size-28")}>
            <Image src={logo} alt="" fill sizes="160px" className="object-contain p-[12%]" />
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <div className={frame}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        unoptimized={src.startsWith("/")}
        className={fit === "contain" ? "object-contain" : "object-cover"}
      />
    </div>
  );
}
