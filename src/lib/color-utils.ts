
export type RGB = [number, number, number];

export type CMYK = [number, number, number, number];

function validateChannel(value: number, name: string): void {
  if (!Number.isInteger(value) || value < 0 || value > 255) {
    throw new Error(`${name} must be an integer between 0 and 255.`);
  }
}

function validatePercentage(value: number, name: string): void {
  if (!Number.isFinite(value) || value < 0 || value > 100) {
    throw new Error(`${name} must be between 0 and 100.`);
  }
}

// Convert shorthand or full HEX into normalized #RRGGBB.
export function normalizeHex(hex: string): string {
  const value = hex.trim().replace(/^#/, "");

  if (/^[0-9a-fA-F]{3}$/.test(value)) {
    return `#${value
      .split("")
      .map((character) => character + character)
      .join("")
      .toLowerCase()}`;
  }

  if (/^[0-9a-fA-F]{6}$/.test(value)) {
    return `#${value.toLowerCase()}`;
  }

  throw new Error(`Invalid HEX color: ${hex}`);
}

// Convert HEX to RGB.
export function hexToRgb(hex: string): RGB {
  const normalized = normalizeHex(hex);

  return [
    parseInt(normalized.slice(1, 3), 16),
    parseInt(normalized.slice(3, 5), 16),
    parseInt(normalized.slice(5, 7), 16),
  ];
}

// Convert RGB to HEX.
export function rgbToHex([r, g, b]: RGB): string {
  validateChannel(r, "Red");
  validateChannel(g, "Green");
  validateChannel(b, "Blue");

  return `#${[r, g, b]
    .map((value) => value.toString(16).padStart(2, "0"))
    .join("")}`;
}

// Convert RGB to CMYK percentages.
export function rgbToCmyk([r, g, b]: RGB): CMYK {
  validateChannel(r, "Red");
  validateChannel(g, "Green");
  validateChannel(b, "Blue");

  const red = r / 255;
  const green = g / 255;
  const blue = b / 255;

  const k = 1 - Math.max(red, green, blue);

  if (k === 1) {
    return [0, 0, 0, 100];
  }

  const c = ((1 - red - k) / (1 - k)) * 100;
  const m = ((1 - green - k) / (1 - k)) * 100;
  const y = ((1 - blue - k) / (1 - k)) * 100;

  const round = (value: number) => Math.round(value * 10) / 10;

  return [round(c), round(m), round(y), round(k * 100)];
}

// Convert CMYK percentages to RGB.
export function cmykToRgb([c, m, y, k]: CMYK): RGB {
  validatePercentage(c, "Cyan");
  validatePercentage(m, "Magenta");
  validatePercentage(y, "Yellow");
  validatePercentage(k, "Black");

  const cyan = c / 100;
  const magenta = m / 100;
  const yellow = y / 100;
  const black = k / 100;

  return [
    Math.round(255 * (1 - cyan) * (1 - black)),
    Math.round(255 * (1 - magenta) * (1 - black)),
    Math.round(255 * (1 - yellow) * (1 - black)),
  ];
}
