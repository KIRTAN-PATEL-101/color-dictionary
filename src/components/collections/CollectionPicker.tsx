
import { useState, type FormEvent } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { FolderPlus, Check, Plus, X } from "lucide-react";

import { db } from "../../lib/db";
import {
  addToCollection,
  createCollection,
  removeFromCollection,
} from "../../lib/collections";

interface CollectionPickerProps {
  combinationId: number;
}

export default function CollectionPicker({
  combinationId,
}: CollectionPickerProps) {
  const collections = useLiveQuery(
    () =>
      db.collections
        .orderBy("updatedAt")
        .reverse()
        .toArray(),
    [],
    []
  );

  const collectionItems = useLiveQuery(
    () =>
      db.collectionItems
        .where("combinationId")
        .equals(combinationId)
        .toArray(),
    [combinationId],
    []
  );

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newName, setNewName] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const collectionIds = new Set(
    collectionItems.map((item) => item.collectionId)
  );

  async function handleToggle(collectionId: number) {
    setError("");
    setSaving(true);

    try {
      if (collectionIds.has(collectionId)) {
        await removeFromCollection(collectionId, combinationId);
      } else {
        await addToCollection(collectionId, combinationId);
      }
    } catch {
      setError("Unable to update this collection. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  async function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const normalizedName = newName.trim();

    if (!normalizedName) {
      setError("Please enter a collection name.");
      return;
    }

    setSaving(true);

    try {
      const collectionId = await createCollection(normalizedName);

      await addToCollection(collectionId, combinationId);

      setNewName("");
      setShowCreateForm(false);
    } catch {
      setError("Unable to create the collection. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="paper-card p-4 md:p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="eyebrow mb-1">Organize your palette</p>
          <h2 className="font-editorial text-xl">
            Add to collection
          </h2>
        </div>

        <FolderPlus
          size={20}
          className="text-[var(--color-muted)]"
        />
      </div>

      {collections.length === 0 ? (
        <p className="text-sm leading-6 text-[var(--color-muted)]">
          You haven't created any collections yet. Create one below
          to organize this combination.
        </p>
      ) : (
        <div className="space-y-2">
          {collections.map((collection) => {
            const selected = collectionIds.has(collection.id!);

            return (
              <button
                key={collection.id}
                type="button"
                disabled={saving}
                onClick={() => void handleToggle(collection.id!)}
                aria-pressed={selected}
                className={`flex w-full items-center justify-between gap-3 rounded-md border px-3 py-3 text-left text-sm transition-colors disabled:cursor-wait disabled:opacity-60 ${
                  selected
                    ? "border-[var(--color-accent)] bg-[var(--color-accent)]/5"
                    : "border-[var(--color-border)] hover:border-[var(--color-border-strong)] hover:bg-[var(--color-paper-dark)]"
                }`}
              >
                <span className="min-w-0 truncate">
                  {collection.name}
                </span>

                {selected ? (
                  <span className="inline-flex shrink-0 items-center gap-1.5 text-xs text-[var(--color-accent)]">
                    <Check size={15} />
                    Added
                  </span>
                ) : (
                  <span className="inline-flex shrink-0 items-center gap-1.5 text-xs text-[var(--color-muted)]">
                    <Plus size={15} />
                    Add
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      <div className="mt-4 border-t border-[var(--color-border)] pt-4">
        {!showCreateForm ? (
          <button
            type="button"
            onClick={() => {
              setShowCreateForm(true);
              setError("");
            }}
            className="inline-flex items-center gap-2 text-xs font-medium text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)]"
          >
            <Plus size={15} />
            Create a new collection
          </button>
        ) : (
          <form onSubmit={handleCreate} className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium">
                New collection
              </p>

              <button
                type="button"
                onClick={() => {
                  setShowCreateForm(false);
                  setNewName("");
                  setError("");
                }}
                aria-label="Cancel creating collection"
                className="rounded p-1 text-[var(--color-muted)] hover:bg-[var(--color-paper-dark)]"
              >
                <X size={15} />
              </button>
            </div>

            <input
              type="text"
              value={newName}
              onChange={(event) => setNewName(event.target.value)}
              placeholder="e.g. Autumn inspiration"
              maxLength={50}
              autoFocus
              required
              className="w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2.5 text-sm outline-none focus:border-[var(--color-accent)]"
            />

            <button
              type="submit"
              disabled={saving || !newName.trim()}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--color-ink)] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[var(--color-accent)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <FolderPlus size={14} />
              Create and add
            </button>
          </form>
        )}
      </div>

      {error && (
        <p role="alert" className="mt-3 text-xs text-[var(--color-accent)]">
          {error}
        </p>
      )}
    </section>
  );
}
