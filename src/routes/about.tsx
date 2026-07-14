import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "../components/site/PageHeader";
import { Reveal } from "../components/site/Motion";
import { Target, Eye, Heart, Award, ShieldCheck, Users } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — National Business | Government Contractor Since 1996" },
      { name: "description", content: "Founded by Kamran Ali in 1996, National Business is Balochistan's trusted government contractor and general order supplier based in Quetta." },
      { property: "og:title", content: "About National Business — Trusted Since 1996" },
      { property: "og:description", content: "Three decades of integrity, compliance and quality across government supply and after-sales service." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHeader
        title="About National Business"
        subtitle="A legacy of trust, compliance and quality across three decades of government supply."
        crumbs={[{ label: "Home", to: "/" }, { label: "About" }]}
      />

      <section className="section-pad bg-white">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="text-sm font-bold uppercase tracking-widest text-brand">Our Story</div>
            <h2 className="mt-2">Built in Quetta. Trusted Across Pakistan.</h2>
            <div className="mt-3 h-1 w-20 bg-brand" />
            <p className="mt-6 text-muted-text">
              National Business was established in 1996 in Quetta, Balochistan, by <strong className="text-charcoal">Kamran Ali</strong>.
              What began as a focused supply operation for local government departments has grown into a complete procurement,
              supply and service organisation serving institutions across the province and beyond.
            </p>
            <p className="mt-4 text-muted-text">
              Our work spans government tenders, general order supply, office furniture and equipment, and a long-running
              specialisation in Photostat machines and printers — including sale, installation, repair and on-site service.
            </p>
            <p className="mt-4 text-muted-text">
              Across every engagement, our standards have stayed the same: documented compliance, verified quality,
              transparent pricing and timely delivery.
            </p>
          </Reveal>

          <Reveal>
            <div className="rounded-lg bg-light-bg p-8">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <div className="font-display text-4xl font-bold text-brand">1996</div>
                  <div className="mt-1 text-sm text-muted-text">Established</div>
                </div>
                <div>
                  <div className="font-display text-4xl font-bold text-brand">29+</div>
                  <div className="mt-1 text-sm text-muted-text">Years of Service</div>
                </div>
                <div>
                  <div className="font-display text-4xl font-bold text-brand">500+</div>
                  <div className="mt-1 text-sm text-muted-text">Projects Delivered</div>
                </div>
                <div>
                  <div className="font-display text-4xl font-bold text-brand">200+</div>
                  <div className="mt-1 text-sm text-muted-text">Departments Served</div>
                </div>
              </div>
              <div className="mt-8 border-t border-silver pt-6">
                <div className="font-display text-lg text-brand">Owner & Proprietor</div>
                <div className="mt-2 text-2xl font-semibold text-charcoal">Kamran Ali</div>
                <div className="mt-1 text-sm text-muted-text">Govt. Contractor & General Order Supplier</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-light-bg">
        <div className="container-page grid gap-7 md:grid-cols-3">
          {[
            { icon: Target, t: "Our Mission", d: "To deliver compliant, high-quality supply and service solutions that help government institutions operate reliably and efficiently." },
            { icon: Eye, t: "Our Vision", d: "To remain Balochistan's most trusted name in government contracting, general order supply and printer service." },
            { icon: Heart, t: "Our Values", d: "Integrity, transparency, accountability and lasting client relationships built over three decades." },
          ].map(({ icon: Icon, t, d }) => (
            <Reveal key={t}>
              <div className="card-pro h-full">
                <Icon className="mb-4 h-10 w-10 text-brand" />
                <h3 className="text-xl">{t}</h3>
                <p className="mt-3 text-muted-text">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-page">
          <Reveal className="mx-auto max-w-2xl text-center">
            <div className="text-sm font-bold uppercase tracking-widest text-brand">Why Clients Choose Us</div>
            <h2 className="mt-2">A Partner Government Departments Can Rely On</h2>
            <div className="mx-auto mt-3 h-1 w-20 bg-brand" />
          </Reveal>
          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {[
              { icon: Award, t: "Proven Experience", d: "Nearly three decades of continuous service to public sector clients." },
              { icon: ShieldCheck, t: "Compliance & Documentation", d: "End-to-end documentation aligned with PPRA and departmental standards." },
              { icon: Users, t: "Dedicated Support", d: "Responsive coordination, on-site service teams, and clear escalation channels." },
            ].map(({ icon: Icon, t, d }) => (
              <Reveal key={t}>
                <div className="card-pro h-full">
                  <Icon className="mb-4 h-10 w-10 text-brand" />
                  <h3 className="text-lg">{t}</h3>
                  <p className="mt-3 text-sm text-muted-text">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/contact" className="btn-primary">Get in Touch</Link>
          </div>
        </div>
      </section>
    </>
  );
}
