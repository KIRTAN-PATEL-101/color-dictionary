
import { db } from "./db";

const MAX_RECENTLY_VIEWED = 12;

export async function recordRecentlyViewed(
  combinationId: number
): Promise<void> {
  await db.recentlyViewed.put({
    combinationId,
    viewedAt: Date.now(),
  });

  const records = await db.recentlyViewed
    .orderBy("viewedAt")
    .reverse()
    .toArray();

  const outdatedIds = records
    .slice(MAX_RECENTLY_VIEWED)
    .map((record) => record.combinationId);

  if (outdatedIds.length > 0) {
    await db.recentlyViewed.bulkDelete(outdatedIds);
  }
}

export async function getRecentlyViewedIds(): Promise<number[]> {
  const records = await db.recentlyViewed
    .orderBy("viewedAt")
    .reverse()
    .toArray();

  return records.map((record) => record.combinationId);
}

export async function clearRecentlyViewed(): Promise<void> {
  await db.recentlyViewed.clear();
}
