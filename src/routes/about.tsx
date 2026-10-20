import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, HeartHandshake, Leaf } from "lucide-react";
import { images } from "@/lib/data";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Actour GO" },
      { name: "description", content: "Meet Actour GO, a London travel company crafting unforgettable journeys since 2012." },
      { property: "og:title", content: "About Us — Actour GO" },
      { property: "og:description", content: "London travel specialists crafting unforgettable journeys." },
    ],
  }),
  component: () => (
    <>
      <PageHero title="About Actour GO" subtitle="Travel specialists based in London since 2012." image={images.alps} />
      <section className="container-x py-20 grid gap-12 lg:grid-cols-2 items-center">
        <img src={images.kyoto} alt="Kyoto" loading="lazy" className="rounded-2xl shadow-brand" />
        <div>
          <p className="eyebrow">Our Story</p>
          <h2 className="section-title">We turn travel dreams into real journeys</h2>
          <p className="mt-5 text-muted-foreground">Founded by a small team of explorers in Southwark, Actour GO has helped thousands of travellers discover the world. Every itinerary is tailored by a specialist who has been there.</p>
          <Link to="/contact" className="btn-brand mt-8">Talk to a specialist</Link>
        </div>
      </section>
      <section className="bg-muted/50 py-20">
        <div className="container-x grid gap-6 md:grid-cols-3">
          {[
            { I: ShieldCheck, t: "ATOL Protected", d: "Your holiday is financially protected from booking to return." },
            { I: HeartHandshake, t: "Personal Service", d: "One dedicated specialist from first idea to final day." },
            { I: Leaf, t: "Responsible Travel", d: "We partner with local guides and eco-conscious stays." },
          ].map(({ I, t, d }) => (
            <div key={t} className="rounded-2xl bg-card border p-8">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-gradient-brand text-primary-foreground"><I /></span>
              <h3 className="mt-5 font-display text-xl font-bold">{t}</h3>
              <p className="mt-2 text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  ),
});
