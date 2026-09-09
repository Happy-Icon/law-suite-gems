import { useState } from "react";
import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import { Scale, Shield, Briefcase, Building2, Users, FileText, Gavel, Landmark, ChevronDown } from "lucide-react";

const areas = [
  { icon: Scale, title: "Conveyancing", desc: "We provide comprehensive conveyancing services for the buying, selling, leasing, and transfer of property, ensuring that every transaction is legally sound, properly documented, and completed efficiently." },
  { icon: Shield, title: "Litigation", desc: "We represent and advise clients in disputes before courts and other relevant forums, providing strategic legal representation aimed at protecting their interests and achieving effective resolutions." },
  { icon: Users, title: "Family Law", desc: "We provide sensitive and practical legal assistance in family-related matters, including divorce, child custody, maintenance, succession-related family disputes, and other issues affecting families and relationships." },
  { icon: Briefcase, title: "Immigration", desc: "We offer legal guidance on immigration matters, including visas, work permits, residency, citizenship, and compliance with applicable immigration laws and regulations." },
  { icon: Building2, title: "Government Regulatory Compliance", desc: "We assist individuals and businesses in understanding and complying with applicable laws, regulations, licensing requirements, and government policies, helping clients minimize regulatory risks and remain compliant." },
  { icon: FileText, title: "Advisory", desc: "We provide tailored legal advice to individuals, businesses, and organizations, helping clients understand their legal rights and obligations, manage risks, make informed decisions, and achieve their objectives." },
];

const PracticeAreas = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 navy-gradient opacity-95" />
        <div className="relative container mx-auto px-6 lg:px-12 text-center z-10">
          <ScrollReveal>
            <span className="text-sm font-sans font-semibold uppercase tracking-widest text-gold mb-4 block">
              Our Expertise
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">
              Practice <span className="text-gold italic">Areas</span>
            </h1>
            <div className="w-16 h-[2px] gold-gradient mx-auto mb-6" />
            <p className="text-lg text-white/60 max-w-2xl mx-auto font-light">
              [Insert overview of your firm's comprehensive legal services and areas of specialization]
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Areas Grid */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 gap-6">
            {areas.map((area, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <div
                  className="group bg-card border border-border rounded-sm overflow-hidden hover:border-gold/30 hover:shadow-lg transition-all duration-500 cursor-pointer"
                  onClick={() => setExpandedIndex(expandedIndex === i ? null : i)}
                >
                  <div className="p-8 flex items-start gap-6">
                    <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center shrink-0 group-hover:bg-gold/20 transition-colors">
                      <area.icon className="h-6 w-6 text-gold" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-serif font-semibold">{area.title}</h3>
                        <ChevronDown
                          className={`h-5 w-5 text-muted-foreground transition-transform duration-300 ${
                            expandedIndex === i ? "rotate-180" : ""
                          }`}
                        />
                      </div>
                      <div
                        className={`overflow-hidden transition-all duration-500 ${
                          expandedIndex === i ? "max-h-[300px] opacity-100 mt-4" : "max-h-0 opacity-0"
                        }`}
                      >
                        <p className="text-sm text-muted-foreground leading-relaxed">{area.desc}</p>
                      </div>
                    </div>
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

export default PracticeAreas;
