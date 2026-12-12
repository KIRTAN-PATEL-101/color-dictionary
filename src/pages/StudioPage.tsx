
import { useEffect, useState, type FormEvent } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import {
  Plus,
  Trash2,
  Palette,
  X,
  Pencil,
  Save,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import type { PaletteColorRecord } from "../lib/db";

import AppShell from "../components/layout/AppShell";
import { db } from "../lib/db";
import {
  createPalette,
  renamePalette,
  deletePalette,
  addPaletteColor,
  removePaletteColor,
  updatePaletteColor,
  movePaletteColor,
  MAX_PALETTE_COLORS,
  updatePaletteColorProportion
} from "../lib/palettes";



export default function StudioPage() {
  const palettes = useLiveQuery(
    () => db.customPalettes.orderBy("updatedAt").reverse().toArray(),
    [],
    []
  );

  const [selectedPaletteId, setSelectedPaletteId] = useState<number | null>(
    null
  );

  const [editingColorPosition, setEditingColorPosition] = useState<number | null>(
  null
);
const [editedColorHex, setEditedColorHex] = useState("");

  const paletteColors = useLiveQuery<PaletteColorRecord[], PaletteColorRecord[]>(
  () =>
    selectedPaletteId === null
      ? Promise.resolve<PaletteColorRecord[]>([])
      : db.paletteColors
          .where("paletteId")
          .equals(selectedPaletteId)
          .sortBy("position"),
  [selectedPaletteId],
  []
);

  const selectedPalette = palettes.find(
    (palette) => palette.id === selectedPaletteId
  );

  const [newPaletteName, setNewPaletteName] = useState("");
  const [newColorHex, setNewColorHex] = useState("#");
  const [editingName, setEditingName] = useState(false);
  const [editedName, setEditedName] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (selectedPaletteId === null && palettes.length > 0) {
      setSelectedPaletteId(palettes[0].id!);
    }
  }, [palettes, selectedPaletteId]);

  async function handleCreatePalette(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!newPaletteName.trim()) {
      setError("Please enter a palette name.");
      return;
    }

    setSaving(true);

    try {
      const id = await createPalette(newPaletteName);
      setSelectedPaletteId(id);
      setNewPaletteName("");
    } catch {
      setError("Unable to create your palette.");
    } finally {
      setSaving(false);
    }
  }


async function handleProportionChange(
  position: number,
  proportion: number
) {
  if (selectedPaletteId === null) return;

  setError("");

  try {
    await updatePaletteColorProportion(
      selectedPaletteId,
      position,
      proportion
    );
  } catch (error) {
    setError(
      error instanceof Error
        ? error.message
        : "Unable to update color proportion."
    );
  }
}


async function handleMoveColor(
  fromPosition: number,
  direction: -1 | 1
) {
  if (selectedPaletteId === null) return;

  const toPosition = fromPosition + direction;

  if (toPosition < 0 || toPosition >= paletteColors.length) {
    return;
  }

  setError("");
  setSaving(true);

  try {
    await movePaletteColor(
      selectedPaletteId,
      fromPosition,
      toPosition
    );
  } catch (error) {
    setError(
      error instanceof Error
        ? error.message
        : "Unable to reorder this color."
    );
  } finally {
    setSaving(false);
  }
}


  async function handleAddColor(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (selectedPaletteId === null) return;

    setSaving(true);

    try {
      await addPaletteColor(selectedPaletteId, newColorHex);
      setNewColorHex("#");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to add this color."
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleRenamePalette(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (selectedPaletteId === null) return;

    setSaving(true);

    try {
      await renamePalette(selectedPaletteId, editedName);
      setEditingName(false);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to rename this palette."
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDeletePalette() {
    if (selectedPaletteId === null) return;

    const confirmed = window.confirm(
      "Delete this palette and all its colors?"
    );

    if (!confirmed) return;

    setError("");
    setSaving(true);

    try {
      await deletePalette(selectedPaletteId);
      setSelectedPaletteId(null);
      setEditingName(false);
    } catch {
      setError("Unable to delete this palette.");
    } finally {
      setSaving(false);
    }
  }

  async function handleRemoveColor(position: number) {
    if (selectedPaletteId === null) return;

    setError("");
    setSaving(true);

    try {
      await removePaletteColor(selectedPaletteId, position);
    } catch {
      setError("Unable to remove this color.");
    } finally {
      setSaving(false);
    }
  }

  async function handleUpdateColor(
  event: FormEvent<HTMLFormElement>
) {
  event.preventDefault();
  setError("");

  if (selectedPaletteId === null || editingColorPosition === null) {
    return;
  }

  setSaving(true);

  try {
    await updatePaletteColor(
      selectedPaletteId,
      editingColorPosition,
      editedColorHex
    );

    setEditingColorPosition(null);
    setEditedColorHex("");
  } catch (error) {
    setError(
      error instanceof Error
        ? error.message
        : "Unable to update this color."
    );
  } finally {
    setSaving(false);
  }
}

  return (
    <AppShell>
      <div className="mx-auto max-w-7xl px-5 py-8 md:px-10 md:py-12">
        {/* Page heading */}
        <div className="mb-9">
          <p className="eyebrow mb-2">Create something beautiful</p>
          <h1 className="font-editorial text-3xl md:text-4xl">
            Color Studio
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--color-muted)]">
            Build your own color palettes, experiment with combinations,
            and keep your creative ideas organized.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
          {/* Palette sidebar */}
          <aside className="space-y-5">
            <section className="paper-card p-4">
              <div className="mb-4 flex items-center gap-2">
                <Palette size={17} />
                <h2 className="font-editorial text-lg">My palettes</h2>
                <span className="ml-auto text-xs text-[var(--color-muted)]">
                  {palettes.length}
                </span>
              </div>

              {palettes.length > 0 ? (
                <div className="space-y-2">
                  {palettes.map((palette) => (
                    <button
                      key={palette.id}
                      type="button"
                      onClick={() => {
                        setSelectedPaletteId(palette.id!);
                        setEditingName(false);
                        setError("");
                      }}
                      className={`w-full rounded-md border px-3 py-3 text-left text-sm transition-colors ${
                        selectedPaletteId === palette.id
                          ? "border-[var(--color-accent)] bg-[var(--color-accent)]/5"
                          : "border-[var(--color-border)] hover:bg-[var(--color-paper-dark)]"
                      }`}
                    >
                      <span className="block truncate font-medium">
                        {palette.name}
                      </span>
                      <span className="mt-1 block text-[10px] text-[var(--color-muted)]">
                        {new Date(palette.updatedAt).toLocaleDateString()}
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-xs leading-5 text-[var(--color-muted)]">
                  Your palettes will appear here.
                </p>
              )}
            </section>

            <section className="paper-card p-4">
              <p className="eyebrow mb-3">New palette</p>

              <form onSubmit={handleCreatePalette} className="space-y-3">
                <input
                  type="text"
                  value={newPaletteName}
                  onChange={(event) => setNewPaletteName(event.target.value)}
                  placeholder="e.g. Summer memories"
                  maxLength={50}
                  required
                  className="w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2.5 text-sm outline-none focus:border-[var(--color-accent)]"
                />

                <button
                  type="submit"
                  disabled={saving || !newPaletteName.trim()}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[var(--color-ink)] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[var(--color-accent)] disabled:opacity-50"
                >
                  <Plus size={14} />
                  Create palette
                </button>
              </form>
            </section>
          </aside>

          {/* Main editor */}
          <main className="min-w-0">
            {selectedPalette ? (
              <>
                <section className="mb-6 flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    {editingName ? (
                      <form
                        onSubmit={handleRenamePalette}
                        className="flex max-w-md gap-2"
                      >
                        <input
                          value={editedName}
                          onChange={(event) => setEditedName(event.target.value)}
                          maxLength={50}
                          required
                          autoFocus
                          className="min-w-0 flex-1 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm outline-none focus:border-[var(--color-accent)]"
                        />
                        <button
                          type="submit"
                          disabled={saving}
                          aria-label="Save palette name"
                          className="rounded-md bg-[var(--color-ink)] p-2 text-white hover:bg-[var(--color-accent)]"
                        >
                          <Save size={16} />
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingName(false)}
                          aria-label="Cancel renaming"
                          className="rounded-md border border-[var(--color-border)] p-2"
                        >
                          <X size={16} />
                        </button>
                      </form>
                    ) : (
                      <>
                        <div className="flex flex-wrap items-center gap-3">
                          <h2 className="font-editorial text-2xl md:text-3xl">
                            {selectedPalette.name}
                          </h2>
                          <button
                            type="button"
                            onClick={() => {
                              setEditedName(selectedPalette.name);
                              setEditingName(true);
                              setError("");
                            }}
                            aria-label="Rename palette"
                            className="rounded-md p-2 text-[var(--color-muted)] hover:bg-[var(--color-paper-dark)]"
                          >
                            <Pencil size={15} />
                          </button>
                        </div>
                        <p className="mt-2 text-xs text-[var(--color-muted)]">
                          Created{" "}
                          {new Date(selectedPalette.createdAt).toLocaleDateString()}
                        </p>
                      </>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => void handleDeletePalette()}
                    disabled={saving}
                    className="inline-flex items-center gap-2 rounded-md border border-[var(--color-border)] px-3 py-2.5 text-xs text-[var(--color-muted)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] disabled:opacity-50"
                  >
                    <Trash2 size={14} />
                    Delete palette
                  </button>
                </section>

                {/* Palette preview */}
                <section className="paper-card mb-6 overflow-hidden">
                  {paletteColors.length > 0 ? (
                    
<div className="flex min-h-44">
  {paletteColors.map((color) => (
    <div
      key={color.position}
      className="min-w-0"
      style={{
        backgroundColor: color.hex,
        flex: `${color.proportion ?? 1} 1 0%`,
      }}
      title={`${color.hex} — ${color.proportion ?? 1} parts`}
    />
  ))}
</div>

                  ) : (
                    <div className="flex min-h-44 flex-col items-center justify-center px-5 text-center">
                      <Palette
                        size={25}
                        className="mb-3 text-[var(--color-subtle)]"
                      />
                      <p className="font-editorial text-xl">
                        Your palette starts here
                      </p>
                      <p className="mt-2 text-xs text-[var(--color-muted)]">
                        Add your first color to see the preview.
                      </p>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border)] px-4 py-3">
                    <span className="text-xs text-[var(--color-muted)]">
                      Palette preview
                    </span>
                    <span className="font-mono text-xs text-[var(--color-muted)]">
                      {paletteColors.length} / {MAX_PALETTE_COLORS} colors
                    </span>
                  </div>
                </section>

                {/* Add color */}
                <section className="paper-card mb-6 p-5">
                  <div className="mb-4">
                    <p className="eyebrow mb-1">Expand your palette</p>
                    <h3 className="font-editorial text-xl">Add a color</h3>
                  </div>

                  {paletteColors.length < MAX_PALETTE_COLORS ? (
                    <form
                      onSubmit={handleAddColor}
                      className="flex flex-col gap-3 sm:flex-row"
                    >
                      <input
                        type="text"
                        value={newColorHex}
                        onChange={(event) => setNewColorHex(event.target.value)}
                        placeholder="#A64B35"
                        maxLength={7}
                        required
                        className="min-w-0 flex-1 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-3 font-mono text-sm uppercase outline-none focus:border-[var(--color-accent)]"
                      />

                      <button
                        type="submit"
                        disabled={saving || !newColorHex.trim() || newColorHex === "#"}
                        className="inline-flex items-center justify-center gap-2 rounded-md bg-[var(--color-ink)] px-5 py-3 text-xs font-medium text-white transition-colors hover:bg-[var(--color-accent)] disabled:opacity-50"
                      >
                        <Plus size={15} />
                        Add color
                      </button>
                    </form>
                  ) : (
                    <p className="rounded-md bg-[var(--color-paper-dark)] p-3 text-xs leading-5 text-[var(--color-muted)]">
                      You've reached the maximum of {MAX_PALETTE_COLORS} colors.
                      Remove a color before adding another.
                    </p>
                  )}
                </section>

                {/* Individual colors */}
                <section>
                  <div className="mb-4">
                    <p className="eyebrow mb-1">Your selection</p>
                    <h3 className="font-editorial text-xl">
                      Palette colors
                    </h3>
                  </div>

                  {paletteColors.length > 0 ? (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                      {paletteColors.map((color, index) => (
                        <article
                          key={color.position}
                          className="paper-card flex min-w-0 items-center gap-3 p-3"
                        >
                          <div
                            className="h-12 w-12 shrink-0 rounded-md border border-black/5 sm:h-14 sm:w-14"
                            style={{ backgroundColor: color.hex }}
                          />

                          
{editingColorPosition === color.position ? (
  <form
    onSubmit={handleUpdateColor}
    className="min-w-0 flex-1 space-y-2"
  >
    <p className="text-[10px] text-[var(--color-muted)]">
      EDIT COLOR {String(index + 1).padStart(2, "0")}
    </p>

    <input
      type="text"
      value={editedColorHex}
      onChange={(event) => setEditedColorHex(event.target.value)}
      maxLength={7}
      required
      autoFocus
      aria-label="New HEX value"
      className="w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-2 py-1.5 font-mono text-xs uppercase outline-none focus:border-[var(--color-accent)]"
    />

    <div className="flex gap-2">
      <button
        type="submit"
        disabled={saving || !editedColorHex.trim()}
        className="rounded-md bg-[var(--color-ink)] p-2 text-white hover:bg-[var(--color-accent)] disabled:opacity-50"
        aria-label="Save color"
      >
        <Save size={14} />
      </button>

      <button
        type="button"
        onClick={() => {
          setEditingColorPosition(null);
          setEditedColorHex("");
          setError("");
        }}
        disabled={saving}
        className="rounded-md border border-[var(--color-border)] p-2"
        aria-label="Cancel editing"
      >
        <X size={14} />
      </button>
    </div>
  </form>
) : (
  <>
    

<div className="min-w-0 flex-1">
  <div className="flex flex-col gap-2">
    <div>
      <p className="text-[10px] text-[var(--color-muted)]">
        COLOR {String(index + 1).padStart(2, "0")}
      </p>
      <p className="mt-1 font-mono text-sm">{color.hex}</p>
    </div>

    <div className="flex w-full items-center gap-2">
      <input
        type="range"
        min="1"
        max="10"
        step="1"
        value={color.proportion ?? 1}
        onChange={(event) =>
          void handleProportionChange(
            color.position,
            Number(event.target.value)
          )
        }
        aria-label={`Proportion of ${color.hex}`}
        className="block h-3 w-full min-w-0 flex-1 cursor-pointer accent-[var(--color-accent)]"
      />

      <span className="w-8 shrink-0 text-right text-xs tabular-nums text-[var(--color-muted)]">
        {color.proportion ?? 1}/10
      </span>
    </div>
  </div>
</div>



   <div className="flex min-w-0 shrink flex-wrap items-center justify-end gap-0.5">
    <button
      type="button"
      onClick={() => {
        setEditingColorPosition(color.position);
        setEditedColorHex(color.hex);
        setError("");
      }}
      disabled={saving}
      aria-label={`Edit ${color.hex}`}
      className="rounded-md p-1.5 text-[var(--color-muted)] hover:bg-[var(--color-paper-dark)] hover:text-[var(--color-accent)] disabled:opacity-50"
    >
      <Pencil size={15} />
    </button>


<button
  type="button"
  onClick={() => void handleMoveColor(index, -1)}
  disabled={saving || index === 0}
  aria-label={`Move ${color.hex} left`}
  className="rounded-md p-1.5 text-[var(--color-muted)] hover:bg-[var(--color-paper-dark)] disabled:cursor-not-allowed disabled:opacity-30"
>
  <ChevronLeft size={16} />
</button>

<button
  type="button"
  onClick={() => void handleMoveColor(index, 1)}
  disabled={saving || index === paletteColors.length - 1}
  aria-label={`Move ${color.hex} right`}
  className="rounded-md p-1.5 text-[var(--color-muted)] hover:bg-[var(--color-paper-dark)] disabled:cursor-not-allowed disabled:opacity-30"
>
  <ChevronRight size={16} />
</button>


    <button
      type="button"
      onClick={() => void handleRemoveColor(color.position)}
      disabled={saving}
      aria-label={`Remove ${color.hex}`}
      className="rounded-md p-1.5 text-[var(--color-muted)] hover:bg-[var(--color-paper-dark)] hover:text-[var(--color-accent)] disabled:opacity-50"
    >
      <Trash2 size={15} />
    </button>
    </div>
  </>
)}

                        </article>
                      ))}
                    </div>
                  ) : (
                    <p className="paper-card p-6 text-sm text-[var(--color-muted)]">
                      No colors added yet.
                    </p>
                  )}
                </section>
              </>
            ) : (
              <div className="paper-card flex min-h-80 flex-col items-center justify-center px-6 text-center">
                <Palette
                  size={30}
                  className="mb-4 text-[var(--color-subtle)]"
                />
                <h2 className="font-editorial text-2xl">
                  Create your first palette
                </h2>
                <p className="mt-2 max-w-sm text-sm leading-6 text-[var(--color-muted)]">
                  Give your palette a name to start collecting colors
                  and building your own combinations.
                </p>
              </div>
            )}
          </main>
        </div>

        {error && (
          <p
            role="alert"
            className="mt-5 rounded-md border border-[var(--color-accent)]/20 bg-[var(--color-accent)]/5 p-3 text-xs text-[var(--color-accent)]"
          >
            {error}
          </p>
        )}
      </div>
    </AppShell>
  );
}
