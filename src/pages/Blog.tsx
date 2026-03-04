import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import { ArrowRight, Calendar, Clock } from "lucide-react";

const categories = ["All", "Corporate Law", "Litigation", "Legal Updates", "Case Studies"];

const posts = [
  {
    title: "[Insert Blog Post Title 1]",
    excerpt: "[Insert Excerpt — A brief summary of this blog post's content and key takeaways for readers]",
    category: "Corporate Law",
    date: "[Insert Date]",
    readTime: "[X] min read",
  },
  {
    title: "[Insert Blog Post Title 2]",
    excerpt: "[Insert Excerpt]",
    category: "Litigation",
    date: "[Insert Date]",
    readTime: "[X] min read",
  },
  {
    title: "[Insert Blog Post Title 3]",
    excerpt: "[Insert Excerpt]",
    category: "Legal Updates",
    date: "[Insert Date]",
    readTime: "[X] min read",
  },
  {
    title: "[Insert Blog Post Title 4]",
    excerpt: "[Insert Excerpt]",
    category: "Case Studies",
    date: "[Insert Date]",
    readTime: "[X] min read",
  },
  {
    title: "[Insert Blog Post Title 5]",
    excerpt: "[Insert Excerpt]",
    category: "Corporate Law",
    date: "[Insert Date]",
    readTime: "[X] min read",
  },
  {
    title: "[Insert Blog Post Title 6]",
    excerpt: "[Insert Excerpt]",
    category: "Litigation",
    date: "[Insert Date]",
    readTime: "[X] min read",
  },
];

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All" ? posts : posts.filter((p) => p.category === activeCategory);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 navy-gradient opacity-95" />
        <div className="relative container mx-auto px-6 lg:px-12 text-center z-10">
          <ScrollReveal>
            <span className="text-sm font-sans font-semibold uppercase tracking-widest text-gold mb-4 block">
              Insights & Updates
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">
              Our <span className="text-gold italic">Blog</span>
            </h1>
            <div className="w-16 h-[2px] gold-gradient mx-auto mb-6" />
            <p className="text-lg text-white/60 max-w-2xl mx-auto font-light">
              [Insert blog overview — Share insights, legal updates, and thought leadership from your firm]
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Filter & Posts */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-6 lg:px-12">
          {/* Category filter */}
          <ScrollReveal>
            <div className="flex flex-wrap gap-3 justify-center mb-16">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 text-sm font-medium rounded-sm transition-all duration-300 ${
                    activeCategory === cat
                      ? "bg-gold text-navy"
                      : "bg-secondary text-muted-foreground hover:bg-gold/10 hover:text-gold"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Posts grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((post, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <article className="group bg-card border border-border rounded-sm overflow-hidden hover:border-gold/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-500">
                  {/* Image placeholder */}
                  <div className="aspect-[16/10] bg-muted relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/40">
                      <div className="text-center">
                        <span className="text-4xl font-serif font-bold text-gold/15">&</span>
                        <p className="text-xs mt-2">[Insert Image]</p>
                      </div>
                    </div>
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-gold text-navy rounded-sm">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" /> {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {post.readTime}
                      </span>
                    </div>
                    <h3 className="text-lg font-serif font-semibold mb-3 group-hover:text-gold transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">{post.excerpt}</p>
                    <span className="inline-flex items-center gap-2 text-gold text-sm font-medium group-hover:gap-3 transition-all">
                      Read More <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Blog;
