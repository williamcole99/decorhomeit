import Image from "next/image";
import type { SiteImage as SiteImageType } from "@/data/types";
import { cn } from "@/lib/utils";
import { ImageIcon } from "./icons";

const ratioClass = {
  landscape: "aspect-[3/2]",
  portrait: "aspect-[4/5]",
  square: "aspect-square",
} as const;

const formatLabel = {
  landscape: "Landscape",
  portrait: "Portrait",
  square: "Square",
} as const;

type Props = {
  image: SiteImageType;
  className?: string;
  /** Hide the text on small thumbnails. */
  compact?: boolean;
  /** Override the aspect ratio (e.g. for full-height hero images). */
  fill?: boolean;
  sizes?: string;
  priority?: boolean;
};

/**
 * Shows the real image when `image.src` is set, otherwise a labelled
 * placeholder with a searchable description and the recommended format.
 */
export function SiteImage({ image, className, compact, fill, sizes, priority }: Props) {
  const frame = cn(
    "relative w-full overflow-hidden rounded-2xl",
    !fill && ratioClass[image.format],
    fill && "h-full",
    className,
  );

  if (image.src) {
    return (
      <div className={frame}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes ?? "(min-width: 1024px) 50vw, 100vw"}
          priority={priority}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={image.alt}
      className={cn(
        frame,
        "flex items-center justify-center bg-gradient-to-br from-linen via-[#efe6da] to-sand",
      )}
    >
      <div className="absolute inset-2 rounded-xl border border-dashed border-stone/25" />
      {compact ? (
        <ImageIcon className="h-5 w-5 text-stone/70" />
      ) : (
        <div className="relative flex max-w-[85%] flex-col items-center gap-2 text-center">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ivory/80 text-stone shadow-sm">
            <ImageIcon className="h-5 w-5" />
          </span>
          <span className="text-sm font-medium leading-snug text-ink/80">{image.alt}</span>
          <span className="rounded-full bg-ivory/70 px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-stone">
            {formatLabel[image.format]}
          </span>
        </div>
      )}
    </div>
  );
}
