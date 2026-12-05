import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { fetchPostBySlug } from "@/lib/public-cms";

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
    const post = await fetchPostBySlug(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.post.title ?? "Legal Insight"} — C & E Law LLP Advocates` },
      { name: "description", content: loaderData?.post.excerpt ?? "" },
    ],
  }),
  component: BlogPostPage,
});

function renderSimpleMarkdown(md: string) {
  return md.split(/\n{2,}/).map((block, idx) => {
    const trimmed = block.trim();
    if (trimmed.startsWith("## ")) {
      return (
        <h2 key={idx} className="mt-8 font-serif text-2xl font-semibold text-[#0f1b2d]">
          {trimmed.slice(3)}
        </h2>
      );
    }
    if (trimmed.startsWith("### ")) {
      return (
        <h3 key={idx} className="mt-6 font-serif text-xl font-semibold text-[#0f1b2d]">
          {trimmed.slice(4)}
        </h3>
      );
    }
    return (
      <p key={idx} className="mt-4 text-base leading-relaxed text-slate-700">
        {trimmed.split(/\*\*(.+?)\*\*/g).map((part, i) =>
          i % 2 === 1 ? <strong key={i}>{part}</strong> : part,
        )}
      </p>
    );
  });
}

function BlogPostPage() {
  const { post } = Route.useLoaderData();

  return (
    <article className="py-16">
      <div className="mx-auto max-w-3xl px-6">
        <Link to="/blog" className="mb-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-600 hover:text-[#0f1b2d]">
          <ArrowLeft className="h-4 w-4" /> All Insights
        </Link>

        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b18b3c]">{post.category}</p>
        <h1 className="mt-2 font-serif text-3xl font-bold leading-tight text-[#0f1b2d] sm:text-4xl">{post.title}</h1>
        <p className="mt-3 text-xs text-slate-500">
          By {post.author_name ?? "C & E Law LLP Advocates"}
          {post.published_at &&
            ` · ${new Date(post.published_at).toLocaleDateString("en-KE", {
              day: "2-digit",
              month: "long",
              year: "numeric",
            })}`}
        </p>

        {post.cover_image_path && (
          <img src={post.cover_image_path} alt={post.title} className="mt-8 h-72 w-full rounded-sm object-cover" />
        )}

        <div className="mt-8 border-t border-slate-200 pt-6">{renderSimpleMarkdown(post.content_md)}</div>

        <div className="mt-12 rounded-sm border border-slate-200 bg-white p-6">
          <p className="font-serif text-lg font-semibold text-[#0f1b2d]">Have a question about this topic?</p>
          <p className="mt-1 text-sm text-slate-600">
            This article is general legal information and does not constitute formal legal advice. Speak with an advocate
            for guidance tailored to your matter.
          </p>
          <Link
            to="/contact"
            className="gold-gradient mt-4 inline-block rounded-sm px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0f1b2d]"
          >
            Book a Consultation
          </Link>
        </div>
      </div>
    </article>
  );
}
