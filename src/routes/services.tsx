import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "../components/site/PageHeader";
import { Reveal } from "../components/site/Motion";
import {
  Briefcase, Truck, Building2, FileCheck, ShieldCheck, Users, Printer, Wrench, ArrowRight
} from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Government Supply, Photostat & Printer Sale and Repair | National Business" },
      { name: "description", content: "Complete government contracting, general order supply, office furniture, IT equipment, and Photostat & Printer sale, repair and service since 1996." },
      { property: "og:title", content: "Our Services — National Business" },
      { property: "og:description", content: "Government contracting, supply, Photostat & Printer sale, repair and service." },
    ],
  }),
  component: ServicesPage,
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

function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Our Services"
        subtitle="A complete portfolio of government procurement, supply and service solutions delivered with quality and compliance."
        crumbs={[{ label: "Home", to: "/" }, { label: "Services" }]}
      />

      <section className="section-pad bg-white">
        <div className="container-page">
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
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
        </div>
      </section>

      <section className="section-pad bg-light-bg">
        <div className="container-page">
          <Reveal className="mx-auto max-w-2xl text-center">
            <div className="text-sm font-bold uppercase tracking-widest text-brand">How We Work</div>
            <h2 className="mt-2">Our Service Process</h2>
            <div className="mx-auto mt-3 h-1 w-20 bg-brand" />
          </Reveal>
          <div className="mt-14 grid gap-7 md:grid-cols-4">
            {[
              { n: "01", t: "Requirement", d: "We study tender or supply requirements in detail." },
              { n: "02", t: "Quotation", d: "Documented, transparent quotation with timelines." },
              { n: "03", t: "Delivery", d: "On-schedule supply with verified quality checks." },
              { n: "04", t: "After-Sales", d: "Installation, maintenance and doorstep service." },
            ].map((s) => (
              <Reveal key={s.n}>
                <div className="card-pro h-full">
                  <div className="font-display text-4xl font-bold text-brand">{s.n}</div>
                  <h3 className="mt-3 text-lg">{s.t}</h3>
                  <p className="mt-2 text-sm text-muted-text">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand py-16 text-white">
        <div className="container-page flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <div>
            <h2 className="text-white">Need a Specific Service?</h2>
            <p className="mt-2 text-white/90">Share your requirement and we'll respond with a documented quotation.</p>
          </div>
          <Link to="/contact" className="btn-outline-white">Request a Quote <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
    </>
  );
}
