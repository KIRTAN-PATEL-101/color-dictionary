
import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  Copy,
  Heart,
  Palette,
} from "lucide-react";

import { recordRecentlyViewed } from "../lib/recently-viewed";
import AppShell from "../components/layout/AppShell";
import { getCombinationById } from "../lib/dictionary";
import { useFavorites } from "../hooks/useFavorites";
import CollectionPicker from "../components/collections/CollectionPicker";

export default function CombinationDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [copiedValue, setCopiedValue] = useState("");

  const combinationId = Number(id);
  const combination =
    Number.isInteger(combinationId) && combinationId > 0
      ? getCombinationById(combinationId)
      : undefined;
   
   useEffect(() => {
  if (combination) {
    void recordRecentlyViewed(combination.id);
  }
}, [combination?.id]);

  const { isFavorite, toggleFavorite } = useFavorites();

  const favorite = combination
    ? isFavorite(combination.id)
    : false;

  async function copyText(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedValue(label);

      window.setTimeout(() => {
        setCopiedValue((current) =>
          current === label ? "" : current
        );
      }, 1800);
    } catch {
      setCopiedValue("");
      window.alert("Unable to copy. Please copy the value manually.");
    }
  }

  if (!combination) {
    return (
      <AppShell>
        <div className="paper-card flex flex-col items-center px-6 py-16 text-center">
          <Palette
            size={30}
            className="mb-4 text-[var(--color-subtle)]"
          />
          <h1 className="font-editorial text-2xl">
            Combination not found
          </h1>
          <p className="mt-2 text-sm text-[var(--color-muted)]">
            This combination doesn't exist in the dictionary.
          </p>
          <Link
            to="/dictionary"
            className="mt-6 rounded-md bg-[var(--color-ink)] px-4 py-2.5 text-xs text-white hover:bg-[var(--color-accent)]"
          >
            Return to dictionary
          </Link>
        </div>
      </AppShell>
    );
  }

  const allHex = combination.colors
    .map((color) => color.hex.toUpperCase())
    .join(", ");

  return (
    <AppShell>
      <div className="mb-8">
        <button
          type="button"
          onClick={() => navigate("/dictionary")}
          className="mb-8 inline-flex items-center gap-2 text-xs text-[var(--color-muted)] transition-colors hover:text-[var(--color-ink)]"
        >
          <ArrowLeft size={15} />
          Go back
        </button>

        <p className="eyebrow mb-3">The color archive</p>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-editorial text-4xl tracking-tight md:text-5xl">
              Combination {String(combination.id).padStart(3, "0")}
            </h1>
            <p className="mt-3 text-sm text-[var(--color-muted)]">
              A palette of {combination.colors.length} individual colors
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void toggleFavorite(combination.id)}
              aria-pressed={favorite}
              aria-label={
                favorite
                  ? "Remove from favorites"
                  : "Add to favorites"
              }
              className={`inline-flex items-center gap-2 rounded-md border px-3 py-2 text-xs transition-colors ${
                favorite
                  ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-white"
                  : "border-[var(--color-border)] text-[var(--color-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              }`}
            >
              <Heart
                size={15}
                fill={favorite ? "currentColor" : "none"}
              />
              {favorite ? "Favorited" : "Add to favorites"}
            </button>

            <span className="rounded-full border border-[var(--color-border)] px-3 py-1.5 text-xs text-[var(--color-muted)]">
              No. {combination.id} / 348
            </span>
          </div>
        </div>
      </div>

      {/* Large palette preview */}
      <section className="paper-card mb-8 overflow-hidden">
        <div className="flex h-52 sm:h-72 md:h-96">
          {combination.colors.map((color) => (
            <div
              key={color.index}
              className="min-w-0 flex-1"
              style={{ backgroundColor: color.hex }}
              title={`${color.name} — ${color.hex}`}
            />
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 p-4 md:p-5">
          <div>
            <p className="eyebrow mb-1">Palette colors</p>
            <p className="text-xs text-[var(--color-muted)]">
              Equal-width preview · provisional color order
            </p>
          </div>

          <button
            type="button"
            onClick={() => copyText(allHex, "all-hex")}
            className="inline-flex items-center gap-2 rounded-md border border-[var(--color-border)] px-3 py-2 text-xs transition-colors hover:bg-[var(--color-paper-dark)]"
          >
            {copiedValue === "all-hex" ? (
              <Check size={14} />
            ) : (
              <Copy size={14} />
            )}
            {copiedValue === "all-hex" ? "Copied!" : "Copy all HEX"}
          </button>
        </div>
      </section>

      {/* Collection management */}
      <div className="mb-8">
         <CollectionPicker combinationId={combination.id} />
      </div>

      {/* Individual color information */}
      <section>
        <div className="mb-5">
          <p className="eyebrow mb-2">Palette breakdown</p>
          <h2 className="font-editorial text-2xl">
            The individual colors
          </h2>
        </div>

        <div className="space-y-4">
          {combination.colors.map((color, index) => {
            const hex = color.hex.toUpperCase();
            const copyLabel = `hex-${color.index}`;

            return (
              <article
                key={color.index}
                className="paper-card overflow-hidden"
              >
                <div className="flex flex-col sm:flex-row">
                  <div
                    className="h-28 sm:h-auto sm:min-h-40 sm:w-40 sm:shrink-0"
                    style={{ backgroundColor: color.hex }}
                  />

                  <div className="min-w-0 flex-1 p-4 md:p-5">
                    <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="eyebrow mb-1">
                          Color {index + 1}
                        </p>
                        <h3 className="font-editorial text-xl">
                          {color.name}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => copyText(hex, copyLabel)}
                        className="inline-flex items-center gap-2 rounded-md border border-[var(--color-border)] px-3 py-2 text-xs hover:bg-[var(--color-paper-dark)]"
                      >
                        {copiedValue === copyLabel ? (
                          <Check size={14} />
                        ) : (
                          <Copy size={14} />
                        )}
                        {copiedValue === copyLabel ? "Copied!" : "Copy HEX"}
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <div>
                        <p className="eyebrow mb-1">HEX</p>
                        <p className="font-mono text-sm">{hex}</p>
                      </div>

                      <div>
                        <p className="eyebrow mb-1">RGB</p>
                        <p className="font-mono text-sm">
                          {color.rgb}
                        </p>
                      </div>

                      <div>
                        <p className="eyebrow mb-1">CMYK</p>
                        <p className="font-mono text-sm">
                          {color.cmyk}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <div className="mt-10 border-t border-[var(--color-border)] pt-6">
        <Link
          to="/dictionary"
          className="inline-flex items-center gap-2 text-sm text-[var(--color-muted)] hover:text-[var(--color-accent)]"
        >
          <ArrowLeft size={15} />
          Back to all combinations
        </Link>
      </div>
    </AppShell>
  );
}
