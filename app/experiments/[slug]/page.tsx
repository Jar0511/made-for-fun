import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllExperiments, getExperimentBySlug } from "@/lib/experiments/registry";
import { siteConfig } from "@/lib/site";

type ExperimentPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return getAllExperiments().map((experiment) => ({
    slug: experiment.meta.slug,
  }));
}

export async function generateMetadata({
  params,
}: ExperimentPageProps): Promise<Metadata> {
  const { slug } = await params;
  const experiment = getExperimentBySlug(slug);

  if (!experiment) {
    return {};
  }

  return {
    title: experiment.meta.title,
    description: experiment.meta.description,
    keywords: experiment.meta.tags,
    alternates: {
      canonical: `/experiments/${experiment.meta.slug}`,
    },
    openGraph: {
      title: `${experiment.meta.title} | ${siteConfig.name}`,
      description: experiment.meta.description,
      type: "article",
    },
  };
}

export default async function ExperimentDetailPage({
  params,
}: ExperimentPageProps) {
  const { slug } = await params;
  const experiment = getExperimentBySlug(slug);

  if (!experiment) {
    notFound();
  }

  const Component = experiment.Component;

  return <Component meta={experiment.meta} />;
}
