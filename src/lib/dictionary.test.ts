
import { describe, expect, test } from "bun:test";

import {
  colors,
  combinations,
  getColorBySlug,
  getColorByIndex,
  getCombinationById,
  getCombinationsForColor,
  validateDictionary,
} from "./dictionary";

describe("Dictionary dataset", () => {
  test("contains 159 colors", () => {
    expect(colors).toHaveLength(159);
  });

  test("contains 348 combinations", () => {
    expect(combinations).toHaveLength(348);
  });

  test("all dictionary validation checks pass", () => {
    expect(validateDictionary()).toEqual([]);
  });

  test("combination IDs cover 1 through 348", () => {
    expect(combinations.map((item) => item.id)).toEqual(
      Array.from({ length: 348 }, (_, index) => index + 1)
    );
  });

  test("combination sizes match expected distribution", () => {
    expect(
      combinations.filter((item) => item.colors.length === 2)
    ).toHaveLength(120);

    expect(
      combinations.filter((item) => item.colors.length === 3)
    ).toHaveLength(120);

    expect(
      combinations.filter((item) => item.colors.length === 4)
    ).toHaveLength(108);
  });
});

describe("Dictionary lookups", () => {
  test("finds English Red by slug", () => {
    expect(getColorBySlug("english-red")?.name).toBe("English Red");
  });

  test("finds a color by index", () => {
    expect(getColorByIndex(1)?.index).toBe(1);
  });

  test("returns undefined for an unknown color", () => {
    expect(getColorBySlug("not-a-real-color")).toBeUndefined();
  });

  test("finds combination number 1", () => {
    expect(getCombinationById(1)?.id).toBe(1);
  });

  test("returns undefined for an unknown combination", () => {
    expect(getCombinationById(999)).toBeUndefined();
  });

  test("finds combinations associated with English Red", () => {
    const results = getCombinationsForColor("english-red");

    expect(results.length).toBeGreaterThan(0);

    expect(
      results.every((item) =>
        item.colors.some((color) => color.slug === "english-red")
      )
    ).toBe(true);
  });
});
