
import { useLiveQuery } from "dexie-react-hooks";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  FolderOpen,
  Palette,
  Trash2,
} from "lucide-react";

import AppShell from "../components/layout/AppShell";
import CombinationCard from "../components/dictionary/CombinationCard";

import { combinations } from "../lib/dictionary";
import { db } from "../lib/db";
import { removeFromCollection } from "../lib/collections";

export default function CollectionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const collectionId = Number(id);

  const collectionData = useLiveQuery(
    async () => {
      if (!Number.isInteger(collectionId) || collectionId <= 0) {
        return null;
      }

      const collection = await db.collections.get(collectionId);

      if (!collection) {
        return {
          collection: null,
          combinations: [],
        };
      }

      const items = await db.collectionItems
        .where("collectionId")
        .equals(collectionId)
        .toArray();

      // Most recently added combinations appear first.
      items.sort((a, b) => b.addedAt - a.addedAt);

      const savedCombinations = items
        .map((item) =>
          combinations.find(
            (combination) => combination.id === item.combinationId
          )
        )
        .filter((combination) => combination !== undefined);

      return {
        collection,
        combinations: savedCombinations,
      };
    },
    [collectionId],
    null
  );

  async function handleRemoveCombination(
    combinationId: number
  ) {
    if (!Number.isInteger(collectionId) || collectionId <= 0) {
      return;
    }

    try {
      await removeFromCollection(collectionId, combinationId);
    } catch {
      window.alert("Unable to remove this combination.");
    }
  }

  if (collectionData === null) {
    return (
      <AppShell>
        <div className="paper-card px-6 py-16 text-center">
          <p className="text-sm text-[var(--color-muted)]">
            Loading collection...
          </p>
        </div>
      </AppShell>
    );
  }

  if (!collectionData.collection) {
    return (
      <AppShell>
        <div className="paper-card flex flex-col items-center px-6 py-16 text-center">
          <FolderOpen
            size={30}
            className="mb-4 text-[var(--color-subtle)]"
          />
          <h1 className="font-editorial text-2xl">
            Collection not found
          </h1>
          <p className="mt-2 text-sm text-[var(--color-muted)]">
            This collection may have been deleted or the link is invalid.
          </p>
          <Link
            to="/collections"
            className="mt-6 rounded-md bg-[var(--color-ink)] px-4 py-2.5 text-xs text-white hover:bg-[var(--color-accent)]"
          >
            Return to collections
          </Link>
        </div>
      </AppShell>
    );
  }

  const { collection, combinations: savedCombinations } =
    collectionData;

  return (
    <AppShell>
      <div className="mb-8">
        <button
          type="button"
          onClick={() => navigate("/collections")}
          className="mb-8 inline-flex items-center gap-2 text-xs text-[var(--color-muted)] transition-colors hover:text-[var(--color-ink)]"
        >
          <ArrowLeft size={15} />
          All collections
        </button>

        <p className="eyebrow mb-3">Your personal archive</p>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <h1 className="break-words font-editorial text-4xl tracking-tight md:text-5xl">
              {collection.name}
            </h1>
            <p className="mt-3 text-sm text-[var(--color-muted)]">
              {savedCombinations.length}{" "}
              {savedCombinations.length === 1
                ? "combination"
                : "combinations"}{" "}
              in this collection
            </p>
          </div>

          <Link
            to="/dictionary"
            className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[var(--color-ink)] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[var(--color-accent)]"
          >
            <Palette size={15} />
            Browse dictionary
          </Link>
        </div>
      </div>

      {savedCombinations.length === 0 ? (
        <div className="paper-card flex flex-col items-center px-6 py-16 text-center">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-paper-dark)]">
            <FolderOpen
              size={24}
              className="text-[var(--color-muted)]"
            />
          </div>

          <h2 className="font-editorial text-2xl">
            This collection is empty
          </h2>

          <p className="mt-2 max-w-sm text-sm leading-6 text-[var(--color-muted)]">
            Browse the dictionary and add combinations to start
            building this collection.
          </p>

          <Link
            to="/dictionary"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-[var(--color-ink)] px-4 py-2.5 text-xs font-medium text-white hover:bg-[var(--color-accent)]"
          >
            <Palette size={15} />
            Explore combinations
          </Link>
        </div>
      ) : (
        <>
          <div className="mb-5 flex items-center justify-between border-b border-[var(--color-border)] pb-3">
            <p className="text-xs text-[var(--color-muted)]">
              Your saved combinations
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {savedCombinations.map((combination) => (
              <div key={combination.id} className="min-w-0">
                <CombinationCard combination={combination} />

                <button
                  type="button"
                  onClick={() =>
                    void handleRemoveCombination(combination.id)
                  }
                  className="mt-2 inline-flex items-center gap-2 rounded-md px-2 py-2 text-xs text-[var(--color-muted)] transition-colors hover:bg-[var(--color-paper-dark)] hover:text-[var(--color-accent)]"
                >
                  <Trash2 size={14} />
                  Remove from collection
                </button>
              </div>
            ))}
          </div>
        </>
      )}

      <div className="mt-10 border-t border-[var(--color-border)] pt-6">
        <Link
          to="/collections"
          className="inline-flex items-center gap-2 text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)]"
        >
          <ArrowLeft size={15} />
          Back to all collections
        </Link>
      </div>
    </AppShell>
  );
}
