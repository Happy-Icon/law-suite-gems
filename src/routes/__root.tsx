import { HeadContent, Link, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Toaster } from "sonner";
import appCss from "@/styles.css?url";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FIRM } from "@/lib/site-data";

const legalServiceJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: FIRM.name,
  url: FIRM.siteUrl,
  email: FIRM.email,
  telephone: FIRM.officePhone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "5597-80401, Diani Beach",
    addressLocality: "Diani Beach",
    addressRegion: "Kwale County",
    addressCountry: "KE",
  },
  areaServed: ["Diani Beach", "Kwale County", "Mombasa", "Kenya"],
  openingHours: "Mo-Fr 08:00-17:00",
});

function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 py-20 text-center">
      <p className="font-serif text-6xl font-bold text-[#0f1b2d]">404</p>
      <h1 className="mt-4 font-serif text-2xl font-semibold">Page not found</h1>
      <p className="mt-2 text-sm text-slate-600">
        The page you requested could not be found or has moved.
      </p>
      <Link
        to="/"
        className="gold-gradient mt-6 rounded-sm px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#0f1b2d]"
      >
        Return Home
      </Link>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "C & E Law LLP Advocates — Diani Beach, Kenya" },
      {
        name: "description",
        content:
          "Advocates of the High Court of Kenya in Diani Beach, Kwale County. Conveyancing, Litigation, Family Law, Immigration, Regulatory Compliance, and Legal Advisory.",
      },
      { property: "og:site_name", content: FIRM.name },
      { property: "og:title", content: "C & E Law LLP Advocates — Diani Beach, Kenya" },
      { property: "og:description", content: FIRM.tagline },
      { property: "og:type", content: "website" },
      { property: "og:url", content: FIRM.siteUrl },
      { property: "og:image", content: `${FIRM.siteUrl}/images/about-firm.jpg` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,400&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootLayout,
  notFoundComponent: NotFoundPage,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: legalServiceJsonLd }} />
      </head>
      <body className="flex min-h-screen flex-col">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootLayout() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <Toaster richColors position="top-right" />
    </>
  );
}
