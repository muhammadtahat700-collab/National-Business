import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="container-page grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-md bg-brand">
              <span className="font-display text-xl font-bold">NB</span>
            </div>
            <div>
              <div className="font-display text-lg font-bold text-white">NATIONAL BUSINESS</div>
              <div className="text-xs text-white/60">Since 1996</div>
            </div>
          </div>
          <p className="text-sm text-white/70">
            Trusted government contractor & general order supplier serving Balochistan and Pakistan with integrity, compliance and quality since 1996.
          </p>
        </div>

        <div>
          <h4 className="mb-4 font-display text-lg text-white">Quick Links</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li><Link to="/" className="hover:text-brand">Home</Link></li>
            <li><Link to="/about" className="hover:text-brand">About Us</Link></li>
            <li><Link to="/services" className="hover:text-brand">Services</Link></li>
            <li><Link to="/projects" className="hover:text-brand">Projects</Link></li>
            <li><Link to="/contact" className="hover:text-brand">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-display text-lg text-white">Our Services</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li>Government Contracting</li>
            <li>General Order Supply</li>
            <li>Office Furniture & Equipment</li>
            <li>Photostat & Printer Sale</li>
            <li>Repair & Service</li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-display text-lg text-white">Contact</h4>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" /> Gurdat Singh Road, Opp. Special Primary School, Quetta</li>
            <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand" /> 0345-8314881 · 0322-1417188</li>
            <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand" /> kamran.ali_nb@yahoo.com</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/60 md:flex-row">
          <p>© {new Date().getFullYear()} National Business. All rights reserved.</p>
          <p>Owner: Kamran Ali · Govt. Contractor & General Order Supplier</p>
        </div>
      </div>
    </footer>
  );
}
