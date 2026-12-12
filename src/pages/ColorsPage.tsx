
import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";

import AppShell from "../components/layout/AppShell";
import ColorCard from "../components/colors/ColorCard";
import { colors } from "../lib/dictionary";
import { searchColors } from "../lib/discovery";

type ColorSort = "name-asc" | "name-desc" | "usage-desc" | "usage-asc";

export default function ColorsPage() {
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<ColorSort>("name-asc");

  const filteredColors = useMemo(() => {
    const results = searchColors(query);

    return [...results].sort((a, b) => {
      switch (sortBy) {
        case "name-desc":
          return b.name.localeCompare(a.name);

        case "usage-desc":
          return b.use_count - a.use_count || a.name.localeCompare(b.name);

        case "usage-asc":
          return a.use_count - b.use_count || a.name.localeCompare(b.name);

        case "name-asc":
        default:
          return a.name.localeCompare(b.name);
      }
    });
  }, [query, sortBy]);

  return (
    <AppShell>
      <section className="mb-10">
        <p className="eyebrow mb-3">The color archive</p>

        <h1 className="font-editorial text-4xl tracking-tight md:text-5xl">
          Individual colors
        </h1>

        <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--color-muted)]">
          Explore the individual colors that make up the dictionary.
          Discover their characteristics, technical values, and
          relationships with other colors.
        </p>
      </section>

      {/* Statistics */}
      <section className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="paper-card p-4">
          <p className="font-editorial text-2xl">{colors.length}</p>
          <p className="mt-1 text-xs text-[var(--color-muted)]">
            Individual colors
          </p>
        </div>

        <div className="paper-card p-4">
          <p className="font-editorial text-2xl">348</p>
          <p className="mt-1 text-xs text-[var(--color-muted)]">
            Combinations
          </p>
        </div>

        <div className="paper-card col-span-2 p-4 sm:col-span-1">
          <p className="font-editorial text-2xl">
            {filteredColors.length}
          </p>
          <p className="mt-1 text-xs text-[var(--color-muted)]">
            Matching colors
          </p>
        </div>
      </section>

      {/* Search and sorting */}
      <section className="mb-6 flex flex-col gap-3 sm:flex-row">
        <div className="flex flex-1 items-center gap-3 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-4">
          <Search size={17} className="shrink-0 text-[var(--color-muted)]" />

          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by color name, HEX, RGB or CMYK..."
            className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-[var(--color-subtle)]"
            aria-label="Search individual colors"
          />

          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="text-[var(--color-muted)] hover:text-[var(--color-ink)]"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <label className="flex h-12 items-center gap-3 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3">
          <span className="text-xs text-[var(--color-muted)]">Sort</span>

          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value as ColorSort)}
            className="bg-transparent text-xs outline-none"
            aria-label="Sort colors"
          >
            <option value="name-asc">Name: A–Z</option>
            <option value="name-desc">Name: Z–A</option>
            <option value="usage-desc">Most used</option>
            <option value="usage-asc">Least used</option>
          </select>
        </label>
      </section>

      {/* Result count */}
      <div className="mb-5 border-b border-[var(--color-border)] pb-3">
        <p className="text-xs text-[var(--color-muted)]">
          Showing{" "}
          <span className="font-semibold text-[var(--color-ink)]">
            {filteredColors.length}
          </span>{" "}
          of {colors.length} colors
        </p>
      </div>

      {/* Color grid */}
      {filteredColors.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
          {filteredColors.map((color) => (
            <ColorCard key={color.index} color={color} />
          ))}
        </div>
      ) : (
        <div className="paper-card flex flex-col items-center px-6 py-16 text-center">
          <Search size={28} className="mb-4 text-[var(--color-subtle)]" />

          <h2 className="font-editorial text-xl">No colors found</h2>

          <p className="mt-2 text-sm text-[var(--color-muted)]">
            Try another color name, HEX value, or search term.
          </p>

          <button
            type="button"
            onClick={() => setQuery("")}
            className="mt-5 rounded-md bg-[var(--color-ink)] px-4 py-2 text-xs text-white hover:bg-[var(--color-accent)]"
          >
            Clear search
          </button>
        </div>
      )}
    </AppShell>
  );
}
