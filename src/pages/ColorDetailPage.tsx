
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  Copy,
  Heart,
  Palette,
} from "lucide-react";

import AppShell from "../components/layout/AppShell";
import { useSavedColors } from "../hooks/useSavedColors";
import {
  getColorBySlug,
  getCombinationsForColor,
} from "../lib/dictionary";

export default function ColorDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [copiedValue, setCopiedValue] = useState("");

  const { isSaved, toggleSavedColor } = useSavedColors();

  const color = slug ? getColorBySlug(slug) : undefined;
  const saved = color ? isSaved(color.slug) : false;

  const relatedCombinations = color
    ? getCombinationsForColor(color.slug)
    : [];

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

  if (!color) {
    return (
      <AppShell>
        <div className="paper-card flex flex-col items-center px-6 py-16 text-center">
          <Palette
            size={30}
            className="mb-4 text-[var(--color-subtle)]"
          />

          <h1 className="font-editorial text-2xl">
            Color not found
          </h1>

          <p className="mt-2 text-sm text-[var(--color-muted)]">
            This color doesn't exist in the dictionary.
          </p>

          <Link
            to="/colors"
            className="mt-6 rounded-md bg-[var(--color-ink)] px-4 py-2.5 text-xs text-white hover:bg-[var(--color-accent)]"
          >
            Return to colors
          </Link>
        </div>
      </AppShell>
    );
  }

  const formats = [
    { label: "HEX", value: color.hex.toUpperCase() },
    { label: "RGB", value: color.rgb },
    { label: "CMYK", value: color.cmyk },
  ];

  return (
    <AppShell>
      <button
        type="button"
        onClick={() => navigate("/colors")}
        className="mb-8 inline-flex items-center gap-2 text-xs text-[var(--color-muted)] transition-colors hover:text-[var(--color-ink)]"
      >
        <ArrowLeft size={15} />
        Back to all colors
      </button>

      {/* Color introduction */}
      <section className="mb-8">
        <p className="eyebrow mb-3">Individual color</p>

        <h1 className="font-editorial text-4xl tracking-tight md:text-5xl">
          {color.name}
        </h1>

        <p className="mt-3 text-sm text-[var(--color-muted)]">
          Color {String(color.index).padStart(3, "0")} ·
          Used in {color.use_count} combinations
        </p>
      </section>

      {/* Large color preview */}
      <section className="paper-card mb-8 overflow-hidden">
        <div
          className="h-64 sm:h-80 md:h-[420px]"
          style={{ backgroundColor: color.hex }}
        />

        <div className="flex flex-wrap items-center justify-between gap-3 p-4 md:p-5">
          <div>
            <p className="eyebrow mb-1">Color preview</p>
            <p className="font-mono text-sm">
              {color.hex.toUpperCase()}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void toggleSavedColor(color.slug)}
              aria-pressed={saved}
              className={`inline-flex items-center gap-2 rounded-md border px-3 py-2 text-xs transition-colors ${
                saved
                  ? "border-[var(--color-accent)] text-[var(--color-accent)]"
                  : "border-[var(--color-border)] hover:bg-[var(--color-paper-dark)]"
              }`}
            >
              <Heart
                size={14}
                fill={saved ? "currentColor" : "none"}
              />
              {saved ? "Saved" : "Save color"}
            </button>

            <button
              type="button"
              onClick={() =>
                copyText(color.hex.toUpperCase(), "preview-hex")
              }
              className="inline-flex items-center gap-2 rounded-md border border-[var(--color-border)] px-3 py-2 text-xs hover:bg-[var(--color-paper-dark)]"
            >
              {copiedValue === "preview-hex" ? (
                <Check size={14} />
              ) : (
                <Copy size={14} />
              )}
              {copiedValue === "preview-hex" ? "Copied!" : "Copy HEX"}
            </button>
          </div>
        </div>
      </section>

      {/* Technical values */}
      <section className="mb-12">
        <div className="mb-5">
          <p className="eyebrow mb-2">Technical reference</p>
          <h2 className="font-editorial text-2xl">
            Color specifications
          </h2>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {formats.map((format) => {
            const label = `format-${format.label}`;

            return (
              <div key={format.label} className="paper-card p-5">
                <p className="eyebrow mb-3">{format.label}</p>

                <p className="break-words font-mono text-sm">
                  {format.value}
                </p>

                <button
                  type="button"
                  onClick={() => copyText(format.value, label)}
                  className="mt-5 inline-flex items-center gap-2 text-xs text-[var(--color-muted)] hover:text-[var(--color-accent)]"
                >
                  {copiedValue === label ? (
                    <Check size={14} />
                  ) : (
                    <Copy size={14} />
                  )}

                  {copiedValue === label ? "Copied!" : "Copy value"}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Related combinations */}
      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow mb-2">Color relationships</p>
            <h2 className="font-editorial text-2xl">
              Combinations containing this color
            </h2>
          </div>

          <span className="text-xs text-[var(--color-muted)]">
            {relatedCombinations.length} combinations
          </span>
        </div>

        {relatedCombinations.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {relatedCombinations.map((combination) => (
              <Link
                key={combination.id}
                to={`/dictionary/${combination.id}`}
                className="group overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex h-28">
                  {combination.colors.map((combinationColor) => (
                    <div
                      key={combinationColor.index}
                      className="min-w-0 flex-1"
                      style={{
                        backgroundColor: combinationColor.hex,
                      }}
                      title={combinationColor.name}
                    />
                  ))}
                </div>

                <div className="flex items-center justify-between p-4">
                  <span className="font-editorial text-lg">
                    No. {String(combination.id).padStart(3, "0")}
                  </span>

                  <span className="text-xs text-[var(--color-muted)] group-hover:text-[var(--color-accent)]">
                    View combination →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="paper-card p-6 text-sm text-[var(--color-muted)]">
            No related combinations found.
          </p>
        )}
      </section>
    </AppShell>
  );
}
