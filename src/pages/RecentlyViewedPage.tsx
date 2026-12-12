
import { Clock3, Trash2, Compass } from "lucide-react";
import { Link } from "react-router-dom";

import AppShell from "../components/layout/AppShell";
import CombinationCard from "../components/dictionary/CombinationCard";
import { useRecentlyViewed } from "../hooks/useRecentlyViewed";
import { getCombinationById } from "../lib/dictionary";

export default function RecentlyViewedPage() {
  const { recentlyViewedIds, clearRecentlyViewed } = useRecentlyViewed();

  const recentlyViewed = recentlyViewedIds
    .map((id) => getCombinationById(id))
    .filter((combination) => combination !== undefined);

  return (
    <AppShell>
      <div className="mx-auto max-w-7xl px-5 py-8 md:px-10 md:py-12">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow mb-2">Your browsing history</p>
            <h1 className="font-editorial text-3xl md:text-4xl">
              Recently viewed
            </h1>
            <p className="mt-2 text-sm text-[var(--color-muted)]">
              Revisit the color combinations you've explored.
            </p>
          </div>

          {recentlyViewed.length > 0 && (
            <button
              type="button"
              onClick={() => void clearRecentlyViewed()}
              className="inline-flex w-fit items-center gap-2 rounded-md border border-[var(--color-border)] px-4 py-2.5 text-xs font-medium text-[var(--color-muted)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            >
              <Trash2 size={14} />
              Clear history
            </button>
          )}
        </div>

        <div className="mb-6 flex items-center gap-2 text-xs text-[var(--color-muted)]">
          <Clock3 size={15} />
          <span>
            {recentlyViewed.length}{" "}
            {recentlyViewed.length === 1 ? "combination" : "combinations"}
          </span>
        </div>

        {recentlyViewed.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {recentlyViewed.map((combination) => (
              <CombinationCard
                key={combination.id}
                combination={combination}
              />
            ))}
          </div>
        ) : (
          <div className="paper-card flex flex-col items-center px-6 py-16 text-center">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-paper-dark)]">
              <Clock3 size={25} className="text-[var(--color-muted)]" />
            </div>

            <h2 className="font-editorial text-2xl">
              Nothing here just yet
            </h2>

            <p className="mt-2 max-w-sm text-sm leading-6 text-[var(--color-muted)]">
              The combinations you explore will appear here, making it easy
              to find your way back to them.
            </p>

            <Link
              to="/dictionary"
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-[var(--color-ink)] px-5 py-3 text-xs font-medium text-white transition-colors hover:bg-[var(--color-accent)]"
            >
              <Compass size={15} />
              Explore dictionary
            </Link>
          </div>
        )}
      </div>
    </AppShell>
  );
}
