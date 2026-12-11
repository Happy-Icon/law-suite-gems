import { attorneys } from "@/data/attorneys";

/**
 * Canonical host. celawllp.com (apex) 308-redirects to www on Vercel,
 * so every absolute URL (canonical, sitemap, OG) must use www or
 * Google sees a canonical that redirects elsewhere.
 */
export const SITE_URL = "https://www.celawllp.com";

export interface PageSeo {
  title: string;
  description: string;
  /** Absolute canonical URL for this route. */
  canonical: string;
  noindex?: boolean;
}

const HOME_DESCRIPTION =
  "C&E Law LLP (celawllp.com) — premier law firm in Diani Beach, Kenya for litigation, conveyancing and corporate law. Call +254 757 199 141.";

export const DEFAULT_SEO: PageSeo = {
  title: "C&E Law LLP | Premier Law Firm in Diani Beach, Kenya",
  description: HOME_DESCRIPTION,
  canonical: `${SITE_URL}/`,
};

const ROUTE_SEO: Record<string, Omit<PageSeo, "canonical">> = {
  "/": { title: DEFAULT_SEO.title, description: HOME_DESCRIPTION },
  "/about": {
    title: "About Us | C&E Law LLP Advocates, Diani Beach",
    description:
      "Learn about C&E Law LLP Advocates in Diani Beach, Kenya — our story, values and the legal counsel we provide with integrity, intelligence and results.",
  },
  "/practice-areas": {
    title: "Practice Areas | C&E Law LLP Advocates, Kenya",
    description:
      "Explore C&E Law LLP practice areas: conveyancing, litigation, family law, immigration, regulatory compliance and advisory services in Kenya.",
  },
  "/attorneys": {
    title: "Our Advocates | C&E Law LLP, Diani Beach Kenya",
    description:
      "Meet the advocates at C&E Law LLP in Diani Beach, Kenya, led by Partners Ezra Nyariki and Cynthia Wambua, Advocates of the High Court of Kenya.",
  },
  "/blog": {
    title: "Blog | C&E Law LLP Advocates, Diani Beach",
    description:
      "Legal insights and updates from C&E Law LLP Advocates, a law firm in Diani Beach, Kenya, on conveyancing, litigation, family and corporate law.",
  },
  "/contact": {
    title: "Contact Us | C&E Law LLP Advocates, Diani Beach",
    description:
      "Contact C&E Law LLP Advocates in Diani Beach, Kenya for a consultation. Call +254 757 199 141 or email info@celawllp.com.",
  },
};

/** Routes that hand off to the staff portal (app.celawllp.com) — never index them here. */
const NOINDEX_PATHS = new Set(["/staff/login", "/dashboard", "/reset-password"]);

/** Placeholder profile shipped in attorneys.ts — keep it out of the index until it has real content. */
const NOINDEX_ATTORNEY_IDS = new Set(["associate-1"]);

const notFoundSeo = (canonical: string): PageSeo => ({
  title: "Page Not Found | C&E Law LLP Advocates",
  description: "The page you requested could not be found on celawllp.com.",
  canonical,
  noindex: true,
});

/**
 * Resolve the SEO tags for a pathname. Pure — also covered by unit tests.
 * Unmatched paths (the SPA 404) resolve to a noindex result.
 */
export function resolveSeo(pathname: string): PageSeo {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const canonical = `${SITE_URL}${path === "/" ? "/" : path}`;

  if (NOINDEX_PATHS.has(path)) {
    return { ...DEFAULT_SEO, title: "Staff Portal | C&E Law LLP", canonical, noindex: true };
  }

  const attorneyMatch = path.match(/^\/attorneys\/([^/]+)$/);
  if (attorneyMatch) {
    const attorney = attorneys.find((a) => a.id === attorneyMatch[1]);
    if (!attorney) return notFoundSeo(canonical);
    return {
      title: `${attorney.name} | ${attorney.title} at C&E Law LLP Advocates`,
      description: `${attorney.name} is a ${attorney.title} at C&E Law LLP Advocates in Diani Beach, Kenya. Specialisations: ${attorney.specializations.join(", ")}.`,
      canonical,
      noindex: NOINDEX_ATTORNEY_IDS.has(attorney.id),
    };
  }

  const route = ROUTE_SEO[path];
  if (!route) return notFoundSeo(canonical);

  return { ...route, canonical };
}
