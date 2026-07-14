import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white transition-shadow ${
        scrolled ? "shadow-md" : "shadow-sm"
      }`}
    >
      <div className="hidden border-b border-silver bg-light-bg md:block">
        <div className="container-page flex items-center justify-between py-2 text-sm text-muted-text">
          <span>Established 1996 · Quetta, Balochistan, Pakistan</span>
          <a href="tel:+923458314881" className="flex items-center gap-2 font-medium text-charcoal hover:text-brand">
            <Phone className="h-4 w-4 text-brand" /> 0345-8314881
          </a>
        </div>
      </div>

      <div className="container-page flex items-center justify-between py-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-brand text-white">
            <span className="font-display text-xl font-bold">NB</span>
          </div>
          <div className="leading-tight">
            <div className="font-display text-xl font-bold text-brand">NATIONAL BUSINESS</div>
            <div className="text-xs text-muted-text">Govt. Contractor & General Order Supplier</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => {
            const active = pathname === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`relative text-sm font-semibold transition-colors hover:text-brand ${
                  active ? "text-brand" : "text-charcoal"
                }`}
              >
                {l.label}
                {active && (
                  <span className="absolute -bottom-1 left-0 h-0.5 w-full bg-brand" />
                )}
              </Link>
            );
          })}
          <Link to="/contact" className="btn-primary">Get a Quote</Link>
        </nav>

        <button
          aria-label="Menu"
          className="rounded-md p-2 text-charcoal lg:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="border-t border-silver bg-white lg:hidden">
          <nav className="container-page flex flex-col py-4">
            {links.map((l) => {
              const active = pathname === l.to;
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  className={`border-b border-silver py-3 text-base font-semibold ${
                    active ? "text-brand" : "text-charcoal"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
            <Link to="/contact" className="btn-primary mt-4">Get a Quote</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
