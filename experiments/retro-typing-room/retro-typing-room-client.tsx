"use client";

import type { CSSProperties } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { ExperimentMeta } from "@/lib/experiments/types";
import { MintCrtView } from "./mint-crt-view";
import { PaperPosterView } from "./paper-poster-view";
import {
  prompt,
  themeOptions,
  themeStorageKey,
  typingAudioSources,
  type ThemeId,
} from "./retro-typing-room-shared";

type RetroTypingRoomClientProps = {
  meta: ExperimentMeta;
};

export function RetroTypingRoomClient({
  meta,
}: RetroTypingRoomClientProps) {
  const [input, setInput] = useState("");
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [activeThemeId, setActiveThemeId] = useState<ThemeId>("mint");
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
        setActiveThemeId(savedThemeId as ThemeId);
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

  const handleInputChange = (nextValue: string) => {
    if (startedAt === null && nextValue.length > 0) {
      setStartedAt(Date.now());
    }

    if (nextValue.length > input.length) {
      playRandomTypingSound();
    }

    setInput(nextValue);
  };

  const activeTheme = themeOptions.find((theme) => theme.id === activeThemeId) ?? themeOptions[0];
  const themeStyle = activeTheme.vars as CSSProperties;
  const viewProps = {
    activeThemeId,
    input,
    meta,
    onInputChange: handleInputChange,
    onThemeChange: setActiveThemeId,
    stats,
  };

  return (
    <main
      className="relative min-h-screen overflow-hidden bg-(--typing-page-bg) px-5 py-6 text-(--typing-text) md:px-8 md:py-8"
      style={themeStyle}
    >
      {activeThemeId === "paper" ? (
        <PaperPosterView {...viewProps} />
      ) : (
        <MintCrtView {...viewProps} />
      )}
    </main>
  );
}
