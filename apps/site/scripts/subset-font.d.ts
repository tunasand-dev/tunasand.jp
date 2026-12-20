declare module 'subset-font' {
  type Axis = number | Readonly<{ min: number; max: number; default?: number }>;
  export default function subsetFont(
    font: Uint8Array,
    text: string,
    options?: Readonly<{ targetFormat?: 'sfnt' | 'woff' | 'woff2' | 'truetype'; variationAxes?: Readonly<Record<string, Axis>> }>,
  ): Promise<Buffer>;
}
