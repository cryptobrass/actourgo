import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { company, posts } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-gradient-deep text-primary-foreground">
      <div className="container-x grid gap-10 py-16 md:grid-cols-4">
        <div>
          <h3 className="font-display text-2xl font-bold">Actour GO</h3>
          <p className="mt-4 text-primary-foreground/75 text-sm">Handcrafted journeys to the world's most spectacular places, planned by travel specialists in London.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Explore</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/80">
            <li><Link to="/tours" className="hover:underline">Tours</Link></li>
            <li><Link to="/destinations" className="hover:underline">Destinations</Link></li>
            <li><Link to="/blog" className="hover:underline">Blog</Link></li>
            <li><Link to="/about" className="hover:underline">About Us</Link></li>
            <li><Link to="/contact" className="hover:underline">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Latest Posts</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/80">
            {posts.slice(0, 4).map((p) => (
              <li key={p.slug}><Link to="/blog/$slug" params={{ slug: p.slug }} className="hover:underline">{p.title}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-primary-foreground/80">
            <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 mt-0.5" />{company.address}</li>
            <li className="flex gap-2"><Phone className="h-4 w-4" />{company.phone}</li>
            <li className="flex gap-2"><Mail className="h-4 w-4" />{company.email}</li>
            <li className="flex gap-2"><Clock className="h-4 w-4" />{company.hours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15 py-5 text-center text-sm text-primary-foreground/70">
        © {new Date().getFullYear()} Actour GO Ltd. All rights reserved.
      </div>
    </footer>
  );
}
