import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk } from "next/font/google";
import Link from "next/link";
import { Suspense, ViewTransition } from "react";
import AccountBadge from "@/components/accounts/AccountBadge";
import SiteNav from "@/components/SiteNav";
import ThemePicker from "@/components/ThemePicker";
import TourStrip from "@/components/tour/TourStrip";
import Wordmark from "@/components/Wordmark";
import "./globals.css";

// Hanken Grotesk: a clear, friendly sans that stays readable small and calm when large. It is the
// only typeface on the site.
const hanken = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Alzara",
  description: "Hands-on lessons that help middle schoolers understand AI.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

const FOOTER_LINKS = [
  {
    title: "Learn",
    links: [
      { href: "/tour", label: "AI in one hour" },
      { href: "/modules", label: "All modules" },
      { href: "/games", label: "Games" },
      { href: "/lab", label: "AI Lab" },
      { href: "/daily", label: "Daily challenge" },
      { href: "/glossary", label: "Glossary" },
    ],
  },
  {
    title: "Your journey",
    links: [
      { href: "/badges", label: "Badges" },
      { href: "/certificate", label: "Certificate" },
    ],
  },
  {
    title: "Grown-ups",
    links: [
      { href: "/guide", label: "Course guide" },
      { href: "/parents", label: "Parent area" },
      { href: "/privacy", label: "Privacy" },
    ],
  },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // Themes live in app/globals.css: "daylight" (default) and "ink".
    <html lang="en" data-theme="daylight" className={`${hanken.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        {/* Runs before the first paint: the saved theme, and whether this student has started (the home page
            looks different then), so neither flashes the wrong one. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("alzara-theme");if(t&&/^(ink|daylight)$/.test(t))document.documentElement.dataset.theme=t;var g=function(k){return localStorage.getItem(k)||""};if(/completed":true/.test(g("ai-literacy-progress-v1"))||/\\[/.test(g("ai-literacy-course-v1"))||/\\d\\.\\d/.test(g("ai-literacy-places-v1")))document.documentElement.dataset.returning=""}catch(e){}})()`,
          }}
        />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <a
          href="#main"
          className="sr-only rounded-xl bg-primary px-4 py-2 font-semibold text-on-primary focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50"
        >
          Skip to content
        </a>
        <header className="sticky top-0 z-40 border-b border-line bg-canvas">
          <nav aria-label="Main" className="mx-auto max-w-[76rem] px-5 sm:px-8">
            <div className="flex h-16 items-center justify-between gap-3">
              <Link href="/" aria-label="Alzara home" className="shrink-0">
                <Wordmark />
              </Link>
              <SiteNav className="hidden h-full md:flex" />
              <div className="flex items-center gap-1.5">
                <SiteNav part="home" className="md:hidden" />
                <AccountBadge />
              </div>
            </div>
            {/* Phones: the other buttons on their own row, scrolling sideways only if the text is made bigger. */}
            <SiteNav part="rest" className="no-scrollbar -mx-5 h-11 justify-between overflow-x-auto px-3 md:hidden" />
          </nav>
        </header>
        {/* Only the browser can see the address, so this part waits for it. */}
        <Suspense fallback={null}>
          <TourStrip />
        </Suspense>
        <main id="main" tabIndex={-1} className="mx-auto w-full max-w-[76rem] flex-1 px-5 py-10 outline-none sm:px-8 sm:py-12">
          {/* Page changes dissolve into the next page ("page" animation in app/globals.css). */}
          <ViewTransition update="page" default="none">
            <div>{children}</div>
          </ViewTransition>
        </main>
        <footer className="mt-16 border-t border-line bg-canvas">
          <div className="mx-auto grid max-w-[76rem] gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.4fr_repeat(3,1fr)]">
            <div className="space-y-4">
              <div>
                <Wordmark />
              </div>
              <p className="max-w-xs text-sm leading-relaxed text-muted">
                A hands-on course in how artificial intelligence really works. Made by students, for students. No ads, no tracking.
              </p>
              <ThemePicker />
            </div>
            {FOOTER_LINKS.map((col) => (
              <nav key={col.title} aria-label={col.title} className="space-y-3">
                <p className="eyebrow">{col.title}</p>
                <ul className="space-y-2 text-sm">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-ink/80 hover:text-primary">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </footer>
      </body>
    </html>
  );
}
