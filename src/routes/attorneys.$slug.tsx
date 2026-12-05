import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Download, Mail, Phone } from "lucide-react";
import { fetchAttorneyBySlug } from "@/lib/public-cms";

export const Route = createFileRoute("/attorneys/$slug")({
  loader: async ({ params }) => {
    const attorney = await fetchAttorneyBySlug(params.slug);
    if (!attorney) throw notFound();
    return { attorney };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.attorney.full_name ?? "Attorney"} — C & E Law LLP Advocates` },
      { name: "description", content: loaderData?.attorney.short_bio ?? "" },
    ],
  }),
  component: AttorneyProfilePage,
});

function AttorneyProfilePage() {
  const { attorney } = Route.useLoaderData();

  return (
    <div className="py-16">
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <Link to="/attorneys" className="mb-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-600 hover:text-[#0f1b2d]">
          <ArrowLeft className="h-4 w-4" /> All Attorneys
        </Link>

        <div className="grid gap-10 lg:grid-cols-3">
          <div className="space-y-5">
            {attorney.photo_path && (
              <img
                src={attorney.photo_path}
                alt={attorney.full_name}
                className="w-full rounded-sm border border-slate-200 object-cover shadow-xs"
              />
            )}
            <div className="space-y-3 rounded-sm border border-slate-200 bg-white p-5 text-sm">
              <a
                href={`mailto:${attorney.email}`}
                className="flex items-center gap-2 text-slate-700 hover:text-[#0f1b2d]"
              >
                <Mail className="h-4 w-4 text-[#c8a45c]" /> {attorney.email}
              </a>
              {attorney.phone && (
                <a
                  href={`tel:${attorney.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-2 text-slate-700 hover:text-[#0f1b2d]"
                >
                  <Phone className="h-4 w-4 text-[#c8a45c]" /> {attorney.phone}
                </a>
              )}
              {attorney.cv_path && (
                <a
                  href={attorney.cv_path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gold-gradient mt-2 inline-flex w-full items-center justify-center gap-2 rounded-sm px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0f1b2d]"
                >
                  <Download className="h-4 w-4" /> Download CV
                </a>
              )}
              <Link
                to="/contact"
                className="block w-full rounded-sm border border-[#0f1b2d] px-4 py-2.5 text-center text-xs font-semibold uppercase tracking-wider text-[#0f1b2d] hover:bg-[#0f1b2d] hover:text-white"
              >
                Book With {attorney.full_name.split(" ")[0]}
              </Link>
            </div>
          </div>

          <div className="space-y-8 lg:col-span-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b18b3c]">{attorney.role_title}</p>
              <h1 className="mt-2 font-serif text-4xl font-bold text-[#0f1b2d]">{attorney.full_name}</h1>
              <p className="mt-5 whitespace-pre-line text-sm leading-relaxed text-slate-700 sm:text-base">
                {attorney.full_bio || attorney.short_bio}
              </p>
            </div>

            {attorney.specializations.length > 0 && (
              <div>
                <h2 className="font-serif text-xl font-semibold text-[#0f1b2d]">Areas of Focus</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {attorney.specializations.map((s) => (
                    <span key={s} className="rounded-sm border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="grid gap-6 sm:grid-cols-2">
              {attorney.education.length > 0 && (
                <div className="rounded-sm border border-slate-200 bg-white p-5">
                  <h2 className="font-serif text-lg font-semibold text-[#0f1b2d]">Education</h2>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">
                    {attorney.education.map((e) => (
                      <li key={e}>&bull; {e}</li>
                    ))}
                  </ul>
                </div>
              )}
              {attorney.admissions.length > 0 && (
                <div className="rounded-sm border border-slate-200 bg-white p-5">
                  <h2 className="font-serif text-lg font-semibold text-[#0f1b2d]">Bar Admissions &amp; Memberships</h2>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">
                    {attorney.admissions.map((a) => (
                      <li key={a}>&bull; {a}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
