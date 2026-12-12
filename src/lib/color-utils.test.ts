
import { describe, expect, test } from "bun:test";

import {
  normalizeHex,
  hexToRgb,
  rgbToHex,
  rgbToCmyk,
  cmykToRgb,
} from "./color-utils";

describe("HEX utilities", () => {
  test("normalizes six-digit HEX", () => {
    expect(normalizeHex("#DE4500")).toBe("#de4500");
  });

  test("expands three-digit HEX", () => {
    expect(normalizeHex("#abc")).toBe("#aabbcc");
  });

  test("converts HEX to RGB", () => {
    expect(hexToRgb("#de4500")).toEqual([222, 69, 0]);
  });

  test("converts RGB to HEX", () => {
    expect(rgbToHex([222, 69, 0])).toBe("#de4500");
  });

  test("rejects invalid HEX", () => {
    expect(() => normalizeHex("#xyz")).toThrow();
  });
});

describe("CMYK and RGB utilities", () => {
  test("converts black RGB to CMYK", () => {
    expect(rgbToCmyk([0, 0, 0])).toEqual([0, 0, 0, 100]);
  });

  test("converts white RGB to CMYK", () => {
    expect(rgbToCmyk([255, 255, 255])).toEqual([0, 0, 0, 0]);
  });

  test("converts pure red RGB to CMYK", () => {
    expect(rgbToCmyk([255, 0, 0])).toEqual([0, 100, 100, 0]);
  });

  test("converts CMYK black to RGB", () => {
    expect(cmykToRgb([0, 0, 0, 100])).toEqual([0, 0, 0]);
  });

  test("converts CMYK white to RGB", () => {
    expect(cmykToRgb([0, 0, 0, 0])).toEqual([255, 255, 255]);
  });

  test("rejects invalid RGB values", () => {
    expect(() => rgbToHex([256, 0, 0])).toThrow();
  });

  test("rejects invalid CMYK values", () => {
    expect(() => cmykToRgb([0, 0, 0, 101])).toThrow();
  });
});
