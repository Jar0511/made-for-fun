import type { ComponentType } from "react";

export type ExperimentStatus = "draft" | "published" | "archived";
export type ExperimentType = "playground" | "study" | "clone" | "visual";

export type ExperimentMeta = {
  title: string;
  slug: string;
  description: string;
  date: string;
  tags: string[];
  status: ExperimentStatus;
  type: ExperimentType;
  featured?: boolean;
};

export type ExperimentDefinition = {
  meta: ExperimentMeta;
  Component: ComponentType<{
    meta: ExperimentMeta;
  }>;
};
