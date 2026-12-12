
import { Bookmark, Palette, Compass } from "lucide-react";
import { Link } from "react-router-dom";

import AppShell from "../components/layout/AppShell";
import ColorCard from "../components/colors/ColorCard";
import { useSavedColors } from "../hooks/useSavedColors";
import { getColorBySlug } from "../lib/dictionary";

export default function SavedColorsPage() {
  const { savedColorSlugs } = useSavedColors();

  const savedColors = savedColorSlugs
    .map((slug) => getColorBySlug(slug))
    .filter((color) => color !== undefined);

  return (
    <AppShell>
      <div className="mx-auto max-w-7xl px-5 py-8 md:px-10 md:py-12">
        <div className="mb-8">
          <p className="eyebrow mb-2">Your personal color library</p>

          <h1 className="font-editorial text-3xl md:text-4xl">
            Saved colors
          </h1>

          <p className="mt-2 text-sm text-[var(--color-muted)]">
            A collection of individual colors you've bookmarked.
          </p>
        </div>

        <div className="mb-6 flex items-center gap-2 text-xs text-[var(--color-muted)]">
          <Bookmark size={15} />
          <span>
            {savedColors.length}{" "}
            {savedColors.length === 1 ? "saved color" : "saved colors"}
          </span>
        </div>

        {savedColors.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {savedColors.map((color) => (
              <ColorCard key={color.slug} color={color} />
            ))}
          </div>
        ) : (
          <div className="paper-card flex flex-col items-center px-6 py-16 text-center">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-paper-dark)]">
              <Palette size={25} className="text-[var(--color-muted)]" />
            </div>

            <h2 className="font-editorial text-2xl">
              No saved colors yet
            </h2>

            <p className="mt-2 max-w-sm text-sm leading-6 text-[var(--color-muted)]">
              When you find a color you love, bookmark it to keep it
              in your personal color library.
            </p>

            <Link
              to="/colors"
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-[var(--color-ink)] px-5 py-3 text-xs font-medium text-white transition-colors hover:bg-[var(--color-accent)]"
            >
              <Compass size={15} />
              Explore colors
            </Link>
          </div>
        )}
      </div>
    </AppShell>
  );
}
