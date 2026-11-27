import Link from "next/link";
import Image from "next/image";
import type { Prisma } from "@prisma/client";
import { formatEUR, toNumber } from "@/lib/money";

export type ProductCardData = Prisma.ProductGetPayload<{
  include: { images: true; category: true; variants: true };
}>;

export function ProductCard({ product }: { product: ProductCardData }) {
  const active = product.variants.filter((variant) => variant.active);
  const prices = active.map((variant) => toNumber(variant.price));
  const compare = active
    .map((variant) => (variant.compareAtPrice ? toNumber(variant.compareAtPrice) : 0))
    .filter(Boolean);
  const minPrice = prices.length ? Math.min(...prices) : 0;
  const minCompare = compare.length ? Math.min(...compare) : 0;
  const saving = minCompare > minPrice ? minCompare - minPrice : 0;
  const inStock = active.some((variant) => variant.stock > 0);
  const ingredient = product.ingredients ?? product.concentration ?? "Parafarmacia";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-line bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
      <Link
        href={`/parafarmacia/${product.category.slug}/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-[#eef4f6]"
      >
        <Image
          src={product.images[0]?.url ?? "/images/products/cenforce-100-mg.svg"}
          alt={product.images[0]?.alt ?? product.name}
          width={800}
          height={800}
          unoptimized
          className="size-full object-cover transition duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
          <span className="rounded-full bg-white/95 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wide text-navy-900 shadow-sm">
            {product.category.name}
          </span>
          {product.badge ? (
            <span className="rounded-full bg-coral-500 px-2.5 py-1 text-[0.65rem] font-bold text-white shadow-sm">
              {product.badge}
            </span>
          ) : null}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[0.7rem] font-bold uppercase tracking-wide text-green-700">
          {ingredient || product.concentration || "Parafarmacia"}
        </p>
        <h3 className="mt-1.5 text-lg font-bold leading-snug tracking-[-0.02em] text-navy-950">
          <Link href={`/parafarmacia/${product.category.slug}/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">{product.shortDescription}</p>

        <div className="mt-4 flex flex-wrap items-end gap-x-3 gap-y-1">
          <span className="text-[0.68rem] font-semibold uppercase tracking-wide text-muted">Desde</span>
          <span className="text-xl font-extrabold tracking-tight text-navy-950">
            {formatEUR(minPrice)}
          </span>
          {minCompare > minPrice ? (
            <>
              <span className="text-xs text-muted line-through">{formatEUR(minCompare)}</span>
              <span className="rounded-full bg-green-50 px-2 py-0.5 text-[0.65rem] font-bold text-green-700">
                Ahorras {formatEUR(saving)}
              </span>
            </>
          ) : null}
        </div>

        <div className="mt-3 flex items-center justify-between gap-3">
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
              inStock ? "text-green-700" : "text-red-700"
            }`}
          >
            <span
              className={`size-1.5 rounded-full ${inStock ? "bg-green-500" : "bg-red-500"}`}
              aria-hidden
            />
            {inStock ? "Disponible" : "Agotado"}
          </span>
          {!product.saleEnabled ? (
            <span className="text-[0.65rem] font-bold uppercase tracking-wide text-amber-700">
              Solo informativo
            </span>
          ) : null}
        </div>

        <Link
          href={`/parafarmacia/${product.category.slug}/${product.slug}`}
          className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-full border border-line bg-canvas text-sm font-bold text-navy-900 transition group-hover:border-navy-900 group-hover:bg-white"
        >
          Ver producto
        </Link>
      </div>
    </article>
  );
}
