import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Users, Map, Globe, Headphones, ChevronLeft, ChevronRight } from "lucide-react";
import { images, tours, posts } from "@/lib/data";
import { TourCard } from "@/components/site/TourCard";
import { toast } from "sonner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Actour GO — Travel and Explore the World" },
      { name: "description", content: "Actour GO crafts spectacular tours, honeymoon packages and holidays from our London office." },
      { property: "og:title", content: "Actour GO — Travel and Explore the World" },
      { property: "og:description", content: "Spectacular tours, honeymoon packages and holidays planned in London." },
    ],
  }),
  component: Index,
});

const slides = [
  { title: "Travel and Explore", img: images.hero },
  { title: "Spectacular Deals", img: images.kyoto },
  { title: "Easy, Fast, Simple", img: images.alps },
];

const honeymoon = [
  { name: "Maldives", img: images.hero },
  { name: "Kyoto", img: images.kyoto },
  { name: "Moscow", img: images.paris },
  { name: "Reykjavik", img: images.alps },
];

const stats = [
  { icon: Users, n: 12500, label: "Happy Customers" },
  { icon: Map, n: 320, label: "Available Tours" },
  { icon: Globe, n: 85, label: "Destinations" },
  { icon: Headphones, n: 24, label: "Support Hours" },
];

const favourites = [
  { name: "Tropical Beach", img: images.hero, slug: "tropical-lagoon" },
  { name: "Alpes Moonlight", img: images.alps, slug: "alpine-moonlight" },
  { name: "Kyoto Autumn", img: images.kyoto, slug: "kyoto-autumn-trails" },
  { name: "Paris Stroll", img: images.paris, slug: "paris-stroll" },
];

function Counter({ to }: { to: number }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let f = 0;
    const id = setInterval(() => { f++; setV(Math.round((to * f) / 60)); if (f >= 60) clearInterval(id); }, 25);
    return () => clearInterval(id);
  }, [to]);
  return <>{v.toLocaleString()}</>;
}

function Index() {
  const [i, setI] = useState(0);
  useEffect(() => { const id = setInterval(() => setI((x) => (x + 1) % slides.length), 6000); return () => clearInterval(id); }, []);

  return (
    <>
      <section className="relative h-[85vh] min-h-[520px] overflow-hidden">
        {slides.map((s, k) => (
          <img key={k} src={s.img} alt="" className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${k === i ? "opacity-100" : "opacity-0"}`} />
        ))}
        <div className="absolute inset-0 bg-gradient-overlay" />
        <div className="container-x relative flex h-full flex-col justify-center text-primary-foreground">
          <p className="uppercase tracking-[0.3em] text-sm text-primary-glow">Actour GO</p>
          <h1 key={i} className="mt-4 font-display text-5xl md:text-7xl font-bold max-w-3xl animate-in fade-in slide-in-from-bottom-4 duration-700">{slides[i]?.title}</h1>
          <p className="mt-6 max-w-xl text-primary-foreground/85">Discover handpicked journeys, exclusive offers and unforgettable experiences — all planned by our travel specialists.</p>
          <div className="mt-8 flex gap-4">
            <Link to="/tours" className="btn-brand">View Promotions</Link>
            <Link to="/contact" className="btn-ghost">Live Chat</Link>
          </div>
        </div>
        <button onClick={() => setI((i - 1 + slides.length) % slides.length)} className="slider-btn left-4" aria-label="Previous"><ChevronLeft /></button>
        <button onClick={() => setI((i + 1) % slides.length)} className="slider-btn right-4" aria-label="Next"><ChevronRight /></button>
      </section>

      <section className="container-x py-24">
        <div className="text-center max-w-2xl mx-auto">
          <p className="eyebrow">Spread The Love</p>
          <h2 className="section-title">Honeymoon Packages For All Your Needs</h2>
          <p className="mt-4 text-muted-foreground">Romantic escapes designed around you — from private island villas to snowy northern-light cabins.</p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {honeymoon.map((h) => (
            <div key={h.name} className="group relative h-96 overflow-hidden rounded-2xl">
              <img src={h.img} alt={h.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
              <div className="absolute bottom-0 p-6 text-primary-foreground">
                <h3 className="font-display text-2xl font-bold">{h.name}</h3>
                <p className="mt-2 text-sm opacity-85">Unforgettable moments for two, curated by our specialists.</p>
                <Link to="/destinations" className="mt-4 inline-block font-semibold text-primary-glow hover:underline">Visit →</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gradient-deep text-primary-foreground py-20">
        <div className="container-x grid gap-10 sm:grid-cols-2 lg:grid-cols-4 text-center">
          {stats.map(({ icon: I, n, label }) => (
            <div key={label}>
              <I className="mx-auto h-12 w-12 text-primary-glow" />
              <p className="mt-4 font-display text-5xl font-bold"><Counter to={n} />+</p>
              <p className="mt-2 opacity-80">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x py-24">
        <div className="text-center">
          <p className="eyebrow">Where Will You Go</p>
          <h2 className="section-title">Favourite Holiday</h2>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {favourites.map((f) => (
            <Link key={f.name} to="/tours/$slug" params={{ slug: f.slug }} className="group rounded-2xl border bg-card overflow-hidden">
              <img src={f.img} alt={f.name} loading="lazy" className="h-56 w-full object-cover group-hover:opacity-90" />
              <div className="p-5">
                <h4 className="font-display text-xl font-bold group-hover:text-primary">{f.name}</h4>
                <p className="mt-2 text-sm text-muted-foreground">Sun, scenery and stories you'll tell for years.</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-muted/50 py-24">
        <div className="container-x grid gap-10 lg:grid-cols-2 items-center">
          <div className="rounded-2xl bg-card p-8 shadow-brand border">
            <h3 className="font-display text-3xl font-bold">Next destination</h3>
            <p className="text-muted-foreground mt-1">Choose your dream vacation!</p>
            <form className="mt-6 grid gap-4" onSubmit={(e) => { e.preventDefault(); (e.target as HTMLFormElement).reset(); toast.success("Thanks! We'll be in touch shortly."); }}>
              <input required placeholder="Your name" className="field" />
              <input required type="email" placeholder="Email address" className="field" />
              <select required className="field" defaultValue="">
                <option value="" disabled>Select destination</option>
                {tours.map((t) => <option key={t.slug}>{t.title}</option>)}
              </select>
              <textarea placeholder="Message" rows={3} className="field" />
              <button className="btn-brand justify-center">Send Message</button>
            </form>
          </div>
          <div className="aspect-video overflow-hidden rounded-2xl shadow-brand">
            <iframe className="h-full w-full" src="https://www.youtube.com/embed/Y7IoPLxJP1Y" title="Travel video" allowFullScreen />
          </div>
        </div>
      </section>

      <section className="container-x py-24">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div><p className="eyebrow">Popular Tours</p><h2 className="section-title">Book Your Next Adventure</h2></div>
          <Link to="/tours" className="btn-brand">All Tours</Link>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{tours.slice(0, 6).map((t) => <TourCard key={t.slug} t={t} />)}</div>
      </section>

      <section className="bg-muted/50 py-24">
        <div className="container-x">
          <div className="text-center"><p className="eyebrow">From The Blog</p><h2 className="section-title">Travel Stories & Tips</h2></div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {posts.map((p) => (
              <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }} className="group rounded-2xl bg-card border overflow-hidden">
                <img src={p.image} alt={p.title} loading="lazy" className="h-44 w-full object-cover" />
                <div className="p-5"><p className="text-xs text-muted-foreground">{p.date}</p><h3 className="mt-1 font-semibold group-hover:text-primary">{p.title}</h3></div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
