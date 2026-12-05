import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { fetchPublishedAttorneys } from "@/lib/public-cms";

export const Route = createFileRoute("/attorneys/")({
  loader: async () => {
    const attorneys = await fetchPublishedAttorneys();
    return { attorneys };
  },
  head: () => ({
    meta: [
      { title: "Our Attorneys — C & E Law LLP Advocates" },
      { name: "description", content: "Meet the partners and advocates at C & E Law LLP Advocates in Diani Beach, Kenya." },
    ],
  }),
  component: AttorneysPage,
});

function AttorneysPage() {
  const { attorneys } = Route.useLoaderData();

  return (
    <div>
      <section className="navy-gradient py-20 text-center text-white lg:py-28">
        <div className="mx-auto max-w-3xl px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c8a45c]">Our Legal Team</span>
          <h1 className="mt-3 font-serif text-4xl font-bold sm:text-5xl">
            Meet Our <span className="italic text-[#c8a45c]">Advocates</span>
          </h1>
          <div className="gold-gradient mx-auto mt-5 h-[2px] w-16" />
          <p className="mt-5 text-sm leading-relaxed text-white/75 sm:text-base">
            Experienced Advocates of the High Court of Kenya committed to strategic, responsive representation.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-2 lg:px-10">
          {attorneys.map((att) => (
            <article key={att.id} className="overflow-hidden rounded-sm border border-slate-200 bg-white shadow-xs">
              {att.photo_path && (
                <img src={att.photo_path} alt={att.full_name} className="h-80 w-full object-cover object-top" />
              )}
              <div className="p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#b18b3c]">{att.role_title}</p>
                <h2 className="mt-1 font-serif text-2xl font-bold text-[#0f1b2d]">{att.full_name}</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{att.short_bio}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {att.specializations.map((sp) => (
                    <span key={sp} className="rounded-sm bg-[#faf8f5] px-2.5 py-1 text-xs text-slate-700 border border-slate-200">
                      {sp}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5 text-xs">
                  <div className="flex flex-wrap gap-4 text-slate-600">
                    <a href={`mailto:${att.email}`} className="inline-flex items-center gap-1 hover:text-[#0f1b2d]">
                      <Mail className="h-3.5 w-3.5 text-[#c8a45c]" /> {att.email}
                    </a>
                    {att.phone && (
                      <a href={`tel:${att.phone.replace(/\s+/g, "")}`} className="inline-flex items-center gap-1 hover:text-[#0f1b2d]">
                        <Phone className="h-3.5 w-3.5 text-[#c8a45c]" /> {att.phone}
                      </a>
                    )}
                  </div>
                  <Link
                    to="/attorneys/$slug"
                    params={{ slug: att.slug }}
                    className="inline-flex items-center gap-1 font-semibold uppercase tracking-wider text-[#0f1b2d] hover:text-[#b18b3c]"
                  >
                    Full Profile <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
