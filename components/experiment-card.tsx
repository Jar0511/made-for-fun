import Link from "next/link";
import { formatExperimentDate } from "@/lib/experiments/registry";
import type { ExperimentMeta } from "@/lib/experiments/types";
import { ExperimentBadge } from "./experiment-badge";

type ExperimentCardProps = {
  meta: ExperimentMeta;
};

export function ExperimentCard({ meta }: ExperimentCardProps) {
  return (
    <Link
      href={`/experiments/${meta.slug}`}
      className="group flex h-full flex-col justify-between rounded-[2rem] border border-line bg-card p-6 shadow-[0_20px_60px_rgba(63,45,23,0.08)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-foreground/15 hover:bg-white/85"
    >
      <div className="space-y-5">
        <div className="flex flex-wrap gap-2">
          <ExperimentBadge label={meta.status} tone="accent" />
          <ExperimentBadge label={meta.type} tone="accent2" />
        </div>

        <div>
          <h3 className="text-2xl font-semibold tracking-tight text-foreground transition group-hover:text-accent">
            {meta.title}
          </h3>
          <p className="mt-3 text-sm leading-7 text-muted">{meta.description}</p>
        </div>
      </div>

      <div className="mt-10 space-y-4">
        <div className="flex flex-wrap gap-2">
          {meta.tags.map((tag) => (
            <ExperimentBadge key={tag} label={tag} />
          ))}
        </div>

        <div className="flex items-center justify-between text-sm text-muted">
          <span>{formatExperimentDate(meta.date)}</span>
          <span className="transition group-hover:translate-x-1 group-hover:text-foreground">
            Open page
          </span>
        </div>
      </div>
    </Link>
  );
}
