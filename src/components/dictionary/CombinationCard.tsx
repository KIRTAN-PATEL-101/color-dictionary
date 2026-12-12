
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

import type { ColorCombination } from "../../types/dictionary";
import { useFavorites } from "../../hooks/useFavorites";

interface CombinationCardProps {
  combination: ColorCombination;
}

export default function CombinationCard({
  combination,
}: CombinationCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();

  const favorite = isFavorite(combination.id);

  return (
    <article className="group relative overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--color-border-strong)] hover:shadow-md">
      <button
        type="button"
        onClick={() => void toggleFavorite(combination.id)}
        aria-label={
          favorite
            ? `Remove combination ${combination.id} from favorites`
            : `Add combination ${combination.id} to favorites`
        }
        aria-pressed={favorite}
        title={favorite ? "Remove from favorites" : "Add to favorites"}
        className={`absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border shadow-sm transition ${
          favorite
            ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-white"
            : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
        }`}
      >
        <Heart size={16} fill={favorite ? "currentColor" : "none"} />
      </button>

      <Link
        to={`/dictionary/${combination.id}`}
        className="block"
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
    </article>
  );
}
