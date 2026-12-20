/** 同梱する書体。`text` がないものは公式サイトで使う文字（glyphs.ts）に絞る（ワードマークは字形のパスで、書体を持たない） */
export const FONTS = [
  { slug: 'noto-sans-jp', dir: 'ofl/notosansjp', file: 'NotoSansJP[wght].ttf', weight: { min: 400, max: 900, default: 400 } },
] as const satisfies readonly Readonly<{ slug: string; dir: string; file: string; weight: Readonly<{ min: number; max: number; default: number }>; text?: string }>[];

/** サブセットに含めた文字の一覧（apps/site からのパス） */
export const GLYPHS_FILE = 'scripts/fonts.glyphs.txt';
