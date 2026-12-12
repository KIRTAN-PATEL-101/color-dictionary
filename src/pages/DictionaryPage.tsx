
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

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

  const [selectedColorSlugs, setSelectedColorSlugs] =
    useState<string[]>([]);
  const [colorSearch, setColorSearch] = useState("");

  const navigate = useNavigate();

const handleSurpriseMe = () => {
  if (filteredCombinations.length === 0) return;

  const randomIndex = Math.floor(
    Math.random() * filteredCombinations.length
  );

  const randomCombination = filteredCombinations[randomIndex];

  navigate(`/dictionary/${randomCombination.id}`);
};

  // Search for colors to add to the filter.
  const colorSuggestions = useMemo(() => {
    const search = colorSearch.trim().toLowerCase();

    if (!search) return [];

    return colors
      .filter(
        (color) =>
          !selectedColorSlugs.includes(color.slug) &&
          (
            color.name.toLowerCase().includes(search) ||
            color.slug.toLowerCase().includes(search) ||
            color.hex.toLowerCase().includes(search)
          )
      )
      .slice(0, 8);
  }, [colorSearch, selectedColorSlugs]);

  // Resolve selected color records for displaying filter chips.
  const selectedColors = useMemo(
    () =>
      colors.filter((color) =>
        selectedColorSlugs.includes(color.slug)
      ),
    [selectedColorSlugs]
  );

  // Apply search, color count, selected colors, and sorting.
  const filteredCombinations = useMemo(() => {
    const searched = searchCombinations(query);

    const countFiltered = filterCombinations({
      colorCount:
        colorCount === "all"
          ? undefined
          : (Number(colorCount) as 2 | 3 | 4),
    });

    const result = countFiltered.filter((combination) => {
      const matchesSearch = searched.some(
        (item) => item.id === combination.id
      );

      const matchesSelectedColors = selectedColorSlugs.every(
        (slug) =>
          combination.colors.some((color) => color.slug === slug)
      );

      return matchesSearch && matchesSelectedColors;
    });

    return sortCombinations(result, sortBy);
  }, [query, colorCount, selectedColorSlugs, sortBy]);

  const addColor = (slug: string) => {
    setSelectedColorSlugs((current) =>
      current.includes(slug) ? current : [...current, slug]
    );
    setColorSearch("");
  };

  const removeColor = (slug: string) => {
    setSelectedColorSlugs((current) =>
      current.filter((item) => item !== slug)
    );
  };

  const clearFilters = () => {
    setQuery("");
    setColorCount("all");
    setSortBy("id-asc");
    setSelectedColorSlugs([]);
    setColorSearch("");
  };

  const hasActiveFilters =
    query.trim() !== "" ||
    colorCount !== "all" ||
    selectedColorSlugs.length > 0 ||
    sortBy !== "id-asc";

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

      {/* Search and sorting */}
      <section className="mb-6 space-y-5">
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
              <option value="color-usage-desc">Most frequently used colors</option>
              <option value="color-usage-asc">Least frequently used colors</option>
            </select>
          </label>
        </div>

        {/* Color count filter */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs text-[var(--color-muted)]">
            Number of colors:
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
                {value === "all" ? "All" : `${value} colors`}
              </button>
            );
          })}
        </div>

        {/* Searchable color filter */}
        <div>
          <p className="mb-2 text-xs font-medium text-[var(--color-muted)]">
            Contains these colors
          </p>

          <div className="relative max-w-xl">
            <div className="flex items-center gap-2 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3">
              <Search
                size={16}
                className="shrink-0 text-[var(--color-muted)]"
              />

              <input
                type="search"
                value={colorSearch}
                onChange={(event) => setColorSearch(event.target.value)}
                placeholder="Find a color by name or HEX..."
                className="h-11 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--color-subtle)]"
                aria-label="Find colors to filter combinations"
                aria-autocomplete="list"
              />

              {colorSearch && (
                <button
                  type="button"
                  onClick={() => setColorSearch("")}
                  aria-label="Clear color search"
                  className="text-[var(--color-muted)] hover:text-[var(--color-ink)]"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            {colorSearch.trim() && (
              <div className="absolute left-0 right-0 top-full z-10 mt-1 overflow-hidden rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] shadow-lg">
                {colorSuggestions.length > 0 ? (
                  colorSuggestions.map((color) => (
                    <button
                      key={color.slug}
                      type="button"
                      onClick={() => addColor(color.slug)}
                      className="flex w-full items-center gap-3 px-3 py-2.5 text-left transition hover:bg-[var(--color-paper-dark)]"
                    >
                      <span
                        className="h-7 w-7 shrink-0 rounded border border-black/10"
                        style={{ backgroundColor: color.hex }}
                      />

                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium">
                          {color.name}
                        </span>
                        <span className="block text-xs text-[var(--color-muted)]">
                          {color.hex}
                        </span>
                      </span>

                      <Plus
                        size={16}
                        className="shrink-0 text-[var(--color-muted)]"
                      />
                    </button>
                  ))
                ) : (
                  <p className="px-3 py-4 text-sm text-[var(--color-muted)]">
                    No available matching colors.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Selected color chips */}
          {selectedColors.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {selectedColors.map((color) => (
                <span
                  key={color.slug}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] py-1 pl-2 pr-1"
                >
                  <span
                    className="h-4 w-4 rounded-full border border-black/10"
                    style={{ backgroundColor: color.hex }}
                  />

                  <span className="text-xs">{color.name}</span>

                  <button
                    type="button"
                    onClick={() => removeColor(color.slug)}
                    aria-label={`Remove ${color.name} filter`}
                    className="rounded-full p-1 text-[var(--color-muted)] hover:bg-[var(--color-paper-dark)] hover:text-[var(--color-ink)]"
                  >
                    <X size={13} />
                  </button>
                </span>
              ))}
            </div>
          )}

          <p className="mt-2 text-xs text-[var(--color-muted)]">
            Select multiple colors to find combinations containing all
            of them.
          </p>
        </div>

        {/* Clear filters */}
        {hasActiveFilters && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={clearFilters}
              className="text-xs text-[var(--color-accent)] hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </section>

      {/* Results count */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border)] pb-3">
  <p className="text-xs text-[var(--color-muted)]">
    Showing{" "}
    <span className="font-semibold text-[var(--color-ink)]">
      {filteredCombinations.length}
    </span>{" "}
    of {combinations.length} combinations
  </p>

  <button
    type="button"
    onClick={handleSurpriseMe}
    disabled={filteredCombinations.length === 0}
    className="inline-flex items-center gap-2 rounded-md bg-[var(--color-ink)] px-4 py-2 text-xs font-medium text-white transition hover:bg-[var(--color-accent)] disabled:cursor-not-allowed disabled:opacity-40"
  >
    <span aria-hidden="true">✳</span>
    Surprise me
  </button>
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
            No combinations match your current search and filters.
            Try removing a color or changing your search.
          </p>

          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 rounded-md bg-[var(--color-ink)] px-4 py-2 text-xs text-white hover:bg-[var(--color-accent)]"
          >
            Clear all filters
          </button>
        </div>
      )}
    </AppShell>
  );
}
