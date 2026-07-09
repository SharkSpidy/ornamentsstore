import { products, categoryLabels, type Category } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function CategoryPage({ category }: { category: Category }) {
  const items = products.filter((p) => p.category === category);
  const { title, blurb } = categoryLabels[category];

  return (
    <div>
      <section className="border-b border-[var(--color-line)] bg-[var(--color-ivory-deep)]">
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-16 md:py-20">
          <span className="gold-hr-left block mb-4" />
          <h1 className="font-[var(--font-display)] text-5xl md:text-6xl text-[var(--color-charcoal)]">
            {title}
          </h1>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[var(--color-charcoal-soft)]">
            {blurb}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 md:px-10 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-14">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
