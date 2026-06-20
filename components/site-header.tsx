import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <Link href="/" className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-sm font-semibold">
            mf
          </span>
          <div>
            <div className="text-sm font-semibold tracking-wide">{siteConfig.name}</div>
            <div className="text-xs text-muted">{siteConfig.shortDescription}</div>
          </div>
        </Link>

        <nav className="flex items-center gap-2 text-sm text-muted">
          {siteConfig.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 transition hover:bg-card hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
