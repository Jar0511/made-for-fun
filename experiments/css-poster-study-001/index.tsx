import Link from "next/link";
import type { ExperimentDefinition, ExperimentMeta } from "@/lib/experiments/types";

function CssPosterStudy001({
  meta,
}: {
  meta: ExperimentMeta;
}) {
  return (
    <main className="min-h-screen bg-[#f5ecdd] text-[#141414]">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-8 px-5 py-5 md:px-8 md:py-8">
        <div className="flex items-center justify-between">
          <Link
            href="/experiments"
            className="rounded-full border border-black/10 bg-white/50 px-4 py-2 text-sm transition hover:bg-white"
          >
            Back to archive
          </Link>
          <span className="text-xs uppercase tracking-[0.3em] text-black/45">
            CSS poster study
          </span>
        </div>

        <section className="grid flex-1 gap-8 lg:grid-cols-[minmax(280px,360px)_minmax(0,1fr)]">
          <aside className="flex flex-col justify-between rounded-[2rem] border border-black/10 bg-white/50 p-7">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-black/45">Study note</p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
                {meta.title}
              </h1>
              <p className="mt-5 text-base leading-8 text-black/60">{meta.description}</p>
            </div>

            <div className="mt-8 space-y-5">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-black/45">Tags</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {meta.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-black/10 px-3 py-1 text-xs text-black/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <InfoCell label="Status" value={meta.status} />
                <InfoCell label="Type" value={meta.type} />
              </div>
            </div>
          </aside>

          <section className="relative overflow-hidden rounded-[2.5rem] border border-black/10 bg-[#f3e7d2] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.08)] md:p-8">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.6),transparent_40%)]" />
            <div className="relative grid min-h-[72vh] grid-rows-[auto_1fr_auto] rounded-[2rem] border border-black/10 bg-[#f7efe2] p-6 md:p-8">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.45em] text-black/35">
                    Poster / 001
                  </p>
                  <p className="mt-2 text-sm uppercase tracking-[0.35em] text-black/50">
                    Form, tension, rhythm
                  </p>
                </div>
                <div className="text-right text-xs uppercase tracking-[0.35em] text-black/35">
                  <div>Web graphic</div>
                  <div>CSS only shapes</div>
                </div>
              </div>

              <div className="relative mt-8 overflow-hidden rounded-[1.75rem] border border-black/10 bg-[#f4eadb]">
                <div className="absolute left-[8%] top-[10%] h-52 w-52 rounded-full bg-[#1d56f0]" />
                <div className="absolute right-[10%] top-[14%] h-44 w-44 rounded-full border-[24px] border-[#131313]" />
                <div className="absolute left-[20%] top-[38%] h-64 w-64 rotate-12 rounded-[3rem] border border-black/10 bg-[#ff5d38]" />
                <div className="absolute right-[18%] top-[42%] h-72 w-32 -rotate-12 rounded-full bg-[#ffe34f]" />
                <div className="absolute bottom-[12%] left-[10%] h-5 w-[72%] bg-[#131313]" />
                <div className="absolute bottom-[20%] right-[8%] h-[2px] w-[32%] bg-black/20" />
                <div className="absolute left-[12%] top-[18%] h-[2px] w-[42%] bg-black/20" />
                <div className="absolute left-[13%] top-[16%] text-[clamp(2.8rem,8vw,7.5rem)] font-semibold uppercase leading-none tracking-[-0.08em] text-[#131313]">
                  Poster
                </div>
                <div className="absolute left-[13%] top-[34%] max-w-[38ch] text-xs uppercase tracking-[0.45em] text-black/40 md:text-sm">
                  CSS GRAPHIC STUDY / BALANCE / SCALE / CONTRAST / LETTERFORM
                </div>
                <div className="absolute bottom-[15%] right-[9%] rotate-90 text-xs uppercase tracking-[0.45em] text-black/35">
                  MADE FOR FUN
                </div>
                <div className="absolute bottom-[8%] left-[12%] text-2xl font-medium uppercase tracking-[0.15em] text-[#131313] md:text-4xl">
                  001
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-4 border-t border-black/10 pt-5 md:flex-row md:items-end md:justify-between">
                <p className="max-w-2xl text-sm leading-7 text-black/55">
                  This page intentionally behaves like a self-contained canvas. There is no shared
                  article layout forcing it into a blog frame.
                </p>
                <div className="text-xs uppercase tracking-[0.35em] text-black/35">
                  {meta.date} / {meta.slug}
                </div>
              </div>
            </div>
          </section>
        </section>
      </div>
    </main>
  );
}

function InfoCell({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-[1.25rem] border border-black/10 bg-white/60 p-4">
      <div className="text-[11px] uppercase tracking-[0.25em] text-black/35">{label}</div>
      <div className="mt-2 text-sm font-medium uppercase tracking-[0.08em]">{value}</div>
    </div>
  );
}

const cssPosterStudy001: ExperimentDefinition = {
  meta: {
    title: "CSS Poster Study 001",
    slug: "css-poster-study-001",
    description:
      "A poster-style composition built from layered CSS shapes and editorial typography, meant as a visual study rather than a blog post.",
    date: "2026-06-19",
    tags: ["poster", "css-art", "layout", "study"],
    status: "published",
    type: "visual",
    featured: true,
  },
  Component: CssPosterStudy001,
};

export default cssPosterStudy001;
