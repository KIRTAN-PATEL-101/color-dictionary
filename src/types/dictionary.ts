
export interface ColorRecord {
  index: number;
  name: string;
  slug: string;

  cmyk_array: number[];
  cmyk: string;

  rgb_array: number[];
  rgb: string;

  hex: string;

  combinations: number[];
  use_count: number;
}

export interface DictionarySource {
  colors: ColorRecord[];
}

export interface ColorCombination {
  id: number;
  colors: ColorRecord[];
}
