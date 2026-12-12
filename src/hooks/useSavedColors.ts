
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "../lib/db";
import { toggleSavedColor } from "../lib/saved-colors";

export function useSavedColors() {
  const savedColors = useLiveQuery(
    () => db.savedColors.orderBy("createdAt").reverse().toArray(),
    [],
    []
  );

  const savedColorSlugs = savedColors.map((color) => color.slug);

  return {
    savedColors,
    savedColorSlugs,
    isSaved: (slug: string) => savedColorSlugs.includes(slug),
    toggleSavedColor,
  };
}
