import React, { useRef, useEffect } from 'react';
import { Group, Rect, Text, Transformer, Line, Circle } from 'react-konva';
import Konva from 'konva';
import { TextBlockElement } from '../../types/scrapbook';

interface Props {
  data: TextBlockElement;
  isSelected: boolean;
  onSelect: () => void;
  onChange: (attrs: Partial<TextBlockElement>) => void;
  onDoubleClickEdit: () => void;
}

export const TextBlockNode: React.FC<Props> = ({
  data,
  isSelected,
  onSelect,
  onChange,
  onDoubleClickEdit,
}) => {
  const groupRef = useRef<Konva.Group>(null);
  const trRef = useRef<Konva.Transformer>(null);

  useEffect(() => {
    if (isSelected && trRef.current && groupRef.current) {
      trRef.current.nodes([groupRef.current]);
      trRef.current.getLayer()?.batchDraw();
    }
  }, [isSelected]);

  const padW = Math.max(90, data.width);
  const padH = Math.max(42, data.height);

  // Ruled lines for lined_pad style
  const lineSpacing = Math.max(22, data.fontSize * 1.32);
  const ruleCount = Math.floor((padH - data.padding * 1.5) / lineSpacing);

  // Ransom cutout letter rendering
  const chars = data.text.replace(/\n/g, ' ').split('');
  const tileSize = Math.min(34, Math.max(22, (padW - 20) / Math.max(1, chars.length)));

  return (
    <>
      <Group
        ref={groupRef}
        x={data.x}
        y={data.y}
        width={padW}
        height={padH}
        rotation={data.rotation}
        draggable={!data.locked}
        onClick={onSelect}
        onTap={onSelect}
        onDblClick={onDoubleClickEdit}
        onDblTap={onDoubleClickEdit}
        onDragEnd={(e) => onChange({ x: e.target.x(), y: e.target.y() })}
        onTransformEnd={() => {
          const node = groupRef.current;
          if (!node) return;
          const scaleX = node.scaleX();
          const scaleY = node.scaleY();
          node.scaleX(1);
          node.scaleY(1);
          // Resizing updates ONLY pad width & height, keeping fontSize completely independent!
          onChange({
            x: node.x(),
            y: node.y(),
            rotation: node.rotation(),
            width: Math.max(90, padW * scaleX),
            height: Math.max(42, padH * scaleY),
          });
        }}
      >
        {/* Ransom-Note Cutout Tiles */}
        {data.paperStyle === 'ransom_cutout' ? (
          <Group x={(padW - chars.length * tileSize) / 2} y={(padH - tileSize * 1.3) / 2}>
            {chars.map((ch, idx) => {
              if (ch === ' ') return null;
              const tileColors = ['#FAF3E3', '#E8D8C8', '#F4ACB7', '#FFF8B8', '#E2ECE9'];
              const rot = ((idx % 3) - 1) * 4;
              return (
                <Group key={idx} x={idx * tileSize} y={0} rotation={rot}>
                  <Rect
                    width={tileSize - 3}
                    height={tileSize * 1.25}
                    fill={tileColors[idx % tileColors.length]}
                    stroke="#3E2723"
                    strokeWidth={0.8}
                    cornerRadius={2}
                    shadowColor="rgba(0,0,0,0.22)"
                    shadowBlur={4}
                  />
                  <Text
                    text={ch}
                    width={tileSize - 3}
                    height={tileSize * 1.25}
                    align="center"
                    verticalAlign="middle"
                    fontSize={data.fontSize * 0.78}
                    fontFamily={idx % 2 === 0 ? 'Playfair Display' : 'Poppins'}
                    fontStyle="bold"
                    fill={data.textColor}
                  />
                </Group>
              );
            })}
          </Group>
        ) : (
          <>
            {/* Background Note Pad */}
            <Rect
              width={padW}
              height={padH}
              fill={data.bgColor}
              opacity={data.bgColor === 'transparent' ? 0 : data.bgOpacity}
              cornerRadius={data.borderRadius}
              stroke={data.paperStyle === 'torn_note' ? 'rgba(90,65,45,0.28)' : undefined}
              strokeWidth={data.paperStyle === 'torn_note' ? 1.5 : 0}
              dash={data.paperStyle === 'torn_note' ? [6, 3] : undefined}
              shadowColor={data.bgColor === 'transparent' ? 'transparent' : 'rgba(0,0,0,0.18)'}
              shadowBlur={10}
              shadowOffsetY={4}
            />

            {/* Spiral Binding Rings & Horizontal Lines for Lined Notepad */}
            {data.paperStyle === 'lined_pad' && data.bgColor !== 'transparent' && (
              <>
                {Array.from({ length: Math.floor((padW - 30) / 24) }).map((_, rIdx) => (
                  <Circle
                    key={`ring_${rIdx}`}
                    x={20 + rIdx * 24}
                    y={8}
                    radius={3.2}
                    fill="#6F4E37"
                    opacity={0.55}
                  />
                ))}
                {Array.from({ length: ruleCount }).map((_, lIdx) => {
                  const ly = data.padding + (lIdx + 1) * lineSpacing;
                  return (
                    <Line
                      key={`line_${lIdx}`}
                      points={[14, ly, padW - 14, ly]}
                      stroke="rgba(92, 67, 40, 0.2)"
                      strokeWidth={1}
                    />
                  );
                })}
              </>
            )}

            {/* Text Layer (clipped inside pad height so pad resize never distorts font!) */}
            <Group clipFunc={(ctx) => ctx.rect(0, 0, padW, padH)}>
              <Text
                text={data.text}
                x={data.padding}
                y={data.padding}
                width={padW - data.padding * 2}
                fontSize={data.fontSize}
                fontFamily={data.fontFamily}
                fill={data.textColor}
                align={data.align}
                lineHeight={1.32}
              />
            </Group>
          </>
        )}
      </Group>

      {isSelected && <Transformer ref={trRef} rotateEnabled />}
    </>
  );
};
