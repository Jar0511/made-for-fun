import type { ExperimentDefinition } from "@/lib/experiments/types";
import { RetroTypingRoomClient } from "./retro-typing-room-client";

const retroTypingRoom: ExperimentDefinition = {
  meta: {
    title: "Retro Typing Room",
    slug: "retro-typing-room",
    description:
      "A neon-green typing room study with CRT mood, progress tracking, and a faux terminal practice prompt.",
    date: "2026-06-20",
    tags: ["typing", "retro-ui", "crt", "interactive"],
    status: "published",
    type: "playground",
    featured: true,
  },
  Component: RetroTypingRoomClient,
};

export default retroTypingRoom;
