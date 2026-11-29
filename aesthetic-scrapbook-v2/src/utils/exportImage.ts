import Konva from 'konva';

export function exportStageToPng(stage: Konva.Stage | null, filename = 'scrapbook.png') {
  if (!stage) return;
  const dataUrl = stage.toDataURL({ pixelRatio: 2.5 });
  const link = document.createElement('a');
  link.download = filename;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
