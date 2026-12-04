import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { advocateEmailConfiguration, createAdvocateEmailLink, firmEmailConfiguration } from "@/lib/email-config";
import { consultationPracticeAreas, consultationRequestSchema } from "@/lib/consultation-request";

const offices = [
  {
    city: "Diani Beach",
    address: "5597-80401",
    address2: "Diani Beach, Kenya",
    phone: "+254 757 199 141",
    email: firmEmailConfiguration.generalInquiries,
  },
];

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
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validatedRequest = consultationRequestSchema.safeParse(formData);
    if (!validatedRequest.success) {
      toast({
        title: "Please check your details",
        description: "Complete each required field with valid information, then try again.",
        variant: "destructive",
      });
      return;
    }

    const request = validatedRequest.data;
    setSubmitting(true);

    const confirmationKey = `booking-${request.email}-${Date.now()}`;
    const { error } = await supabase.from("appointments").insert({
      client_name: request.name,
      client_email: request.email,
      client_phone: request.phone,
      practice_area: request.practiceArea,
      preferred_date: request.preferredDate || null,
      preferred_time: request.preferredTime || null,
      notes: request.message,
    });

    setSubmitting(false);

    if (error) {
      toast({
        title: "Something went wrong",
        description: "Please try again, or reach us directly using the contact details.",
        variant: "destructive",
      });
      return;
    }

    // Confirmation email — sent in the background, never blocks the booking.
    supabase.functions
      .invoke("send-transactional-email", {
        body: {
          templateName: "booking-confirmation",
          recipientEmail: request.email,
          idempotencyKey: confirmationKey,
          templateData: {
            name: request.name,
            practiceArea: request.practiceArea,
            date: request.preferredDate || null,
            time: request.preferredTime || null,
          },
        },
      })
      .catch(() => {});

    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      practiceArea: "",
      preferredDate: "",
      preferredTime: "",
      message: "",
    });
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
                      <label className="block text-sm font-medium mb-2">
                        Preferred Date <span className="text-muted-foreground font-normal">(optional)</span>
                      </label>
                      <input
                        type="date"
                        value={formData.preferredDate}
                        onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                        className="w-full px-4 py-3 bg-secondary border border-border rounded-sm text-sm focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Preferred Time <span className="text-muted-foreground font-normal">(optional)</span>
                      </label>
                      <input
                        type="time"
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

                  {submitted && (
                    <p className="text-sm text-gold">
                      Thank you — your inquiry has been received. The firm will respond as soon as possible.
                    </p>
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
            {offices.map((office, i) => (
              <ScrollReveal key={i} delay={i * 0.15}>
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

          {/* Map placeholder */}
          <ScrollReveal delay={0.3}>
            <div className="mt-16 aspect-[21/9] bg-muted rounded-sm flex items-center justify-center max-w-4xl mx-auto">
              <div className="text-center text-muted-foreground/40">
                <MapPin className="h-10 w-10 mx-auto mb-3 text-gold/30" />
                <p className="text-sm">[Insert Map / Google Maps Embed]</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
