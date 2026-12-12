
import { describe, expect, test } from "bun:test";

import {
  searchColors,
  searchCombinations,
  filterCombinations,
  sortCombinations,
} from "./discovery";

describe("Color search", () => {
  test("finds colors by name", () => {
    const results = searchColors("English Red");

    expect(results.length).toBeGreaterThan(0);
    expect(results[0].name).toBe("English Red");
  });

  test("search is case insensitive", () => {
    const results = searchColors("ENGLISH RED");

    expect(results.length).toBeGreaterThan(0);
  });

  test("finds colors by HEX", () => {
    const results = searchColors("#de4500");

    expect(results.some((color) => color.name === "English Red"))
      .toBe(true);
  });

  test("returns all colors for an empty query", () => {
    expect(searchColors("")).toHaveLength(159);
  });
});

describe("Combination search", () => {
  test("finds a combination by ID", () => {
    const results = searchCombinations("348");

    expect(results.some((item) => item.id === 348)).toBe(true);
  });

  test("finds combinations by color name", () => {
    const results = searchCombinations("English Red");

    expect(results.length).toBeGreaterThan(0);
    expect(
      results.every((item) =>
        item.colors.some((color) => color.name === "English Red")
      )
    ).toBe(true);
  });
});

describe("Combination filtering", () => {
  test("filters combinations with two colors", () => {
    expect(filterCombinations({ colorCount: 2 })).toHaveLength(120);
  });

  test("filters combinations with three colors", () => {
    expect(filterCombinations({ colorCount: 3 })).toHaveLength(120);
  });

  test("filters combinations with four colors", () => {
    expect(filterCombinations({ colorCount: 4 })).toHaveLength(108);
  });

  test("filters combinations containing a specific color", () => {
    const results = filterCombinations({
      containsColorSlug: "english-red",
    });

    expect(results.length).toBeGreaterThan(0);

    expect(
      results.every((item) =>
        item.colors.some((color) => color.slug === "english-red")
      )
    ).toBe(true);
  });
});

describe("Combination sorting", () => {
  test("sorts IDs in ascending order", () => {
    const results = sortCombinations(
      searchCombinations(""),
      "id-asc"
    );

    expect(results[0].id).toBe(1);
    expect(results.at(-1)?.id).toBe(348);
  });

  test("sorts IDs in descending order", () => {
    const results = sortCombinations(
      searchCombinations(""),
      "id-desc"
    );

    expect(results[0].id).toBe(348);
    expect(results.at(-1)?.id).toBe(1);
  });

  test("sorts by number of colors", () => {
    const results = sortCombinations(
      searchCombinations(""),
      "color-count-asc"
    );

    expect(results[0].colors.length).toBe(2);
    expect(results.at(-1)?.colors.length).toBe(4);
  });
});
