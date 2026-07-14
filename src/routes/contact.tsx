import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "../components/site/PageHeader";
import { Reveal } from "../components/site/Motion";
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — National Business | Quetta, Balochistan" },
      { name: "description", content: "Contact National Business in Quetta for government contracting, supply, Photostat & Printer sale, repair and service. Call 0345-8314881." },
      { property: "og:title", content: "Contact National Business" },
      { property: "og:description", content: "Get in touch for tenders, supply orders or printer service in Quetta and across Pakistan." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="Send your requirement, tender query or service request — we respond promptly."
        crumbs={[{ label: "Home", to: "/" }, { label: "Contact" }]}
      />

      <section className="section-pad bg-white">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Reveal className="space-y-5">
            {[
              { icon: MapPin, t: "Address", v: "Gurdat Singh Road, Opp. Special Primary School, Quetta, Balochistan, Pakistan" },
              { icon: Phone, t: "Phone", v: "0345-8314881 · 0322-1417188" },
              { icon: Mail, t: "Email", v: "kamran.ali_nb@yahoo.com" },
              { icon: Clock, t: "Hours", v: "Mon – Sat · 9:00 AM – 7:00 PM" },
            ].map(({ icon: Icon, t, v }) => (
              <div key={t} className="card-pro flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-brand text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-lg text-brand">{t}</div>
                  <div className="mt-1 text-sm text-charcoal">{v}</div>
                </div>
              </div>
            ))}

            <a
              href="https://wa.me/923458314881"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full"
            >
              <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
            </a>
          </Reveal>

          <Reveal>
            <div className="card-pro">
              <h3 className="text-2xl">Send Us a Message</h3>
              <p className="mt-2 text-sm text-muted-text">We'll get back to you with a documented quotation.</p>

              {sent ? (
                <div className="mt-8 rounded-md border border-brand bg-brand/5 p-6 text-center">
                  <div className="font-display text-xl text-brand">Thank you!</div>
                  <p className="mt-2 text-sm text-charcoal">Your message has been received. We'll be in touch shortly.</p>
                </div>
              ) : (
                <form
                  className="mt-6 space-y-4"
                  onSubmit={(e) => { e.preventDefault(); setSent(true); }}
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input required placeholder="Full Name" className="w-full rounded-md border border-silver bg-white px-4 py-3 text-sm outline-none focus:border-brand" />
                    <input required type="tel" placeholder="Phone Number" className="w-full rounded-md border border-silver bg-white px-4 py-3 text-sm outline-none focus:border-brand" />
                  </div>
                  <input type="email" placeholder="Email Address" className="w-full rounded-md border border-silver bg-white px-4 py-3 text-sm outline-none focus:border-brand" />
                  <input placeholder="Subject / Department" className="w-full rounded-md border border-silver bg-white px-4 py-3 text-sm outline-none focus:border-brand" />
                  <textarea required placeholder="Your requirement, tender or service request..." rows={6} className="w-full rounded-md border border-silver bg-white px-4 py-3 text-sm outline-none focus:border-brand" />
                  <button type="submit" className="btn-primary w-full">
                    Send Message <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-light-bg py-12">
        <div className="container-page">
          <div className="overflow-hidden rounded-lg border border-silver shadow-card">
            <iframe
              title="National Business Quetta"
              src="https://www.google.com/maps?q=Quetta,Balochistan,Pakistan&output=embed"
              width="100%"
              height="400"
              loading="lazy"
              className="block"
            />
          </div>
        </div>
      </section>
    </>
  );
}
