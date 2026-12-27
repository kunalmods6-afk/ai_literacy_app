import Link from "next/link";
import ModuleArt from "@/components/art/ModuleArt";

// Shown for any page that doesn't exist, like /course/99.

export default function NotFound() {
  return (
    <div data-unit={1} className="grid items-center gap-10 py-6 md:grid-cols-[1.3fr_1fr]">
      <div>
      <h1 className="text-4xl sm:text-5xl">We can&apos;t find that page</h1>
      <p className="mt-5 max-w-md text-lg text-muted">The page might have moved, or the link has a typo.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/modules" className="btn-primary rounded-2xl px-7 py-3.5 font-black">
          See all modules
        </Link>
        <Link href="/" className="btn-secondary rounded-2xl px-7 py-3.5 font-black">
          Go home
        </Link>
      </div>
      </div>
      <ModuleArt name="lost" className="h-52 w-52 justify-self-center" />
    </div>
  );
}
