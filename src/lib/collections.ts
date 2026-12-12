
import { db } from "./db";

// Create a new collection.
export async function createCollection(
  name: string
): Promise<number> {
  const normalizedName = name.trim();

  if (!normalizedName) {
    throw new Error("Collection name cannot be empty.");
  }

  return db.collections.add({
    name: normalizedName,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  });
}

// Rename an existing collection.
export async function renameCollection(
  id: number,
  name: string
): Promise<void> {
  const normalizedName = name.trim();

  if (!normalizedName) {
    throw new Error("Collection name cannot be empty.");
  }

  await db.collections.update(id, {
    name: normalizedName,
    updatedAt: Date.now(),
  });
}

// Delete a collection and all its associated combinations.
export async function deleteCollection(
  id: number
): Promise<void> {
  await db.transaction(
    "rw",
    db.collections,
    db.collectionItems,
    async () => {
      await db.collectionItems
        .where("collectionId")
        .equals(id)
        .delete();

      await db.collections.delete(id);
    }
  );
}

// Add a combination to a collection.
export async function addToCollection(
  collectionId: number,
  combinationId: number
): Promise<void> {
  await db.collectionItems.put({
    collectionId,
    combinationId,
    addedAt: Date.now(),
  });

  await db.collections.update(collectionId, {
    updatedAt: Date.now(),
  });
}

// Remove a combination from a collection.
export async function removeFromCollection(
  collectionId: number,
  combinationId: number
): Promise<void> {
  await db.collectionItems.delete([
    collectionId,
    combinationId,
  ]);

  await db.collections.update(collectionId, {
    updatedAt: Date.now(),
  });
}

// Check whether a combination belongs to a collection.
export async function isInCollection(
  collectionId: number,
  combinationId: number
): Promise<boolean> {
  const item = await db.collectionItems.get([
    collectionId,
    combinationId,
  ]);

  return Boolean(item);
}
