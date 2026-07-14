import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Award, ShieldCheck, Truck, Building2, Users, Briefcase,
  Wrench, Printer, FileCheck, ArrowRight, CheckCircle2, Star, Phone
} from "lucide-react";
import { Counter, Reveal } from "../components/site/Motion";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "National Business — Govt. Contractor & General Order Supplier | Quetta" },
      { name: "description", content: "Established 1996 in Quetta. Government contracting, office supply, Photostat & Printer sale, repair and service across Balochistan and Pakistan." },
      { property: "og:title", content: "National Business — Trusted Government Supplier Since 1996" },
      { property: "og:description", content: "Office furniture, government contracting, Photostat & Printer Sale and Repair — quality, compliance, results." },
    ],
  }),
  component: HomePage,
});

const services = [
  { icon: Briefcase, title: "Government Contracting", text: "End-to-end tender participation, compliance documentation and execution for federal and provincial departments." },
  { icon: Truck, title: "General Order Supply", text: "Reliable supply of office, school, hospital and industrial goods on agreed schedules and specifications." },
  { icon: Building2, title: "Office Furniture", text: "Premium executive desks, chairs, conference tables and modular workstations built for government offices." },
  { icon: FileCheck, title: "Stationery & Printing", text: "Bulk stationery, official forms, registers, letterheads and printing services with verified quality." },
  { icon: ShieldCheck, title: "IT & Office Equipment", text: "Computers, UPS, scanners, projectors and networking equipment from authorised suppliers." },
  { icon: Users, title: "Project Procurement", text: "Turnkey procurement for departmental projects with transparent pricing and timely delivery." },
  { icon: Printer, title: "Photostat & Printer Sale", text: "New and used Photostat machines and all types of Printers available for government and private departments." },
  { icon: Wrench, title: "Photostat & Printer Repair & Service", text: "Complete repair, maintenance and doorstep service for all brands of Photostat machines and Printers since 1996." },
];

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-white">
        <div className="absolute inset-0 bg-gradient-to-br from-white via-light-bg to-white" />
        <div
          className="absolute right-0 top-0 hidden h-full w-1/2 lg:block"
          style={{
            background: "linear-gradient(135deg, #d90429 0%, #a30320 100%)",
            clipPath: "polygon(20% 0, 100% 0, 100% 100%, 0 100%)",
          }}
        />
        <div className="container-page relative grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
          <div className="fade-up">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border-2 border-brand bg-white px-4 py-1.5 text-sm font-semibold text-brand">
              <Star className="h-4 w-4 fill-brand" /> Trusted Since 1996
            </div>
            <h1 className="mb-6">
              National Business
              <span className="mt-2 block font-display text-2xl font-semibold text-charcoal md:text-3xl">
                Government Contractor & General Order Supplier
              </span>
            </h1>
            <p className="mb-8 max-w-xl text-lg text-muted-text">
              From office furniture, government contracting to complete Photostat & Printer Sale and Repair — we deliver
              quality, compliance, and results to government departments across Balochistan and Pakistan.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="btn-primary">Request a Quote <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/services" className="btn-secondary">Explore Services</Link>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10 rounded-lg bg-white p-8 shadow-card lg:p-10">
              <div className="mb-6 flex items-center gap-3 border-b border-silver pb-4">
                <Award className="h-10 w-10 text-brand" />
                <div>
                  <div className="font-display text-xl text-brand">29+ Years of Service</div>
                  <div className="text-sm text-muted-text">Quetta · Balochistan · Pakistan</div>
                </div>
              </div>
              <ul className="space-y-3 text-sm">
                {[
                  "Registered Government Contractor",
                  "Authorised General Order Supplier",
                  "Photostat & Printer Sale + Service",
                  "On-site Maintenance Across Quetta",
                  "Verified Brand Partnerships",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <a href="tel:+923458314881" className="mt-6 flex items-center justify-center gap-2 rounded-md bg-light-bg p-3 font-semibold text-charcoal transition hover:bg-brand hover:text-white">
                <Phone className="h-4 w-4 text-brand" /> Call: 0345-8314881
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-brand py-14 text-white">
        <div className="container-page grid grid-cols-2 gap-8 text-center md:grid-cols-4">
          {[
            { n: 29, s: "+", l: "Years of Experience" },
            { n: 500, s: "+", l: "Govt Projects Delivered" },
            { n: 200, s: "+", l: "Departments Served" },
            { n: 1000, s: "+", l: "Machines Serviced" },
          ].map((s) => (
            <div key={s.l}>
              <div className="font-display text-4xl font-bold md:text-5xl">
                <Counter end={s.n} suffix={s.s} />
              </div>
              <div className="mt-2 text-sm uppercase tracking-wider text-white/85">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="section-pad bg-white">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="text-sm font-bold uppercase tracking-widest text-brand">About National Business</div>
            <h2 className="mt-2">Three Decades of Trusted Government Supply</h2>
            <div className="mt-3 h-1 w-20 bg-brand" />
            <p className="mt-6 text-muted-text">
              Founded in 1996 in Quetta by <strong className="text-charcoal">Kamran Ali</strong>, National Business has
              grown into one of Balochistan's most dependable names in government contracting and general order supply.
              We combine deep procurement experience with a hands-on service network for Photostat machines and printers.
            </p>
            <p className="mt-4 text-muted-text">
              From specification to delivery to after-sales maintenance, every engagement is built on transparency,
              compliance and on-time execution.
            </p>
            <Link to="/about" className="btn-secondary mt-8">Learn More About Us</Link>
          </Reveal>

          <Reveal className="grid grid-cols-2 gap-5">
            {[
              { icon: ShieldCheck, t: "Compliance First", d: "Full PPRA and departmental compliance on every order." },
              { icon: Award, t: "Quality Assured", d: "Verified products from authorised brand channels." },
              { icon: Truck, t: "On-Time Delivery", d: "Schedule-driven supply across Balochistan." },
              { icon: Wrench, t: "After-Sales Service", d: "Doorstep repair for printers & Photostat machines." },
            ].map(({ icon: Icon, t, d }) => (
              <div key={t} className="card-pro">
                <Icon className="mb-3 h-9 w-9 text-brand" />
                <h3 className="text-lg">{t}</h3>
                <p className="mt-2 text-sm text-muted-text">{d}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section-pad bg-light-bg">
        <div className="container-page">
          <Reveal className="mx-auto max-w-2xl text-center">
            <div className="text-sm font-bold uppercase tracking-widest text-brand">What We Offer</div>
            <h2 className="mt-2">Our Core Services</h2>
            <div className="mx-auto mt-3 h-1 w-20 bg-brand" />
            <p className="mt-4 text-muted-text">
              A complete portfolio of government procurement, supply and after-sales services tailored for departments and institutions.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ icon: Icon, title, text }) => (
              <Reveal key={title}>
                <div className="card-pro h-full">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-md bg-brand/10 text-brand">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl">{title}</h3>
                  <p className="mt-3 text-sm text-muted-text">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link to="/services" className="btn-primary">View All Services <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="section-pad bg-white">
        <div className="container-page">
          <Reveal className="mx-auto max-w-2xl text-center">
            <div className="text-sm font-bold uppercase tracking-widest text-brand">Why Choose Us</div>
            <h2 className="mt-2">A Partner Built for Government Standards</h2>
            <div className="mx-auto mt-3 h-1 w-20 bg-brand" />
          </Reveal>

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {[
              { t: "Verified Track Record", d: "29+ years of uninterrupted service to departments across Balochistan." },
              { t: "Transparent Pricing", d: "Documented quotations, competitive rates, no hidden costs." },
              { t: "Single-Window Service", d: "Supply, installation, maintenance and after-sales — all under one roof." },
            ].map((c) => (
              <Reveal key={c.t}>
                <div className="card-pro h-full text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="text-lg">{c.t}</h3>
                  <p className="mt-3 text-sm text-muted-text">{c.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-brand py-20 text-white">
        <div className="container-page relative grid items-center gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <h2 className="text-white">Ready to Work With a Trusted Government Supplier?</h2>
            <p className="mt-4 max-w-2xl text-white/90">
              Send us your requirements — tenders, supply orders, or printer service requests. We respond promptly with documented quotations.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="bg-white text-brand btn-secondary">Contact Us</Link>
            <a href="tel:+923458314881" className="btn-outline-white">Call Now</a>
          </div>
        </div>
      </section>
    </>
  );
}
