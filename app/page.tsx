import { ArchiveExperimentList } from "@/components/archive-experiment-list";
import { ArchiveFrame } from "@/components/archive-frame";

export default function HomePage() {
  return (
    <ArchiveFrame>
      <ArchiveExperimentList />
    </ArchiveFrame>
  );
}
