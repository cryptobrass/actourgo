import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { toast } from "sonner";
import { company, images } from "@/lib/data";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Actour GO" },
      { name: "description", content: "Contact Actour GO in Southwark, London to plan and book your next holiday." },
      { property: "og:title", content: "Contact — Actour GO" },
      { property: "og:description", content: "Plan and book your next holiday with us." },
    ],
  }),
  component: () => (
    <>
      <PageHero title="Contact Us" subtitle="We'd love to help plan your next adventure." image={images.paris} />
      <section className="container-x py-16 grid gap-10 lg:grid-cols-2">
        <div className="space-y-5">
          {[
            { I: MapPin, t: "Visit us", d: company.address },
            { I: Phone, t: "Call us", d: company.phone },
            { I: Mail, t: "Email us", d: company.email },
            { I: Clock, t: "Opening hours", d: company.hours },
          ].map(({ I, t, d }) => (
            <div key={t} className="flex gap-4 rounded-2xl border bg-card p-5">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-brand text-primary-foreground"><I className="h-5 w-5" /></span>
              <div><p className="font-semibold">{t}</p><p className="text-muted-foreground">{d}</p></div>
            </div>
          ))}
          <iframe title="Map" className="h-64 w-full rounded-2xl border" src="https://www.openstreetmap.org/export/embed.html?bbox=-0.105%2C51.495%2C-0.08%2C51.507&layer=mapnik" />
        </div>
        <form className="rounded-2xl border bg-card p-8 shadow-brand grid gap-4 h-fit" onSubmit={(e) => { e.preventDefault(); toast.success("Message sent! We'll reply within one working day."); (e.target as HTMLFormElement).reset(); }}>
          <h2 className="font-display text-3xl font-bold">Send a message</h2>
          <input required placeholder="Your name" className="field" />
          <input required type="email" placeholder="Email address" className="field" />
          <input placeholder="Phone (optional)" className="field" />
          <textarea required rows={5} placeholder="Tell us about your dream trip" className="field" />
          <button className="btn-brand justify-center">Send Message</button>
        </form>
      </section>
    </>
  ),
});
