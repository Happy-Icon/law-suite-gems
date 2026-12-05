import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, Compass, Scale, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — C & E Law LLP Advocates" },
      {
        name: "description",
        content:
          "Meet C & E Law LLP Advocates in Diani Beach, Kenya. Our values, partner-led service model, and commitment to coastal and national clients.",
      },
    ],
  }),
  component: AboutPage,
});

const values = [
  {
    icon: ShieldCheck,
    title: "Integrity & Confidentiality",
    desc: "We uphold the highest ethical standards of the Law Society of Kenya, protecting client confidences and stakeholder funds with rigor.",
  },
  {
    icon: Scale,
    title: "Rigorous Due Diligence",
    desc: "Every title search, contract, court pleading, and regulatory filing is thoroughly verified before execution.",
  },
  {
    icon: Compass,
    title: "Commercial Clarity",
    desc: "We translate complex Kenyan statutory frameworks into practical, actionable steps with transparent fee structures.",
  },
  {
    icon: Award,
    title: "Partner-Led Accountability",
    desc: "Clients work directly with experienced advocates who stay responsive from initial instruction to completion.",
  },
];

function AboutPage() {
  return (
    <div>
      <section className="navy-gradient py-20 text-center text-white lg:py-28">
        <div className="mx-auto max-w-3xl px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c8a45c]">Our Heritage &amp; Practice</span>
          <h1 className="mt-3 font-serif text-4xl font-bold sm:text-5xl">
            About <span className="italic text-[#c8a45c]">C &amp; E Law LLP</span>
          </h1>
          <div className="gold-gradient mx-auto mt-5 h-[2px] w-16" />
          <p className="mt-5 text-sm leading-relaxed text-white/75 sm:text-base">
            A modern, partner-led Kenyan law firm serving residents, property investors, hospitality businesses, and
            international clients from Diani Beach, Kwale County.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:px-10">
          <img
            src="/images/about-firm.jpg"
            alt="C & E Law LLP Advocates team"
            className="h-[400px] w-full rounded-sm border border-slate-200 object-cover shadow-sm"
          />
          <div className="space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            <h2 className="font-serif text-3xl font-bold text-[#0f1b2d]">Our Story</h2>
            <p>
              C &amp; E Law LLP Advocates was established to provide accessible, high-caliber legal representation along
              Kenya&apos;s South Coast without requiring clients to travel to Nairobi or Mombasa for specialist advice.
            </p>
            <p>
              Our partners—<strong>Ezra Nyariki</strong> and <strong>Cynthia Wambua</strong>—combine deep practical
              experience in conveyancing, land registry procedures, court litigation, family and succession causes,
              immigration permits, and regulatory compliance.
            </p>
            <p>
              We leverage modern digital case management and strict document security so both local and diaspora clients
              receive timely updates, clear financial statements, and dependable outcomes.
            </p>
            <div className="pt-4">
              <Link
                to="/attorneys"
                className="gold-gradient inline-block rounded-sm px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#0f1b2d]"
              >
                Meet Our Advocates
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-12 text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c8a45c]">What Guides Us</span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#0f1b2d]">Core Values</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="rounded-sm border border-slate-200 bg-[#faf8f5] p-6">
                <v.icon className="mb-4 h-6 w-6 text-[#b18b3c]" />
                <h3 className="font-serif text-lg font-semibold text-[#0f1b2d]">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
