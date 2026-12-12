
import { colors, combinations } from "./dictionary";

import type {
  ColorRecord,
  ColorCombination,
} from "../types/dictionary";

export interface CombinationFilters {
  colorCount?: 2 | 3 | 4;
  containsColorSlug?: string;
}

export type CombinationSort =
  | "id-asc"
  | "id-desc"
  | "color-count-asc"
  | "color-count-desc"
  | "color-usage-desc"
  | "color-usage-asc";

// Search colors by name, slug, HEX, RGB, or CMYK.
export function searchColors(query: string): ColorRecord[] {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return [...colors];
  }

  return colors.filter((color) => {
    const searchableText = [
      color.name,
      color.slug,
      color.hex,
      color.rgb,
      color.cmyk,
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}

// Search combinations by ID, color name, slug, or HEX.
export function searchCombinations(
  query: string
): ColorCombination[] {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return [...combinations];
  }

  return combinations.filter((combination) => {
    if (String(combination.id).includes(normalizedQuery)) {
      return true;
    }

    return combination.colors.some((color) => {
      const searchableText = [
        color.name,
        color.slug,
        color.hex,
      ]
        .join(" ")
        .toLowerCase();

      return searchableText.includes(normalizedQuery);
    });
  });
}

// Apply combination filters.
export function filterCombinations(
  filters: CombinationFilters = {}
): ColorCombination[] {
  return combinations.filter((combination) => {
    if (
      filters.colorCount !== undefined &&
      combination.colors.length !== filters.colorCount
    ) {
      return false;
    }

    if (
      filters.containsColorSlug &&
      !combination.colors.some(
        (color) => color.slug === filters.containsColorSlug
      )
    ) {
      return false;
    }

    return true;
  });
}


// Sort combinations without mutating the original dataset.
export function sortCombinations(
  items: ColorCombination[],
  sortBy: CombinationSort = "id-asc"
): ColorCombination[] {
  return [...items].sort((a, b) => {
    // Total usage frequency of all colors in a combination.
    const getUsageScore = (combination: ColorCombination) =>
      combination.colors.reduce(
        (total, color) => total + color.use_count,
        0
      );

    switch (sortBy) {
      case "id-desc":
        return b.id - a.id;

      case "color-count-asc":
        return (
          a.colors.length - b.colors.length ||
          a.id - b.id
        );

      case "color-count-desc":
        return (
          b.colors.length - a.colors.length ||
          a.id - b.id
        );

      case "color-usage-desc":
        return (
          getUsageScore(b) - getUsageScore(a) ||
          a.id - b.id
        );

      case "color-usage-asc":
        return (
          getUsageScore(a) - getUsageScore(b) ||
          a.id - b.id
        );

      case "id-asc":
      default:
        return a.id - b.id;
    }
  });
}

