import { Link } from "react-router-dom";
import { Scale, Shield, Briefcase, Building2, Users, FileText, ArrowRight, Quote } from "lucide-react";
import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import { useState, useEffect, useRef } from "react";

const practiceAreas = [
  { icon: Scale, title: "Conveyancing", desc: "We provide comprehensive conveyancing services for the buying, selling, leasing, and transfer of property, ensuring that every transaction is legally sound, properly documented, and completed efficiently." },
  { icon: Shield, title: "Litigation", desc: "We represent and advise clients in disputes before courts and other relevant forums, providing strategic legal representation aimed at protecting their interests and achieving effective resolutions." },
  { icon: Briefcase, title: "Immigration", desc: "We offer legal guidance on immigration matters, including visas, work permits, residency, citizenship, and compliance with applicable immigration laws and regulations." },
  { icon: Building2, title: "Government Regulatory Compliance", desc: "We assist individuals and businesses in understanding and complying with applicable laws, regulations, licensing requirements, and government policies, helping clients minimize regulatory risks and remain compliant." },
  { icon: Users, title: "Family Law", desc: "We provide sensitive and practical legal assistance in family-related matters, including divorce, child custody, maintenance, succession-related family disputes, and other issues affecting families and relationships." },
  { icon: FileText, title: "Advisory", desc: "We provide tailored legal advice to individuals, businesses, and organizations, helping clients understand their legal rights and obligations, manage risks, make informed decisions, and achieve their objectives." },
];

const stats = [
  { value: 500, suffix: "+", label: "Cases Won" },
  { value: 25, suffix: "+", label: "Years Experience" },
  { value: 50, suffix: "+", label: "Attorneys" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
];

const testimonials = [
  {
    quote: "[Insert Testimonial 1 — Client feedback about your firm's excellent service and results]",
    name: "[Client Name]",
    title: "[Client Title / Case Type]",
  },
  {
    quote: "[Insert Testimonial 2 — Client feedback about professionalism and dedication]",
    name: "[Client Name]",
    title: "[Client Title / Case Type]",
  },
  {
    quote: "[Insert Testimonial 3 — Client feedback about trust and legal expertise]",
    name: "[Client Name]",
    title: "[Client Title / Case Type]",
  },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const step = target / (duration / 16);
          let current = 0;
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, 16);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="text-5xl lg:text-6xl font-serif font-bold text-gold">
      {count}
      {suffix}
    </div>
  );
}

const Index = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 navy-gradient opacity-95" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(39_46%_57%/0.08),transparent_60%)]" />
        
        <div className="relative container mx-auto px-6 lg:px-12 text-center z-10">
          <ScrollReveal>
            <div className="inline-block mb-8">
              <span className="text-8xl md:text-9xl lg:text-[10rem] font-logo font-bold text-gold/20 select-none">
                &
              </span>
            </div>
          </ScrollReveal>
          
          <ScrollReveal delay={0.2}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight mb-6">
              Built On Proven Results<br />
              and Trust,<br />
              <span className="text-gold italic">Driven by Excellence</span>
            </h1>
          </ScrollReveal>
          
          <ScrollReveal delay={0.3}>
            <div className="w-24 h-[2px] gold-gradient mx-auto mb-8" />
          </ScrollReveal>
          
          <ScrollReveal delay={0.4}>
            <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 font-sans font-light leading-relaxed">
              Built on proven results and trust, driven by excellence
            </p>
          </ScrollReveal>
          
          <ScrollReveal delay={0.5}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 gold-gradient text-navy font-semibold text-sm uppercase tracking-wider rounded-sm hover:opacity-90 transition-opacity"
              >
                Schedule a Consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-8 py-4 border border-white/40 text-white font-medium text-sm uppercase tracking-wider rounded-sm hover:bg-white/10 transition-colors"
              >
                Learn More
              </Link>
            </div>
          </ScrollReveal>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <div className="w-[1px] h-16 bg-gradient-to-b from-gold/60 to-transparent" />
        </div>
      </section>

      {/* Firm Overview */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="left">
              <div>
                <span className="text-sm font-sans font-semibold uppercase tracking-widest text-gold mb-4 block">
                  About the Firm
                </span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-6 leading-tight">
                  A Legacy of<br />
                  <span className="text-gold italic">Legal Excellence</span>
                </h2>
                <div className="w-16 h-[2px] gold-gradient mb-8" />
                <p className="text-muted-foreground leading-relaxed mb-6">
                  [Insert Firm Description Here — Describe your firm's history, mission, and what sets you apart from other law firms. Highlight your core values and commitment to clients.]
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  [Insert Additional Details — Mention notable achievements, areas of expertise, or your firm's philosophy on client relationships and legal practice.]
                </p>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-gold font-semibold text-sm uppercase tracking-wider hover:gap-3 transition-all"
                >
                  Discover Our Story
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </ScrollReveal>
            
            <ScrollReveal direction="right">
              <div className="relative">
                <div className="aspect-[4/5] bg-muted rounded-sm overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/40">
                    <div className="text-center">
                      <span className="text-6xl font-logo font-bold text-gold/20">&</span>
                      <p className="text-sm mt-4">[Insert Firm Image]</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-6 -left-6 w-32 h-32 border-2 border-gold/30 rounded-sm" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Practice Areas Preview */}
      <section className="py-24 lg:py-32 bg-secondary">
        <div className="container mx-auto px-6 lg:px-12">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-sm font-sans font-semibold uppercase tracking-widest text-gold mb-4 block">
                What We Do
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-4">
                Practice Areas
              </h2>
              <div className="w-16 h-[2px] gold-gradient mx-auto" />
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {practiceAreas.map((area, i) => (
              <ScrollReveal key={i} delay={i * 0.1} className="h-full">
                <div className="group h-full flex flex-col bg-card p-8 rounded-sm border border-border hover:border-gold/30 transition-all duration-500 hover:shadow-lg hover:-translate-y-1">
                  <area.icon className="h-8 w-8 text-gold mb-6 transition-transform duration-300 group-hover:scale-110" />
                  <h3 className="text-lg font-serif font-semibold mb-3">{area.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{area.desc}</p>
                  <div className="mt-6 flex items-center gap-2 text-gold text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Learn More <ArrowRight className="h-3 w-3" />
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={0.4}>
            <div className="text-center mt-12">
              <Link
                to="/practice-areas"
                className="inline-flex items-center gap-2 px-8 py-4 border border-gold text-gold font-semibold text-sm uppercase tracking-wider rounded-sm hover:bg-gold hover:text-navy transition-all duration-300"
              >
                View All Practice Areas
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 navy-gradient" />
        <div className="relative container mx-auto px-6 lg:px-12">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-sm font-sans font-semibold uppercase tracking-widest text-gold mb-4 block">
                Our Track Record
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white mb-4">
                Why Choose Us
              </h2>
              <div className="w-16 h-[2px] gold-gradient mx-auto" />
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {stats.map((stat, i) => (
              <ScrollReveal key={i} delay={i * 0.15}>
                <div className="text-center">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  <p className="text-white/50 text-sm uppercase tracking-widest mt-3 font-sans">
                    {stat.label}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-6 lg:px-12">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-sm font-sans font-semibold uppercase tracking-widest text-gold mb-4 block">
                Client Voices
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-4">
                Testimonials
              </h2>
              <div className="w-16 h-[2px] gold-gradient mx-auto" />
            </div>
          </ScrollReveal>

          <div className="max-w-3xl mx-auto text-center">
            <Quote className="h-10 w-10 text-gold/30 mx-auto mb-8" />
            <div className="min-h-[200px] flex flex-col items-center justify-center">
              <p className="text-lg md:text-xl font-serif italic text-foreground/80 leading-relaxed mb-8 transition-opacity duration-500">
                {testimonials[activeTestimonial].quote}
              </p>
              <div className="w-12 h-[1px] gold-gradient mx-auto mb-4" />
              <p className="font-semibold text-sm uppercase tracking-wider">
                {testimonials[activeTestimonial].name}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                {testimonials[activeTestimonial].title}
              </p>
            </div>

            <div className="flex justify-center gap-3 mt-8">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTestimonial(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === activeTestimonial ? "bg-gold w-8" : "bg-muted-foreground/30 hover:bg-gold/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 lg:py-32 bg-secondary">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <ScrollReveal>
            <span className="text-7xl font-logo font-bold text-gold/15 block mb-4">&</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-6">
              Ready to Discuss<br />
              <span className="text-gold italic">Your Case?</span>
            </h2>
            <div className="w-16 h-[2px] gold-gradient mx-auto mb-8" />
            <p className="text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed">
              [Insert CTA message — Encourage visitors to reach out for a confidential consultation with your experienced legal team]
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-10 py-4 gold-gradient text-navy font-semibold text-sm uppercase tracking-wider rounded-sm hover:opacity-90 transition-opacity"
            >
              Contact Us Today
              <ArrowRight className="h-4 w-4" />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
