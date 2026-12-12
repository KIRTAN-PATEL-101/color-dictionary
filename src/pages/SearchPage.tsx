
import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, X, ArrowUpRight } from "lucide-react";
import { searchColors, searchCombinations } from "../lib/discovery";

function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") ?? "";

  const colorResults = useMemo(
    () => (query.trim() ? searchColors(query.trim()) : []),
    [query]
  );

  const combinationResults = useMemo(
    () => (query.trim() ? searchCombinations(query.trim()) : []),
    [query]
  );

  function handleSearch(value: string) {
    if (value.trim()) {
      setSearchParams({ q: value }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-8 md:px-8 md:py-12">
      <div className="mb-8">
        <p className="eyebrow mb-3">Explore the collection</p>
        <h1 className="font-editorial text-4xl tracking-tight md:text-5xl">
          Search the dictionary
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          Discover colors and color combinations by name, number, HEX,
          RGB, or CMYK values.
        </p>
      </div>

      <div className="mb-10 flex items-center gap-3 rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-4 py-3">
        <Search size={20} className="shrink-0 text-muted" />
        <input
          autoFocus
          type="search"
          value={query}
          onChange={(event) => handleSearch(event.target.value)}
          placeholder="Try a color name, HEX code, or combination number..."
          className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--color-subtle)]"
          aria-label="Search colors and combinations"
        />
        {query && (
          <button
            type="button"
            onClick={() => handleSearch("")}
            className="rounded-md p-1 text-muted transition hover:bg-[var(--color-paper-dark)] hover:text-[var(--color-ink)]"
            aria-label="Clear search"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {!query.trim() ? (
        <div className="rounded-xl border border-dashed border-[var(--color-border-strong)] px-6 py-16 text-center">
          <Search size={28} className="mx-auto mb-4 text-muted" />
          <h2 className="font-editorial text-2xl">What are you looking for?</h2>
          <p className="mt-2 text-sm text-muted">
            Search for a color or explore combinations using their number
            or color values.
          </p>
        </div>
      ) : (
        <div className="space-y-12">
          <p className="text-sm text-muted">
            Found{" "}
            <strong className="text-[var(--color-ink)]">
              {colorResults.length + combinationResults.length}
            </strong>{" "}
            results for{" "}
            <strong className="text-[var(--color-ink)]">“{query}”</strong>
          </p>

          <section>
            <div className="mb-5 flex items-baseline justify-between">
              <h2 className="font-editorial text-2xl">Colors</h2>
              <span className="text-xs text-muted">
                {colorResults.length} results
              </span>
            </div>

            {colorResults.length > 0 ? (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {colorResults.map((color) => (
                  <Link
                    key={color.slug}
                    to={`/colors/${color.slug}`}
                    className="group overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] transition hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div
                      className="h-24 sm:h-28"
                      style={{ backgroundColor: color.hex }}
                    />
                    <div className="p-3">
                      <h3 className="truncate text-sm font-medium">
                        {color.name}
                      </h3>
                      <p className="mt-1 text-xs text-muted">{color.hex}</p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted">No matching colors.</p>
            )}
          </section>

          <section>
            <div className="mb-5 flex items-baseline justify-between">
              <h2 className="font-editorial text-2xl">Combinations</h2>
              <span className="text-xs text-muted">
                {combinationResults.length} results
              </span>
            </div>

            {combinationResults.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {combinationResults.map((combination) => (
                  <Link
                    key={combination.id}
                    to={`/dictionary/${combination.id}`}
                    className="group overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] transition hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div className="flex h-28">
                      {combination.colors.map((color) => (
                        <div
                          key={color.index}
                          className="min-w-0 flex-1"
                          style={{ backgroundColor: color.hex }}
                          title={`${color.name} — ${color.hex}`}
                        />
                      ))}
                    </div>
                    <div className="flex items-center justify-between gap-3 p-4">
                      <div>
                        <p className="text-xs text-muted">
                          Combination {combination.id}
                        </p>
                        <p className="mt-1 text-sm font-medium">
                          {combination.colors.length} colors
                        </p>
                      </div>
                      <ArrowUpRight
                        size={18}
                        className="shrink-0 text-muted transition group-hover:text-[var(--color-accent)]"
                      />
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted">
                No matching combinations.
              </p>
            )}
          </section>

          {colorResults.length === 0 && combinationResults.length === 0 && (
            <div className="rounded-lg bg-[var(--color-paper-dark)] px-5 py-6 text-center">
              <p className="text-sm font-medium">No results found</p>
              <p className="mt-1 text-sm text-muted">
                Try a different color name, HEX value, or combination number.
              </p>
            </div>
          )}
        </div>
      )}
    </main>
  );
}

export default SearchPage;
