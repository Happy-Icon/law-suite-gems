import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { CheckCircle2, Clock, Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";
import { FIRM, PRACTICE_AREAS, TIME_SLOTS } from "@/lib/site-data";
import { getConsultationEndpoint } from "@/lib/public-cms";

const TURNSTILE_SITE_KEY = import.meta.env["VITE_TURNSTILE_SITE_KEY"]?.trim() || "";

export const Route = createFileRoute("/contact")({
  validateSearch: (s: Record<string, unknown>): { area?: string } => ({
    area: typeof s.area === "string" ? s.area : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Book a Consultation — C & E Law LLP Advocates" },
      {
        name: "description",
        content:
          "Book a legal consultation with C & E Law LLP Advocates in Diani Beach, Kenya for Conveyancing, Litigation, Family Law, Immigration, Compliance, or Advisory.",
      },
    ],
  }),
  component: ContactPage,
});

function todayNairobi(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Nairobi" }).format(new Date());
}

function ContactPage() {
  const { area } = Route.useSearch();
  const turnstileRef = useRef<TurnstileInstance | null>(null);
  const validInitialArea = PRACTICE_AREAS.some((p) => p.key === area) ? area! : "land";

  const [form, setForm] = useState({
    client_name: "",
    client_email: "",
    client_phone: "",
    practice_area: validInitialArea,
    preferred_date: "",
    preferred_time: "10:00 AM",
    notes: "",
    website: "", // honeypot
  });
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (form.client_name.trim().length < 2) return setError("Please enter your full name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.client_email.trim())) return setError("Please enter a valid email address.");
    if (!/^\+?[0-9\s-]{9,20}$/.test(form.client_phone.trim())) {
      return setError("Please enter a valid phone number (e.g. +254 7XX XXX XXX).");
    }
    if (!form.preferred_date) return setError("Please select your preferred consultation date.");
    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      return setError("Please complete the Cloudflare security check.");
    }

    const endpoint = getConsultationEndpoint();
    if (!endpoint) {
      return setError("Online booking endpoint is not configured yet. Please call +254 757 199 141 or email info@celawllp.com.");
    }

    setBusy(true);
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          "cf-turnstile-response": turnstileToken ?? "",
        }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(payload.error || "Unable to submit consultation request.");
      }
      setTurnstileToken(null);
      turnstileRef.current?.reset();
      setSubmitted(true);
      toast.success("Consultation request received!");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Could not submit your booking request.";
      setError(msg);
      toast.error(msg);
      setTurnstileToken(null);
      turnstileRef.current?.reset();
    } finally {
      setBusy(false);
    }
  }

  const inputClass =
    "w-full rounded-sm border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-[#c8a45c] focus:outline-none";

  return (
    <div>
      <section className="navy-gradient py-20 text-center text-white lg:py-28">
        <div className="mx-auto max-w-3xl px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c8a45c]">Get In Touch</span>
          <h1 className="mt-3 font-serif text-4xl font-bold sm:text-5xl">
            Schedule a <span className="italic text-[#c8a45c]">Consultation</span>
          </h1>
          <div className="gold-gradient mx-auto mt-5 h-[2px] w-16" />
          <p className="mt-5 text-sm leading-relaxed text-white/75 sm:text-base">
            Book an in-person consultation at our Diani Beach office or request a virtual call with our advocates.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-5 lg:px-10">
          {/* Booking Form */}
          <div className="rounded-sm border border-slate-200 bg-white p-7 shadow-xs lg:col-span-3 sm:p-9">
            {submitted ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                <h2 className="mt-4 font-serif text-2xl font-bold text-[#0f1b2d]">Consultation Request Received</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Thank you, <strong>{form.client_name}</strong>. We have logged your request for{" "}
                  <strong>{form.preferred_date}</strong> at <strong>{form.preferred_time}</strong> (EAT) and emailed a
                  confirmation to <strong>{form.client_email}</strong>. One of our advocates will confirm your
                  appointment shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setTurnstileToken(null);
                    setForm({ ...form, notes: "", preferred_date: "" });
                  }}
                  className="gold-gradient mt-7 rounded-sm px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#0f1b2d]"
                >
                  Book Another Consultation
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#0f1b2d]">Request an Appointment</h2>
                  <p className="mt-1 text-xs text-slate-500">All times are East Africa Time (Africa/Nairobi, UTC+3).</p>
                </div>

                {/* Honeypot field */}
                <div className="hidden" aria-hidden="true">
                  <input
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(e) => setForm({ ...form, website: e.target.value })}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={120}
                      placeholder="Your full name"
                      className={inputClass}
                      value={form.client_name}
                      onChange={(e) => setForm({ ...form, client_name: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      maxLength={255}
                      placeholder="you@example.com"
                      className={inputClass}
                      value={form.client_email}
                      onChange={(e) => setForm({ ...form, client_email: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      maxLength={30}
                      placeholder="+254 7XX XXX XXX"
                      className={inputClass}
                      value={form.client_phone}
                      onChange={(e) => setForm({ ...form, client_phone: e.target.value })}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
                      Practice Area *
                    </label>
                    <select
                      required
                      className={inputClass}
                      value={form.practice_area}
                      onChange={(e) => setForm({ ...form, practice_area: e.target.value })}
                    >
                      {PRACTICE_AREAS.map((p) => (
                        <option key={p.key} value={p.key}>
                          {p.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      required
                      min={todayNairobi()}
                      className={inputClass}
                      value={form.preferred_date}
                      onChange={(e) => setForm({ ...form, preferred_date: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
                      Preferred Time (EAT) *
                    </label>
                    <select
                      required
                      className={inputClass}
                      value={form.preferred_time}
                      onChange={(e) => setForm({ ...form, preferred_time: e.target.value })}
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
                      Brief Matter Summary (Optional)
                    </label>
                    <textarea
                      rows={4}
                      maxLength={2000}
                      placeholder="Briefly describe how we can help (please avoid sharing sensitive passwords or confidential IDs here)."
                      className={inputClass}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    />
                  </div>
                </div>

                {TURNSTILE_SITE_KEY && (
                  <Turnstile
                    ref={turnstileRef}
                    siteKey={TURNSTILE_SITE_KEY}
                    onSuccess={(token) => {
                      setTurnstileToken(token);
                      setError(null);
                    }}
                    onExpire={() => setTurnstileToken(null)}
                    onError={() => {
                      setTurnstileToken(null);
                      setError("Security check failed to load. Please refresh and try again.");
                    }}
                    options={{ theme: "light", action: "consultation-booking" }}
                  />
                )}

                {error && <p className="text-sm font-medium text-red-600">{error}</p>}

                <button
                  type="submit"
                  disabled={busy || (Boolean(TURNSTILE_SITE_KEY) && !turnstileToken)}
                  className="gold-gradient w-full rounded-sm px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#0f1b2d] transition-opacity hover:opacity-90 disabled:opacity-50"
                >
                  {busy ? "Submitting…" : "Submit Consultation Request"}
                </button>
              </form>
            )}
          </div>

          {/* Office Details & Map */}
          <div className="space-y-6 lg:col-span-2">
            <div className="space-y-5 rounded-sm border border-slate-200 bg-white p-7 shadow-xs">
              <h2 className="font-serif text-xl font-semibold text-[#0f1b2d]">Diani Beach Office</h2>
              <div className="space-y-4 text-sm text-slate-600">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#c8a45c]" />
                  <span>{FIRM.location}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#c8a45c]" />
                  <div className="space-y-1">
                    <p>Office: <a href={`tel:${FIRM.officePhone.replace(/\s+/g, "")}`} className="font-medium text-[#0f1b2d] hover:text-[#b18b3c]">{FIRM.officePhone}</a></p>
                    <p>Cynthia Wambua: <a href={`tel:${FIRM.cynthiaPhone.replace(/\s+/g, "")}`} className="hover:text-[#0f1b2d]">{FIRM.cynthiaPhone}</a></p>
                    <p>Ezra Nyariki: <a href={`tel:${FIRM.ezraPhone.replace(/\s+/g, "")}`} className="hover:text-[#0f1b2d]">{FIRM.ezraPhone}</a></p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#c8a45c]" />
                  <a href={`mailto:${FIRM.email}`} className="font-medium text-[#0f1b2d] hover:text-[#b18b3c]">
                    {FIRM.email}
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#c8a45c]" />
                  <div>
                    <p>{FIRM.hours.weekdays}</p>
                    <p>{FIRM.hours.saturday} · {FIRM.hours.sunday}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-sm border border-slate-200 bg-white shadow-xs">
              <iframe
                title="C & E Law LLP Advocates — Diani Beach, Kenya"
                src="https://www.google.com/maps?q=Diani+Beach,Kwale,Kenya&output=embed"
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
