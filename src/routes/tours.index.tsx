import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { tours } from "@/lib/data";
import { PageHero } from "@/components/site/PageHero";
import { TourCard } from "@/components/site/TourCard";

export const Route = createFileRoute("/tours/")({
  head: () => ({
    meta: [
      { title: "Tours — Actour GO" },
      { name: "description", content: "Browse handpicked Actour GO tours across Japan, Europe, the Maldives and beyond." },
      { property: "og:title", content: "Tours — Actour GO" },
      { property: "og:description", content: "Handpicked tours across the world." },
    ],
  }),
  component: Tours,
});

function Tours() {
  const countries = ["All", ...Array.from(new Set(tours.map((t) => t.country)))];
  const [c, setC] = useState("All");
  const list = c === "All" ? tours : tours.filter((t) => t.country === c);
  return (
    <>
      <PageHero title="Our Tours" subtitle="Handpicked journeys for every kind of traveller." />
      <section className="container-x py-16">
        <div className="flex flex-wrap gap-2 justify-center">
          {countries.map((x) => (
            <button key={x} onClick={() => setC(x)} className={`rounded-full px-5 py-2 text-sm font-medium border ${c === x ? "bg-gradient-brand text-primary-foreground border-transparent" : "hover:bg-accent"}`}>{x}</button>
          ))}
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{list.map((t) => <TourCard key={t.slug} t={t} />)}</div>
      </section>
    </>
  );
}
