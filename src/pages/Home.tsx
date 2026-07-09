import { Link } from "react-router-dom";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const featured = products.filter((p) => p.featured);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 md:px-10 pt-14 md:pt-20 pb-20 md:pb-28">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-6 md:pr-8 order-2 md:order-1">
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-gold-deep)]">
                New Season — Warm Gold &amp; Stone
              </p>
              <h1 className="mt-5 font-[var(--font-display)] text-5xl sm:text-6xl md:text-7xl leading-[1.02] text-[var(--color-charcoal)]">
                Ornaments for
                <br />
                <span className="italic">the everyday</span>
                <br />
                ritual.
              </h1>
              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-[var(--color-charcoal-soft)]">
                Auréline designs rings, necklaces and earrings cast in small
                batches and finished entirely by hand — made to be worn once
                and reached for every day after.
              </p>

              <div className="mt-9 flex items-center gap-6">
                <Link
                  to="/collections"
                  className="inline-flex items-center bg-[var(--color-charcoal)] px-8 py-3.5 text-sm tracking-wide text-[var(--color-ivory)] transition-colors hover:bg-[var(--color-gold-deep)]"
                >
                  Shop the Collection
                </Link>
                <Link
                  to="/rings"
                  className="text-sm tracking-wide text-[var(--color-charcoal)] border-b border-[var(--color-gold)] pb-0.5 hover:text-[var(--color-gold-deep)] hover:border-[var(--color-gold-deep)] transition-colors"
                >
                  Explore Rings
                </Link>
              </div>
            </div>

            <div className="md:col-span-6 order-1 md:order-2">
              <div className="relative">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1200&q=80"
                    alt="A model wearing a hand-finished gold pendant necklace"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="hidden md:flex absolute -bottom-8 -left-8 h-40 w-40 bg-[var(--color-ivory)] border border-[var(--color-line)] items-center justify-center p-6 text-center">
                  <p className="font-[var(--font-display)] italic text-sm leading-snug text-[var(--color-charcoal)]">
                    Hand-finished in small batches
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="gold-hr max-w-7xl mx-auto" />

      {/* Featured */}
      <section className="mx-auto max-w-7xl px-6 md:px-10 py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <span className="gold-hr-left block mb-4" />
            <h2 className="font-[var(--font-display)] text-4xl md:text-5xl text-[var(--color-charcoal)]">
              Featured Ornaments
            </h2>
          </div>
          <Link
            to="/collections"
            className="text-sm tracking-wide text-[var(--color-charcoal)] border-b border-[var(--color-gold)] pb-0.5 hover:text-[var(--color-gold-deep)] hover:border-[var(--color-gold-deep)] transition-colors self-start md:self-auto"
          >
            View all pieces
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12">
          {featured.map((product) => (
            <Link key={product.id} to={`/${product.category}`}>
              <ProductCard product={product} />
            </Link>
          ))}
        </div>
      </section>

      {/* Category strip */}
      <section className="bg-[var(--color-ivory-deep)] border-y border-[var(--color-line)]">
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-20 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                to: "/rings",
                label: "Rings",
                img: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80",
              },
              {
                to: "/necklaces",
                label: "Necklaces",
                img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
              },
              {
                to: "/earrings",
                label: "Earrings",
                img: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80",
              },
            ].map((cat) => (
              <Link key={cat.to} to={cat.to} className="group relative block aspect-[3/4] overflow-hidden">
                <img
                  src={cat.img}
                  alt={cat.label}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-charcoal)]/60 via-transparent to-transparent" />
                <span className="absolute bottom-6 left-6 font-[var(--font-display)] text-2xl text-[var(--color-ivory)]">
                  {cat.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
