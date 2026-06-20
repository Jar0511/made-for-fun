"use client";

import Link from "next/link";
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

export function RetroTypingRoomClient({
  meta,
}: RetroTypingRoomClientProps) {
  const [input, setInput] = useState("");
  const [startedAt, setStartedAt] = useState<number | null>(null);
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

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#07110d] px-5 py-6 text-[#d9ffe8] md:px-8 md:py-8">
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, rgba(190,255,220,0.08) 0, rgba(190,255,220,0.08) 1px, transparent 1px, transparent 4px)",
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(88,255,163,0.22),transparent_35%),radial-gradient(circle_at_bottom,rgba(75,188,255,0.1),transparent_30%)]" />

      <div className="relative mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-6xl flex-col gap-6 rounded-[2rem] border border-[#89f4c5]/20 bg-[#08130f]/85 p-5 shadow-[0_0_80px_rgba(0,0,0,0.45)] backdrop-blur md:p-8">
        <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-[#8ef5cb]">
              Experiment / Typing room
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">
              {meta.title}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#9ecab0] md:text-base">
              A mood study for a low-lit practice terminal. Type the line below and watch the room
              wake up a little.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/experiments"
              className="rounded-full border border-[#8ef5cb]/25 px-4 py-2 text-sm text-[#c8ffde] transition hover:bg-[#8ef5cb]/10"
            >
              Back to archive
            </Link>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="rounded-[1.75rem] border border-[#8ef5cb]/15 bg-black/25 p-5 md:p-6">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-[#7ccda8]">
              <span>Prompt</span>
              <span>{Math.round(stats.progress)}% complete</span>
            </div>

            <div className="mt-5 rounded-[1.5rem] border border-[#8ef5cb]/10 bg-[#03110b] p-5 shadow-[inset_0_0_35px_rgba(25,255,155,0.04)]">
              <p className="font-mono text-base leading-8 text-[#d7ffe6] md:text-lg">
                {Array.from(prompt).map((char, index) => {
                  const typed = input[index];
                  const isCorrect = typed === char;
                  const isWrong = typed !== undefined && typed !== char;

                  return (
                    <span
                      key={`${char}-${index}`}
                      className={
                        isWrong
                          ? "bg-[#401515] text-[#ffb6b6]"
                          : isCorrect
                            ? "text-[#7bffbd]"
                            : "text-[#5f8572]"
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
                className="mb-3 block text-xs uppercase tracking-[0.25em] text-[#7ccda8]"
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
                className="min-h-44 w-full resize-none rounded-[1.5rem] border border-[#8ef5cb]/15 bg-[#020b07] p-4 font-mono text-sm tracking-[0.2em] text-[#d7ffe6] outline-none transition placeholder:text-[#446654] focus:border-[#8ef5cb]/40 focus:shadow-[0_0_0_1px_rgba(142,245,203,0.2)]"
                spellCheck={false}
                autoCapitalize="characters"
              />
            </div>
          </div>

          <aside className="grid gap-4">
            <div className="rounded-[1.75rem] border border-[#8ef5cb]/15 bg-black/25 p-5">
              <p className="text-xs uppercase tracking-[0.25em] text-[#7ccda8]">Room metrics</p>
              <div className="mt-4 grid gap-3">
                <StatCard label="WPM" value={String(stats.wpm)} />
                <StatCard label="Accuracy" value={`${stats.accuracy}%`} />
                <StatCard label="Characters" value={`${input.length}/${prompt.length}`} />
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-[#8ef5cb]/15 bg-black/25 p-5">
              <p className="text-xs uppercase tracking-[0.25em] text-[#7ccda8]">Tags</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {meta.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#8ef5cb]/15 px-3 py-1 text-xs text-[#9ecab0]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-[#8ef5cb]/15 bg-[#0b1712] p-5">
              <p className="text-xs uppercase tracking-[0.25em] text-[#7ccda8]">Status signal</p>
              <p className="mt-4 text-sm leading-7 text-[#c8ffde]">
                {stats.complete
                  ? "Perfect pass. The room glows a little brighter."
                  : "Not meant to be a full typing app yet - just enough interaction to prove the structure can hold custom page logic."}
              </p>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}

function StatCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-[1.25rem] border border-[#8ef5cb]/12 bg-[#07110d] p-4">
      <div className="text-xs uppercase tracking-[0.25em] text-[#7ccda8]">{label}</div>
      <div className="mt-3 font-mono text-3xl text-[#d7ffe6]">{value}</div>
    </div>
  );
}
