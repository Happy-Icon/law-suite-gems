import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { FIRM } from "@/lib/site-data";

export const Route = createFileRoute("/staff/login")({
  head: () => ({
    meta: [
      { title: "Redirecting to Staff Portal — C & E Law LLP" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: StaffLoginRedirect,
});

function StaffLoginRedirect() {
  const target = `${FIRM.pmsUrl}/auth`;

  useEffect(() => {
    window.location.replace(target);
  }, [target]);

  return (
    <div className="mx-auto max-w-md px-6 py-24 text-center">
      <h1 className="font-serif text-2xl font-semibold text-[#0f1b2d]">Redirecting to Staff Portal…</h1>
      <p className="mt-3 text-sm text-slate-600">
        Staff sign-in is hosted securely on our Practice Management System with Cloudflare Turnstile and @celawllp.com
        verification.
      </p>
      <a
        href={target}
        className="gold-gradient mt-6 inline-block rounded-sm px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#0f1b2d]"
      >
        Continue to Staff Login
      </a>
    </div>
  );
}
