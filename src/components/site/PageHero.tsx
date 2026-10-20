import { images } from "@/lib/data";

export function PageHero({ title, subtitle, image = images.hero }: { title: string; subtitle?: string; image?: string }) {
  return (
    <section className="relative h-72 md:h-96 flex items-center overflow-hidden">
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-overlay" />
      <div className="container-x relative text-primary-foreground">
        <h1 className="font-display text-4xl md:text-6xl font-bold">{title}</h1>
        {subtitle && <p className="mt-3 max-w-xl text-primary-foreground/85">{subtitle}</p>}
      </div>
    </section>
  );
}
