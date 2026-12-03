import Link from "next/link";
import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-24 text-center">
      <SearchX className="mb-6 size-16 text-brand-gold" aria-hidden="true" />
      <p className="text-sm font-semibold uppercase tracking-widest text-primary">
        Error 404
      </p>
      <h1 className="mt-2 text-4xl font-bold text-primary md:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        The page you are looking for may have been moved, renamed, or never
        existed.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button size="lg">
          <Link href="/">Back to Home</Link>
        </Button>
      </div>
    </main>
  );
}
