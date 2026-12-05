import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { fetchPublishedPosts } from "@/lib/public-cms";

export const Route = createFileRoute("/blog/")({
  loader: async () => {
    const posts = await fetchPublishedPosts();
    return { posts };
  },
  head: () => ({
    meta: [
      { title: "Legal Insights & Updates — C & E Law LLP Advocates" },
      { name: "description", content: "Kenyan conveyancing, litigation, immigration, and regulatory insights from C & E Law LLP Advocates." },
    ],
  }),
  component: BlogIndexPage,
});

function BlogIndexPage() {
  const { posts } = Route.useLoaderData();
  const [category, setCategory] = useState("All");
  const categories = ["All", ...Array.from(new Set(posts.map((p) => p.category)))];
  const filtered = category === "All" ? posts : posts.filter((p) => p.category === category);

  return (
    <div>
      <section className="navy-gradient py-20 text-center text-white lg:py-28">
        <div className="mx-auto max-w-3xl px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c8a45c]">Publications</span>
          <h1 className="mt-3 font-serif text-4xl font-bold sm:text-5xl">
            Legal <span className="italic text-[#c8a45c]">Insights</span>
          </h1>
          <div className="gold-gradient mx-auto mt-5 h-[2px] w-16" />
          <p className="mt-5 text-sm leading-relaxed text-white/75 sm:text-base">
            Practical legal guides and Kenyan statutory updates authored by our advocates.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  category === cat
                    ? "bg-[#0f1b2d] text-[#c8a45c]"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-[#c8a45c]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((post) => (
              <article key={post.id} className="flex flex-col justify-between rounded-sm border border-slate-200 bg-white p-6 shadow-xs">
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-semibold uppercase tracking-wider text-[#b18b3c]">{post.category}</span>
                    {post.published_at && (
                      <span>
                        {new Date(post.published_at).toLocaleDateString("en-KE", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    )}
                  </div>
                  <h2 className="mt-3 font-serif text-xl font-semibold text-[#0f1b2d]">
                    <Link to="/blog/$slug" params={{ slug: post.slug }} className="hover:text-[#b18b3c]">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                  <span className="text-slate-500">{post.author_name ?? "C & E Editorial"}</span>
                  <Link
                    to="/blog/$slug"
                    params={{ slug: post.slug }}
                    className="inline-flex items-center gap-1 font-semibold uppercase tracking-wider text-[#0f1b2d] hover:text-[#b18b3c]"
                  >
                    Read Article <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
