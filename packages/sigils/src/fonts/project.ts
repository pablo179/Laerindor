// Generated from src/fonts/fonts.json - do not edit by hand.

export const fontFamilies = {
  titles: 'Quicksand',
  content: 'Lato',
} as const;

export const fontWeights = {
  regular: 400,
  bold: 700,
} as const;

export const fontStyles = {
  normal: 'normal',
  italic: 'italic',
} as const;

export type FontFamily = keyof typeof fontFamilies;
export type FontWeight = keyof typeof fontWeights;
export type FontStyle = keyof typeof fontStyles;

export interface Font {
  family: FontFamily;
  weight: FontWeight;
  style: FontStyle;
}
