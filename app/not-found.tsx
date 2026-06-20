import Link from "next/link";
import { ArchiveFrame } from "@/components/archive-frame";

export default function NotFound() {
  return (
    <ArchiveFrame>
      <main className="mx-auto flex min-h-[70vh] w-full max-w-4xl items-center px-6 py-20 md:px-10">
        <div className="rounded-[2rem] border border-line bg-card p-10 shadow-[0_20px_60px_rgba(63,45,23,0.08)] backdrop-blur">
          <p className="text-sm uppercase tracking-[0.25em] text-accent">404</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight">This experiment is missing.</h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-muted">
            The archive entry you requested does not exist yet, or its slug has changed.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/"
              className="rounded-full border border-line bg-background-soft px-5 py-3 text-sm font-medium text-foreground transition hover:border-accent/40 hover:bg-white/80"
            >
              Back home
            </Link>
            <Link
              href="/experiments"
              className="rounded-full border border-line px-5 py-3 text-sm font-medium text-muted transition hover:border-foreground/20 hover:text-foreground"
            >
              Browse archive
            </Link>
          </div>
        </div>
      </main>
    </ArchiveFrame>
  );
}
