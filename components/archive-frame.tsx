import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

type ArchiveFrameProps = {
  children: ReactNode;
};

export function ArchiveFrame({ children }: ArchiveFrameProps) {
  return (
    <div className="archive-layer min-h-screen bg-background text-foreground">
      <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(72,123,255,0.1),transparent_30%),radial-gradient(circle_at_20%_20%,rgba(214,126,72,0.12),transparent_22%),linear-gradient(180deg,#f8f2e8_0%,#f4ede2_100%)]">
        <SiteHeader />
        {children}
        <SiteFooter />
      </div>
    </div>
  );
}
