import type { Metadata } from "next";
import { Lexend } from "next/font/google";
import Link from "next/link";
import "./globals.css";

// Lexend was designed to make reading easier, which fits a site for middle schoolers.
const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Explorers",
  description: "Hands-on lessons that help middle schoolers understand AI.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // Change data-theme to "teal", "grape" or "sky" to switch the color scheme.
    <html lang="en" data-theme="midnight" className={`${lexend.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <header className="border-b border-line bg-surface/80 backdrop-blur">
          <nav className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-lg text-on-primary">
                🤖
              </span>
              <span className="text-lg font-bold tracking-tight whitespace-nowrap">
                AI <span className="text-primary">Explorers</span>
              </span>
            </Link>
            <div className="flex gap-2">
              <Link href="/" className="btn-secondary rounded-xl px-4 py-2 text-sm font-bold">
                <span aria-hidden className="hidden sm:inline">🏠 </span>Home
              </Link>
              <Link href="/modules" className="btn-secondary rounded-xl px-4 py-2 text-sm font-bold">
                <span aria-hidden className="hidden sm:inline">📚 </span>Modules
              </Link>
            </div>
          </nav>
        </header>
        <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:py-12">{children}</main>
        <footer className="py-6 text-center text-sm text-muted">
          Made by students, for students. No sign-up, no tracking.
        </footer>
      </body>
    </html>
  );
}
