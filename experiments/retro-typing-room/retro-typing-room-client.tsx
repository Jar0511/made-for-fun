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

const themeOptions = [
  {
    id: "mint",
    label: "Mint CRT",
    vars: {
      "--typing-page-bg": "#07110d",
      "--typing-page-shell": "#08130f",
      "--typing-panel-bg": "rgba(0, 0, 0, 0.25)",
      "--typing-panel-strong": "#0b1712",
      "--typing-panel-border": "rgba(142, 245, 203, 0.15)",
      "--typing-panel-border-strong": "rgba(137, 244, 197, 0.2)",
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
    id: "amber",
    label: "Amber DOS",
    vars: {
      "--typing-page-bg": "#140d05",
      "--typing-page-shell": "#181006",
      "--typing-panel-bg": "rgba(20, 10, 0, 0.34)",
      "--typing-panel-strong": "#1f1407",
      "--typing-panel-border": "rgba(255, 188, 92, 0.18)",
      "--typing-panel-border-strong": "rgba(255, 188, 92, 0.24)",
      "--typing-text": "#ffe4b6",
      "--typing-text-soft": "#ffdba4",
      "--typing-text-muted": "#d2ae73",
      "--typing-accent": "#ffbc5c",
      "--typing-accent-muted": "#e5a446",
      "--typing-prompt-bg": "#1a1005",
      "--typing-prompt-shadow": "rgba(255, 182, 70, 0.06)",
      "--typing-prompt-pending": "#8f7147",
      "--typing-prompt-correct": "#ffd079",
      "--typing-prompt-wrong-bg": "#4e2117",
      "--typing-prompt-wrong-text": "#ffc0a6",
      "--typing-input-bg": "#120b03",
      "--typing-placeholder": "#87633d",
      "--typing-focus-ring": "rgba(255, 188, 92, 0.24)",
      "--typing-glow-primary": "rgba(255, 166, 59, 0.22)",
      "--typing-glow-secondary": "rgba(255, 220, 140, 0.08)",
      "--typing-scanline": "rgba(255, 214, 149, 0.08)",
      "--typing-shell-shadow": "0 0 80px rgba(0, 0, 0, 0.45)",
    },
  },
  {
    id: "ice",
    label: "Ice Terminal",
    vars: {
      "--typing-page-bg": "#071019",
      "--typing-page-shell": "#0a1620",
      "--typing-panel-bg": "rgba(3, 10, 20, 0.34)",
      "--typing-panel-strong": "#0d1822",
      "--typing-panel-border": "rgba(114, 228, 255, 0.16)",
      "--typing-panel-border-strong": "rgba(114, 228, 255, 0.22)",
      "--typing-text": "#ddf7ff",
      "--typing-text-soft": "#c7f0ff",
      "--typing-text-muted": "#98c6d4",
      "--typing-accent": "#72e4ff",
      "--typing-accent-muted": "#63c4df",
      "--typing-prompt-bg": "#07131c",
      "--typing-prompt-shadow": "rgba(114, 228, 255, 0.05)",
      "--typing-prompt-pending": "#5d8190",
      "--typing-prompt-correct": "#8cecff",
      "--typing-prompt-wrong-bg": "#2d213e",
      "--typing-prompt-wrong-text": "#ffcbf4",
      "--typing-input-bg": "#040c14",
      "--typing-placeholder": "#4c6a79",
      "--typing-focus-ring": "rgba(114, 228, 255, 0.2)",
      "--typing-glow-primary": "rgba(114, 228, 255, 0.2)",
      "--typing-glow-secondary": "rgba(111, 138, 255, 0.1)",
      "--typing-scanline": "rgba(199, 245, 255, 0.08)",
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
      className="relative min-h-screen overflow-hidden bg-[var(--typing-page-bg)] px-5 py-6 text-[var(--typing-text)] md:px-8 md:py-8"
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
            <header className="flex flex-wrap items-start justify-between gap-4 border border-[var(--typing-panel-border-strong)] bg-[rgba(255,248,249,0.7)] px-4 py-3">
              <ThemePicker
                activeThemeId={activeThemeId}
                isPaperTheme={isPaperTheme}
                onThemeChange={setActiveThemeId}
              />
              <Link
                href="/experiments"
                className="border border-[var(--typing-panel-border-strong)] px-3 py-2 text-xs uppercase tracking-[0.18em] text-[var(--typing-text-soft)] transition hover:bg-[rgba(255,255,255,0.4)]"
              >
                Back to archive
              </Link>
            </header>

            <section className="relative border-2 border-[var(--typing-panel-border-strong)] bg-[var(--typing-page-shell)] px-6 py-8 md:px-10 md:py-10">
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
                <div className="retro-mono text-[0.72rem] uppercase tracking-[0.28em] text-[var(--typing-accent-muted)]">
                  Experiment / Typing room
                </div>
                <h1
                  className="retro-mono mt-5 text-4xl uppercase leading-[0.95] tracking-[0.08em] text-[var(--typing-text)] md:text-6xl"
                  style={{
                    textShadow:
                      "2px 2px 0 rgba(197,90,116,0.22), -1px -1px 0 rgba(255,255,255,0.45)",
                  }}
                >
                  <span className="block">Retro</span>
                  <span className="mt-2 block">Typing Room</span>
                </h1>
                <div className="retro-mono mt-4 max-w-md text-[0.72rem] uppercase leading-6 tracking-[0.24em] text-[var(--typing-text-muted)]">
                  Mechanical typing study issued on soft stock for evening practice circulation.
                </div>

                <PosterDivider />

                <div>
                  <div className="retro-mono text-sm uppercase tracking-[0.32em] text-[var(--typing-accent-muted)]">
                    Prompt
                  </div>
                  <div className="mt-4 border border-[var(--typing-panel-border-strong)] bg-[var(--typing-prompt-bg)] px-4 py-4 md:px-5 md:py-5">
                    <p className="retro-mono text-base leading-8 text-[var(--typing-text)] md:text-lg">
                      {Array.from(prompt).map((char, index) => {
                        const typed = input[index];
                        const isCorrect = typed === char;
                        const isWrong = typed !== undefined && typed !== char;

                        return (
                          <span
                            key={`${char}-${index}`}
                            className={
                              isWrong
                                ? "bg-[var(--typing-prompt-wrong-bg)] text-[var(--typing-prompt-wrong-text)]"
                                : isCorrect
                                  ? "text-[var(--typing-prompt-correct)]"
                                  : "text-[var(--typing-prompt-pending)]"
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
                  <div className="retro-mono text-sm uppercase tracking-[0.32em] text-[var(--typing-accent-muted)]">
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
                    className="retro-mono mt-4 min-h-48 w-full resize-none border border-[var(--typing-panel-border-strong)] bg-[var(--typing-input-bg)] px-4 py-4 text-base tracking-[0.1em] text-[var(--typing-text)] outline-none transition placeholder:text-[var(--typing-placeholder)] focus:border-[var(--typing-accent)] focus:shadow-[0_0_0_1px_var(--typing-focus-ring)] md:px-5 md:py-5 md:text-lg"
                    spellCheck={false}
                    autoCapitalize="characters"
                  />
                </div>

                <PosterDivider />

                <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_220px]">
                  <div
                    className="retro-mono space-y-3 text-[1.6rem] uppercase leading-none tracking-[0.14em] text-[var(--typing-text)] md:text-[2rem]"
                    style={{ textShadow: "1px 1px 0 rgba(197,90,116,0.16)" }}
                  >
                    <div>{posterWpm} WPM</div>
                    <div>{posterAccuracy} ACC</div>
                    <div>{posterChars}</div>
                  </div>

                  <div className="flex flex-col items-start gap-6 self-end">
                    <div className="retro-mono text-sm uppercase leading-7 tracking-[0.22em] text-[var(--typing-accent-muted)]">
                      <div>Experiment No.03</div>
                      <div>Printed for internal use</div>
                      <div>Est.1987</div>
                    </div>
                    <div className="retro-mono rotate-[-4deg] border border-[var(--typing-panel-border-strong)] px-3 py-2 text-[0.72rem] uppercase tracking-[0.24em] text-[var(--typing-accent)]">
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

          <div className="relative mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-6xl flex-col gap-6 rounded-[2rem] border border-[var(--typing-panel-border-strong)] bg-[var(--typing-page-shell)] p-5 shadow-[var(--typing-shell-shadow)] backdrop-blur md:p-8">
            <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-[var(--typing-accent)]">
                  Experiment / Typing room
                </p>
                <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">
                  {meta.title}
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--typing-text-muted)] md:text-base">
                  A mood study for a low-lit practice terminal. Type the line below and watch the room
                  wake up a little.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3">
                <ThemePicker
                  activeThemeId={activeThemeId}
                  isPaperTheme={isPaperTheme}
                  onThemeChange={setActiveThemeId}
                />
                <Link
                  href="/experiments"
                  className="rounded-full border border-[var(--typing-panel-border)] px-4 py-2 text-sm text-[var(--typing-text-soft)] transition hover:bg-[var(--typing-panel-bg)]"
                >
                  Back to archive
                </Link>
              </div>
            </header>

            <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
              <div className="rounded-[1.75rem] border border-[var(--typing-panel-border)] bg-[var(--typing-panel-bg)] p-5 md:p-6">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-[var(--typing-accent-muted)]">
                  <span>Prompt</span>
                  <span>{Math.round(stats.progress)}% complete</span>
                </div>

                <div className="mt-5 rounded-[1.5rem] border border-[var(--typing-panel-border)] bg-[var(--typing-prompt-bg)] p-5 shadow-[inset_0_0_35px_var(--typing-prompt-shadow)]">
                  <p className="retro-mono text-base leading-8 text-[var(--typing-text)] md:text-lg">
                    {Array.from(prompt).map((char, index) => {
                      const typed = input[index];
                      const isCorrect = typed === char;
                      const isWrong = typed !== undefined && typed !== char;

                      return (
                        <span
                          key={`${char}-${index}`}
                          className={
                            isWrong
                              ? "bg-[var(--typing-prompt-wrong-bg)] text-[var(--typing-prompt-wrong-text)]"
                              : isCorrect
                                ? "text-[var(--typing-prompt-correct)]"
                                : "text-[var(--typing-prompt-pending)]"
                          }
                        >
                          {char}
                        </span>
                      );
                    })}
                  </p>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="typing-room-input"
                    className="mb-3 block text-xs uppercase tracking-[0.25em] text-[var(--typing-accent-muted)]"
                  >
                    Input
                  </label>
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
                    className="retro-mono min-h-44 w-full resize-none rounded-[1.5rem] border border-[var(--typing-panel-border)] bg-[var(--typing-input-bg)] p-4 text-base tracking-[0.12em] text-[var(--typing-text)] outline-none transition placeholder:text-[var(--typing-placeholder)] focus:border-[var(--typing-accent)] focus:shadow-[0_0_0_1px_var(--typing-focus-ring)] md:text-lg"
                    spellCheck={false}
                    autoCapitalize="characters"
                  />
                </div>
              </div>

              <aside className="grid gap-4">
                <div className="rounded-[1.75rem] border border-[var(--typing-panel-border)] bg-[var(--typing-panel-bg)] p-5">
                  <p className="text-xs uppercase tracking-[0.25em] text-[var(--typing-accent-muted)]">Room metrics</p>
                  <div className="mt-4 grid gap-3">
                    <StatCard label="WPM" value={String(stats.wpm)} />
                    <StatCard label="Accuracy" value={`${stats.accuracy}%`} />
                    <StatCard label="Characters" value={`${input.length}/${prompt.length}`} />
                  </div>
                </div>

                <div className="rounded-[1.75rem] border border-[var(--typing-panel-border)] bg-[var(--typing-panel-bg)] p-5">
                  <p className="text-xs uppercase tracking-[0.25em] text-[var(--typing-accent-muted)]">Tags</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {meta.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[var(--typing-panel-border)] px-3 py-1 text-xs text-[var(--typing-text-muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-[1.75rem] border border-[var(--typing-panel-border)] bg-[var(--typing-panel-strong)] p-5">
                  <p className="text-xs uppercase tracking-[0.25em] text-[var(--typing-accent-muted)]">Status signal</p>
                  <p className="mt-4 text-sm leading-7 text-[var(--typing-text-soft)]">
                    {stats.complete
                      ? "Perfect pass. The room glows a little brighter."
                      : "Not meant to be a full typing app yet - just enough interaction to prove the structure can hold custom page logic."}
                  </p>
                </div>
              </aside>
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
          : "flex items-center gap-2 rounded-full border border-[var(--typing-panel-border)] bg-[var(--typing-panel-bg)] px-2 py-2"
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
                      ? "border-[var(--typing-panel-border-strong)] bg-[var(--typing-accent)] text-[#fff7f0]"
                      : "border-[var(--typing-panel-border)] text-[var(--typing-text-soft)] hover:bg-[rgba(255,255,255,0.35)]"
                  }`
                : `rounded-full px-3 py-2 text-xs uppercase tracking-[0.2em] transition ${
                    isActive
                      ? "bg-[var(--typing-accent)] text-black"
                      : "text-[var(--typing-text-soft)] hover:bg-[var(--typing-panel-strong)]"
                  }`
            }
          >
            {theme.label}
          </button>
        );
      })}
    </div>
  );
}

function PosterDivider() {
  return <div className="my-8 h-px w-full bg-[var(--typing-panel-border-strong)]" />;
}

function StatCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-[1.25rem] border border-[var(--typing-panel-border)] bg-[var(--typing-page-bg)] p-4">
      <div className="text-xs uppercase tracking-[0.25em] text-[var(--typing-accent-muted)]">{label}</div>
      <div className="retro-mono mt-3 text-3xl text-[var(--typing-text)]">{value}</div>
    </div>
  );
}
