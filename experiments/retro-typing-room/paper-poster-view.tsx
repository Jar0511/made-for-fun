import Link from "next/link";
import {
  type RetroTypingRoomViewProps,
  PaperPosterOverlay,
  PosterDivider,
  prompt,
  PromptText,
  ThemePicker,
  TypingTextarea,
} from "./retro-typing-room-shared";

export function PaperPosterView({
  activeThemeId,
  input,
  onInputChange,
  onThemeChange,
  stats,
}: RetroTypingRoomViewProps) {
  const posterWpm = String(stats.wpm).padStart(3, "0");
  const posterAccuracy = `${String(stats.accuracy).padStart(3, "0")}%`;
  const posterChars = `${String(input.length).padStart(3, "0")}/${String(prompt.length).padStart(3, "0")} CHAR`;

  return (
    <>
      <PaperPosterOverlay />
      <div className="relative mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-4xl flex-col gap-6">
        <header className="flex flex-wrap items-start justify-between gap-4 border border-(--typing-panel-border-strong) bg-[rgba(255,248,249,0.7)] px-4 py-3">
          <ThemePicker
            activeThemeId={activeThemeId}
            isPaperTheme
            onThemeChange={onThemeChange}
          />
          <Link
            href="/experiments"
            className="border border-(--typing-panel-border-strong) px-3 py-2 text-xs uppercase tracking-[0.18em] text-(--typing-text-soft) transition hover:bg-[rgba(255,255,255,0.4)]"
          >
            Back to archive
          </Link>
        </header>

        <section className="relative border-2 border-(--typing-panel-border-strong) bg-(--typing-page-shell) px-6 py-8 md:px-10 md:py-10">
          <div className="absolute left-6 top-0 h-7 w-16 -translate-y-1/2 -rotate-4 bg-[rgba(255,244,196,0.75)] mix-blend-multiply" />
          <div className="absolute right-10 top-0 h-7 w-20 -translate-y-1/2 rotate-6 bg-[rgba(255,244,196,0.68)] mix-blend-multiply" />
          <div className="pointer-events-none absolute bottom-0 left-[68%] top-0 w-px bg-[rgba(32,123,79,0.08)]" />
          <div className="pointer-events-none absolute right-3 top-24 -rotate-90 retro-mono text-[0.72rem] uppercase tracking-[0.34em] text-[rgba(32,123,79,0.55)]">
            Issue 03 / Archive Copy
          </div>
          <div
            className="pointer-events-none absolute inset-0 opacity-35"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(255,255,255,0.2), rgba(255,255,255,0)), radial-gradient(circle at top right, rgba(255,255,255,0.18), transparent 30%)",
            }}
          />
          <div className="relative">
            <div className="retro-mono text-[0.72rem] uppercase tracking-[0.28em] text-(--typing-accent-muted)">
              Experiment / Typing room
            </div>
            <h1
              className="retro-mono mt-5 text-4xl uppercase leading-[0.95] tracking-[0.08em] text-(--typing-text) md:text-6xl"
              style={{
                textShadow:
                  "2px 2px 0 rgba(197,90,116,0.22), -1px -1px 0 rgba(255,255,255,0.45)",
              }}
            >
              <span className="block">Retro</span>
              <span className="mt-2 block">Typing Room</span>
            </h1>
            <div className="retro-mono mt-4 max-w-md text-[0.72rem] uppercase leading-6 tracking-[0.24em] text-(--typing-text-muted)">
              Mechanical typing study issued on soft stock for evening practice circulation.
            </div>

            <PosterDivider />

            <div>
              <div className="retro-mono text-sm uppercase tracking-[0.32em] text-(--typing-accent-muted)">
                Prompt
              </div>
              <div className="mt-4 border border-(--typing-panel-border-strong) bg-(--typing-prompt-bg) px-4 py-4 md:px-5 md:py-5">
                <PromptText
                  input={input}
                  className="retro-mono text-base leading-8 text-(--typing-text) md:text-lg"
                />
              </div>
            </div>

            <PosterDivider />

            <div>
              <div className="retro-mono text-sm uppercase tracking-[0.32em] text-(--typing-accent-muted)">
                Input
              </div>
              <TypingTextarea
                className="retro-mono mt-4 min-h-48 w-full resize-none border border-(--typing-panel-border-strong) bg-(--typing-input-bg) px-4 py-4 text-base tracking-widest text-(--typing-text) outline-none transition placeholder:text-(--typing-placeholder) focus:border-(--typing-accent) focus:shadow-[0_0_0_1px_var(--typing-focus-ring)] md:px-5 md:py-5 md:text-lg"
                input={input}
                onInputChange={onInputChange}
              />
            </div>

            <PosterDivider />

            <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_220px]">
              <div
                className="retro-mono space-y-3 text-[1.6rem] uppercase leading-none tracking-[0.14em] text-(--typing-text) md:text-[2rem]"
                style={{ textShadow: "1px 1px 0 rgba(197,90,116,0.16)" }}
              >
                <div>{posterWpm} WPM</div>
                <div>{posterAccuracy} ACC</div>
                <div>{posterChars}</div>
              </div>

              <div className="flex flex-col items-start gap-6 self-end">
                <div className="retro-mono text-sm uppercase leading-7 tracking-[0.22em] text-(--typing-accent-muted)">
                  <div>Experiment No.03</div>
                  <div>Printed for internal use</div>
                  <div>Est.1987</div>
                </div>
                <div className="retro-mono -rotate-4 border border-(--typing-panel-border-strong) px-3 py-2 text-[0.72rem] uppercase tracking-[0.24em] text-(--typing-accent)">
                  Proofed / Internal
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
