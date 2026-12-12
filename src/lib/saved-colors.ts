
import { db } from "./db";

export async function isColorSaved(slug: string): Promise<boolean> {
  const color = await db.savedColors.get(slug);
  return Boolean(color);
}

export async function toggleSavedColor(slug: string): Promise<boolean> {
  const color = await db.savedColors.get(slug);

  if (color) {
    await db.savedColors.delete(slug);
    return false;
  }

  await db.savedColors.add({
    slug,
    createdAt: Date.now(),
  });

  return true;
}

export async function getSavedColorSlugs(): Promise<string[]> {
  const colors = await db.savedColors
    .orderBy("createdAt")
    .reverse()
    .toArray();

  return colors.map((color) => color.slug);
}

export async function removeSavedColor(slug: string): Promise<void> {
  await db.savedColors.delete(slug);
}
