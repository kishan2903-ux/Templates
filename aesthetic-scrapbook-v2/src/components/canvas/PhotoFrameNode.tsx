import React, { useRef, useEffect } from 'react';
import { Group, Rect, Image as KonvaImage, Text, Transformer, Circle, Path } from 'react-konva';
import useImage from 'use-image';
import Konva from 'konva';
import { PhotoFrameElement } from '../../types/scrapbook';

interface Props {
  data: PhotoFrameElement;
  isSelected: boolean;
  onSelect: () => void;
  onChange: (attrs: Partial<PhotoFrameElement>) => void;
}

export const PhotoFrameNode: React.FC<Props> = ({ data, isSelected, onSelect, onChange }) => {
  const groupRef = useRef<Konva.Group>(null);
  const trRef = useRef<Konva.Transformer>(null);
  const [img] = useImage(data.imageSrc, 'anonymous');

  useEffect(() => {
    if (isSelected && trRef.current && groupRef.current) {
      trRef.current.nodes([groupRef.current]);
      trRef.current.getLayer()?.batchDraw();
    }
  }, [isSelected]);

  const innerW = Math.max(24, data.width - data.paddingSide * 2);
  const innerH = Math.max(24, data.height - data.paddingTop - data.paddingBottom);

  const heartPathData = (w: number, h: number) =>
    `M ${w / 2} ${h * 0.24} C ${w / 2} 0, 0 0, 0 ${h * 0.35} C 0 ${h * 0.65}, ${w / 2} ${h * 0.86}, ${w / 2} ${h} C ${w / 2} ${h * 0.86}, ${w} ${h * 0.65}, ${w} ${h * 0.35} C ${w} 0, ${w / 2} 0, ${w / 2} ${h * 0.24} Z`;

  const heartClip = (ctx: Konva.Context) => {
    const w = innerW;
    const h = innerH;
    ctx.beginPath();
    ctx.moveTo(w / 2, h * 0.24);
    ctx.bezierCurveTo(w / 2, 0, 0, 0, 0, h * 0.35);
    ctx.bezierCurveTo(0, h * 0.65, w / 2, h * 0.86, w / 2, h);
    ctx.bezierCurveTo(w / 2, h * 0.86, w, h * 0.65, w, h * 0.35);
    ctx.bezierCurveTo(w, 0, w / 2, 0, w / 2, h * 0.24);
    ctx.closePath();
  };

  const archClip = (ctx: Konva.Context) => {
    const w = innerW;
    const h = innerH;
    const r = w / 2;
    ctx.beginPath();
    ctx.arc(r, r, r, Math.PI, 0, false);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
  };

  // Cover-fit image math + user zoom/pan offsets
  let drawW = innerW;
  let drawH = innerH;
  if (img && img.width && img.height) {
    const ratio = Math.max(innerW / img.width, innerH / img.height);
    drawW = img.width * ratio * (data.imgScale || 1);
    drawH = img.height * ratio * (data.imgScale || 1);
  }
  const drawX = (innerW - drawW) / 2 + (data.imgOffsetX || 0);
  const drawY = (innerH - drawH) / 2 + (data.imgOffsetY || 0);

  const sprocketCount = Math.floor(data.height / 26);

  return (
    <>
      <Group
        ref={groupRef}
        x={data.x}
        y={data.y}
        width={data.width}
        height={data.height}
        rotation={data.rotation}
        draggable={!data.locked}
        onClick={onSelect}
        onTap={onSelect}
        onDragEnd={(e) => onChange({ x: e.target.x(), y: e.target.y() })}
        onTransformEnd={() => {
          const node = groupRef.current;
          if (!node) return;
          const scaleX = node.scaleX();
          const scaleY = node.scaleY();
          node.scaleX(1);
          node.scaleY(1);
          onChange({
            x: node.x(),
            y: node.y(),
            rotation: node.rotation(),
            width: Math.max(75, data.width * scaleX),
            height: Math.max(75, data.height * scaleY),
          });
        }}
      >
        {/* Outer Frame Shape */}
        {data.framePreset === 'heart' ? (
          <Path
            data={heartPathData(data.width, data.height)}
            fill={data.frameColor}
            stroke={data.borderColor}
            strokeWidth={data.borderWidth}
            shadowColor="rgba(0,0,0,0.3)"
            shadowBlur={data.shadowBlur}
            shadowOffsetY={5}
          />
        ) : data.framePreset === 'arch' ? (
          <Rect
            width={data.width}
            height={data.height}
            fill={data.frameColor}
            stroke={data.borderColor}
            strokeWidth={data.borderWidth}
            cornerRadius={[data.width / 2, data.width / 2, 8, 8]}
            shadowColor="rgba(0,0,0,0.28)"
            shadowBlur={data.shadowBlur}
            shadowOffsetY={5}
          />
        ) : (
          <Rect
            width={data.width}
            height={data.height}
            fill={data.frameColor}
            stroke={data.borderColor}
            strokeWidth={data.borderWidth}
            cornerRadius={data.borderRadius}
            shadowColor="rgba(0,0,0,0.28)"
            shadowBlur={data.shadowBlur}
            shadowOffsetY={5}
          />
        )}

        {/* Vintage Gold Double Inner Rim */}
        {data.framePreset === 'vintage_gold' && (
          <Rect
            x={6}
            y={6}
            width={data.width - 12}
            height={data.height - 12}
            stroke="#FFF3CD"
            strokeWidth={1.5}
            opacity={0.7}
            cornerRadius={2}
          />
        )}

        {/* Film Strip Sprocket Holes */}
        {data.framePreset === 'film' &&
          Array.from({ length: sprocketCount }).map((_, idx) => (
            <React.Fragment key={idx}>
              <Rect x={4} y={10 + idx * 26} width={8} height={11} fill="#F5F5F4" cornerRadius={2} opacity={0.8} />
              <Rect x={data.width - 12} y={10 + idx * 26} width={8} height={11} fill="#F5F5F4" cornerRadius={2} opacity={0.8} />
            </React.Fragment>
          ))}

        {/* Clipped Photo Window */}
        <Group
          x={data.paddingSide}
          y={data.paddingTop}
          clipFunc={
            data.framePreset === 'heart'
              ? heartClip
              : data.framePreset === 'arch'
              ? archClip
              : (ctx) => {
                  ctx.rect(0, 0, innerW, innerH);
                }
          }
        >
          <Rect width={innerW} height={innerH} fill="#DDD3C5" />
          {img && <KonvaImage image={img} x={drawX} y={drawY} width={drawW} height={drawH} />}
        </Group>

        {/* Polaroid Corner Accents */}
        {data.framePreset === 'polaroid' && (
          <>
            <Circle x={10} y={10} radius={3.5} fill="#D49A9E" opacity={0.65} />
            <Circle x={data.width - 10} y={10} radius={3.5} fill="#D49A9E" opacity={0.65} />
          </>
        )}

        {/* Caption */}
        {data.caption && data.framePreset !== 'heart' && data.framePreset !== 'arch' && (
          <Text
            text={data.caption}
            x={data.paddingSide}
            y={data.height - data.paddingBottom + 10}
            width={innerW}
            align="center"
            fontSize={19}
            fontFamily="Caveat"
            fill={data.captionColor || '#2B2118'}
          />
        )}
      </Group>

      {isSelected && <Transformer ref={trRef} rotateEnabled />}
    </>
  );
};
