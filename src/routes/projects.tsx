import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "../components/site/PageHeader";
import { Reveal } from "../components/site/Motion";
import { Building2, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects & Clients — National Business | Govt. Supply Quetta" },
      { name: "description", content: "Selected projects and government departments served by National Business across Balochistan and Pakistan since 1996." },
      { property: "og:title", content: "Projects & Clients — National Business" },
      { property: "og:description", content: "Trusted by government departments across Balochistan for supply, contracting and printer service." },
    ],
  }),
  component: ProjectsPage,
});

const sectors = [
  "Education Department",
  "Health Department",
  "Public Works Department",
  "Police & Law Enforcement",
  "Local Government Offices",
  "Higher Education Institutions",
  "Hospitals & Medical Colleges",
  "Forest & Wildlife Department",
  "District Administration",
];

const projects = [
  { t: "Office Furniture Supply", d: "Executive and operational furniture supplied to provincial government offices across Quetta." },
  { t: "Photostat Machines Deployment", d: "Sale and installation of Photostat machines to multiple government departments with ongoing service contracts." },
  { t: "Bulk Stationery Tender", d: "Successful execution of a multi-year stationery and printing supply order for an education department." },
  { t: "Printer Service Contract", d: "Annual maintenance and on-site service for departmental printer fleets across Balochistan." },
  { t: "IT Equipment Procurement", d: "Computers, UPS units and networking equipment delivered for a public-sector project." },
  { t: "Hospital Supply Order", d: "General order supply of office and administrative consumables to a major regional hospital." },
];

function ProjectsPage() {
  return (
    <>
      <PageHeader
        title="Projects & Clients"
        subtitle="Selected work and the institutions that have trusted us over three decades."
        crumbs={[{ label: "Home", to: "/" }, { label: "Projects" }]}
      />

      <section className="section-pad bg-white">
        <div className="container-page">
          <Reveal className="mx-auto max-w-2xl text-center">
            <div className="text-sm font-bold uppercase tracking-widest text-brand">Selected Engagements</div>
            <h2 className="mt-2">Projects We Have Delivered</h2>
            <div className="mx-auto mt-3 h-1 w-20 bg-brand" />
          </Reveal>

          <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <Reveal key={p.t}>
                <div className="card-pro h-full">
                  <Building2 className="mb-3 h-9 w-9 text-brand" />
                  <h3 className="text-lg">{p.t}</h3>
                  <p className="mt-3 text-sm text-muted-text">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-light-bg">
        <div className="container-page">
          <Reveal className="mx-auto max-w-2xl text-center">
            <div className="text-sm font-bold uppercase tracking-widest text-brand">Sectors Served</div>
            <h2 className="mt-2">Government Departments & Institutions</h2>
            <div className="mx-auto mt-3 h-1 w-20 bg-brand" />
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sectors.map((s) => (
              <Reveal key={s}>
                <div className="flex items-center gap-3 rounded-md border border-silver bg-white p-5 transition hover:border-brand">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-brand" />
                  <span className="font-semibold text-charcoal">{s}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
