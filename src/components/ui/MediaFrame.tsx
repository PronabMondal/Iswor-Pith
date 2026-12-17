import Image from "next/image";
import type { MediaAsset } from "@/data/siteContent";
import { cn } from "@/lib/utils";

type AspectRatio = "4/3" | "16/10" | "16/9" | "21/9" | "3/2" | "4/5" | "2/3";

const ASPECT_CLASSES: Record<AspectRatio, string> = {
  "4/3": "aspect-[4/3]",
  "16/10": "aspect-[16/10]",
  "16/9": "aspect-[16/9]",
  "21/9": "aspect-[21/9]",
  "3/2": "aspect-[3/2]",
  "4/5": "aspect-[4/5]",
  "2/3": "aspect-[2/3]",
};

export interface MediaFrameProps {
  image?: MediaAsset;
  placeholderNote?: string;
  aspectRatio?: AspectRatio;
  sizes?: string;
  hoverZoom?: boolean;
  imageClassName?: string;
  className?: string;
}

export function MediaFrame({
  image,
  placeholderNote = "Replaceable image placeholder",
  aspectRatio = "4/3",
  sizes = "(max-width: 767px) 100vw, 50vw",
  hoverZoom = false,
  imageClassName,
  className,
}: MediaFrameProps) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden border border-border-subtle bg-bg-secondary/70",
        ASPECT_CLASSES[aspectRatio],
        className
      )}
    >
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          className={cn(
            "object-cover object-center",
            hoverZoom &&
              "transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100",
            imageClassName
          )}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center p-6">
          <div className="flex h-full w-full flex-col items-center justify-center border border-dashed border-border-subtle bg-bg-primary/60 px-4 text-center">
            <span
              aria-hidden="true"
              className="mb-2.5 inline-block h-px w-8 bg-accent/70"
            />
            <span className="text-xs tracking-wide text-text-secondary">
              {placeholderNote}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
