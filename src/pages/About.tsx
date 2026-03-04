import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import { Target, Eye, Heart, Award } from "lucide-react";

const values = [
  { icon: Target, title: "Precision", desc: "[Insert value description — How your firm approaches every case with meticulous attention to detail]" },
  { icon: Eye, title: "Transparency", desc: "[Insert value description — Your commitment to honest, open communication with clients]" },
  { icon: Heart, title: "Dedication", desc: "[Insert value description — How your team goes above and beyond for every client]" },
  { icon: Award, title: "Excellence", desc: "[Insert value description — Your pursuit of the highest standards in legal practice]" },
];

const milestones = [
  { year: "[Year]", title: "[Insert Milestone Title]", desc: "[Insert milestone description]" },
  { year: "[Year]", title: "[Insert Milestone Title]", desc: "[Insert milestone description]" },
  { year: "[Year]", title: "[Insert Milestone Title]", desc: "[Insert milestone description]" },
  { year: "[Year]", title: "[Insert Milestone Title]", desc: "[Insert milestone description]" },
];

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 navy-gradient opacity-95" />
        <div className="relative container mx-auto px-6 lg:px-12 text-center z-10">
          <ScrollReveal>
            <span className="text-sm font-sans font-semibold uppercase tracking-widest text-gold mb-4 block">
              Our Story
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">
              About <span className="text-gold italic">C & E</span>
            </h1>
            <div className="w-16 h-[2px] gold-gradient mx-auto mb-6" />
            <p className="text-lg text-white/60 max-w-2xl mx-auto font-light">
              [Insert firm tagline or brief introduction about your legacy and mission]
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Firm Story */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="left">
              <div className="relative">
                <div className="aspect-[4/5] bg-muted rounded-sm overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-muted-foreground/40">
                      <span className="text-6xl font-serif font-bold text-gold/20">&</span>
                      <p className="text-sm mt-4">[Insert Firm Photo]</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 border-2 border-gold/30 rounded-sm" />
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div>
                <span className="text-sm font-sans font-semibold uppercase tracking-widest text-gold mb-4 block">
                  Our History
                </span>
                <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
                  Built on a Foundation of<br />
                  <span className="text-gold italic">Trust & Results</span>
                </h2>
                <div className="w-16 h-[2px] gold-gradient mb-8" />
                <p className="text-muted-foreground leading-relaxed mb-6">
                  [Insert Firm History — Describe how the firm was founded, by whom, and the vision behind it. Share the journey from inception to becoming a respected name in law.]
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  [Insert Additional History — Describe key turning points, notable cases, or growth milestones that shaped the firm into what it is today.]
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  [Insert Present Day — Describe the firm's current scope, number of attorneys, offices, and areas of focus.]
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 lg:py-32 bg-secondary">
        <div className="container mx-auto px-6 lg:px-12">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-sm font-sans font-semibold uppercase tracking-widest text-gold mb-4 block">
                What Drives Us
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-4">
                Our Core Values
              </h2>
              <div className="w-16 h-[2px] gold-gradient mx-auto" />
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="group bg-card p-8 rounded-sm border border-border text-center hover:border-gold/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-500">
                  <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-gold/20 transition-colors">
                    <v.icon className="h-6 w-6 text-gold" />
                  </div>
                  <h3 className="text-lg font-serif font-semibold mb-3">{v.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-6 lg:px-12">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-sm font-sans font-semibold uppercase tracking-widest text-gold mb-4 block">
                Key Moments
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-4">
                Our Journey
              </h2>
              <div className="w-16 h-[2px] gold-gradient mx-auto" />
            </div>
          </ScrollReveal>

          <div className="max-w-3xl mx-auto">
            {milestones.map((m, i) => (
              <ScrollReveal key={i} delay={i * 0.15}>
                <div className="flex gap-8 mb-12 last:mb-0">
                  <div className="flex flex-col items-center">
                    <div className="w-4 h-4 rounded-full bg-gold shrink-0" />
                    {i < milestones.length - 1 && (
                      <div className="w-[1px] flex-1 bg-border mt-2" />
                    )}
                  </div>
                  <div className="pb-12 last:pb-0">
                    <span className="text-sm font-semibold text-gold uppercase tracking-wider">{m.year}</span>
                    <h3 className="text-xl font-serif font-semibold mt-2 mb-2">{m.title}</h3>
                    <p className="text-muted-foreground leading-relaxed text-sm">{m.desc}</p>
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

export default About;
