import MediaImage from "@/src/components/common/MediaImage";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Product } from "@/src/types";

/**
 * Outlined product tile: number and arrow on top, the whole picture on a brushed-steel backdrop,
 * then the title and a "View details" link. Place tiles edge to edge in a grid with `pl-px pt-px`
 * on the grid and `[&>*]:-ml-px [&>*]:-mt-px` on its children, so neighbouring outlines merge into single lines.
 */
export default function ProductCard({ product, index }: { product: Product; index: number }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group relative isolate flex aspect-3/4 flex-col justify-between overflow-hidden border border-primary/25 bg-catalogue p-5"
    >
      <div aria-hidden className="absolute inset-0 -z-20 bg-[url('/home/testimonial-steel.webp')] bg-cover bg-center opacity-60" />
      {product.image && (
        // Picture sits between the number row and the title, whole and never cropped.
        <div className="absolute inset-x-6 top-14 bottom-28 -z-10">
          <MediaImage
            src={product.image.src}
            alt={product.image.alt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-contain transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      )}
      <div className="flex items-start justify-between text-primary">
        <span className="type-label tabular-nums">{String(index + 1).padStart(2, "0")}</span>
        <ArrowUpRight
          aria-hidden
          size={18}
          className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="type-h5 font-semibold capitalize tracking-[0.07em]!">{product.title}</h3>
        <span className="type-label inline-flex items-center gap-2 text-primary">
          View details
          <ArrowRight aria-hidden size={14} className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
