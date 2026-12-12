
import { useLiveQuery } from "dexie-react-hooks";
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  FolderPlus,
  Layers,
  Pencil,
  Trash2,
  X,
  Check,
  ArrowRight,
} from "lucide-react";

import AppShell from "../components/layout/AppShell";
import { db } from "../lib/db";
import {
  createCollection,
  deleteCollection,
  renameCollection,
} from "../lib/collections";

export default function CollectionsPage() {
  const collections = useLiveQuery(
    async () => {
      const records = await db.collections
        .orderBy("updatedAt")
        .reverse()
        .toArray();

      return Promise.all(
        records.map(async (collection) => ({
          ...collection,
          combinationCount: await db.collectionItems
            .where("collectionId")
            .equals(collection.id!)
            .count(),
        }))
      );
    },
    [],
    []
  );

  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingName, setEditingName] = useState("");
  const [error, setError] = useState("");

  async function handleCreateCollection(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setError("");

    try {
      await createCollection(newName);
      setNewName("");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to create collection."
      );
    }
  }

  function startEditing(id: number, name: string) {
    setEditingId(id);
    setEditingName(name);
    setError("");
  }

  async function handleRename(id: number) {
    setError("");

    try {
      await renameCollection(id, editingName);
      setEditingId(null);
      setEditingName("");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to rename collection."
      );
    }
  }

  async function handleDelete(id: number, name: string) {
    const confirmed = window.confirm(
      `Delete "${name}" and all combinations inside it?`
    );

    if (!confirmed) return;

    setError("");

    try {
      await deleteCollection(id);
    } catch {
      setError("Unable to delete this collection.");
    }
  }

  return (
    <AppShell>
      <div className="mb-8">
        <p className="eyebrow mb-3">Your personal archive</p>
        <h1 className="font-editorial text-4xl tracking-tight md:text-5xl">
          Collections
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--color-muted)]">
          Organize color combinations into collections based on
          moods, projects, themes, or inspiration.
        </p>
      </div>

      {/* Create collection */}
      <section className="paper-card mb-8 p-4 md:p-5">
        <h2 className="mb-3 font-editorial text-xl">
          Create a collection
        </h2>

        <form
          onSubmit={handleCreateCollection}
          className="flex flex-col gap-3 sm:flex-row"
        >
          <input
            type="text"
            value={newName}
            onChange={(event) => setNewName(event.target.value)}
            placeholder="e.g. Warm & Earthy"
            maxLength={50}
            className="min-w-0 flex-1 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2.5 text-sm outline-none focus:border-[var(--color-accent)]"
            required
          />

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[var(--color-ink)] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[var(--color-accent)]"
          >
            <FolderPlus size={15} />
            Create collection
          </button>
        </form>

        {error && (
          <p
            role="alert"
            className="mt-3 text-xs text-[var(--color-accent)]"
          >
            {error}
          </p>
        )}
      </section>

      {/* Collection list */}
      <div className="mb-5 flex items-center justify-between border-b border-[var(--color-border)] pb-3">
        <h2 className="font-editorial text-2xl">
          Your collections
        </h2>
        <span className="text-xs text-[var(--color-muted)]">
          {collections.length} total
        </span>
      </div>

      {collections.length === 0 ? (
        <div className="paper-card flex flex-col items-center px-6 py-16 text-center">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-paper-dark)]">
            <Layers size={24} className="text-[var(--color-muted)]" />
          </div>

          <h3 className="font-editorial text-2xl">
            No collections yet
          </h3>

          <p className="mt-2 max-w-sm text-sm leading-6 text-[var(--color-muted)]">
            Create your first collection to start organizing
            combinations from the dictionary.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {collections.map((collection) => (
            <article
              key={collection.id}
              className="paper-card p-4 md:p-5"
            >
              {editingId === collection.id ? (
                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    void handleRename(collection.id!);
                  }}
                  className="space-y-3"
                >
                  <input
                    type="text"
                    value={editingName}
                    onChange={(event) =>
                      setEditingName(event.target.value)
                    }
                    maxLength={50}
                    autoFocus
                    required
                    className="w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm outline-none focus:border-[var(--color-accent)]"
                  />

                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-md bg-[var(--color-ink)] px-3 py-2 text-xs text-white hover:bg-[var(--color-accent)]"
                    >
                      <Check size={14} />
                      Save
                    </button>

                    <button
                      type="button"
                      onClick={() => setEditingId(null)}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[var(--color-border)] px-3 py-2 text-xs hover:bg-[var(--color-paper-dark)]"
                    >
                      <X size={14} />
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[var(--color-paper-dark)]">
                        <Layers
                          size={18}
                          className="text-[var(--color-muted)]"
                        />
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate font-editorial text-xl">
                          {collection.name}
                        </h3>
                        <p className="mt-1 text-xs text-[var(--color-muted)]">
                          {collection.combinationCount}{" "}
                          {collection.combinationCount === 1
                            ? "combination"
                            : "combinations"}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          startEditing(collection.id!, collection.name)
                        }
                        aria-label={`Rename ${collection.name}`}
                        title="Rename collection"
                        className="rounded-md p-2 text-[var(--color-muted)] hover:bg-[var(--color-paper-dark)] hover:text-[var(--color-ink)]"
                      >
                        <Pencil size={15} />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          void handleDelete(
                            collection.id!,
                            collection.name
                          )
                        }
                        aria-label={`Delete ${collection.name}`}
                        title="Delete collection"
                        className="rounded-md p-2 text-[var(--color-muted)] hover:bg-[var(--color-paper-dark)] hover:text-[var(--color-accent)]"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>

                  <Link
                    to={`/collections/${collection.id}`}
                    className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)]"
                  >
                    Open collection
                    <ArrowRight size={14} />
                  </Link>
                </>
              )}
            </article>
          ))}
        </div>
      )}
    </AppShell>
  );
}
