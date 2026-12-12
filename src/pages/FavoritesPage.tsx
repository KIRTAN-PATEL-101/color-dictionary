
import { Link } from "react-router-dom";
import { ArrowLeft, Heart, Palette } from "lucide-react";

import AppShell from "../components/layout/AppShell";
import CombinationCard from "../components/dictionary/CombinationCard";

import { combinations } from "../lib/dictionary";
import { useFavorites } from "../hooks/useFavorites";

export default function FavoritesPage() {
  const { favorites } = useFavorites();

  // Keep the order in which combinations were favorited:
  // most recently favorited first.
  const favoriteCombinations = favorites
    .map((favorite) =>
      combinations.find(
        (combination) => combination.id === favorite.id
      )
    )
    .filter((combination) => combination !== undefined);

  return (
    <AppShell>
      <div className="mb-8">
        <p className="eyebrow mb-3">Your personal archive</p>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-editorial text-4xl tracking-tight md:text-5xl">
              Favorites
            </h1>
            <p className="mt-3 text-sm text-[var(--color-muted)]">
              Your collection of saved color combinations.
            </p>
          </div>

          <span className="rounded-full border border-[var(--color-border)] px-3 py-1.5 text-xs text-[var(--color-muted)]">
            {favoriteCombinations.length} saved
          </span>
        </div>
      </div>

      {favoriteCombinations.length === 0 ? (
        <div className="paper-card flex flex-col items-center px-6 py-16 text-center">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-paper-dark)]">
            <Heart
              size={24}
              className="text-[var(--color-muted)]"
            />
          </div>

          <h2 className="font-editorial text-2xl">
            Nothing saved yet
          </h2>

          <p className="mt-2 max-w-sm text-sm leading-6 text-[var(--color-muted)]">
            When you find a color combination you love, tap the heart
            icon to save it here.
          </p>

          <Link
            to="/dictionary"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-[var(--color-ink)] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[var(--color-accent)]"
          >
            <Palette size={15} />
            Explore the dictionary
          </Link>
        </div>
      ) : (
        <>
          <div className="mb-5 flex items-center justify-between border-b border-[var(--color-border)] pb-3">
            <p className="text-xs text-[var(--color-muted)]">
              Showing {favoriteCombinations.length} saved combinations
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {favoriteCombinations.map((combination) => (
              <CombinationCard
                key={combination.id}
                combination={combination}
              />
            ))}
          </div>
        </>
      )}

      <div className="mt-10 border-t border-[var(--color-border)] pt-6">
        <Link
          to="/dictionary"
          className="inline-flex items-center gap-2 text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)]"
        >
          <ArrowLeft size={15} />
          Back to dictionary
        </Link>
      </div>
    </AppShell>
  );
}
