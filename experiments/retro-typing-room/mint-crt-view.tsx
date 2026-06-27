import Link from "next/link";
import {
  type RetroTypingRoomViewProps,
  If,
  MintCrtOverlay,
  mintAsciiTitle,
  mintMobileAsciiTitle,
  prompt,
  PromptText,
  ThemePicker,
  TypingTextarea,
} from "./retro-typing-room-shared";

export function MintCrtView({
  activeThemeId,
  input,
  meta,
  onInputChange,
  onThemeChange,
  stats,
}: RetroTypingRoomViewProps) {
  const posterWpm = String(stats.wpm).padStart(3, "0");
  const posterAccuracy = `${String(stats.accuracy).padStart(3, "0")}%`;
  const posterChars = `${String(input.length).padStart(3, "0")}/${String(prompt.length).padStart(3, "0")}`;

  return (
    <>
      <MintCrtOverlay />
      <div className="relative mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-6xl flex-col gap-6 md:px-2">
        <header className="flex flex-col gap-4 border-b border-dashed border-(--typing-panel-border-strong) pb-5">
          <div className="retro-mono text-xs uppercase tracking-[0.28em] text-(--typing-accent-muted)">
            archive://experiments/retro-typing-room
          </div>
          <pre className="retro-mono overflow-x-auto text-[0.8rem] leading-3 text-(--typing-text) md:hidden">
            {mintMobileAsciiTitle.join("\n")}
          </pre>
          <pre className="hidden retro-mono overflow-x-auto text-[0.8rem] leading-4 text-(--typing-text) md:block">
            {mintAsciiTitle.join("\n")}
          </pre>
          <div className="retro-mono text-xs uppercase tracking-[0.18em] text-(--typing-text-muted)">
            low-lit practice terminal // internal build // sound-enabled
          </div>
          <ThemePicker
            activeThemeId={activeThemeId}
            isPaperTheme={false}
            onThemeChange={onThemeChange}
          />
          <Link
            href="/experiments"
            className="retro-mono self-start text-sm uppercase tracking-[0.14em] text-(--typing-text-soft) transition hover:text-(--typing-text)"
          >
            ▶ back to archive
          </Link>
        </header>

        <section className="flex flex-1 flex-col gap-5">
          <div className="overflow-x-auto border-y border-dashed border-(--typing-panel-border) py-4">
            <div className="retro-mono min-w-180 text-sm uppercase tracking-[0.12em] text-(--typing-text) md:text-base">
              <div className="grid grid-cols-[1.2fr_1fr_1fr_1.2fr] gap-4 border-b border-dashed border-(--typing-panel-border) pb-3 text-(--typing-accent-muted)">
                <span>WPM</span>
                <span>ACC</span>
                <span>CHAR</span>
                <span>PROGRESS</span>
              </div>
              <div className="grid grid-cols-[1.2fr_1fr_1fr_1.2fr] gap-4 pt-3">
                <span>{posterWpm}</span>
                <span>{posterAccuracy}</span>
                <span>{posterChars}</span>
                <span>{`${Math.round(stats.progress)}%`}</span>
              </div>
            </div>
          </div>

          <div className="border-t border-dashed border-(--typing-panel-border) pt-4">
            <div className="retro-mono text-sm uppercase tracking-[0.16em] text-(--typing-accent-muted)">
              Prompt
            </div>
            <div className="mt-3">
              <PromptText
                input={input}
                className="retro-mono text-base leading-8 text-(--typing-text) md:text-lg"
              />
            </div>
          </div>

          <div className="border-t border-dashed border-(--typing-panel-border) pt-4">
            <div className="retro-mono text-sm uppercase tracking-[0.16em] text-(--typing-accent-muted)">
              Input
            </div>
            <div className="mt-3 border-b border-dashed border-(--typing-panel-border) pb-3">
              <TypingTextarea
                className="retro-mono min-h-48 w-full resize-none bg-transparent text-base tracking-widest text-(--typing-text) outline-none placeholder:text-(--typing-placeholder) md:text-lg"
                input={input}
                onInputChange={onInputChange}
              />
            </div>
          </div>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-(--typing-panel-border) pt-4">
            <div className="retro-mono text-xs uppercase tracking-[0.16em] text-(--typing-text-muted)">
              tags: {meta.tags.join(" / ")}
            </div>
          </div>

          <If when={stats.complete}>
            <div className="border-t border-dashed border-(--typing-panel-border) pt-4">
              <p className="retro-mono text-sm uppercase tracking-[0.18em] text-(--typing-accent)">
                status signal: perfect pass. the room glows a little brighter.
              </p>
            </div>
          </If>
        </section>
      </div>
    </>
  );
}
