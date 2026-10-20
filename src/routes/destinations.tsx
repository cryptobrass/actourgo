import { createFileRoute, Link } from "@tanstack/react-router";
import { destinations } from "@/lib/data";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/destinations")({
  head: () => ({
    meta: [
      { title: "Destinations — Actour GO" },
      { name: "description", content: "Explore Actour GO destinations from the Maldives to Kyoto, Paris and the Swiss Alps." },
      { property: "og:title", content: "Destinations — Actour GO" },
      { property: "og:description", content: "Explore our favourite destinations worldwide." },
    ],
  }),
  component: () => (
    <>
      <PageHero title="Destinations" subtitle="Where will your next story begin?" />
      <section className="container-x py-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {destinations.map((d) => (
          <Link key={d.name} to="/tours" className="group relative h-80 overflow-hidden rounded-2xl">
            <img src={d.image} alt={d.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
            <div className="absolute bottom-0 p-6 text-primary-foreground">
              <h3 className="font-display text-3xl font-bold">{d.name}</h3>
              <p className="opacity-85">{d.tours} tours available</p>
            </div>
          </Link>
        ))}
      </section>
    </>
  ),
});
