import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Phone, Facebook, Instagram, Twitter, Youtube, Linkedin, Plane } from "lucide-react";
import { company } from "@/lib/data";

const nav = [
  { to: "/", label: "Home" },
  { to: "/tours", label: "Tours" },
  { to: "/destinations", label: "Destinations" },
  { to: "/blog", label: "Blog" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40">
      <div className="bg-gradient-brand text-primary-foreground text-sm">
        <div className="container-x flex items-center justify-between py-2">
          <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:opacity-80">
            <Phone className="h-4 w-4" /> {company.phone}
          </a>
          <div className="flex items-center gap-4">
            {[Facebook, Instagram, Twitter, Youtube, Linkedin].map((I, i) => (
              <a key={i} href="#" aria-label="Social link" className="hover:opacity-70"><I className="h-4 w-4" /></a>
            ))}
            <span className="hidden sm:inline border-l border-primary-foreground/30 pl-4">EN</span>
          </div>
        </div>
      </div>
      <div className="bg-background/95 backdrop-blur border-b">
        <div className="container-x flex items-center justify-between py-4">
          <Link to="/" className="flex items-center gap-2 font-display text-2xl font-bold">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-brand text-primary-foreground"><Plane className="h-5 w-5" /></span>
            Actour <span className="text-gradient">GO</span>
          </Link>
          <nav className="hidden lg:flex items-center gap-8">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }} activeProps={{ className: "text-primary" }} className="font-medium hover:text-primary transition-colors">
                {n.label}
              </Link>
            ))}
          </nav>
          <Link to="/contact" className="btn-brand hidden lg:inline-flex">Book Now</Link>
          <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
        </div>
        {open && (
          <nav className="lg:hidden container-x pb-4 flex flex-col gap-3">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="font-medium py-1">{n.label}</Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
