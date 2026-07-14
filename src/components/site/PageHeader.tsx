import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

interface Props {
  title: string;
  subtitle?: string;
  crumbs: { label: string; to?: string }[];
}

export function PageHeader({ title, subtitle, crumbs }: Props) {
  return (
    <section className="relative overflow-hidden bg-brand py-20 text-white">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, #fff 1px, transparent 1px), radial-gradient(circle at 80% 70%, #fff 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      <div className="container-page relative">
        <h1 className="font-display text-4xl font-bold text-white md:text-5xl">{title}</h1>
        <div className="mt-4 h-1 w-24 bg-white" />
        {subtitle && <p className="mt-4 max-w-2xl text-white/85">{subtitle}</p>}
        <nav className="mt-6 flex items-center gap-2 text-sm text-white/80">
          {crumbs.map((c, i) => (
            <span key={i} className="flex items-center gap-2">
              {c.to ? (
                <Link to={c.to} className="hover:text-white">{c.label}</Link>
              ) : (
                <span className="text-white">{c.label}</span>
              )}
              {i < crumbs.length - 1 && <ChevronRight className="h-4 w-4" />}
            </span>
          ))}
        </nav>
      </div>
    </section>
  );
}
