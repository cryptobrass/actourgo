import { Link } from "@tanstack/react-router";
import { Clock, MapPin, Star } from "lucide-react";
import type { Tour } from "@/lib/data";

export function TourCard({ t }: { t: Tour }) {
  return (
    <Link to="/tours/$slug" params={{ slug: t.slug }} className="group overflow-hidden rounded-2xl border bg-card shadow-sm hover:shadow-brand transition-shadow">
      <div className="relative h-56 overflow-hidden">
        <img src={t.image} alt={t.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
        <span className="absolute left-4 top-4 rounded-full bg-gradient-brand px-3 py-1 text-sm font-semibold text-primary-foreground">from £{t.price}</span>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span className="flex items-center gap-1"><MapPin className="h-4 w-4" />{t.country}</span>
          <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-current text-primary" />{t.rating}</span>
        </div>
        <h3 className="mt-2 font-display text-xl font-bold group-hover:text-primary">{t.title}</h3>
        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{t.summary}</p>
        <p className="mt-4 flex items-center gap-1 text-sm font-medium"><Clock className="h-4 w-4" />{t.days} days</p>
      </div>
    </Link>
  );
}
