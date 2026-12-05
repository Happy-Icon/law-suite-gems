import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { FIRM } from "@/lib/site-data";

export function Footer() {
  const staffLoginUrl = `${FIRM.pmsUrl}/auth`;

  return (
    <footer className="bg-[#0f1b2d] text-white">
      <div className="h-[2px] gold-gradient" />
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="mb-5 inline-block">
              <p className="font-serif text-2xl font-semibold tracking-wider">
                C <span className="font-logo text-[#c8a45c]">&amp;</span> E
              </p>
            </Link>
            <p className="text-sm leading-relaxed text-white/65">{FIRM.tagline}</p>
          </div>

          <div>
            <h4 className="mb-5 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#c8a45c]">
              Navigation
            </h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li><Link to="/about" className="hover:text-[#c8a45c]">About Us</Link></li>
              <li><Link to="/practice-areas" className="hover:text-[#c8a45c]">Practice Areas</Link></li>
              <li><Link to="/attorneys" className="hover:text-[#c8a45c]">Attorneys</Link></li>
              <li><Link to="/blog" className="hover:text-[#c8a45c]">Legal Insights</Link></li>
              <li><Link to="/contact" className="hover:text-[#c8a45c]">Book a Consultation</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-5 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#c8a45c]">
              Contact
            </h4>
            <ul className="space-y-4 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#c8a45c]" />
                <div className="space-y-1">
                  <p>Office: <a href={`tel:${FIRM.officePhone.replace(/\s+/g, "")}`} className="hover:text-[#c8a45c]">{FIRM.officePhone}</a></p>
                  <p>Cynthia Wambua: <a href={`tel:${FIRM.cynthiaPhone.replace(/\s+/g, "")}`} className="hover:text-[#c8a45c]">{FIRM.cynthiaPhone}</a></p>
                  <p>Ezra Nyariki: <a href={`tel:${FIRM.ezraPhone.replace(/\s+/g, "")}`} className="hover:text-[#c8a45c]">{FIRM.ezraPhone}</a></p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#c8a45c]" />
                <a href={`mailto:${FIRM.email}`} className="hover:text-[#c8a45c]">{FIRM.email}</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#c8a45c]" />
                <span>{FIRM.location}</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-5 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#c8a45c]">
              Office Hours
            </h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>{FIRM.hours.weekdays}</li>
              <li>{FIRM.hours.saturday}</li>
              <li>{FIRM.hours.sunday}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/50 md:flex-row">
          <p>&copy; {new Date().getFullYear()} {FIRM.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy" className="hover:text-[#c8a45c]">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-[#c8a45c]">Terms of Service</Link>
            <Link to="/disclaimer" className="hover:text-[#c8a45c]">Legal Disclaimer</Link>
            <a
              href={staffLoginUrl}
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-white/75 transition-colors hover:text-[#c8a45c]"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-[#c8a45c]" />
              Staff Login
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
