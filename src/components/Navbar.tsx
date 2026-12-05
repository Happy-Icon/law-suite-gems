import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Practice Areas", to: "/practice-areas" },
  { label: "Attorneys", to: "/attorneys" },
  { label: "Insights", to: "/blog" },
  { label: "Contact", to: "/contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0f1b2d]/95 text-white backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="font-serif text-3xl font-semibold tracking-wider text-white">
            C <span className="font-logo text-[#c8a45c]">&amp;</span> E
          </span>
          <span className="hidden border-l border-white/20 pl-2.5 text-[11px] uppercase tracking-[0.2em] text-white/75 sm:inline">
            Law LLP Advocates
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => {
            const active = link.to === "/" ? pathname === "/" : pathname.startsWith(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`text-xs font-medium uppercase tracking-[0.16em] transition-colors hover:text-[#c8a45c] ${
                  active ? "text-[#c8a45c]" : "text-white/80"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            to="/contact"
            className="gold-gradient rounded-sm px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0f1b2d] transition-opacity hover:opacity-90"
          >
            Book Consultation
          </Link>
        </nav>

        <button
          type="button"
          className="p-2 text-white lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle navigation menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#0f1b2d] px-6 py-5 lg:hidden">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className="border-b border-white/10 pb-2.5 text-sm uppercase tracking-wider text-white/85 hover:text-[#c8a45c]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="gold-gradient mt-2 inline-flex justify-center rounded-sm px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#0f1b2d]"
            >
              Book Consultation
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
