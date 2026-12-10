import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { OfficeLocationMap } from "@/components/OfficeLocationMap";
import { advocateEmailConfiguration, createAdvocateEmailLink, firmEmailConfiguration } from "@/lib/email-config";
import {
  consultationPracticeAreas,
  consultationRequestSchema,
  mapPracticeAreaToPayload,
} from "@/lib/consultation-request";
import { OFFICE_LOCATIONS } from "@/lib/office-locations";

declare global {
  interface Window {
    turnstile?: {
      render: (
        el: HTMLElement,
        opts: {
          sitekey: string;
          action?: string;
          callback?: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
        },
      ) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId?: string) => void;
    };
  }
}

const TURNSTILE_SITE_KEY = (import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined)?.trim() || "";
const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.replace(/\/+$/, "") || "";
const SUPABASE_KEY = (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined) || "";

function nairobiToday(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Nairobi",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    practiceArea: "",
    preferredDate: "",
    preferredTime: "",
    message: "",
    website: "",
  });
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const turnstileContainerRef = useRef<HTMLDivElement | null>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [bookingConfirmation, setBookingConfirmation] = useState<{
    bookingReference: string;
    practiceAreaLabel: string;
    preferredDate: string;
    preferredTime: string;
  } | null>(null);

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || !turnstileContainerRef.current) return;

    let cancelled = false;
    const renderWidget = () => {
      if (cancelled || !turnstileContainerRef.current || !window.turnstile || turnstileWidgetIdRef.current) {
        return;
      }
      turnstileWidgetIdRef.current = window.turnstile.render(turnstileContainerRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        action: "consultation-booking",
        callback: (token) => setTurnstileToken(token),
        "expired-callback": () => setTurnstileToken(null),
        "error-callback": () => setTurnstileToken(null),
      });
    };

    if (window.turnstile) {
      renderWidget();
    } else {
      const existingScript = document.querySelector<HTMLScriptElement>(
        'script[src^="https://challenges.cloudflare.com/turnstile/v0/api.js"]',
      );
      if (existingScript) {
        existingScript.addEventListener("load", renderWidget, { once: true });
      } else {
        const script = document.createElement("script");
        script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        script.async = true;
        script.defer = true;
        script.addEventListener("load", renderWidget, { once: true });
        document.head.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
      if (turnstileWidgetIdRef.current && window.turnstile) {
        window.turnstile.remove(turnstileWidgetIdRef.current);
        turnstileWidgetIdRef.current = null;
      }
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validatedRequest = consultationRequestSchema.safeParse(formData);
    if (!validatedRequest.success) {
      toast({
        title: "Please check your details",
        description:
          validatedRequest.error.issues[0]?.message ??
          "Complete each required field with valid information, then try again.",
        variant: "destructive",
      });
      return;
    }

    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      toast({
        title: "Security verification required",
        description: "Please complete the security check before submitting your consultation request.",
        variant: "destructive",
      });
      return;
    }

    if (!SUPABASE_URL || !SUPABASE_KEY) {
      toast({
        title: "Booking service unavailable",
        description: "Please contact us directly at +254 757 199 141 or info@celawllp.com.",
        variant: "destructive",
      });
      return;
    }

    const request = validatedRequest.data;
    const { practiceArea, practiceAreaLabel } = mapPracticeAreaToPayload(request.practiceArea);
    setSubmitting(true);

    try {
      const response = await fetch(`${SUPABASE_URL}/functions/v1/submit-consultation`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_KEY,
        },
        body: JSON.stringify({
          client_name: request.name,
          client_email: request.email,
          client_phone: request.phone,
          practice_area: practiceArea,
          practice_area_label: practiceAreaLabel,
          preferred_date: request.preferredDate,
          preferred_time: request.preferredTime,
          notes: request.message,
          website: formData.website,
          "cf-turnstile-response": turnstileToken ?? "",
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        id?: string;
        bookingReference?: string;
        practiceAreaLabel?: string;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        toast({
          title: "Could not submit consultation",
          description:
            payload.error || "Please try again, or reach us directly at +254 757 199 141.",
          variant: "destructive",
        });
        return;
      }

      setBookingConfirmation({
        bookingReference: payload.bookingReference ?? `CONS-${(payload.id ?? "").slice(0, 8).toUpperCase()}`,
        practiceAreaLabel: payload.practiceAreaLabel ?? practiceAreaLabel,
        preferredDate: request.preferredDate,
        preferredTime: request.preferredTime,
      });
      setFormData({
        name: "",
        email: "",
        phone: "",
        practiceArea: "",
        preferredDate: "",
        preferredTime: "",
        message: "",
        website: "",
      });
      toast({
        title: "Consultation request received",
        description: "A confirmation summary with your booking reference has been sent to your email.",
      });
    } catch {
      toast({
        title: "Network error",
        description: "Unable to reach the booking service right now. Please try again shortly.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
      setTurnstileToken(null);
      if (turnstileWidgetIdRef.current && window.turnstile) {
        window.turnstile.reset(turnstileWidgetIdRef.current);
      }
    }
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 navy-gradient opacity-95" />
        <div className="relative container mx-auto px-6 lg:px-12 text-center z-10">
          <ScrollReveal>
            <span className="text-sm font-sans font-semibold uppercase tracking-widest text-gold mb-4 block">
              Get In Touch
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">
              Contact <span className="text-gold italic">Us</span>
            </h1>
            <div className="w-16 h-[2px] gold-gradient mx-auto mb-6" />
            <p className="text-lg text-white/60 max-w-2xl mx-auto font-light">
              [Insert contact page intro — Invite visitors to schedule a consultation or reach out with questions]
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-5 gap-16">
            {/* Form */}
            <div className="lg:col-span-3">
              <ScrollReveal>
                <span className="text-sm font-sans font-semibold uppercase tracking-widest text-gold mb-4 block">
                  Send a Message
                </span>
                <h2 className="text-3xl font-serif font-bold mb-8">
                  Schedule a <span className="text-gold italic">Consultation</span>
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Full Name</label>
                      <input
                        type="text"
                        required
                        maxLength={120}
                        autoComplete="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 bg-secondary border border-border rounded-sm text-sm focus:outline-none focus:border-gold transition-colors"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Email Address</label>
                      <input
                        type="email"
                        required
                        maxLength={255}
                        autoComplete="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 bg-secondary border border-border rounded-sm text-sm focus:outline-none focus:border-gold transition-colors"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Phone Number</label>
                      <input
                        type="tel"
                        required
                        maxLength={40}
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 bg-secondary border border-border rounded-sm text-sm focus:outline-none focus:border-gold transition-colors"
                        placeholder="(555) 000-0000"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Area of Legal Assistance</label>
                      <select
                        required
                        value={formData.practiceArea}
                        onChange={(e) => setFormData({ ...formData, practiceArea: e.target.value })}
                        className="w-full px-4 py-3 bg-secondary border border-border rounded-sm text-sm focus:outline-none focus:border-gold transition-colors"
                      >
                        <option value="">Select a practice area</option>
                        {consultationPracticeAreas.map((area) => <option key={area}>{area}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Preferred Date</label>
                      <input
                        type="date"
                        required
                        min={nairobiToday()}
                        value={formData.preferredDate}
                        onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                        className="w-full px-4 py-3 bg-secondary border border-border rounded-sm text-sm focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Preferred Time <span className="text-muted-foreground font-normal">(EAT)</span>
                      </label>
                      <input
                        type="time"
                        required
                        value={formData.preferredTime}
                        onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                        className="w-full px-4 py-3 bg-secondary border border-border rounded-sm text-sm focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Brief Description of Your Legal Matter</label>
                    <textarea
                      required
                      maxLength={4000}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      rows={6}
                      className="w-full px-4 py-3 bg-secondary border border-border rounded-sm text-sm focus:outline-none focus:border-gold transition-colors resize-none"
                      placeholder="Tell us about your case or inquiry..."
                    />
                  </div>

                  {/* Honeypot field for spam filtering */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input
                      id="website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    />
                  </div>

                  {TURNSTILE_SITE_KEY && (
                    <div ref={turnstileContainerRef} className="min-h-[65px]" />
                  )}

                  {bookingConfirmation && (
                    <div className="p-5 bg-secondary border border-gold/40 rounded-sm space-y-1.5 text-sm">
                      <div className="flex items-center gap-2 font-semibold text-gold">
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Consultation Request Logged — {bookingConfirmation.bookingReference}</span>
                      </div>
                      <p className="text-muted-foreground">
                        {bookingConfirmation.practiceAreaLabel} ·{" "}
                        {bookingConfirmation.preferredDate} at {bookingConfirmation.preferredTime} (EAT).
                        We have sent a full confirmation summary to your email inbox.
                      </p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-8 py-4 gold-gradient text-navy font-semibold text-sm uppercase tracking-wider rounded-sm hover:opacity-90 transition-opacity disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    {submitting ? "Sending…" : "Send Message"}
                  </button>
                </form>
              </ScrollReveal>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2">
              <ScrollReveal delay={0.2}>
                <div className="space-y-8">
                  <div>
                    <span className="text-sm font-sans font-semibold uppercase tracking-widest text-gold mb-4 block">
                      Contact Information
                    </span>
                    <h2 className="text-3xl font-serif font-bold mb-8">
                      Reach <span className="text-gold italic">Out</span>
                    </h2>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-start gap-4 p-5 bg-secondary rounded-sm">
                      <Phone className="h-5 w-5 text-gold mt-0.5" />
                      <div>
                        <p className="text-sm font-semibold mb-1">Office Telephone</p>
                        <a href="tel:+254757199141" className="text-sm text-muted-foreground hover:text-gold transition-colors">
                          +254 757 199 141
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-5 bg-secondary rounded-sm">
                      <Phone className="h-5 w-5 text-gold mt-0.5" />
                      <div>
                        <p className="text-sm font-semibold mb-1">Advocate Contacts</p>
                        <p className="text-sm text-muted-foreground">
                          <a href="tel:+254708512408" className="hover:text-gold transition-colors">Cynthia Wambua — +254 708 512 408</a>
                        </p>
                        <p className="text-sm text-muted-foreground">
                          <a href={createAdvocateEmailLink(advocateEmailConfiguration["cynthia-wambua"].address)} className="hover:text-gold transition-colors">{advocateEmailConfiguration["cynthia-wambua"].address}</a>
                        </p>
                        <p className="text-sm text-muted-foreground">
                          <a href="tel:+254704285692" className="hover:text-gold transition-colors">Ezra Nyariki — +254 704 285 692</a>
                        </p>
                        <p className="text-sm text-muted-foreground">
                          <a href={createAdvocateEmailLink(advocateEmailConfiguration["ezra-nyariki"].address)} className="hover:text-gold transition-colors">{advocateEmailConfiguration["ezra-nyariki"].address}</a>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-5 bg-secondary rounded-sm">
                      <Mail className="h-5 w-5 text-gold mt-0.5" />
                      <div>
                        <p className="text-sm font-semibold mb-1">Email</p>
                        <a href={`mailto:${firmEmailConfiguration.generalInquiries}`} className="text-sm text-muted-foreground hover:text-gold transition-colors">{firmEmailConfiguration.generalInquiries}</a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-5 bg-secondary rounded-sm">
                      <Clock className="h-5 w-5 text-gold mt-0.5" />
                      <div>
                        <p className="text-sm font-semibold mb-1">Office Hours</p>
                        <p className="text-sm text-muted-foreground">Monday – Friday</p>
                        <p className="text-sm text-muted-foreground">8am – 5pm</p>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section className="py-24 lg:py-32 bg-secondary">
        <div className="container mx-auto px-6 lg:px-12">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-sm font-sans font-semibold uppercase tracking-widest text-gold mb-4 block">
                Our Offices
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-4">
                Office <span className="text-gold italic">Locations</span>
              </h2>
              <div className="w-16 h-[2px] gold-gradient mx-auto" />
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {OFFICE_LOCATIONS.map((office, i) => (
              <ScrollReveal key={office.id} delay={i * 0.15}>
                <div className="bg-card border border-border rounded-sm p-8 hover:border-gold/30 hover:shadow-lg transition-all duration-500">
                  <h3 className="text-xl font-serif font-semibold mb-4">{office.city}</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <MapPin className="h-4 w-4 text-gold mt-0.5" />
                      <div className="text-sm text-muted-foreground">
                        <p>{office.address}</p>
                        <p>{office.address2}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="h-4 w-4 text-gold" />
                      <a href={`tel:${office.phone.replace(/\s+/g, "")}`} className="text-sm text-muted-foreground hover:text-gold transition-colors">
                        {office.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-gold" />
                      <a href={`mailto:${office.email}`} className="text-sm text-muted-foreground hover:text-gold transition-colors">{office.email}</a>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={0.3}>
            <OfficeLocationMap office={OFFICE_LOCATIONS[0]} />
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
