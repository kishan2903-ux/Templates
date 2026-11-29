import { CanvasShape, PaperTextureType } from '../types/scrapbook';

export const AESTHETIC_FONTS = [
  { label: 'Calligraphy (Great Vibes)', value: 'Great Vibes' },
  { label: 'Romantic Serif (Cormorant)', value: 'Cormorant Garamond' },
  { label: 'Handwritten (Caveat)', value: 'Caveat' },
  { label: 'Desi/Hindi Script (Kalam)', value: 'Kalam' },
  { label: 'Editorial Serif (Playfair)', value: 'Playfair Display' },
  { label: 'Clean Sans (Poppins)', value: 'Poppins' },
];

export const RICH_PALETTES = [
  { name: 'Vintage Kraft', bg: '#C6AD8F', border: '#6F4E37', texture: 'kraft_grain' as PaperTextureType },
  { name: 'Royal Crimson', bg: '#6E1118', border: '#E6C280', texture: 'linen_weave' as PaperTextureType },
  { name: 'Deep Teal Velvet', bg: '#154752', border: '#D4AF37', texture: 'linen_weave' as PaperTextureType },
  { name: 'Emerald & Brass', bg: '#1A402B', border: '#C9A65B', texture: 'linen_weave' as PaperTextureType },
  { name: 'Midnight Rose', bg: '#1B1D21', border: '#E5989B', texture: 'kraft_grain' as PaperTextureType },
  { name: 'Blush Coquette', bg: '#F2E5E2', border: '#7A1C33', texture: 'dot_grid' as PaperTextureType },
  { name: 'Cream Journal', bg: '#F7F2E7', border: '#8D6E63', texture: 'lined_journal' as PaperTextureType },
  { name: 'Warm Espresso', bg: '#3B2820', border: '#DFC5A0', texture: 'kraft_grain' as PaperTextureType },
];

export const CANVAS_SHAPES: { id: CanvasShape; label: string; desc: string }[] = [
  { id: 'rectangle', label: 'Full Page', desc: 'Classic square/portrait sheet' },
  { id: 'open_book', label: 'Open Handbook', desc: '2-page spread with center spine' },
  { id: 'torn_paper', label: 'Torn Parchment', desc: 'Deckled irregular edges' },
  { id: 'arch', label: 'Arch Window', desc: 'Rounded cathedral arch card' },
  { id: 'heart', label: 'Heart Cutout', desc: 'Romantic heart silhouette' },
];

export const RATIO_PRESETS = [
  { label: '1:1 Post', w: 680, h: 680 },
  { label: '4:5 Portrait', w: 600, h: 750 },
  { label: '9:16 Story', w: 460, h: 815 },
  { label: 'Book Spread', w: 820, h: 560 },
];

export const NOTE_HIGHLIGHT_SWATCHES = [
  'transparent',
  '#FAF3E3',
  '#FFF8B8',
  '#FAD2E1',
  '#E6D5B8',
  '#7A1C33',
  '#154752',
  '#1C1E22',
];

export const STICKER_PRESETS = [
  { kind: 'washi_tape' as const, label: 'Kraft Washi Tape', color: '#E6D5B8', textColor: '#3E2723', w: 115, h: 30 },
  { kind: 'washi_tape' as const, label: 'Rose Velvet Tape', color: '#9E2A47', textColor: '#FFFFFF', w: 115, h: 30 },
  { kind: 'stamp' as const, label: 'MEMORIES Stamp', color: '#F5EBE0', textColor: '#3E2723', text: 'MEMORIES', w: 130, h: 42 },
  { kind: 'stamp' as const, label: 'HBD! Cutout', color: '#FFF8B8', textColor: '#3E2723', text: 'HBD!', w: 92, h: 38 },
  { kind: 'stamp' as const, label: 'LOVE LIFE! Tag', color: '#FDE2E4', textColor: '#6E1118', text: 'LOVE LIFE!', w: 130, h: 38 },
  { kind: 'heart_badge' as const, label: 'Bestie Heart', color: '#C9687A', textColor: '#FFFFFF', text: 'Bestie', w: 88, h: 82 },
  { kind: 'wax_seal' as const, label: 'Gold Wax Seal', color: '#B8860B', textColor: '#FFF8DC', text: '♥', w: 64, h: 64 },
  { kind: 'star' as const, label: 'Fairy Sparkle', color: '#FFE066', textColor: '#000', w: 54, h: 54 },
];
