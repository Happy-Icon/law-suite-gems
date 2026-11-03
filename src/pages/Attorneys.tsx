import { Link } from "react-router-dom";
import { ArrowRight, Mail, Phone } from "lucide-react";
import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import { attorneys } from "@/data/attorneys";
const cynthiaPhotoUrl = "/images/cynthia-wambua.jpg";

const Attorneys = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 navy-gradient opacity-95" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,hsl(39_46%_57%/0.06),transparent_60%)]" />
        <div className="relative container mx-auto px-6 lg:px-12 text-center z-10">
          <ScrollReveal>
            <span className="text-sm font-sans font-semibold uppercase tracking-widest text-gold mb-4 block">
              Our Team
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">
              Meet Our <span className="text-gold italic">Attorneys</span>
            </h1>
            <div className="w-16 h-[2px] gold-gradient mx-auto mb-6" />
            <p className="text-lg text-white/60 max-w-2xl mx-auto font-light leading-relaxed">
              [Insert overview — Describe your team's collective expertise, years of combined experience, and unwavering commitment to achieving exceptional results for every client]
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {attorneys.map((attorney, i) => (
              <ScrollReveal key={attorney.id} delay={i * 0.1}>
                <Link
                  to={`/attorneys/${attorney.id}`}
                  className="group block relative bg-card border border-border rounded-sm overflow-hidden hover:border-gold/30 hover:shadow-2xl transition-all duration-500"
                >
                  {/* Photo placeholder */}
                  <div className="aspect-[3/4] bg-muted relative overflow-hidden">
                    {attorney.id === "cynthia-wambua" ? (
                      <img src={cynthiaPhotoUrl} alt="Cynthia Wambua, Partner" className="absolute inset-0 w-full h-full object-cover object-top" />
                    ) : attorney.id === "ezra-nyariki" ? (
                      <img src="/images/ezra-nyariki.jpg" alt="Ezra Nyariki, Partner" className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: "53% top" }} />
                    ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/40">
                      <div className="text-center">
                        <span className="text-6xl font-logo font-bold text-gold/15">&</span>
                        <p className="text-xs mt-3">[Insert Photo]</p>
                      </div>
                    </div>
                    )}
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-foreground/85 dark:bg-background/90 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center p-8">
                      <div className="text-center text-background dark:text-foreground transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        <p className="text-sm leading-relaxed mb-5 line-clamp-4">{attorney.bio}</p>
                        <div className="w-8 h-[1px] gold-gradient mx-auto my-4" />
                        <div className="flex flex-wrap justify-center gap-2 mb-5">
                          {attorney.specializations.slice(0, 3).map((spec, j) => (
                            <span
                              key={j}
                              className="text-[10px] uppercase tracking-wider px-2.5 py-1 border border-gold/40 text-gold rounded-sm"
                            >
                              {spec}
                            </span>
                          ))}
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-gold text-xs font-semibold uppercase tracking-wider">
                          View Full Profile <ArrowRight className="h-3 w-3" />
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-lg font-serif font-semibold group-hover:text-gold transition-colors duration-300">
                      {attorney.name}
                    </h3>
                    <p className="text-sm text-gold mt-1">{attorney.title}</p>
                    <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border">
                      <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Mail className="h-3 w-3" /> Contact
                      </span>
                      <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Phone className="h-3 w-3" /> Call
                      </span>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-32 bg-secondary">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <ScrollReveal>
            <span className="text-7xl font-logo font-bold text-gold/15 block mb-4">&</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
              Work With <span className="text-gold italic">Our Team</span>
            </h2>
            <div className="w-16 h-[2px] gold-gradient mx-auto mb-8" />
            <p className="text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed">
              [Insert CTA — Encourage potential clients to schedule a consultation with one of your experienced attorneys]
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-10 py-4 gold-gradient text-primary font-semibold text-sm uppercase tracking-wider rounded-sm hover:opacity-90 transition-opacity"
            >
              Schedule a Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default Attorneys;
