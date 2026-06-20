type ExperimentBadgeProps = {
  label: string;
  tone?: "neutral" | "accent" | "accent2";
};

const toneClasses: Record<NonNullable<ExperimentBadgeProps["tone"]>, string> = {
  neutral: "border-line bg-background-soft text-muted",
  accent: "border-[#c7d6ff] bg-[#eef3ff] text-[#32539f]",
  accent2: "border-[#f1cfbd] bg-[#fff1e6] text-[#9f5d33]",
};

export function ExperimentBadge({
  label,
  tone = "neutral",
}: ExperimentBadgeProps) {
  return (
    <span className={`rounded-full border px-3 py-1 text-xs ${toneClasses[tone]}`}>
      {label}
    </span>
  );
}
