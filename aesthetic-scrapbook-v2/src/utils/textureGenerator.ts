import { PaperTextureType } from '../types/scrapbook';

const cache: Record<string, HTMLCanvasElement> = {};

export function getPaperPatternCanvas(texture: PaperTextureType, baseColor: string): HTMLCanvasElement | null {
  if (texture === 'none') return null;
  const key = `${texture}_${baseColor}`;
  if (cache[key]) return cache[key];

  const c = document.createElement('canvas');
  c.width = 160;
  c.height = 160;
  const ctx = c.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, 160, 160);

  if (texture === 'kraft_grain') {
    // Organic paper fibers & vintage ink speckles
    for (let i = 0; i < 420; i++) {
      const x = Math.random() * 160;
      const y = Math.random() * 160;
      const alpha = Math.random() * 0.08;
      ctx.fillStyle = i % 2 === 0 ? `rgba(45, 28, 14, ${alpha})` : `rgba(255, 248, 235, ${alpha})`;
      ctx.fillRect(x, y, Math.random() * 2.2, Math.random() * 2.2);
    }
    // Occasional vintage ink splatter dot
    ctx.fillStyle = 'rgba(35, 20, 10, 0.14)';
    ctx.beginPath();
    ctx.arc(42, 68, 1.5, 0, Math.PI * 2);
    ctx.arc(118, 130, 1.1, 0, Math.PI * 2);
    ctx.fill();
  } else if (texture === 'lined_journal') {
    // Ruled notebook lines
    ctx.strokeStyle = 'rgba(80, 60, 45, 0.16)';
    ctx.lineWidth = 1;
    for (let y = 32; y <= 160; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(160, y);
      ctx.stroke();
    }
  } else if (texture === 'dot_grid') {
    // Aesthetic bullet journal dots
    ctx.fillStyle = 'rgba(70, 55, 45, 0.22)';
    for (let x = 20; x < 160; x += 20) {
      for (let y = 20; y < 160; y += 20) {
        ctx.beginPath();
        ctx.arc(x, y, 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (texture === 'linen_weave') {
    // Subtle cross-hatch fabric / velvet texture
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 160; i += 4) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 160);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(160, i);
      ctx.stroke();
    }
  }

  cache[key] = c;
  return c;
}
