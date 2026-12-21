import { TextLink } from "@/components/ui/TextLink";

/** Shown when no article is published yet. Honest about the state and points somewhere useful. */
export function EmptyInsights({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`border-t border-ink/80 pt-6 ${compact ? "" : "max-w-2xl"}`}>
      <p className="display-sm">The first articles are being prepared.</p>
      <p className="mt-3 max-w-xl text-[#3d4245]">
        New writing will appear here once it is published. Until then, you can explore{" "}
        <TextLink href="/work">selected work</TextLink> or{" "}
        <TextLink href="/contact">get in touch</TextLink>.
      </p>
    </div>
  );
}
