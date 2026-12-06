import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import Link from "next/link";
import "./globals.css";

// Nunito: a rounded font that matches the round, chunky "path" theme and stays easy to read.
const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Explorers",
  description: "Hands-on lessons that help middle schoolers understand AI.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // Change data-theme to "midnight", "teal", "grape" or "sky" to switch the color scheme.
    <html lang="en" data-theme="path" className={`${nunito.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <header className="border-b-2 border-line bg-surface">
          <nav className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3">
            <Link href="/" className="flex min-w-0 items-center gap-2">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-primary text-sm font-black text-on-primary shadow-[0_3px_0_var(--primary-strong)]">
                AI
              </span>
              <span className="text-lg font-black tracking-tight whitespace-nowrap sm:text-xl">
                AI <span className="text-primary">Explorers</span>
              </span>
            </Link>
            <div className="flex gap-2">
              <Link href="/" className="btn-secondary rounded-xl px-3 py-2 text-sm font-extrabold sm:px-4">
                Home
              </Link>
              <Link href="/modules" className="btn-secondary rounded-xl px-3 py-2 text-sm font-extrabold sm:px-4">
                Modules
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
