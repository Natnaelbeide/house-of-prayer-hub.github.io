import { useEffect } from "react";
import { QueryClientProvider, type QueryClient } from "@tanstack/react-query";
import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  type ErrorComponentProps,
  useRouter,
} from "@tanstack/react-router";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { reportLovableError } from "@/lib/lovable-error-reporting";
import NotFound from "@/pages/NotFound";
import appCss from "../styles.css?url";

const SHARE_IMAGE =
  "https://houseofprayerdmv.org/__l5e/assets-v1/e6162113-9ca0-4dd9-b347-2a30f19d48e3/90-day-bible-guide.jpg";

const churchSchema = {
  "@context": "https://schema.org",
  "@type": "Church",
  name: "House of Prayer Church DMV",
  alternateName: "Foundation of the Apostles and Prophets International Ministry",
  url: "https://houseofprayerdmv.org",
  email: "contact@houseofprayer.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "3846 King St",
    addressLocality: "Alexandria",
    addressRegion: "VA",
    postalCode: "22302",
    addressCountry: "US",
  },
  sameAs: [
    "https://www.youtube.com/@rahabot",
    "https://www.facebook.com/share/1bngFxjwt3/?mibextid=wwXIfr",
    "https://www.tiktok.com/@apoheni",
  ],
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "14:00", closes: "18:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Friday", opens: "18:30", closes: "21:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Wednesday", opens: "20:00", closes: "21:30" },
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "House of Prayer Church DMV",
  url: "https://houseofprayerdmv.org",
};

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  // Site-wide defaults (ported from the old index.html); each route overrides title,
  // description and og tags through seoHead().
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1.0" },
      { title: "House of Prayer Church DMV | Foundation of the Apostles & Prophets" },
      {
        name: "description",
        content:
          "House of Prayer Church DMV in Alexandria, VA. Sunday service 2:00 PM, Friday night prayer, ministers class, Bible lessons and a 90-day reading tracker.",
      },
      { name: "author", content: "House of Prayer Church DMV" },
      { property: "og:title", content: "House of Prayer Church DMV" },
      {
        property: "og:description",
        content: "Join us in Alexandria, VA for worship, prayer and Bible teaching.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://houseofprayerdmv.org/" },
      { property: "og:site_name", content: "House of Prayer Church DMV" },
      { property: "og:image", content: SHARE_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:image", content: SHARE_IMAGE },
      { name: "theme-color", content: "#1B2A6B" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
      { name: "apple-mobile-web-app-title", content: "House of Prayer" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap",
      },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "icon", type: "image/png", sizes: "192x192", href: "/app-icon-192.png" },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(churchSchema) },
      { type: "application/ld+json", children: JSON.stringify(websiteSchema) },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFound,
  errorComponent: RootError,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <Outlet />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

function RootError({ error, reset }: ErrorComponentProps) {
  const router = useRouter();

  useEffect(() => {
    console.error(error);
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-heading text-3xl font-bold text-foreground">This page didn't load</h1>
        <p className="mt-3 text-muted-foreground">
          Something went wrong on our side. Please try again.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Try again
          </button>
          <Link
            to="/"
            className="rounded-md border border-border bg-card px-4 py-2 text-sm font-medium text-foreground hover:bg-muted"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}
