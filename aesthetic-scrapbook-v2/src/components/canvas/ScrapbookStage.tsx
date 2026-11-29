import React, { useState, useEffect } from 'react';
import { Stage, Layer, Rect, Circle, Line, Image as KonvaImage, Group } from 'react-konva';
import useImage from 'use-image';
import Konva from 'konva';
import { useEditorStore } from '../../store/useEditorStore';
import { getPaperPatternCanvas } from '../../utils/textureGenerator';
import { PhotoFrameNode } from './PhotoFrameNode';
import { TextBlockNode } from './TextBlockNode';
import { StickerNode } from './StickerNode';

interface Props {
  stageRef: React.RefObject<Konva.Stage | null>;
}

export const ScrapbookStage: React.FC<Props> = ({ stageRef }) => {
  const {
    canvasWidth,
    canvasHeight,
    canvasShape,
    backgroundColor,
    paperTexture,
    bgImageSrc,
    accentBorderColor,
    fairyLights,
    elements,
    selectedId,
    selectElement,
    updateElement,
  } = useEditorStore();

  const [bgImg] = useImage(bgImageSrc, 'anonymous');
  const [editingTextId, setEditingTextId] = useState<string | null>(null);
  const [scale, setScale] = useState(1);

  // Auto-scale stage cleanly to fit laptop or mobile viewport
  useEffect(() => {
    const updateScale = () => {
      const availW = window.innerWidth < 768 ? window.innerWidth - 24 : window.innerWidth - 620;
      const availH = window.innerWidth < 768 ? window.innerHeight - 190 : window.innerHeight - 110;
      const s = Math.min(1, availW / canvasWidth, availH / canvasHeight);
      setScale(Math.max(0.4, s));
    };
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, [canvasWidth, canvasHeight]);

  const patternCanvas = getPaperPatternCanvas(paperTexture, backgroundColor);
  const editingEl = elements.find((e) => e.id === editingTextId && e.type === 'text_block');

  // Custom Canvas Silhouette Clip Function
  const getCanvasClipFunc = () => {
    const w = canvasWidth;
    const h = canvasHeight;
    if (canvasShape === 'heart') {
      return (ctx: Konva.Context) => {
        ctx.beginPath();
        ctx.moveTo(w / 2, h * 0.22);
        ctx.bezierCurveTo(w / 2, 0, 0, 0, 0, h * 0.34);
        ctx.bezierCurveTo(0, h * 0.66, w / 2, h * 0.88, w / 2, h);
        ctx.bezierCurveTo(w / 2, h * 0.88, w, h * 0.66, w, h * 0.34);
        ctx.bezierCurveTo(w, 0, w / 2, 0, w / 2, h * 0.22);
        ctx.closePath();
      };
    }
    if (canvasShape === 'arch') {
      return (ctx: Konva.Context) => {
        const r = w / 2;
        ctx.beginPath();
        ctx.arc(r, r, r, Math.PI, 0, false);
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
      };
    }
    if (canvasShape === 'torn_paper') {
      return (ctx: Konva.Context) => {
        ctx.beginPath();
        ctx.moveTo(8, 6);
        for (let x = 20; x < w - 10; x += 18) {
          ctx.lineTo(x, (x % 36 === 0 ? 11 : 4));
        }
        ctx.lineTo(w - 6, 8);
        for (let y = 20; y < h - 10; y += 18) {
          ctx.lineTo(y % 36 === 0 ? w - 11 : w - 4, y);
        }
        ctx.lineTo(w - 8, h - 6);
        for (let x = w - 20; x > 10; x -= 18) {
          ctx.lineTo(x, x % 36 === 0 ? h - 11 : h - 4);
        }
        ctx.lineTo(6, h - 8);
        for (let y = h - 20; y > 10; y -= 18) {
          ctx.lineTo(y % 36 === 0 ? 11 : 4, y);
        }
        ctx.closePath();
      };
    }
    return undefined;
  };

  const bulbCount = Math.floor(canvasWidth / 110);

  return (
    <div
      className="relative shadow-2xl"
      style={{
        width: canvasWidth * scale,
        height: canvasHeight * scale,
      }}
    >
      <div
        style={{
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
          width: canvasWidth,
          height: canvasHeight,
        }}
      >
        <Stage
          ref={stageRef}
          width={canvasWidth}
          height={canvasHeight}
          onMouseDown={(e) => {
            if (e.target === e.target.getStage() || e.target.name() === 'canvas-bg') {
              selectElement(null);
              setEditingTextId(null);
            }
          }}
        >
          <Layer>
            <Group clipFunc={getCanvasClipFunc()}>
              {/* Base Color or Procedural Paper Texture */}
              <Rect
                name="canvas-bg"
                width={canvasWidth}
                height={canvasHeight}
                fill={patternCanvas ? undefined : backgroundColor}
                fillPatternImage={patternCanvas as unknown as HTMLImageElement}
                fillPatternRepeat="repeat"
              />

              {/* Optional Uploaded Book Page / Custom Background Image */}
              {bgImg && (
                <KonvaImage name="canvas-bg" image={bgImg} width={canvasWidth} height={canvasHeight} />
              )}

              {/* Open Handbook Center Spine & Page Shadow */}
              {canvasShape === 'open_book' && (
                <>
                  <Rect
                    name="canvas-bg"
                    x={canvasWidth / 2 - 22}
                    y={0}
                    width={44}
                    height={canvasHeight}
                    fillLinearGradientStartPoint={{ x: 0, y: 0 }}
                    fillLinearGradientEndPoint={{ x: 44, y: 0 }}
                    fillLinearGradientColorStops={[
                      0,
                      'rgba(0,0,0,0)',
                      0.5,
                      'rgba(30,20,10,0.28)',
                      1,
                      'rgba(0,0,0,0)',
                    ]}
                  />
                  <Line
                    points={[canvasWidth / 2, 0, canvasWidth / 2, canvasHeight]}
                    stroke="rgba(40,25,15,0.45)"
                    strokeWidth={1.5}
                  />
                </>
              )}

              {/* Subtle Decorative Inner Stitch Border */}
              {canvasShape === 'rectangle' && (
                <Rect
                  name="canvas-bg"
                  x={12}
                  y={12}
                  width={canvasWidth - 24}
                  height={canvasHeight - 24}
                  stroke={accentBorderColor}
                  strokeWidth={1.5}
                  dash={[6, 4]}
                  opacity={0.45}
                />
              )}

              {/* Canvas Elements */}
              {elements.map((el) => {
                if (el.type === 'photo_frame') {
                  return (
                    <PhotoFrameNode
                      key={el.id}
                      data={el}
                      isSelected={el.id === selectedId}
                      onSelect={() => selectElement(el.id)}
                      onChange={(attrs) => updateElement(el.id, attrs)}
                    />
                  );
                }
                if (el.type === 'text_block') {
                  return (
                    <TextBlockNode
                      key={el.id}
                      data={el}
                      isSelected={el.id === selectedId}
                      onSelect={() => selectElement(el.id)}
                      onChange={(attrs) => updateElement(el.id, attrs)}
                      onDoubleClickEdit={() => setEditingTextId(el.id)}
                    />
                  );
                }
                if (el.type === 'sticker') {
                  return (
                    <StickerNode
                      key={el.id}
                      data={el}
                      isSelected={el.id === selectedId}
                      onSelect={() => selectElement(el.id)}
                      onChange={(attrs) => updateElement(el.id, attrs)}
                    />
                  );
                }
                return null;
              })}
            </Group>
          </Layer>

          {/* Top Ambient Fairy Lights Layer */}
          {fairyLights && (
            <Layer listening={false}>
              {Array.from({ length: bulbCount }).map((_, i) => {
                const bx = 55 + i * 110;
                const by = 12 + (i % 2) * 6;
                return (
                  <React.Fragment key={i}>
                    <Circle x={bx} y={by} radius={16} fill="#FFE599" opacity={0.25} />
                    <Circle x={bx} y={by} radius={4.5} fill="#FFFDF5" opacity={0.95} />
                  </React.Fragment>
                );
              })}
            </Layer>
          )}
        </Stage>
      </div>

      {/* Inline Double-Click Text Editor Overlay */}
      {editingEl && editingEl.type === 'text_block' && (
        <textarea
          autoFocus
          value={editingEl.text}
          onChange={(e) => updateElement(editingEl.id, { text: e.target.value })}
          onBlur={() => setEditingTextId(null)}
          style={{
            position: 'absolute',
            left: editingEl.x * scale,
            top: editingEl.y * scale,
            width: editingEl.width * scale,
            height: editingEl.height * scale,
            fontSize: editingEl.fontSize * scale,
            fontFamily: editingEl.fontFamily,
            color: editingEl.textColor,
            backgroundColor: editingEl.bgColor === 'transparent' ? '#FAF3E3' : editingEl.bgColor,
            padding: editingEl.padding * scale,
            textAlign: editingEl.align,
            zIndex: 40,
          }}
          className="rounded border-2 border-amber-400 shadow-xl focus:outline-none resize-none"
        />
      )}
    </div>
  );
};
