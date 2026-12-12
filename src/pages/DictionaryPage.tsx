
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";

import AppShell from "../components/layout/AppShell";
import CombinationCard from "../components/dictionary/CombinationCard";

import { colors, combinations } from "../lib/dictionary";
import {
  searchCombinations,
  filterCombinations,
  sortCombinations,
  type CombinationSort,
} from "../lib/discovery";


type ColorCountFilter = "all" | "2" | "3" | "4";

export default function DictionaryPage() {
  const [query, setQuery] = useState("");
  const [colorCount, setColorCount] =
    useState<ColorCountFilter>("all");
  const [sortBy, setSortBy] =
    useState<CombinationSort>("id-asc");

  const filteredCombinations = useMemo(() => {
    // Search first
    const searched = searchCombinations(query);

    // Apply color-count filter
    const filtered = filterCombinations({
      colorCount:
        colorCount === "all"
          ? undefined
          : (Number(colorCount) as 2 | 3 | 4),
    }).filter((combination) =>
      searched.some((item) => item.id === combination.id)
    );

    // Apply sorting
    return sortCombinations(filtered, sortBy);
  }, [query, colorCount, sortBy]);

  const clearFilters = () => {
    setQuery("");
    setColorCount("all");
    setSortBy("id-asc");
  };

  const hasActiveFilters =
    query.trim() !== "" || colorCount !== "all" || sortBy !== "id-asc";

  return (
    <AppShell>
      {/* Page introduction */}
      <section className="mb-10">
        <p className="eyebrow mb-3">The complete archive</p>

        <h1 className="font-editorial text-4xl tracking-tight md:text-5xl">
          Color combinations
        </h1>

        <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--color-muted)]">
          Explore harmonious color arrangements from the work of
          Sanzo Wada. Discover unexpected relationships between
          colors and find inspiration for your next creative project.
        </p>
      </section>

      {/* Collection statistics */}
      <section className="mb-8 grid grid-cols-3 gap-3">
        <div className="paper-card p-4">
          <p className="font-editorial text-2xl">
            {combinations.length}
          </p>
          <p className="mt-1 text-xs text-[var(--color-muted)]">
            Combinations
          </p>
        </div>

        <div className="paper-card p-4">
          <p className="font-editorial text-2xl">{colors.length}</p>
          <p className="mt-1 text-xs text-[var(--color-muted)]">
            Individual colors
          </p>
        </div>

        <div className="paper-card p-4">
          <p className="font-editorial text-2xl">2–4</p>
          <p className="mt-1 text-xs text-[var(--color-muted)]">
            Colors per palette
          </p>
        </div>
      </section>

      {/* Search and filters */}
      <section className="mb-6 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="flex flex-1 items-center gap-3 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-4">
            <Search
              size={17}
              className="shrink-0 text-[var(--color-muted)]"
            />

            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by combination, color name or HEX..."
              className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-[var(--color-subtle)]"
              aria-label="Search color combinations"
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

          <label className="flex h-12 items-center gap-2 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3">
            <SlidersHorizontal
              size={15}
              className="text-[var(--color-muted)]"
            />

            <span className="text-xs text-[var(--color-muted)]">
              Sort
            </span>

            <select
              value={sortBy}
              onChange={(event) =>
                setSortBy(event.target.value as CombinationSort)
              }
              className="max-w-[155px] bg-transparent text-xs outline-none"
              aria-label="Sort combinations"
            >
              <option value="id-asc">Number: low to high</option>
              <option value="id-desc">Number: high to low</option>
              <option value="color-count-asc">Fewest colors</option>
              <option value="color-count-desc">Most colors</option>
            </select>
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs text-[var(--color-muted)]">
            Filter:
          </span>

          {(["all", "2", "3", "4"] as const).map((value) => {
            const active = colorCount === value;

            return (
              <button
                key={value}
                type="button"
                onClick={() => setColorCount(value)}
                className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                  active
                    ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-white"
                    : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-muted)] hover:border-[var(--color-border-strong)]"
                }`}
              >
                {value === "all" ? "All combinations" : `${value} colors`}
              </button>
            );
          })}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="ml-auto text-xs text-[var(--color-accent)] hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>
      </section>

      {/* Results count */}
      <div className="mb-5 flex items-center justify-between border-b border-[var(--color-border)] pb-3">
        <p className="text-xs text-[var(--color-muted)]">
          Showing{" "}
          <span className="font-semibold text-[var(--color-ink)]">
            {filteredCombinations.length}
          </span>{" "}
          of {combinations.length} combinations
        </p>
      </div>

      {/* Combination grid */}
      {filteredCombinations.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {filteredCombinations.map((combination) => (
            <CombinationCard
              key={combination.id}
              combination={combination}
            />
          ))}
        </div>
      ) : (
        <div className="paper-card flex flex-col items-center px-6 py-16 text-center">
          <Search size={28} className="mb-4 text-[var(--color-subtle)]" />

          <h2 className="font-editorial text-xl">
            No combinations found
          </h2>

          <p className="mt-2 max-w-sm text-sm text-[var(--color-muted)]">
            Try a different color name, HEX value, or filter.
          </p>

          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 rounded-md bg-[var(--color-ink)] px-4 py-2 text-xs text-white hover:bg-[var(--color-accent)]"
          >
            Clear filters
          </button>
        </div>
      )}
    </AppShell>
  );
}
