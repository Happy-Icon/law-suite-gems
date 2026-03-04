import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";

const attorneys = [
  {
    name: "[Attorney Name 1]",
    title: "[Insert Title / Partner]",
    bio: "[Insert Attorney Bio — Education, experience, specializations, notable cases]",
    credentials: "[Insert Credentials — Bar admissions, certifications, awards]",
  },
  {
    name: "[Attorney Name 2]",
    title: "[Insert Title / Associate]",
    bio: "[Insert Attorney Bio]",
    credentials: "[Insert Credentials]",
  },
  {
    name: "[Attorney Name 3]",
    title: "[Insert Title / Of Counsel]",
    bio: "[Insert Attorney Bio]",
    credentials: "[Insert Credentials]",
  },
  {
    name: "[Attorney Name 4]",
    title: "[Insert Title / Partner]",
    bio: "[Insert Attorney Bio]",
    credentials: "[Insert Credentials]",
  },
  {
    name: "[Attorney Name 5]",
    title: "[Insert Title / Associate]",
    bio: "[Insert Attorney Bio]",
    credentials: "[Insert Credentials]",
  },
  {
    name: "[Attorney Name 6]",
    title: "[Insert Title / Partner]",
    bio: "[Insert Attorney Bio]",
    credentials: "[Insert Credentials]",
  },
];

const Attorneys = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 navy-gradient opacity-95" />
        <div className="relative container mx-auto px-6 lg:px-12 text-center z-10">
          <ScrollReveal>
            <span className="text-sm font-sans font-semibold uppercase tracking-widest text-gold mb-4 block">
              Our Team
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">
              Meet Our <span className="text-gold italic">Attorneys</span>
            </h1>
            <div className="w-16 h-[2px] gold-gradient mx-auto mb-6" />
            <p className="text-lg text-white/60 max-w-2xl mx-auto font-light">
              [Insert overview — Describe your team's collective expertise and commitment to clients]
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {attorneys.map((attorney, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="group relative bg-card border border-border rounded-sm overflow-hidden hover:border-gold/30 hover:shadow-xl transition-all duration-500">
                  {/* Photo placeholder */}
                  <div className="aspect-[3/4] bg-muted relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/40">
                      <div className="text-center">
                        <span className="text-5xl font-serif font-bold text-gold/15">&</span>
                        <p className="text-xs mt-3">[Insert Photo]</p>
                      </div>
                    </div>
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-primary/90 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-8">
                      <div className="text-center text-primary-foreground">
                        <p className="text-sm leading-relaxed mb-4">{attorney.bio}</p>
                        <div className="w-8 h-[1px] gold-gradient mx-auto my-4" />
                        <p className="text-xs text-gold">{attorney.credentials}</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-lg font-serif font-semibold">{attorney.name}</h3>
                    <p className="text-sm text-gold mt-1">{attorney.title}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Attorneys;
