import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Building2, CheckCircle2, FileText, Gavel, Landmark, Shield, Users } from "lucide-react";
import { FIRM, PRACTICE_AREAS } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "C & E Law LLP Advocates — Conveyancing, Litigation & Legal Advisory in Diani Beach, Kenya" },
      {
        name: "description",
        content:
          "Premier Kenyan law firm in Diani Beach, Kwale County. Experienced advocates in conveyancing, land transactions, litigation, family law, immigration, and compliance.",
      },
    ],
  }),
  component: HomePage,
});

const icons = {
  land: Landmark,
  litigation: Gavel,
  family: Users,
  immigration: Shield,
  compliance: Building2,
  advisory: FileText,
} as const;

function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="navy-gradient relative overflow-hidden py-24 text-white lg:py-36">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#c8a45c]">
              Advocates of the High Court of Kenya · Diani Beach
            </span>
            <h1 className="font-serif text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Principled Counsel. <span className="italic text-[#c8a45c]">Decisive</span> Representation.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
              {FIRM.tagline}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="gold-gradient inline-flex items-center gap-2 rounded-sm px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#0f1b2d] transition-opacity hover:opacity-90"
              >
                Schedule a Consultation <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/practice-areas"
                className="inline-flex items-center gap-2 rounded-sm border border-white/25 px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-[#c8a45c] hover:text-[#c8a45c]"
              >
                Explore Practice Areas
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Firm Overview */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:px-10">
          <div className="overflow-hidden rounded-sm border border-slate-200 bg-white shadow-sm">
            <img
              src="/images/about-firm.jpg"
              alt="C & E Law LLP Advocates office in Diani Beach, Kenya"
              className="h-[380px] w-full object-cover"
            />
          </div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c8a45c]">About the Firm</span>
            <h2 className="mt-3 font-serif text-3xl font-bold text-[#0f1b2d] sm:text-4xl">
              Rooted in Diani Beach, Advising Clients Across Kenya &amp; the Diaspora
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
              Led by Partners <strong>Ezra Nyariki</strong> and <strong>Cynthia Wambua</strong>, C &amp; E Law LLP
              Advocates combines coastal property mastery with responsive, transparent client service. Whether you are
              acquiring beachfront land in Kwale, resolving a complex dispute, relocating to Kenya, or structuring a
              hospitality venture, we safeguard your interests at every step.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-slate-700">
              {[
                "Thorough land due diligence and title verification across Kwale & Mombasa",
                "Clear, itemised fee notes and transparent milestone communication",
                "Dedicated partner oversight on every client instruction",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#c8a45c]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0f1b2d] hover:text-[#c8a45c]"
            >
              Learn More About Us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Practice Areas */}
      <section className="border-y border-slate-200 bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-14 text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c8a45c]">Our Expertise</span>
            <h2 className="mt-3 font-serif text-3xl font-bold text-[#0f1b2d] sm:text-4xl">Six Core Practice Areas</h2>
            <div className="gold-gradient mx-auto mt-4 h-[2px] w-16" />
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PRACTICE_AREAS.map((area) => {
              const Icon = icons[area.key];
              return (
                <div
                  key={area.key}
                  className="flex flex-col justify-between rounded-sm border border-slate-200 bg-[#faf8f5] p-7 transition-shadow hover:shadow-md"
                >
                  <div>
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#c8a45c]/15 text-[#0f1b2d]">
                      <Icon className="h-5 w-5 text-[#b18b3c]" />
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#0f1b2d]">{area.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{area.shortDesc}</p>
                  </div>
                  <Link
                    to="/contact"
                    search={{ area: area.key }}
                    className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0f1b2d] hover:text-[#b18b3c]"
                  >
                    Consult on {area.title.split(" ")[0]} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="navy-gradient py-20 text-center text-white">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="font-serif text-3xl font-bold sm:text-4xl">Need Clear Legal Guidance in Kenya?</h2>
          <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
            Book an in-person consultation at our Diani Beach office or request a virtual consultation from anywhere in
            the world.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="gold-gradient rounded-sm px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#0f1b2d] hover:opacity-90"
            >
              Book Consultation
            </Link>
            <a
              href={`tel:${FIRM.officePhone.replace(/\s+/g, "")}`}
              className="rounded-sm border border-white/25 px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-white hover:border-[#c8a45c]"
            >
              Call {FIRM.officePhone}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
