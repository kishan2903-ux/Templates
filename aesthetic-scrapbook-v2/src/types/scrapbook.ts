export type ElementType = 'photo_frame' | 'text_block' | 'sticker';

export type CanvasShape = 'rectangle' | 'open_book' | 'torn_paper' | 'arch' | 'heart';
export type PaperTextureType = 'none' | 'kraft_grain' | 'lined_journal' | 'dot_grid' | 'linen_weave';

export interface BaseElement {
  id: string;
  type: ElementType;
  x: number;
  y: number;
  rotation: number;
  zIndex: number;
  locked?: boolean;
}

export interface PhotoFrameElement extends BaseElement {
  type: 'photo_frame';
  width: number;
  height: number;
  framePreset: 'polaroid' | 'heart' | 'film' | 'arch' | 'vintage_gold' | 'minimal';
  frameColor: string;
  borderColor: string;
  borderWidth: number;
  paddingTop: number;
  paddingSide: number;
  paddingBottom: number;
  borderRadius: number;
  shadowBlur: number;
  caption?: string;
  captionColor?: string;
  imageSrc: string;
  // Independent photo crop/zoom inside frame
  imgScale: number;
  imgOffsetX: number;
  imgOffsetY: number;
}

export interface TextBlockElement extends BaseElement {
  type: 'text_block';
  role: 'heading' | 'note';
  width: number;
  height: number; // Independent pad height!
  paperStyle: 'solid' | 'lined_pad' | 'torn_note' | 'ransom_cutout' | 'stamp_tag';
  text: string;
  fontSize: number; // Independent text size!
  fontFamily: string;
  textColor: string;
  bgColor: string;
  bgOpacity: number;
  padding: number;
  borderRadius: number;
  align: 'left' | 'center' | 'right';
}

export interface StickerElement extends BaseElement {
  type: 'sticker';
  width: number;
  height: number;
  stickerKind: 'washi_tape' | 'heart_badge' | 'star' | 'stamp' | 'calendar_badge' | 'wax_seal';
  color: string;
  textColor?: string;
  label?: string;
  subLabel?: string;
  opacity: number;
}

export type CanvasElement = PhotoFrameElement | TextBlockElement | StickerElement;

export interface ScrapbookTemplate {
  id: string;
  title: string;
  category: string;
  canvasWidth: number;
  canvasHeight: number;
  canvasShape: CanvasShape;
  backgroundColor: string;
  paperTexture: PaperTextureType;
  bgImageSrc?: string;
  accentBorderColor: string;
  fairyLights?: boolean;
  elements: CanvasElement[];
}
