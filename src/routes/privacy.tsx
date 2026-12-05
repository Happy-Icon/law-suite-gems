import { createFileRoute } from "@tanstack/react-router";
import { FIRM } from "@/lib/site-data";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title: "Privacy Policy — C & E Law LLP Advocates" }] }),
  component: () => (
    <div className="mx-auto max-w-3xl space-y-5 px-6 py-16 text-sm leading-relaxed text-slate-700">
      <h1 className="font-serif text-3xl font-bold text-[#0f1b2d]">Privacy Policy</h1>
      <p>
        {FIRM.name} respects your privacy and handles personal data in accordance with the{" "}
        <strong>Kenya Data Protection Act, 2019</strong> and Law Society of Kenya confidentiality obligations.
      </p>
      <h2 className="font-serif text-xl font-semibold text-[#0f1b2d]">Information We Collect</h2>
      <p>
        When you submit a consultation booking on {FIRM.siteUrl}, we collect your name, email address, phone number,
        selected practice area, preferred appointment date/time, and any brief matter notes you choose to provide.
      </p>
      <h2 className="font-serif text-xl font-semibold text-[#0f1b2d]">How We Use Your Information</h2>
      <p>
        We use your contact details strictly to confirm, reschedule, or follow up on your legal consultation request and
        to check for potential conflicts of interest. We never sell or share client inquiry data with third-party
        marketers.
      </p>
      <h2 className="font-serif text-xl font-semibold text-[#0f1b2d]">Your Rights &amp; Contact</h2>
      <p>
        You may request access to, correction of, or deletion of your personal data by emailing{" "}
        <a href={`mailto:${FIRM.email}`} className="font-medium text-[#0f1b2d] underline">
          {FIRM.email}
        </a>
        .
      </p>
    </div>
  ),
});
