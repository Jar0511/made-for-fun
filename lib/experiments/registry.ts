import cssPosterStudy001 from "@/experiments/css-poster-study-001";
import retroTypingRoom from "@/experiments/retro-typing-room";
import type { ExperimentDefinition } from "./types";

const experiments: ExperimentDefinition[] = [retroTypingRoom, cssPosterStudy001].sort(
  (a, b) => +new Date(b.meta.date) - +new Date(a.meta.date),
);

export function getAllExperiments() {
  return experiments;
}

export function getFeaturedExperiments() {
  return experiments.filter((experiment) => experiment.meta.featured);
}

export function getExperimentBySlug(slug: string) {
  return experiments.find((experiment) => experiment.meta.slug === slug);
}

export function getAllTags() {
  return [...new Set(experiments.flatMap((experiment) => experiment.meta.tags))];
}

export function formatExperimentDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(date));
}
