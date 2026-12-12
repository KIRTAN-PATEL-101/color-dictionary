
import { Link } from "react-router-dom";
import type { ColorRecord } from "../../types/dictionary";

interface ColorCardProps {
  color: ColorRecord;
}

export default function ColorCard({ color }: ColorCardProps) {
  return (
    <Link
      to={`/colors/${color.slug}`}
      className="group overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--color-border-strong)] hover:shadow-md"
    >
      <div
        className="h-36 sm:h-44"
        style={{ backgroundColor: color.hex }}
        title={`${color.name} — ${color.hex}`}
      />

      <div className="p-4">
        <h3 className="truncate font-editorial text-lg">
          {color.name}
        </h3>

        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="font-mono text-xs text-[var(--color-muted)]">
            {color.hex.toUpperCase()}
          </span>

          <span className="text-[10px] text-[var(--color-subtle)]">
            Used {color.use_count}×
          </span>
        </div>
      </div>
    </Link>
  );
}
