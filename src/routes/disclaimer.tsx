import { createFileRoute } from "@tanstack/react-router";
import { FIRM } from "@/lib/site-data";

export const Route = createFileRoute("/disclaimer")({
  head: () => ({ meta: [{ title: "Legal Disclaimer — C & E Law LLP Advocates" }] }),
  component: () => (
    <div className="mx-auto max-w-3xl space-y-5 px-6 py-16 text-sm leading-relaxed text-slate-700">
      <h1 className="font-serif text-3xl font-bold text-[#0f1b2d]">Legal Disclaimer</h1>
      <p>
        The materials, legal updates, and practice descriptions published on {FIRM.siteUrl} are provided by{" "}
        {FIRM.name} for general informational purposes only and do not constitute formal legal advice.
      </p>
      <p>
        Kenyan statutes, court decisions, and regulatory procedures evolve over time. You should not act or refrain from
        acting on the basis of any article on this site without first seeking specific legal counsel from an Advocate of
        the High Court of Kenya.
      </p>
    </div>
  ),
});
