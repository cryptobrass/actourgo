import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { Check, Clock, MapPin, Star } from "lucide-react";
import { toast } from "sonner";
import { tours } from "@/lib/data";
import { PageHero } from "@/components/site/PageHero";
import { TourCard } from "@/components/site/TourCard";

export const Route = createFileRoute("/tours/$slug")({
  loader: ({ params }) => {
    const tour = tours.find((t) => t.slug === params.slug);
    if (!tour) throw notFound();
    return { tour };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.tour.title} — Actour GO` },
          { name: "description", content: loaderData.tour.summary },
          { property: "og:title", content: `${loaderData.tour.title} — Actour GO` },
          { property: "og:description", content: loaderData.tour.summary },
        ]
      : [{ title: "Tour not found — Actour GO" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <div className="container-x py-24 text-center"><h1 className="section-title">Tour not found</h1><Link to="/tours" className="btn-brand mt-6">Back to tours</Link></div>
  ),
  component: TourPage,
});

function TourPage() {
  const { tour } = Route.useLoaderData();
  return (
    <>
      <PageHero title={tour.title} subtitle={tour.summary} image={tour.image} />
      <section className="container-x py-16 grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="flex flex-wrap gap-6 text-muted-foreground">
            <span className="flex items-center gap-2"><MapPin className="h-5 w-5 text-primary" />{tour.country}</span>
            <span className="flex items-center gap-2"><Clock className="h-5 w-5 text-primary" />{tour.days} days</span>
            <span className="flex items-center gap-2"><Star className="h-5 w-5 text-primary fill-current" />{tour.rating} / 5</span>
          </div>
          <h2 className="mt-8 font-display text-3xl font-bold">Overview</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">{tour.summary} Our specialists handle every detail — flights from the UK, hand-picked hotels, local guides and private transfers — so you can relax and soak it all in.</p>
          <h3 className="mt-8 font-display text-2xl font-bold">Highlights</h3>
          <ul className="mt-4 grid sm:grid-cols-2 gap-3">
            {tour.highlights.map((h) => <li key={h} className="flex gap-2"><Check className="h-5 w-5 text-primary" />{h}</li>)}
          </ul>
          <img src={tour.image} alt={tour.title} className="mt-10 rounded-2xl w-full" />
        </div>
        <aside className="rounded-2xl border bg-card p-6 h-fit shadow-brand sticky top-32">
          <p className="text-muted-foreground">From</p>
          <p className="font-display text-4xl font-bold text-gradient">£{tour.price}</p>
          <p className="text-sm text-muted-foreground">per person</p>
          <form className="mt-6 grid gap-3" onSubmit={(e) => { e.preventDefault(); toast.success("Booking request sent! We'll confirm within 24 hours."); (e.target as HTMLFormElement).reset(); }}>
            <input required placeholder="Full name" className="field" />
            <input required type="email" placeholder="Email" className="field" />
            <input required type="date" className="field" />
            <input required type="number" min={1} defaultValue={2} className="field" />
            <button className="btn-brand justify-center">Book Now</button>
          </form>
        </aside>
      </section>
      <section className="container-x pb-20">
        <h2 className="section-title">You may also like</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">{tours.filter((t) => t.slug !== tour.slug).slice(0, 3).map((t) => <TourCard key={t.slug} t={t} />)}</div>
      </section>
    </>
  );
}
