import { createFileRoute, Link } from "@tanstack/react-router";
import { posts } from "@/lib/data";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Blog — Actour GO" },
      { name: "description", content: "Travel stories, guides and holiday tips from the Actour GO team." },
      { property: "og:title", content: "Blog — Actour GO" },
      { property: "og:description", content: "Travel stories, guides and tips." },
    ],
  }),
  component: () => (
    <>
      <PageHero title="Travel Blog" subtitle="Stories, guides and tips from our specialists." />
      <section className="container-x py-16 grid gap-8 md:grid-cols-2">
        {posts.map((p) => (
          <article key={p.slug} className="group rounded-2xl border bg-card overflow-hidden">
            <img src={p.image} alt={p.title} loading="lazy" className="h-64 w-full object-cover" />
            <div className="p-6">
              <p className="text-sm text-muted-foreground">{p.date}</p>
              <h2 className="mt-2 font-display text-2xl font-bold">{p.title}</h2>
              <p className="mt-3 text-muted-foreground">{p.excerpt}</p>
              <Link to="/blog/$slug" params={{ slug: p.slug }} className="btn-brand mt-5">Read More</Link>
            </div>
          </article>
        ))}
      </section>
    </>
  ),
});
