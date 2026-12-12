
import { db } from "./db";
import { normalizeHex } from "./color-utils";

export const MAX_PALETTE_COLORS = 12;

export async function createPalette(name: string): Promise<number> {
  const normalizedName = name.trim();

  if (!normalizedName) {
    throw new Error("Palette name cannot be empty.");
  }

  return db.customPalettes.add({
    name: normalizedName,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  });
}

export async function renamePalette(
  id: number,
  name: string
): Promise<void> {
  const normalizedName = name.trim();

  if (!normalizedName) {
    throw new Error("Palette name cannot be empty.");
  }

  await db.customPalettes.update(id, {
    name: normalizedName,
    updatedAt: Date.now(),
  });
}

export async function deletePalette(id: number): Promise<void> {
  await db.transaction(
    "rw",
    db.customPalettes,
    db.paletteColors,
    async () => {
      await db.paletteColors.where("paletteId").equals(id).delete();
      await db.customPalettes.delete(id);
    }
  );
}

export async function getPaletteColors(id: number) {
  return db.paletteColors
    .where("paletteId")
    .equals(id)
    .sortBy("position");
}

export async function addPaletteColor(
  paletteId: number,
  hex: string
): Promise<void> {
  const normalizedHex = normalizeHex(hex);

  if (!normalizedHex) {
    throw new Error("Please provide a valid HEX color.");
  }

  await db.transaction(
    "rw",
    db.customPalettes,
    db.paletteColors,
    async () => {
      const palette = await db.customPalettes.get(paletteId);

      if (!palette) {
        throw new Error("Palette not found.");
      }

      const colors = await db.paletteColors
        .where("paletteId")
        .equals(paletteId)
        .toArray();

      if (colors.length >= MAX_PALETTE_COLORS) {
        throw new Error(
          `A palette cannot contain more than ${MAX_PALETTE_COLORS} colors.`
        );
      }

      const nextPosition =
        colors.length > 0
          ? Math.max(...colors.map((color) => color.position)) + 1
          : 0;

      await db.paletteColors.add({
  paletteId,
  position: nextPosition,
  hex: normalizedHex,
  proportion: 1,
});

      await db.customPalettes.update(paletteId, {
        updatedAt: Date.now(),
      });
    }
  );
}


export async function updatePaletteColor(
  paletteId: number,
  position: number,
  hex: string
): Promise<void> {
  const normalizedHex = normalizeHex(hex);

  if (!normalizedHex) {
    throw new Error("Please provide a valid HEX color.");
  }

  await db.transaction(
    "rw",
    db.customPalettes,
    db.paletteColors,
    async () => {
      const existingColor = await db.paletteColors.get([
        paletteId,
        position,
      ]);

      if (!existingColor) {
        throw new Error("Color not found in this palette.");
      }

      await db.paletteColors.update([paletteId, position], {
        hex: normalizedHex,
      });

      await db.customPalettes.update(paletteId, {
        updatedAt: Date.now(),
      });
    }
  );
}


export async function movePaletteColor(
  paletteId: number,
  fromPosition: number,
  toPosition: number
): Promise<void> {
  await db.transaction(
    "rw",
    db.customPalettes,
    db.paletteColors,
    async () => {
      const palette = await db.customPalettes.get(paletteId);

      if (!palette) {
        throw new Error("Palette not found.");
      }

      const colors = await db.paletteColors
        .where("paletteId")
        .equals(paletteId)
        .sortBy("position");

      if (
        fromPosition < 0 ||
        toPosition < 0 ||
        fromPosition >= colors.length ||
        toPosition >= colors.length
      ) {
        throw new Error("Invalid color position.");
      }

      if (fromPosition === toPosition) {
        return;
      }

      // Rearrange the colors in memory.
      const [movedColor] = colors.splice(fromPosition, 1);
      colors.splice(toPosition, 0, movedColor);

      // Replace existing records with the new sequential positions.
      await db.paletteColors
        .where("paletteId")
        .equals(paletteId)
        .delete();

      await db.paletteColors.bulkAdd(
        colors.map((color, index) => ({
  paletteId,
  position: index,
  hex: color.hex,
  proportion: color.proportion ?? 1,
}))
      );

      await db.customPalettes.update(paletteId, {
        updatedAt: Date.now(),
      });
    }
  );
}



export async function removePaletteColor(
  paletteId: number,
  position: number
): Promise<void> {
  await db.transaction(
    "rw",
    db.customPalettes,
    db.paletteColors,
    async () => {
      // Get the remaining colors, excluding the one being removed.
      const remainingColors = await db.paletteColors
        .where("paletteId")
        .equals(paletteId)
        .filter((color) => color.position !== position)
        .sortBy("position");

      // Remove all existing records for this palette.
      await db.paletteColors
        .where("paletteId")
        .equals(paletteId)
        .delete();

      // Reinsert the remaining colors with sequential positions.
      if (remainingColors.length > 0) {
        await db.paletteColors.bulkAdd(
          remainingColors.map((color, index) => ({
  paletteId,
  position: index,
  hex: color.hex,
  proportion: color.proportion ?? 1,
}))
        );
      }

      await db.customPalettes.update(paletteId, {
        updatedAt: Date.now(),
      });
    }
  );
}


export async function updatePaletteColorProportion(
  paletteId: number,
  position: number,
  proportion: number
): Promise<void> {
  if (!Number.isFinite(proportion) || proportion < 1 || proportion > 10) {
    throw new Error("Proportion must be between 1 and 10.");
  }

  await db.transaction(
    "rw",
    db.customPalettes,
    db.paletteColors,
    async () => {
      const existingColor = await db.paletteColors.get([
        paletteId,
        position,
      ]);

      if (!existingColor) {
        throw new Error("Color not found in this palette.");
      }

      await db.paletteColors.update([paletteId, position], {
        proportion,
      });

      await db.customPalettes.update(paletteId, {
        updatedAt: Date.now(),
      });
    }
  );
}


