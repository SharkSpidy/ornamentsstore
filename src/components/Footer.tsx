import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-32 border-t border-[var(--color-line)] bg-[var(--color-ivory-deep)]">
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <span className="font-[var(--font-display)] text-2xl tracking-[0.08em] text-[var(--color-charcoal)]">
              Auréline
            </span>
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-charcoal-soft)] max-w-xs">
              Quietly made rings, necklaces and earrings, cast in small batches
              and finished entirely by hand.
            </p>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-[var(--color-gold-deep)]">Shop</h3>
            <ul className="mt-4 space-y-3 text-sm text-[var(--color-charcoal-soft)]">
              <li><Link className="hover:text-[var(--color-charcoal)]" to="/collections">All Collections</Link></li>
              <li><Link className="hover:text-[var(--color-charcoal)]" to="/rings">Rings</Link></li>
              <li><Link className="hover:text-[var(--color-charcoal)]" to="/necklaces">Necklaces</Link></li>
              <li><Link className="hover:text-[var(--color-charcoal)]" to="/earrings">Earrings</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-[var(--color-gold-deep)]">Visit</h3>
            <ul className="mt-4 space-y-3 text-sm text-[var(--color-charcoal-soft)]">
              <li>14 Wren Lane</li>
              <li>Thrissur, Kerala 680001</li>
              <li>India</li>
              <li>Tue–Sun, 11am – 7pm</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-[var(--color-gold-deep)]">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-[var(--color-charcoal-soft)]">
              <li>hello@aureline-ornaments.com</li>
              <li>+91 98765 43210</li>
              <li><Link className="hover:text-[var(--color-charcoal)] underline underline-offset-4" to="/contact">Send a message</Link></li>
            </ul>
          </div>
        </div>

        <hr className="gold-hr my-10" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[var(--color-charcoal-soft)]">
          <p>© {new Date().getFullYear()} Auréline Ornaments. All rights reserved.</p>
          <p className="tracking-wide">Made by hand, worn every day.</p>
        </div>
      </div>
    </footer>
  );
}
