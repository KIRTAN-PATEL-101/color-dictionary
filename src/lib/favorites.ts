
import { db } from "./db";

export async function isFavorite(id: number): Promise<boolean> {
  const favorite = await db.favorites.get(id);
  return Boolean(favorite);
}

export async function toggleFavorite(id: number): Promise<boolean> {
  const favorite = await db.favorites.get(id);

  if (favorite) {
    await db.favorites.delete(id);
    return false;
  }

  await db.favorites.add({
    id,
    createdAt: Date.now(),
  });

  return true;
}

export async function getFavoriteIds(): Promise<number[]> {
  const favorites = await db.favorites
    .orderBy("createdAt")
    .reverse()
    .toArray();

  return favorites.map((favorite) => favorite.id);
}

export async function removeFavorite(id: number): Promise<void> {
  await db.favorites.delete(id);
}
