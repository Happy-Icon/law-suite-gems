import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";
import { PRACTICE_AREAS } from "@/lib/site-data";

export const Route = createFileRoute("/practice-areas")({
  head: () => ({
    meta: [
      { title: "Practice Areas — C & E Law LLP Advocates" },
      {
        name: "description",
        content:
          "Conveyancing, Litigation, Family & Succession Law, Immigration, Government Regulatory Compliance, and Corporate Advisory in Diani Beach, Kenya.",
      },
    ],
  }),
  component: PracticeAreasPage,
});

function PracticeAreasPage() {
  const [expanded, setExpanded] = useState<string | null>("land");

  return (
    <div>
      <section className="navy-gradient py-20 text-center text-white lg:py-28">
        <div className="mx-auto max-w-3xl px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c8a45c]">Our Expertise</span>
          <h1 className="mt-3 font-serif text-4xl font-bold sm:text-5xl">
            Practice <span className="italic text-[#c8a45c]">Areas</span>
          </h1>
          <div className="gold-gradient mx-auto mt-5 h-[2px] w-16" />
          <p className="mt-5 text-sm leading-relaxed text-white/75 sm:text-base">
            Comprehensive Kenyan legal services tailored for property buyers, families, expatriates, and businesses.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-2 lg:px-10">
          {PRACTICE_AREAS.map((area) => {
            const isOpen = expanded === area.key;
            return (
              <div
                key={area.key}
                className="rounded-sm border border-slate-200 bg-white p-7 shadow-xs transition-colors hover:border-[#c8a45c]/60"
              >
                <button
                  type="button"
                  onClick={() => setExpanded(isOpen ? null : area.key)}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <h2 className="font-serif text-xl font-semibold text-[#0f1b2d]">{area.title}</h2>
                  <ChevronDown className={`h-5 w-5 shrink-0 text-slate-500 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{area.fullDesc}</p>
                {isOpen && (
                  <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
                    {area.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#c8a45c]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-6">
                  <Link
                    to="/contact"
                    search={{ area: area.key }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0f1b2d] hover:text-[#b18b3c]"
                  >
                    Request a consultation <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
