
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "../lib/db";
import { clearRecentlyViewed } from "../lib/recently-viewed";

export function useRecentlyViewed() {
  const records = useLiveQuery(
    () =>
      db.recentlyViewed
        .orderBy("viewedAt")
        .reverse()
        .toArray(),
    [],
    []
  );

  return {
    recentlyViewedIds: records.map((record) => record.combinationId),
    clearRecentlyViewed,
  };
}
