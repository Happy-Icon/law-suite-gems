import { useParams, Link, Navigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Mail,
  Phone,
  Download,
  GraduationCap,
  Scale,
  Award,
  Briefcase,
} from "lucide-react";
import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import { attorneys } from "@/data/attorneys";
import { createAdvocateEmailLink } from "@/lib/email-config";
const cynthiaPhotoUrl = "/images/cynthia-wambua.jpg";

const AttorneyProfile = () => {
  const { id } = useParams<{ id: string }>();
  const attorney = attorneys.find((a) => a.id === id);

  if (!attorney) {
    return <Navigate to="/attorneys" replace />;
  }

  const currentIndex = attorneys.indexOf(attorney);
  const prevAttorney = currentIndex > 0 ? attorneys[currentIndex - 1] : null;
  const nextAttorney = currentIndex < attorneys.length - 1 ? attorneys[currentIndex + 1] : null;

  return (
    <Layout>
      {/* Hero */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 navy-gradient opacity-95" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(39_46%_57%/0.08),transparent_60%)]" />
        <div className="relative container mx-auto px-6 lg:px-12 z-10">
          <ScrollReveal>
            <Link
              to="/attorneys"
              className="inline-flex items-center gap-2 text-white/50 hover:text-gold text-sm font-sans uppercase tracking-wider mb-8 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Team
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Profile */}
      <section className="pb-24 lg:pb-32">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-3 gap-12 lg:gap-16 -mt-20 relative z-10">
            {/* Photo & Quick Info */}
            <div className="lg:col-span-1">
              <ScrollReveal>
                <div className="sticky top-32">
                  {/* Photo */}
                  <div className="aspect-[3/4] bg-muted rounded-sm overflow-hidden border border-border shadow-xl mb-8">
                    {attorney.id === "cynthia-wambua" ? (
                      <img src={cynthiaPhotoUrl} alt="Cynthia Wambua, Partner" className="w-full h-full object-cover object-top" />
                    ) : attorney.id === "ezra-nyariki" ? (
                      <img src="/images/ezra-nyariki.jpg" alt="Ezra Nyariki, Partner" className="w-full h-full object-cover" style={{ objectPosition: "53% top" }} />
                    ) : (
                    <div className="h-full flex items-center justify-center text-muted-foreground/40">
                      <div className="text-center">
                        <span className="text-7xl font-logo font-bold text-gold/15">&</span>
                        <p className="text-xs mt-3">[Insert Photo]</p>
                      </div>
                    </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-3">
                    {attorney.email.includes("@") ? (
                      <a
                        href={createAdvocateEmailLink(attorney.email)}
                        className="flex items-center justify-center gap-2 w-full px-6 py-3.5 gold-gradient text-primary font-semibold text-sm uppercase tracking-wider rounded-sm hover:opacity-90 transition-opacity"
                      >
                        <Mail className="h-4 w-4" />
                        Contact {attorney.name.split(" ")[0] === "[Attorney" ? "Attorney" : attorney.name.split(" ")[0]}
                      </a>
                    ) : (
                      <Link
                        to="/contact"
                        className="flex items-center justify-center gap-2 w-full px-6 py-3.5 gold-gradient text-primary font-semibold text-sm uppercase tracking-wider rounded-sm hover:opacity-90 transition-opacity"
                      >
                        <Mail className="h-4 w-4" />
                        Contact {attorney.name.split(" ")[0] === "[Attorney" ? "Attorney" : attorney.name.split(" ")[0]}
                      </Link>
                    )}
                    {attorney.phone ? (
                    <a
                      href={`tel:${attorney.phone.replace(/\s+/g, "")}`}
                      className="flex items-center justify-center gap-2 w-full px-6 py-3.5 border border-border text-foreground font-semibold text-sm uppercase tracking-wider rounded-sm hover:border-gold/30 hover:text-gold transition-all"
                    >
                      <Phone className="h-4 w-4" />
                      {attorney.phone}
                    </a>
                    ) : null}
                    <button className="flex items-center justify-center gap-2 w-full px-6 py-3.5 border border-border text-foreground font-semibold text-sm uppercase tracking-wider rounded-sm hover:border-gold/30 hover:text-gold transition-all">
                      <Download className="h-4 w-4" />
                      Download CV
                    </button>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Details */}
            <div className="lg:col-span-2">
              {/* Name & Title */}
              <ScrollReveal>
                <div className="mb-10">
                  <span className="text-sm font-sans font-semibold uppercase tracking-widest text-gold mb-3 block">
                    {attorney.title}
                  </span>
                  <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">
                    {attorney.name}
                  </h1>
                  <div className="w-16 h-[2px] gold-gradient mb-6" />
                  {attorney.email.includes("@") ? (
                    <a href={createAdvocateEmailLink(attorney.email)} className="text-sm text-muted-foreground hover:text-gold transition-colors">{attorney.email}</a>
                  ) : attorney.email ? <p className="text-sm text-muted-foreground">{attorney.email}</p> : null}
                </div>
              </ScrollReveal>

              {/* Bio */}
              <ScrollReveal delay={0.1}>
                <div className="mb-12">
                  <div className="flex items-center gap-3 mb-5">
                    <Briefcase className="h-5 w-5 text-gold" />
                    <h2 className="text-xl font-serif font-semibold">Biography</h2>
                  </div>
                  <div className="pl-8 border-l-2 border-gold/20">
                    <p className="text-muted-foreground leading-relaxed text-[15px] whitespace-pre-line">
                      {attorney.bio}
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              {/* Specializations */}
              <ScrollReveal delay={0.15}>
                <div className="mb-12">
                  <div className="flex items-center gap-3 mb-5">
                    <Scale className="h-5 w-5 text-gold" />
                    <h2 className="text-xl font-serif font-semibold">Areas of Specialization</h2>
                  </div>
                  <div className="flex flex-wrap gap-3 pl-8">
                    {attorney.specializations.map((spec, i) => (
                      <span
                        key={i}
                        className="px-4 py-2 bg-secondary border border-border text-sm font-medium rounded-sm hover:border-gold/30 transition-colors"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* Education */}
              <ScrollReveal delay={0.2}>
                <div className="mb-12">
                  <div className="flex items-center gap-3 mb-5">
                    <GraduationCap className="h-5 w-5 text-gold" />
                    <h2 className="text-xl font-serif font-semibold">Education</h2>
                  </div>
                  <div className="space-y-4 pl-8">
                    {attorney.education.map((edu, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-4 p-4 bg-secondary rounded-sm border border-border"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-gold mt-2 shrink-0" />
                        <div>
                          <p className="font-semibold text-sm">{edu.degree}</p>
                          <p className="text-sm text-muted-foreground">
                            {edu.year ? `${edu.institution} — ${edu.year}` : edu.institution}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* Bar Admissions */}
              <ScrollReveal delay={0.25}>
                <div className="mb-12">
                  <div className="flex items-center gap-3 mb-5">
                    <Award className="h-5 w-5 text-gold" />
                    <h2 className="text-xl font-serif font-semibold">Bar Admissions</h2>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3 pl-8">
                    {attorney.barAdmissions.map((bar, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 p-3 bg-secondary rounded-sm border border-border"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                        <span className="text-sm">{bar}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* Credentials */}
              {attorney.credentials && (
                <ScrollReveal delay={0.3}>
                  <div className="mb-12 p-6 bg-secondary rounded-sm border border-border">
                    <h3 className="text-sm font-sans font-semibold uppercase tracking-widest text-gold mb-3">
                      Awards & Recognition
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {attorney.credentials}
                    </p>
                  </div>
                </ScrollReveal>
              )}

              {/* Prev / Next Navigation */}
              <ScrollReveal delay={0.35}>
                <div className="flex items-center justify-between pt-8 border-t border-border">
                  {prevAttorney ? (
                    <Link
                      to={`/attorneys/${prevAttorney.id}`}
                      className="group flex items-center gap-3 text-sm hover:text-gold transition-colors"
                    >
                      <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Previous</p>
                        <p className="font-serif font-semibold">{prevAttorney.name}</p>
                      </div>
                    </Link>
                  ) : (
                    <div />
                  )}
                  {nextAttorney ? (
                    <Link
                      to={`/attorneys/${nextAttorney.id}`}
                      className="group flex items-center gap-3 text-sm text-right hover:text-gold transition-colors"
                    >
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Next</p>
                        <p className="font-serif font-semibold">{nextAttorney.name}</p>
                      </div>
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  ) : (
                    <div />
                  )}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AttorneyProfile;
