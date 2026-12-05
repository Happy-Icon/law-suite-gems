import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { FIRM } from "@/lib/site-data";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Redirecting to Staff Dashboard — C & E Law LLP" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: StaffDashboardRedirect,
});

function StaffDashboardRedirect() {
  const target = `${FIRM.pmsUrl}/dashboard`;

  useEffect(() => {
    window.location.replace(target);
  }, [target]);

  return (
    <div className="mx-auto max-w-md px-6 py-24 text-center">
      <h1 className="font-serif text-2xl font-semibold text-[#0f1b2d]">Redirecting to Staff Dashboard…</h1>
      <a
        href={target}
        className="gold-gradient mt-6 inline-block rounded-sm px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#0f1b2d]"
      >
        Open Practice Portal
      </a>
    </div>
  );
}
