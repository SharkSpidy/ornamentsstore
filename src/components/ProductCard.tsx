import type { Product } from "../data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group">
      <div className="relative aspect-[4/5] overflow-hidden bg-[var(--color-blush-soft)]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-[var(--color-charcoal)]/0 group-hover:bg-[var(--color-charcoal)]/10 transition-colors duration-500" />
        {product.featured && (
          <span className="absolute top-3 left-3 bg-[var(--color-ivory)]/90 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[var(--color-gold-deep)]">
            Featured
          </span>
        )}
      </div>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-[var(--font-display)] text-xl text-[var(--color-charcoal)]">
            {product.name}
          </h3>
          <p className="mt-1 text-xs uppercase tracking-[0.12em] text-[var(--color-charcoal-soft)]">
            {product.material}
          </p>
        </div>
        <span className="shrink-0 font-[var(--font-display)] text-lg text-[var(--color-gold-deep)]">
          ${product.price}
        </span>
      </div>
    </article>
  );
}
