import { createFileRoute } from "@tanstack/react-router";
import { FIRM } from "@/lib/site-data";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: "Terms of Service — C & E Law LLP Advocates" }] }),
  component: () => (
    <div className="mx-auto max-w-3xl space-y-5 px-6 py-16 text-sm leading-relaxed text-slate-700">
      <h1 className="font-serif text-3xl font-bold text-[#0f1b2d]">Terms of Service</h1>
      <p>
        By accessing {FIRM.siteUrl}, you agree to use this website solely for lawful informational purposes and genuine
        consultation inquiries with {FIRM.name}.
      </p>
      <p>
        Submitting a consultation form does not automatically create an advocate-client relationship. Formal legal
        representation commences only upon completion of conflict checks and execution of an engagement letter or fee
        agreement with our firm.
      </p>
      <p>
        These terms are governed by the laws of the Republic of Kenya. For inquiries, contact{" "}
        <a href={`mailto:${FIRM.email}`} className="font-medium text-[#0f1b2d] underline">
          {FIRM.email}
        </a>
        .
      </p>
    </div>
  ),
});
