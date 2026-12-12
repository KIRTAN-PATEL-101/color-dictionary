
import sourceData from "../data/sanzo-wada.json";

import type {
  ColorRecord,
  ColorCombination,
  DictionarySource,
} from "../types/dictionary";

// Treat the imported JSON as our typed source dataset.
const dictionaryData = sourceData as DictionarySource;

// Original color records.
export const colors: ColorRecord[] = dictionaryData.colors;

// Lookup colors efficiently.
const colorsBySlug = new Map(
  colors.map((color) => [color.slug, color])
);

const colorsByIndex = new Map(
  colors.map((color) => [color.index, color])
);

// Reconstruct combinations from each color's combination references.
function buildCombinations(
  colorRecords: ColorRecord[]
): ColorCombination[] {
  const combinationsMap = new Map<number, ColorRecord[]>();

  for (const color of colorRecords) {
    for (const combinationId of color.combinations) {
      if (!combinationsMap.has(combinationId)) {
        combinationsMap.set(combinationId, []);
      }

      combinationsMap.get(combinationId)!.push(color);
    }
  }

  return Array.from(combinationsMap.entries())
    .sort(([a], [b]) => a - b)
    .map(([id, combinationColors]) => ({
      id,
      // Deterministic provisional order, not verified book order.
      colors: [...combinationColors].sort(
        (a, b) => a.index - b.index
      ),
    }));
}

export const combinations = buildCombinations(colors);

// Lookup a color by its slug.
export function getColorBySlug(
  slug: string
): ColorRecord | undefined {
  return colorsBySlug.get(slug);
}

// Lookup a color by its original index.
export function getColorByIndex(
  index: number
): ColorRecord | undefined {
  return colorsByIndex.get(index);
}

// Lookup a combination by its ID.
export function getCombinationById(
  id: number
): ColorCombination | undefined {
  return combinations.find(
    (combination) => combination.id === id
  );
}

// Get all combinations containing a particular color.
export function getCombinationsForColor(
  slug: string
): ColorCombination[] {
  const color = getColorBySlug(slug);

  if (!color) {
    return [];
  }

  return color.combinations
    .map(getCombinationById)
    .filter(
      (combination): combination is ColorCombination =>
        combination !== undefined
    );
}


export function validateDictionary(): string[] {
  const errors: string[] = [];

  const seenIndices = new Set<number>();
  const seenNames = new Set<string>();
  const seenSlugs = new Set<string>();
  const seenHexValues = new Set<string>();

  // Validate individual colors.
  for (const color of colors) {
    if (seenIndices.has(color.index)) {
      errors.push(`Duplicate color index: ${color.index}`);
    }
    seenIndices.add(color.index);

    if (seenNames.has(color.name)) {
      errors.push(`Duplicate color name: ${color.name}`);
    }
    seenNames.add(color.name);

    if (seenSlugs.has(color.slug)) {
      errors.push(`Duplicate color slug: ${color.slug}`);
    }
    seenSlugs.add(color.slug);

    if (seenHexValues.has(color.hex.toLowerCase())) {
      errors.push(`Duplicate HEX value: ${color.hex}`);
    }
    seenHexValues.add(color.hex.toLowerCase());

    if (!/^#[0-9a-fA-F]{6}$/.test(color.hex)) {
      errors.push(`Invalid HEX value for ${color.name}`);
    }

    if (
      color.rgb_array.length !== 3 ||
      color.rgb_array.some(
        (value) =>
          !Number.isInteger(value) ||
          value < 0 ||
          value > 255
      )
    ) {
      errors.push(`Invalid RGB values for ${color.name}`);
    }

    if (
      color.cmyk_array.length !== 4 ||
      color.cmyk_array.some(
        (value) =>
          !Number.isFinite(value) ||
          value < 0 ||
          value > 100
      )
    ) {
      errors.push(`Invalid CMYK values for ${color.name}`);
    }

    if (color.use_count !== color.combinations.length) {
      errors.push(
        `Incorrect use_count for ${color.name}`
      );
    }

    const expectedHex = `#${color.rgb_array
      .map((value) => value.toString(16).padStart(2, "0"))
      .join("")}`;

    if (expectedHex.toLowerCase() !== color.hex.toLowerCase()) {
      errors.push(`RGB and HEX mismatch for ${color.name}`);
    }
  }

  // Validate reconstructed combinations.
  for (const combination of combinations) {
    if (
      combination.colors.length < 2 ||
      combination.colors.length > 4
    ) {
      errors.push(
        `Unexpected number of colors in combination ${combination.id}`
      );
    }
  }

  // Validate that IDs cover the expected range.
  const combinationIds = new Set(
    combinations.map((combination) => combination.id)
  );

  for (let id = 1; id <= 348; id++) {
    if (!combinationIds.has(id)) {
      errors.push(`Missing combination ID: ${id}`);
    }
  }

  return errors;
}
