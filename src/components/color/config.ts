import { z } from "zod/v4-mini";

export const colorNames = ["primary", "secondary", "tertiary", "gray"] as const;
export type ColorName = (typeof colorNames)[number];

export const namedColorSchema = z.object({
  type: z.literal("named"),
  name: z.enum(colorNames),
  variant: z.number().check(z.int(), z.gte(-100), z.lte(100)),
});
export type NamedColor = z.infer<typeof namedColorSchema>;

export const defaultNamedColor: NamedColor = { name: "gray", variant: -100, type: "named" };

// formats lus par isGrayScale : #rgb, #rgba, #rrggbb, #rrggbbaa
export const hexColorSchema = z
  .string()
  .check(z.regex(/^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i));

export const rawColorSchema = z.object({
  type: z.literal("raw"),
  hex: hexColorSchema,
});
export type RawColor = z.infer<typeof rawColorSchema>;

export const colorSchema = z.union([namedColorSchema, rawColorSchema]);
export type Color = z.infer<typeof colorSchema>;

export type ColorInput = z.input<typeof colorSchema>;

export const maxChroma = 0.12;

export const chromaticitySchema = z.object({
  hue: z.number().check(z.gte(0), z.lt(360)),
  chroma: z.number().check(z.gte(0), z.lte(maxChroma)),
});
export type Chromaticity = z.infer<typeof chromaticitySchema>;

export const brandPaletteSchema = z.object({
  primary: hexColorSchema,
  secondary: z._default(z.nullable(hexColorSchema), null),
  tertiary: z._default(z.nullable(hexColorSchema), null),
  textChromaticity: z._default(z.nullable(chromaticitySchema), null),
});
export type BrandPalette = z.infer<typeof brandPaletteSchema>;
