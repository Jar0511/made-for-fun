import type { ReactNode } from "react";
import type { ExperimentMeta } from "@/lib/experiments/types";

export const prompt =
  "THE ROOM HUMS QUIETLY. YOUR FINGERS WAKE THE KEYS. EVERY SENTENCE BECOMES A LITTLE LIGHT INSIDE THE SCREEN.";

export const typingAudioSources = [
  "/audio/1.wav",
  "/audio/2.wav",
  "/audio/3.wav",
  "/audio/4.wav",
  "/audio/5.wav",
  "/audio/6.wav",
];

export const themeStorageKey = "retro-typing-room-theme";

export const mintMobileAsciiTitle = [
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

export const mintAsciiTitle = [
  "██████╗ ███████╗████████╗██████╗  ██████╗     ████████╗██╗   ██╗██████╗ ██╗███╗   ██╗ ██████╗ ",
  "██╔══██╗██╔════╝╚══██╔══╝██╔══██╗██╔═══██╗    ╚══██╔══╝╚██╗ ██╔╝██╔══██╗██║████╗  ██║██╔════╝ ",
  "██████╔╝█████╗     ██║   ██████╔╝██║   ██║       ██║    ╚████╔╝ ██████╔╝██║██╔██╗ ██║██║  ███╗",
  "██╔══██╗██╔══╝     ██║   ██╔══██╗██║   ██║       ██║     ╚██╔╝  ██╔═══╝ ██║██║╚██╗██║██║   ██║",
  "██║  ██║███████╗   ██║   ██║  ██║╚██████╔╝       ██║      ██║   ██║     ██║██║ ╚████║╚██████╔╝",
  "╚═╝  ╚═╝╚══════╝   ╚═╝   ╚═╝  ╚═╝ ╚═════╝        ╚═╝      ╚═╝   ╚═╝     ╚═╝╚═╝  ╚═══╝ ╚═════╝ ",
  "                                                                                              ",
];

export const themeOptions = [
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

export type ThemeOption = (typeof themeOptions)[number];
export type ThemeId = ThemeOption["id"];

export type TypingStats = {
  progress: number;
  accuracy: number;
  wpm: number;
  complete: boolean;
};

export type RetroTypingRoomViewProps = {
  activeThemeId: ThemeId;
  input: string;
  meta: ExperimentMeta;
  onInputChange: (nextValue: string) => void;
  onThemeChange: (themeId: ThemeId) => void;
  stats: TypingStats;
};

export function ThemePicker({
  activeThemeId,
  isPaperTheme,
  onThemeChange,
}: {
  activeThemeId: ThemeId;
  isPaperTheme: boolean;
  onThemeChange: (themeId: ThemeId) => void;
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

export function PosterDivider() {
  return <div className="my-8 h-px w-full bg-(--typing-panel-border-strong)" />;
}

export function PromptText({
  input,
  className,
}: {
  input: string;
  className: string;
}) {
  return (
    <p className={className}>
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
  );
}

export function TypingTextarea({
  className,
  input,
  onInputChange,
}: {
  className: string;
  input: string;
  onInputChange: (nextValue: string) => void;
}) {
  return (
    <textarea
      id="typing-room-input"
      value={input}
      onChange={(event) => {
        onInputChange(event.target.value.toUpperCase().slice(0, prompt.length));
      }}
      placeholder="START TYPING..."
      className={className}
      spellCheck={false}
      autoCapitalize="characters"
    />
  );
}

export function PaperPosterOverlay() {
  return (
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
    </>
  );
}

export function MintCrtOverlay() {
  return (
    <>
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, var(--typing-scanline) 0, var(--typing-scanline) 1px, transparent 1px, transparent 4px)",
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,var(--typing-glow-primary),transparent_35%),radial-gradient(circle_at_bottom,var(--typing-glow-secondary),transparent_30%)]" />
    </>
  );
}

export function If({
  children,
  when,
}: {
  children: ReactNode;
  when: boolean;
}) {
  return when ? children : null;
}
