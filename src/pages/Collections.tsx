import { useMemo, useState } from "react";
import { products, type Category } from "../data/products";
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";

type Filter = Category | "all";

const filters: { key: Filter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "rings", label: "Rings" },
  { key: "necklaces", label: "Necklaces" },
  { key: "earrings", label: "Earrings" },
];

export default function Collections() {
  const [active, setActive] = useState<Filter>("all");

  const visible = useMemo(
    () => (active === "all" ? products : products.filter((p) => p.category === active)),
    [active]
  );

  return (
    <div className="mx-auto max-w-7xl px-6 md:px-10 pt-14 pb-24">
      <div className="max-w-2xl">
        <span className="gold-hr-left block mb-4" />
        <h1 className="font-[var(--font-display)] text-5xl text-[var(--color-charcoal)]">
          The Full Collection
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-charcoal-soft)]">
          Every ring, necklace and earring we currently make, in one place.
          Filter by category, or browse the whole set.
        </p>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-3 border-b border-[var(--color-line)] pb-6">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setActive(f.key)}
            className={`px-5 py-2 text-sm tracking-wide transition-colors border ${
              active === f.key
                ? "bg-[var(--color-charcoal)] text-[var(--color-ivory)] border-[var(--color-charcoal)]"
                : "border-[var(--color-line)] text-[var(--color-charcoal-soft)] hover:border-[var(--color-gold)] hover:text-[var(--color-charcoal)]"
            }`}
          >
            {f.label}
          </button>
        ))}
        <span className="ml-auto text-xs text-[var(--color-charcoal-soft)] tracking-wide">
          {visible.length} piece{visible.length !== 1 ? "s" : ""}
        </span>
      </div>

      <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-14">
        {visible.map((product) => (
          <Link key={product.id} to={`/${product.category}`}>
            <ProductCard product={product} />
          </Link>
        ))}
      </div>
    </div>
  );
}
