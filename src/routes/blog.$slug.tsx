import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { posts } from "@/lib/data";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = posts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.post.title} — Actour GO` },
          { name: "description", content: loaderData.post.excerpt },
          { property: "og:title", content: loaderData.post.title },
          { property: "og:description", content: loaderData.post.excerpt },
          { property: "og:type", content: "article" },
        ]
      : [{ title: "Unavailable — Actour GO" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <div className="container-x py-24 text-center"><h1 className="section-title">Post not found</h1><Link to="/blog" className="btn-brand mt-6">Back to blog</Link></div>
  ),
  component: PostPage,
});

function PostPage() {
  const { post } = Route.useLoaderData();
  return (
    <>
      <PageHero title={post.title} subtitle={post.date} image={post.image} />
      <article className="container-x max-w-3xl py-16 space-y-5 text-lg leading-relaxed">
        {post.body.map((b, i) => <p key={i}>{b}</p>)}
        <Link to="/blog" className="btn-brand">← All posts</Link>
      </article>
    </>
  );
}
