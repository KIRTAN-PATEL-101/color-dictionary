
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

import type { ColorRecord } from "../../types/dictionary";
import { useSavedColors } from "../../hooks/useSavedColors";

interface ColorCardProps {
  color: ColorRecord;
}

export default function ColorCard({ color }: ColorCardProps) {
  const { isSaved, toggleSavedColor } = useSavedColors();
  const saved = isSaved(color.slug);

  return (
    <article className="group relative overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--color-border-strong)] hover:shadow-md">
      <Link
        to={`/colors/${color.slug}`}
        className="block"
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

      <button
        type="button"
        onClick={() => void toggleSavedColor(color.slug)}
        aria-label={saved ? `Remove ${color.name} from saved colors` : `Save ${color.name}`}
        aria-pressed={saved}
        title={saved ? "Remove from saved colors" : "Save color"}
        className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white/90 text-[var(--color-ink)] shadow-sm backdrop-blur-sm transition-colors hover:text-[var(--color-accent)]"
      >
        <Heart
          size={17}
          fill={saved ? "currentColor" : "none"}
          className={saved ? "text-[var(--color-accent)]" : ""}
        />
      </button>
    </article>
  );
}
