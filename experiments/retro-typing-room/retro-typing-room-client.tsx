"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { ExperimentMeta } from "@/lib/experiments/types";

type RetroTypingRoomClientProps = {
  meta: ExperimentMeta;
};

const prompt =
  "THE ROOM HUMS QUIETLY. YOUR FINGERS WAKE THE KEYS. EVERY SENTENCE BECOMES A LITTLE LIGHT INSIDE THE SCREEN.";

const typingAudioSources = [
  "/audio/1.wav",
  "/audio/2.wav",
  "/audio/3.wav",
  "/audio/4.wav",
  "/audio/5.wav",
  "/audio/6.wav",
];

const themeStorageKey = "retro-typing-room-theme";
const mintMobileAsciiTitle = [
  "██████╗ ███████╗████████╗██████╗  ██████╗ ",
  "██╔══██╗██╔════╝╚══██╔══╝██╔══██╗██╔═══██╗",
  "██████╔╝█████╗     ██║   ██████╔╝██║   ██║",
  "██╔══██╗██╔══╝     ██║   ██╔══██╗██║   ██║",
  "██║  ██║███████╗   ██║   ██║  ██║╚██████╔╝",
  "╚═╝  ╚═╝╚══════╝   ╚═╝   ╚═╝  ╚═╝ ╚═════╝ ",
  "",
  "  ████████╗██╗   ██╗██████╗ ██╗███╗   ██╗ ██████╗ ",
  "  ╚══██╔══╝╚██╗ ██╔╝██╔══██╗██║████╗  ██║██╔════╝ ",
  "     ██║    ╚████╔╝ ██████╔╝██║██╔██╗ ██║██║  ███╗",
  "     ██║     ╚██╔╝  ██╔═══╝ ██║██║╚██╗██║██║   ██║",
  "     ██║      ██║   ██║     ██║██║ ╚████║╚██████╔╝",
  "     ╚═╝      ╚═╝   ╚═╝     ╚═╝╚═╝  ╚═══╝ ╚═════╝ ",
];
const mintAsciiTitle = [
  "██████╗ ███████╗████████╗██████╗  ██████╗     ████████╗██╗   ██╗██████╗ ██╗███╗   ██╗ ██████╗ ",
  "██╔══██╗██╔════╝╚══██╔══╝██╔══██╗██╔═══██╗    ╚══██╔══╝╚██╗ ██╔╝██╔══██╗██║████╗  ██║██╔════╝ ",
  "██████╔╝█████╗     ██║   ██████╔╝██║   ██║       ██║    ╚████╔╝ ██████╔╝██║██╔██╗ ██║██║  ███╗",
  "██╔══██╗██╔══╝     ██║   ██╔══██╗██║   ██║       ██║     ╚██╔╝  ██╔═══╝ ██║██║╚██╗██║██║   ██║",
  "██║  ██║███████╗   ██║   ██║  ██║╚██████╔╝       ██║      ██║   ██║     ██║██║ ╚████║╚██████╔╝",
  "╚═╝  ╚═╝╚══════╝   ╚═╝   ╚═╝  ╚═╝ ╚═════╝        ╚═╝      ╚═╝   ╚═╝     ╚═╝╚═╝  ╚═══╝ ╚═════╝ ",
  "                                                                                              ",
];

const themeOptions = [
  {
    id: "mint",
    label: "Mint CRT",
    vars: {
      "--typing-page-bg": "#07110d",
      "--typing-page-shell": "#08130f",
      "--typing-panel-bg": "rgba(0, 0, 0, 0.25)",
      "--typing-panel-strong": "#0b1712",
      "--typing-panel-border": "rgba(142, 245, 203, 0.24)",
      "--typing-panel-border-strong": "rgba(137, 244, 197, 0.34)",
      "--typing-text": "#d9ffe8",
      "--typing-text-soft": "#c8ffde",
      "--typing-text-muted": "#9ecab0",
      "--typing-accent": "#8ef5cb",
      "--typing-accent-muted": "#7ccda8",
      "--typing-prompt-bg": "#03110b",
      "--typing-prompt-shadow": "rgba(25, 255, 155, 0.04)",
      "--typing-prompt-pending": "#5f8572",
      "--typing-prompt-correct": "#7bffbd",
      "--typing-prompt-wrong-bg": "#401515",
      "--typing-prompt-wrong-text": "#ffb6b6",
      "--typing-input-bg": "#020b07",
      "--typing-placeholder": "#446654",
      "--typing-focus-ring": "rgba(142, 245, 203, 0.2)",
      "--typing-glow-primary": "rgba(88, 255, 163, 0.22)",
      "--typing-glow-secondary": "rgba(75, 188, 255, 0.1)",
      "--typing-scanline": "rgba(190, 255, 220, 0.08)",
      "--typing-shell-shadow": "0 0 80px rgba(0, 0, 0, 0.45)",
    },
  },
  {
    id: "paper",
    label: "Paper Poster",
    vars: {
      "--typing-page-bg": "#f7d8df",
      "--typing-page-shell": "#fbe7eb",
      "--typing-panel-bg": "rgba(255, 244, 246, 0.84)",
      "--typing-panel-strong": "#f2d8df",
      "--typing-panel-border": "rgba(32, 123, 79, 0.22)",
      "--typing-panel-border-strong": "rgba(32, 123, 79, 0.32)",
      "--typing-text": "#207B4F",
      "--typing-text-soft": "#207B4F",
      "--typing-text-muted": "#4c8d6d",
      "--typing-accent": "#207B4F",
      "--typing-accent-muted": "#207B4F",
      "--typing-prompt-bg": "#fff1f3",
      "--typing-prompt-shadow": "transparent",
      "--typing-prompt-pending": "#97a79f",
      "--typing-prompt-correct": "#207B4F",
      "--typing-prompt-wrong-bg": "#8e5364",
      "--typing-prompt-wrong-text": "#fff1f3",
      "--typing-input-bg": "#fff6f7",
      "--typing-placeholder": "#b18b93",
      "--typing-focus-ring": "rgba(32, 123, 79, 0.22)",
      "--typing-glow-primary": "transparent",
      "--typing-glow-secondary": "transparent",
      "--typing-scanline": "rgba(184, 132, 146, 0.04)",
      "--typing-shell-shadow": "0 0 0 rgba(0, 0, 0, 0)",
    },
  },
] as const;

type ThemeOption = (typeof themeOptions)[number];

export function RetroTypingRoomClient({
  meta,
}: RetroTypingRoomClientProps) {
  const [input, setInput] = useState("");
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [activeThemeId, setActiveThemeId] = useState<ThemeOption["id"]>("mint");
  const audioPoolRef = useRef<HTMLAudioElement[]>([]);

  useEffect(() => {
    audioPoolRef.current = typingAudioSources.map((source) => {
      const audio = new Audio(source);
      audio.preload = "auto";
      return audio;
    });

    return () => {
      audioPoolRef.current.forEach((audio) => {
        audio.pause();
        audio.src = "";
      });
      audioPoolRef.current = [];
    };
  }, []);

  useEffect(() => {
    try {
      const savedThemeId = window.localStorage.getItem(themeStorageKey);

      if (savedThemeId && themeOptions.some((theme) => theme.id === savedThemeId)) {
        setActiveThemeId(savedThemeId as ThemeOption["id"]);
      }
    } catch {
      // Ignore storage access issues and fall back to the default theme.
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(themeStorageKey, activeThemeId);
    } catch {
      // Ignore storage access issues; the theme will still work for this session.
    }
  }, [activeThemeId]);

  const stats = useMemo(() => {
    const typedChars = input.length;
    const matchedChars = input.split("").filter((char, index) => char === prompt[index]).length;
    const accuracy = typedChars === 0 ? 100 : Math.round((matchedChars / typedChars) * 100);
    const elapsedMinutes =
      startedAt === null ? 0 : Math.max((Date.now() - startedAt) / 1000 / 60, 1 / 60);
    const wpm = typedChars === 0 ? 0 : Math.round(typedChars / 5 / elapsedMinutes);

    return {
      progress: Math.min((typedChars / prompt.length) * 100, 100),
      accuracy,
      wpm,
      complete: typedChars >= prompt.length && input === prompt,
    };
  }, [input, startedAt]);

  const playRandomTypingSound = () => {
    const audioPool = audioPoolRef.current;

    if (audioPool.length === 0) {
      return;
    }

    const audio = audioPool[Math.floor(Math.random() * audioPool.length)];
    audio.currentTime = 0;
    void audio.play().catch(() => {
      // Ignore autoplay-related rejections; the next keypress will retry.
    });
  };

  const activeTheme = themeOptions.find((theme) => theme.id === activeThemeId) ?? themeOptions[0];
  const themeStyle = activeTheme.vars as CSSProperties;
  const isPaperTheme = activeThemeId === "paper";
  const posterWpm = String(stats.wpm).padStart(3, "0");
  const posterAccuracy = `${String(stats.accuracy).padStart(3, "0")}%`;
  const posterChars = `${String(input.length).padStart(3, "0")}/${String(prompt.length).padStart(3, "0")} CHAR`;

  return (
    <main
      className="relative min-h-screen overflow-hidden bg-(--typing-page-bg) px-5 py-6 text-(--typing-text) md:px-8 md:py-8"
      style={themeStyle}
    >
      {isPaperTheme ? (
        <>
          <div
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 18%, rgba(255,255,255,0.42) 0, transparent 18%), radial-gradient(circle at 80% 14%, rgba(255,255,255,0.26) 0, transparent 16%), linear-gradient(180deg, rgba(255,255,255,0.2), rgba(255,255,255,0)), repeating-linear-gradient(0deg, transparent 0, transparent 22px, rgba(146,108,118,0.04) 22px, rgba(146,108,118,0.04) 23px), repeating-linear-gradient(90deg, rgba(88,64,54,0.018) 0, rgba(88,64,54,0.018) 1px, transparent 1px, transparent 5px)",
            }}
          />
          <div className="pointer-events-none absolute inset-0 opacity-30 mix-blend-multiply">
            <div
              className="h-full w-full"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 15% 20%, rgba(117,84,64,0.14) 0 1px, transparent 1px), radial-gradient(circle at 75% 65%, rgba(117,84,64,0.1) 0 1px, transparent 1px), radial-gradient(circle at 40% 80%, rgba(117,84,64,0.08) 0 1px, transparent 1px)",
                backgroundSize: "18px 18px, 24px 24px, 30px 30px",
              }}
            />
          </div>

          <div className="relative mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-4xl flex-col gap-6">
            <header className="flex flex-wrap items-start justify-between gap-4 border border-(--typing-panel-border-strong) bg-[rgba(255,248,249,0.7)] px-4 py-3">
              <ThemePicker
                activeThemeId={activeThemeId}
                isPaperTheme={isPaperTheme}
                onThemeChange={setActiveThemeId}
              />
              <Link
                href="/experiments"
                className="border border-(--typing-panel-border-strong) px-3 py-2 text-xs uppercase tracking-[0.18em] text-(--typing-text-soft) transition hover:bg-[rgba(255,255,255,0.4)]"
              >
                Back to archive
              </Link>
            </header>

            <section className="relative border-2 border-(--typing-panel-border-strong) bg-(--typing-page-shell) px-6 py-8 md:px-10 md:py-10">
              <div className="absolute left-6 top-0 h-7 w-16 -translate-y-1/2 rotate-[-4deg] bg-[rgba(255,244,196,0.75)] mix-blend-multiply" />
              <div className="absolute right-10 top-0 h-7 w-20 -translate-y-1/2 rotate-[6deg] bg-[rgba(255,244,196,0.68)] mix-blend-multiply" />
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
                    <p className="retro-mono text-base leading-8 text-(--typing-text) md:text-lg">
                      {Array.from(prompt).map((char, index) => {
                        const typed = input[index];
                        const isCorrect = typed === char;
                        const isWrong = typed !== undefined && typed !== char;

                        return (
                          <span
                            key={`${char}-${index}`}
                            className={
                              isWrong
                                ? "bg-(--typing-prompt-wrong-bg) text-(--typing-prompt-wrong-text)"
                                : isCorrect
                                  ? "text-(--typing-prompt-correct)"
                                  : "text-(--typing-prompt-pending)"
                            }
                          >
                            {char}
                          </span>
                        );
                      })}
                    </p>
                  </div>
                </div>

                <PosterDivider />

                <div>
                  <div className="retro-mono text-sm uppercase tracking-[0.32em] text-(--typing-accent-muted)">
                    Input
                  </div>
                  <textarea
                    id="typing-room-input"
                    value={input}
                    onChange={(event) => {
                      const nextValue = event.target.value.toUpperCase().slice(0, prompt.length);

                      if (startedAt === null && nextValue.length > 0) {
                        setStartedAt(Date.now());
                      }

                      if (nextValue.length > input.length) {
                        playRandomTypingSound();
                      }

                      setInput(nextValue);
                    }}
                    placeholder="START TYPING..."
                    className="retro-mono mt-4 min-h-48 w-full resize-none border border-(--typing-panel-border-strong) bg-(--typing-input-bg) px-4 py-4 text-base tracking-[0.1em] text-(--typing-text) outline-none transition placeholder:text-(--typing-placeholder) focus:border-(--typing-accent) focus:shadow-[0_0_0_1px_var(--typing-focus-ring)] md:px-5 md:py-5 md:text-lg"
                    spellCheck={false}
                    autoCapitalize="characters"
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
                    <div className="retro-mono rotate-[-4deg] border border-(--typing-panel-border-strong) px-3 py-2 text-[0.72rem] uppercase tracking-[0.24em] text-(--typing-accent)">
                      Proofed / Internal
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </>
      ) : (
        <>
          <div
            className="pointer-events-none absolute inset-0 opacity-35"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to bottom, var(--typing-scanline) 0, var(--typing-scanline) 1px, transparent 1px, transparent 4px)",
            }}
          />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,var(--typing-glow-primary),transparent_35%),radial-gradient(circle_at_bottom,var(--typing-glow-secondary),transparent_30%)]" />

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
                isPaperTheme={isPaperTheme}
                onThemeChange={setActiveThemeId}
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
                <div className="retro-mono min-w-[720px] text-sm uppercase tracking-[0.12em] text-(--typing-text) md:text-base">
                  <div className="grid grid-cols-[1.2fr_1fr_1fr_1.2fr] gap-4 border-b border-dashed border-(--typing-panel-border) pb-3 text-(--typing-accent-muted)">
                    <span>WPM</span>
                    <span>ACC</span>
                    <span>CHAR</span>
                    <span>PROGRESS</span>
                  </div>
                  <div className="grid grid-cols-[1.2fr_1fr_1fr_1.2fr] gap-4 pt-3">
                    <span>{posterWpm}</span>
                    <span>{posterAccuracy}</span>
                    <span>{posterChars.replace(" CHAR", "")}</span>
                    <span>{`${Math.round(stats.progress)}%`}</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-dashed border-(--typing-panel-border) pt-4">
                <div className="retro-mono text-sm uppercase tracking-[0.16em] text-(--typing-accent-muted)">
                  Prompt
                </div>
                <div className="mt-3">
                  <p className="retro-mono text-base leading-8 text-(--typing-text) md:text-lg">
                    {Array.from(prompt).map((char, index) => {
                      const typed = input[index];
                      const isCorrect = typed === char;
                      const isWrong = typed !== undefined && typed !== char;

                      return (
                        <span
                          key={`${char}-${index}`}
                          className={
                            isWrong
                              ? "bg-(--typing-prompt-wrong-bg) text-(--typing-prompt-wrong-text)"
                              : isCorrect
                                ? "text-(--typing-prompt-correct)"
                                : "text-(--typing-prompt-pending)"
                          }
                        >
                          {char}
                        </span>
                      );
                    })}
                  </p>
                </div>
              </div>

              <div className="border-t border-dashed border-(--typing-panel-border) pt-4">
                <div className="retro-mono text-sm uppercase tracking-[0.16em] text-(--typing-accent-muted)">
                  Input
                </div>
                <div className="mt-3 border-b border-dashed border-(--typing-panel-border) pb-3">
                  <textarea
                    id="typing-room-input"
                    value={input}
                    onChange={(event) => {
                      const nextValue = event.target.value.toUpperCase().slice(0, prompt.length);

                      if (startedAt === null && nextValue.length > 0) {
                        setStartedAt(Date.now());
                      }

                      if (nextValue.length > input.length) {
                        playRandomTypingSound();
                      }

                      setInput(nextValue);
                    }}
                    placeholder="START TYPING..."
                    className="retro-mono min-h-48 w-full resize-none bg-transparent text-base tracking-[0.1em] text-(--typing-text) outline-none placeholder:text-(--typing-placeholder) md:text-lg"
                    spellCheck={false}
                    autoCapitalize="characters"
                  />
                </div>
              </div>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-(--typing-panel-border) pt-4">
                <div className="retro-mono text-xs uppercase tracking-[0.16em] text-(--typing-text-muted)">
                  tags: {meta.tags.join(" / ")}
                </div>
              </div>

              {stats.complete ? (
                <div className="border-t border-dashed border-(--typing-panel-border) pt-4">
                  <p className="retro-mono text-sm uppercase tracking-[0.18em] text-(--typing-accent)">
                    status signal: perfect pass. the room glows a little brighter.
                  </p>
                </div>
              ) : null}
            </section>
          </div>
        </>
      )}
    </main>
  );
}

function ThemePicker({
  activeThemeId,
  isPaperTheme,
  onThemeChange,
}: {
  activeThemeId: ThemeOption["id"];
  isPaperTheme: boolean;
  onThemeChange: (themeId: ThemeOption["id"]) => void;
}) {
  return (
    <div
      className={
        isPaperTheme
          ? "flex flex-wrap items-center gap-2"
          : "flex flex-col items-start gap-1"
      }
    >
      {themeOptions.map((theme) => {
        const isActive = theme.id === activeThemeId;

        return (
          <button
            key={theme.id}
            type="button"
            onClick={() => onThemeChange(theme.id)}
            className={
              isPaperTheme
                ? `border px-3 py-2 text-xs uppercase tracking-[0.18em] transition ${
                    isActive
                      ? "border-(--typing-panel-border-strong) bg-(--typing-accent) text-[#fff7f0]"
                      : "border-(--typing-panel-border) text-(--typing-text-soft) hover:bg-[rgba(255,255,255,0.35)]"
                  }`
                : `retro-mono bg-transparent px-0 py-0 text-sm uppercase tracking-[0.14em] transition ${
                    isActive
                      ? "text-(--typing-accent)"
                      : "text-(--typing-text-soft) hover:text-(--typing-text)"
                  }`
            }
          >
            {isPaperTheme ? theme.label : `${isActive ? "> " : "  "}${theme.label}`}
          </button>
        );
      })}
    </div>
  );
}

function PosterDivider() {
  return <div className="my-8 h-px w-full bg-(--typing-panel-border-strong)" />;
}
