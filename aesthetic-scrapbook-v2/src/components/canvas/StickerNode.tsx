import React, { useRef, useEffect } from 'react';
import { Group, Rect, Text, Star, Path, Circle, Transformer } from 'react-konva';
import Konva from 'konva';
import { StickerElement } from '../../types/scrapbook';

interface Props {
  data: StickerElement;
  isSelected: boolean;
  onSelect: () => void;
  onChange: (attrs: Partial<StickerElement>) => void;
}

export const StickerNode: React.FC<Props> = ({ data, isSelected, onSelect, onChange }) => {
  const groupRef = useRef<Konva.Group>(null);
  const trRef = useRef<Konva.Transformer>(null);

  useEffect(() => {
    if (isSelected && trRef.current && groupRef.current) {
      trRef.current.nodes([groupRef.current]);
      trRef.current.getLayer()?.batchDraw();
    }
  }, [isSelected]);

  return (
    <>
      <Group
        ref={groupRef}
        x={data.x}
        y={data.y}
        rotation={data.rotation}
        opacity={data.opacity}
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
            width: Math.max(32, data.width * scaleX),
            height: Math.max(22, data.height * scaleY),
          });
        }}
      >
        {data.stickerKind === 'washi_tape' && (
          <Rect
            width={data.width}
            height={data.height}
            fill={data.color}
            cornerRadius={2}
            shadowColor="rgba(0,0,0,0.16)"
            shadowBlur={4}
          />
        )}

        {data.stickerKind === 'stamp' && (
          <>
            <Rect
              width={data.width}
              height={data.height}
              fill={data.color}
              stroke="#5C4328"
              strokeWidth={1.5}
              dash={[4, 3]}
              cornerRadius={4}
              shadowColor="rgba(0,0,0,0.18)"
              shadowBlur={6}
            />
            <Text
              text={data.label || 'MEMORIES'}
              width={data.width}
              height={data.height}
              align="center"
              verticalAlign="middle"
              fontSize={13}
              fontFamily="Poppins"
              fontStyle="bold"
              fill={data.textColor || '#3E2723'}
            />
          </>
        )}

        {data.stickerKind === 'calendar_badge' && (
          <>
            {/* Tear-off Vintage Calendar Sheet */}
            <Rect
              width={data.width}
              height={data.height}
              fill="#FAF3E3"
              cornerRadius={8}
              shadowColor="rgba(0,0,0,0.25)"
              shadowBlur={10}
              shadowOffsetY={4}
            />
            <Rect
              width={data.width}
              height={data.height * 0.32}
              fill={data.color}
              cornerRadius={[8, 8, 0, 0]}
            />
            <Text
              text={data.subLabel || 'SEP 2026'}
              y={4}
              width={data.width}
              height={data.height * 0.28}
              align="center"
              verticalAlign="middle"
              fontSize={Math.max(10, data.width * 0.12)}
              fontFamily="Poppins"
              fontStyle="bold"
              fill="#FFFFFF"
            />
            <Text
              text={data.label || '09'}
              y={data.height * 0.32}
              width={data.width}
              height={data.height * 0.65}
              align="center"
              verticalAlign="middle"
              fontSize={Math.max(24, data.width * 0.38)}
              fontFamily="Playfair Display"
              fontStyle="bold"
              fill={data.textColor || '#2C221A'}
            />
          </>
        )}

        {data.stickerKind === 'wax_seal' && (
          <>
            <Circle
              x={data.width / 2}
              y={data.height / 2}
              radius={data.width / 2}
              fill={data.color}
              shadowColor="rgba(0,0,0,0.35)"
              shadowBlur={8}
              shadowOffsetY={3}
            />
            <Circle
              x={data.width / 2}
              y={data.height / 2}
              radius={data.width * 0.38}
              stroke="rgba(255,255,255,0.4)"
              strokeWidth={1.5}
            />
            <Text
              text={data.label || '♥'}
              width={data.width}
              height={data.height}
              align="center"
              verticalAlign="middle"
              fontSize={data.width * 0.36}
              fill={data.textColor || '#FFF8DC'}
            />
          </>
        )}

        {data.stickerKind === 'heart_badge' && (
          <>
            <Path
              data="M42 75 C42 75 5 50 5 25 C5 10 18 2 30 10 C36 14 42 22 42 22 C42 22 48 14 54 10 C66 2 79 10 79 25 C79 50 42 75 42 75 Z"
              fill={data.color}
              stroke="#FFF8F0"
              strokeWidth={2}
              scaleX={data.width / 85}
              scaleY={data.height / 80}
            />
            <Text
              text={data.label || 'Bestie'}
              width={data.width}
              height={data.height * 0.85}
              align="center"
              verticalAlign="middle"
              fontSize={18}
              fontFamily="Caveat"
              fill={data.textColor || '#FFFFFF'}
            />
          </>
        )}

        {data.stickerKind === 'star' && (
          <Star
            x={data.width / 2}
            y={data.height / 2}
            numPoints={4}
            innerRadius={data.width * 0.15}
            outerRadius={data.width * 0.48}
            fill={data.color}
            shadowColor={data.color}
            shadowBlur={10}
          />
        )}
      </Group>

      {isSelected && <Transformer ref={trRef} rotateEnabled />}
    </>
  );
};
