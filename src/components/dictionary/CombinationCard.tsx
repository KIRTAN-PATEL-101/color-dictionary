
import type { ColorCombination } from "../../types/dictionary";
import { Link } from "react-router-dom";

interface CombinationCardProps {
  combination: ColorCombination;
}

export default function CombinationCard({
  combination,
}: CombinationCardProps) {
  
return (
  <Link
    to={`/dictionary/${combination.id}`}
    className="group block overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--color-border-strong)] hover:shadow-md"
  >
    <div className="flex h-32 sm:h-40">
      {combination.colors.map((color) => (
        <div
          key={color.index}
          className="h-full min-w-0 flex-1"
          style={{ backgroundColor: color.hex }}
          title={`${color.name} — ${color.hex}`}
        />
      ))}
    </div>

    <div className="p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-editorial text-lg">
          No. {String(combination.id).padStart(3, "0")}
        </span>

        <span className="rounded-full bg-[var(--color-paper-dark)] px-2.5 py-1 text-[10px] text-[var(--color-muted)]">
          {combination.colors.length} colors
        </span>
      </div>

      <div className="space-y-2">
        {combination.colors.map((color) => (
          <div
            key={color.index}
            className="flex min-w-0 items-center justify-between gap-2"
          >
            <div className="flex min-w-0 items-center gap-2">
              <span
                className="h-3 w-3 shrink-0 rounded-full border border-black/10"
                style={{ backgroundColor: color.hex }}
              />
              <span className="truncate text-xs text-[var(--color-ink)]">
                {color.name}
              </span>
            </div>

            <span className="shrink-0 font-mono text-[10px] text-[var(--color-muted)]">
              {color.hex.toUpperCase()}
            </span>
          </div>
        ))}
      </div>
    </div>
  </Link>
);

}
