import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import { firmEmailConfiguration } from "@/lib/email-config";

const pmsUrl = (import.meta.env.VITE_PMS_URL || "https://app.celawllp.com").replace(/\/+$/, "");

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Gold divider */}
      <div className="h-[2px] gold-gradient" />

      <div className="container mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-block mb-6">
              <p className="text-2xl font-serif font-semibold tracking-wider">
                C <span className="font-logo text-gold">&</span> E
              </p>
            </Link>
            <p className="text-sm text-primary-foreground/60 leading-relaxed">
              [Insert brief firm tagline or mission statement here]
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest mb-6 text-gold font-sans">
              Navigation
            </h4>
            <ul className="space-y-3">
              {["About", "Practice Areas", "Attorneys", "Blog", "Contact"].map((item) =>
              <li key={item}>
                  <Link
                  to={`/${item.toLowerCase().replace(" ", "-")}`}
                  className="text-sm text-primary-foreground/60 hover:text-gold transition-colors duration-300">
                  
                    {item}
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest mb-6 text-gold font-sans">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 mt-0.5 text-gold" />
                <div className="text-sm text-primary-foreground/60">
                  <p>Office: <a href="tel:+254757199141" className="hover:text-gold transition-colors">+254 757 199 141</a></p>
                  <p>Cynthia Wambua: <a href="tel:+254708512408" className="hover:text-gold transition-colors">+254 708 512 408</a></p>
                  <p>Ezra Nyariki: <a href="tel:+254704285692" className="hover:text-gold transition-colors">+254 704 285 692</a></p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 mt-0.5 text-gold" />
                <a href={`mailto:${firmEmailConfiguration.generalInquiries}`} className="text-sm text-primary-foreground/60 hover:text-gold transition-colors">{firmEmailConfiguration.generalInquiries}</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 text-gold" />
                <span className="text-sm text-primary-foreground/60">5597-80401, Diani Beach, Kenya.</span>
              </li>
            </ul>
          </div>

          {/* Office Hours */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest mb-6 text-gold font-sans">
              Office Hours
            </h4>
            <ul className="space-y-3 text-sm text-primary-foreground/60">
              <li>Monday – Friday</li>
              <li>8am - 5pm</li>
              <li className="pt-2">Saturday</li>
              <li>​Closed</li>
              <li className="pt-2">Sunday</li>
              <li>Closed</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-primary-foreground/40">
            © {new Date().getFullYear()} C & E Law Firm. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-primary-foreground/40">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gold transition-colors">Disclaimer</a>
            <a href={`${pmsUrl}/auth`} className="hover:text-gold transition-colors">Staff Login</a>
          </div>
        </div>
      </div>
    </footer>);

};

export default Footer;