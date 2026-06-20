import { ExperimentCard } from "@/components/experiment-card";
import { getAllExperiments, getAllTags } from "@/lib/experiments/registry";

export function ArchiveExperimentList() {
  const experiments = getAllExperiments();
  const tags = getAllTags();

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 pb-16 pt-10 md:px-10 md:pt-16">
      <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.3em] text-accent">Archive index</p>
          <h1 className="max-w-4xl text-4xl font-semibold tracking-tight md:text-6xl">
            Experiments for the browser, collected in one light archive.
          </h1>
          <p className="max-w-2xl text-base leading-8 text-muted md:text-lg">
            A growing shelf of interface studies, playful sketches, and small web experiments. The
            archive layer stays consistent and easy to maintain, while each detail page can keep
            its own visual language.
          </p>
        </div>

        <aside className="rounded-[2rem] border border-line bg-card p-6 shadow-[0_20px_60px_rgba(63,45,23,0.08)] backdrop-blur">
          <p className="text-sm uppercase tracking-[0.2em] text-muted">Archive pulse</p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-[1.5rem] border border-line bg-background-soft p-4">
              <div className="text-3xl font-semibold">{experiments.length}</div>
              <div className="mt-2 text-sm text-muted">Experiments</div>
            </div>
            <div className="rounded-[1.5rem] border border-line bg-background-soft p-4">
              <div className="text-3xl font-semibold">{tags.length}</div>
              <div className="mt-2 text-sm text-muted">Tags</div>
            </div>
          </div>
          <p className="mt-5 text-sm leading-7 text-muted">
            The list pages now share one component, so `/` and `/experiments` stay in sync without
            duplicate markup.
          </p>
        </aside>
      </section>

      <section className="rounded-[2rem] border border-line bg-card p-6 shadow-[0_20px_60px_rgba(63,45,23,0.06)]">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-accent-2">Tags in rotation</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">Current archive vocabulary</h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-muted">
            Static metadata keeps the archive simple for now, which makes adding or editing entries
            straightforward.
          </p>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-line bg-background-soft px-3 py-1 text-xs text-muted"
            >
              {tag}
            </span>
          ))}
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {experiments.map((experiment) => (
          <ExperimentCard key={experiment.meta.slug} meta={experiment.meta} />
        ))}
      </section>
    </main>
  );
}
