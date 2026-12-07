import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/src/types";

export default function ProductCard({ product, index }: { product: Product; index: number }) {
  return (
    <Link href={`/products/${product.slug}`} className="group flex h-full flex-col">
      <div className="relative aspect-4/3 overflow-hidden bg-surface">
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <p className="type-overline mt-5 text-gray">
        Range {String(index + 1).padStart(2, "0")}
      </p>
      <h3 className="type-h4 uppercase tracking-[0.04em]! mt-3 transition-opacity group-hover:opacity-70">
        {product.title}
      </h3>
      <p className="type-body-sm mt-3 text-gray">{product.summary}</p>
    </Link>
  );
}
