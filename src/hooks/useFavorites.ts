
import { useLiveQuery } from "dexie-react-hooks";

import { db } from "../lib/db";
import { toggleFavorite } from "../lib/favorites";

export function useFavorites() {
  const favorites = useLiveQuery(
    () => db.favorites.orderBy("createdAt").reverse().toArray(),
    [],
    []
  );

  const favoriteIds = favorites.map((favorite) => favorite.id);

  return {
    favorites,
    favoriteIds,
    isFavorite: (id: number) => favoriteIds.includes(id),
    toggleFavorite,
  };
}
