import { useState } from "react";
import { NavLink } from "react-router-dom";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/collections", label: "Collections" },
  { to: "/rings", label: "Rings" },
  { to: "/necklaces", label: "Necklaces" },
  { to: "/earrings", label: "Earrings" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm tracking-wide transition-colors hover:text-[var(--color-gold-deep)] ${
      isActive ? "text-[var(--color-gold-deep)]" : "text-[var(--color-charcoal)]"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-[var(--color-ivory)]/90 backdrop-blur-sm border-b border-[var(--color-line)]">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex h-20 items-center justify-between">
          <NavLink to="/" className="flex flex-col leading-none" onClick={() => setOpen(false)}>
            <span className="font-[var(--font-display)] text-2xl tracking-[0.08em] text-[var(--color-charcoal)]">
              Auréline
            </span>
            <span className="mt-0.5 text-[10px] tracking-[0.35em] text-[var(--color-gold-deep)] uppercase">
              Fine Ornaments
            </span>
          </NavLink>

          <nav className="hidden md:flex items-center gap-9">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.to === "/"} className={linkClass}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={`block h-px w-6 bg-[var(--color-charcoal)] transition-transform ${
                open ? "translate-y-[6.5px] rotate-45" : ""
              }`}
            />
            <span className={`block h-px w-6 bg-[var(--color-charcoal)] transition-opacity ${open ? "opacity-0" : ""}`} />
            <span
              className={`block h-px w-6 bg-[var(--color-charcoal)] transition-transform ${
                open ? "-translate-y-[6.5px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {open && (
        <nav className="md:hidden border-t border-[var(--color-line)] bg-[var(--color-ivory)]">
          <div className="flex flex-col px-6 py-4 gap-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={linkClass}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
