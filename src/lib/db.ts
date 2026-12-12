
import Dexie, { type Table } from "dexie";

export interface FavoriteRecord {
  id: number;
  createdAt: number;
}

export interface CollectionRecord {
  id?: number;
  name: string;
  createdAt: number;
  updatedAt: number;
}

export interface CollectionItemRecord {
  collectionId: number;
  combinationId: number;
  addedAt: number;
}

export interface RecentlyViewedRecord {
  combinationId: number;
  viewedAt: number;
}

export interface SavedColorRecord {
  slug: string;
  createdAt: number;
}


export interface CustomPaletteRecord {
  id?: number;
  name: string;
  createdAt: number;
  updatedAt: number;
}

export interface PaletteColorRecord {
  paletteId: number;
  position: number;
  hex: string;
  proportion: number;
}


class ColorDictionaryDB extends Dexie {
  favorites!: Table<FavoriteRecord, number>;
  collections!: Table<CollectionRecord, number>;
  collectionItems!: Table<CollectionItemRecord, [number, number]>;
  recentlyViewed!: Table<RecentlyViewedRecord, number>;
  savedColors!: Table<SavedColorRecord, string>;
  customPalettes!: Table<CustomPaletteRecord, number>;
  paletteColors!: Table<PaletteColorRecord, [number, number]>;

  constructor() {
    super("color-dictionary");

    this.version(1).stores({
      favorites: "id, createdAt",
    });

    this.version(2).stores({
      favorites: "id, createdAt",
      collections: "++id, name, createdAt, updatedAt",
      collectionItems:
        "[collectionId+combinationId], collectionId, combinationId, addedAt",
    });

    this.version(3).stores({
      favorites: "id, createdAt",
      collections: "++id, name, createdAt, updatedAt",
      collectionItems:
        "[collectionId+combinationId], collectionId, combinationId, addedAt",
      recentlyViewed: "combinationId, viewedAt",
    });

    this.version(4).stores({
      favorites: "id, createdAt",
      collections: "++id, name, createdAt, updatedAt",
      collectionItems:
         "[collectionId+combinationId], collectionId, combinationId, addedAt",
      recentlyViewed: "combinationId, viewedAt",
      savedColors: "slug, createdAt",
   });


this.version(5).stores({
  favorites: "id, createdAt",
  collections: "++id, name, createdAt, updatedAt",
  collectionItems:
    "[collectionId+combinationId], collectionId, combinationId, addedAt",
  recentlyViewed: "combinationId, viewedAt",
  savedColors: "slug, createdAt",
  customPalettes: "++id, name, createdAt, updatedAt",
  paletteColors: "[paletteId+position], paletteId, position",
});

  }
}

export const db = new ColorDictionaryDB();
