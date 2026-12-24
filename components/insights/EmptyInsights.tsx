import { InlineText } from "@/components/ui/InlineText";
import { insights } from "@/lib/content/site";

/** Shown when no article is published yet. Honest about the state and points somewhere useful. */
export function EmptyInsights({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`border-t border-ink/80 pt-6 ${compact ? "" : "max-w-2xl"}`}>
      <p className="display-sm">{insights.empty.heading}</p>
      <p className="mt-3 max-w-xl text-[#3d4245]">
        <InlineText text={insights.empty.text} />
      </p>
    </div>
  );
}
