import React from 'react';
import { Trash2, ArrowUp, ArrowDown, Heart, Square, Film, Sparkles } from 'lucide-react';
import { useEditorStore } from '../../store/useEditorStore';
import { AESTHETIC_FONTS, NOTE_HIGHLIGHT_SWATCHES } from '../../data/assetsCatalog';
import { TextBlockElement } from '../../types/scrapbook';

export const RightInspector: React.FC = () => {
  const { elements, selectedId, updateElement, deleteElement, moveLayer } = useEditorStore();
  const selected = elements.find((e) => e.id === selectedId);

  if (!selected) {
    return (
      <aside className="hidden lg:block w-76 bg-stone-900 border-l border-stone-800 p-4 text-xs text-stone-500">
        Click any photo frame, heading, note, or sticker to customize frame size vs. photo zoom, or note pad size vs. text size.
      </aside>
    );
  }

  return (
    <aside className="w-full lg:w-76 bg-stone-900 border-t lg:border-t-0 lg:border-l border-stone-800 p-3.5 flex flex-col gap-3.5 max-h-60 lg:max-h-none overflow-y-auto">
      <div className="flex items-center justify-between border-b border-stone-800 pb-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-amber-300">
          {selected.type.replace('_', ' ')}
        </span>
        <div className="flex items-center gap-1">
          <button
            onClick={() => moveLayer(selected.id, 'up')}
            title="Bring Forward"
            className="p-1.5 rounded bg-stone-800 hover:bg-stone-700 text-stone-300"
          >
            <ArrowUp size={14} />
          </button>
          <button
            onClick={() => moveLayer(selected.id, 'down')}
            title="Send Backward"
            className="p-1.5 rounded bg-stone-800 hover:bg-stone-700 text-stone-300"
          >
            <ArrowDown size={14} />
          </button>
          <button
            onClick={() => deleteElement(selected.id)}
            title="Delete"
            className="p-1.5 rounded bg-rose-950 hover:bg-rose-900 text-rose-300"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* PHOTO FRAME: SEPARATE FRAME CONTROLS & INNER PHOTO CONTROLS */}
      {selected.type === 'photo_frame' && (
        <div className="space-y-3.5">
          <div>
            <label className="text-[11px] uppercase text-stone-400">1. Frame Style</label>
            <div className="grid grid-cols-4 gap-1 mt-1">
              <button
                onClick={() =>
                  updateElement(selected.id, {
                    framePreset: 'polaroid',
                    paddingTop: 16,
                    paddingSide: 16,
                    paddingBottom: 50,
                    borderRadius: 4,
                  })
                }
                className="py-1.5 rounded bg-stone-800 hover:bg-stone-700 text-[11px] flex flex-col items-center gap-0.5"
              >
                <Square size={12} /> Polaroid
              </button>
              <button
                onClick={() =>
                  updateElement(selected.id, {
                    framePreset: 'heart',
                    paddingTop: 10,
                    paddingSide: 10,
                    paddingBottom: 10,
                  })
                }
                className="py-1.5 rounded bg-stone-800 hover:bg-stone-700 text-[11px] flex flex-col items-center gap-0.5"
              >
                <Heart size={12} /> Heart
              </button>
              <button
                onClick={() =>
                  updateElement(selected.id, {
                    framePreset: 'film',
                    frameColor: '#111111',
                    paddingTop: 22,
                    paddingSide: 16,
                    paddingBottom: 22,
                  })
                }
                className="py-1.5 rounded bg-stone-800 hover:bg-stone-700 text-[11px] flex flex-col items-center gap-0.5"
              >
                <Film size={12} /> Film
              </button>
              <button
                onClick={() =>
                  updateElement(selected.id, {
                    framePreset: 'vintage_gold',
                    frameColor: '#C9A65B',
                    borderColor: '#7A542E',
                    borderWidth: 3,
                    paddingTop: 14,
                    paddingSide: 14,
                    paddingBottom: 14,
                  })
                }
                className="py-1.5 rounded bg-stone-800 hover:bg-stone-700 text-[11px] flex flex-col items-center gap-0.5"
              >
                <Sparkles size={12} /> Gold
              </button>
            </div>
          </div>

          {/* Outer Frame Dimensions & Border */}
          <div className="p-2.5 rounded bg-stone-800/60 border border-stone-700/70 space-y-2.5">
            <p className="text-[11px] font-medium text-amber-200">2. Outer Frame Box</p>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] text-stone-400">Frame Width</label>
                <input
                  type="number"
                  value={Math.round(selected.width)}
                  onChange={(e) => updateElement(selected.id, { width: Number(e.target.value) })}
                  className="w-full mt-0.5 bg-stone-900 px-2 py-1 rounded text-xs"
                />
              </div>
              <div>
                <label className="text-[10px] text-stone-400">Frame Height</label>
                <input
                  type="number"
                  value={Math.round(selected.height)}
                  onChange={(e) => updateElement(selected.id, { height: Number(e.target.value) })}
                  className="w-full mt-0.5 bg-stone-900 px-2 py-1 rounded text-xs"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] text-stone-400">Frame Padding ({selected.paddingSide}px)</label>
              <input
                type="range"
                min={2}
                max={42}
                value={selected.paddingSide}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  updateElement(selected.id, {
                    paddingSide: v,
                    paddingTop: v,
                    paddingBottom: selected.framePreset === 'polaroid' ? v + 32 : v,
                  });
                }}
                className="w-full"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] text-stone-400">Frame Color</label>
                <input
                  type="color"
                  value={selected.frameColor}
                  onChange={(e) => updateElement(selected.id, { frameColor: e.target.value })}
                  className="w-full h-7 mt-0.5 rounded cursor-pointer"
                />
              </div>
              <div>
                <label className="text-[10px] text-stone-400">Outline Color</label>
                <input
                  type="color"
                  value={selected.borderColor}
                  onChange={(e) => updateElement(selected.id, { borderColor: e.target.value, borderWidth: 2 })}
                  className="w-full h-7 mt-0.5 rounded cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Inner Photo Zoom & Pan (Independent of Frame Size!) */}
          <div className="p-2.5 rounded bg-stone-800/60 border border-stone-700/70 space-y-2">
            <p className="text-[11px] font-medium text-emerald-300">3. Inner Photo Zoom & Position</p>
            <div>
              <label className="text-[10px] text-stone-400">Photo Zoom ({(selected.imgScale || 1).toFixed(2)}x)</label>
              <input
                type="range"
                min={0.6}
                max={2.5}
                step={0.05}
                value={selected.imgScale || 1}
                onChange={(e) => updateElement(selected.id, { imgScale: Number(e.target.value) })}
                className="w-full"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] text-stone-400">Pan Left/Right</label>
                <input
                  type="range"
                  min={-120}
                  max={120}
                  value={selected.imgOffsetX || 0}
                  onChange={(e) => updateElement(selected.id, { imgOffsetX: Number(e.target.value) })}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-[10px] text-stone-400">Pan Up/Down</label>
                <input
                  type="range"
                  min={-120}
                  max={120}
                  value={selected.imgOffsetY || 0}
                  onChange={(e) => updateElement(selected.id, { imgOffsetY: Number(e.target.value) })}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          {selected.framePreset !== 'heart' && (
            <div>
              <label className="text-[11px] text-stone-400">Caption</label>
              <input
                type="text"
                value={selected.caption || ''}
                onChange={(e) => updateElement(selected.id, { caption: e.target.value })}
                className="w-full mt-1 bg-stone-800 px-2.5 py-1.5 rounded text-xs"
              />
            </div>
          )}
        </div>
      )}

      {/* HEADING & NOTE: INDEPENDENT PAD SIZE VS TEXT SIZE */}
      {selected.type === 'text_block' && (
        <div className="space-y-3.5">
          <div>
            <label className="text-[11px] text-stone-400">Text (or Double-Click on Canvas)</label>
            <textarea
              rows={2}
              value={selected.text}
              onChange={(e) => updateElement(selected.id, { text: e.target.value })}
              className="w-full mt-1 bg-stone-800 p-2 rounded text-xs"
            />
          </div>

          {/* Independent Note Pad Size Controls */}
          <div className="p-2.5 rounded bg-stone-800/60 border border-stone-700/70 space-y-2">
            <p className="text-[11px] font-medium text-amber-200">1. Note Pad Box Size (Text stays fixed)</p>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] text-stone-400">Pad Width ({Math.round(selected.width)}px)</label>
                <input
                  type="range"
                  min={100}
                  max={620}
                  value={selected.width}
                  onChange={(e) => updateElement(selected.id, { width: Number(e.target.value) })}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-[10px] text-stone-400">Pad Height ({Math.round(selected.height)}px)</label>
                <input
                  type="range"
                  min={45}
                  max={500}
                  value={selected.height}
                  onChange={(e) => updateElement(selected.id, { height: Number(e.target.value) })}
                  className="w-full"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] text-stone-400">Paper Style</label>
              <select
                value={selected.paperStyle}
                onChange={(e) =>
                  updateElement(selected.id, { paperStyle: e.target.value as TextBlockElement['paperStyle'] })
                }
                className="w-full mt-0.5 bg-stone-900 px-2 py-1 rounded text-xs"
              >
                <option value="lined_pad">Spiral Lined Notepad</option>
                <option value="torn_note">Torn Edge Note</option>
                <option value="solid">Clean Highlight Box</option>
                <option value="ransom_cutout">Ransom Cutout Letters</option>
              </select>
            </div>
          </div>

          {/* Independent Text Typography Controls */}
          <div className="p-2.5 rounded bg-stone-800/60 border border-stone-700/70 space-y-2">
            <p className="text-[11px] font-medium text-emerald-300">2. Typography (Independent Size)</p>
            <div>
              <label className="text-[10px] text-stone-400">Font Family</label>
              <select
                value={selected.fontFamily}
                onChange={(e) => updateElement(selected.id, { fontFamily: e.target.value })}
                className="w-full mt-0.5 bg-stone-900 px-2 py-1 rounded text-xs"
              >
                {AESTHETIC_FONTS.map((f) => (
                  <option key={f.value} value={f.value}>
                    {f.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[10px] text-stone-400">Text Font Size ({selected.fontSize}px)</label>
              <input
                type="range"
                min={12}
                max={64}
                value={selected.fontSize}
                onChange={(e) => updateElement(selected.id, { fontSize: Number(e.target.value) })}
                className="w-full"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] text-stone-400">Text Color</label>
                <input
                  type="color"
                  value={selected.textColor}
                  onChange={(e) => updateElement(selected.id, { textColor: e.target.value })}
                  className="w-full h-7 mt-0.5 rounded cursor-pointer"
                />
              </div>
              <div>
                <label className="text-[10px] text-stone-400">Custom Pad Color</label>
                <input
                  type="color"
                  value={selected.bgColor === 'transparent' ? '#FAF3E3' : selected.bgColor}
                  onChange={(e) => updateElement(selected.id, { bgColor: e.target.value, bgOpacity: 0.96 })}
                  className="w-full h-7 mt-0.5 rounded cursor-pointer"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] text-stone-400">Quick Highlight Swatches</label>
              <div className="flex flex-wrap gap-1 mt-1">
                {NOTE_HIGHLIGHT_SWATCHES.map((hex) => (
                  <button
                    key={hex}
                    onClick={() =>
                      updateElement(selected.id, {
                        bgColor: hex,
                        bgOpacity: hex === 'transparent' ? 0 : 0.95,
                      })
                    }
                    style={{ backgroundColor: hex === 'transparent' ? '#292524' : hex }}
                    className="w-5 h-5 rounded border border-white/30 text-[10px]"
                  >
                    {hex === 'transparent' ? '×' : ''}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STICKER / CALENDAR BADGE CONTROLS */}
      {selected.type === 'sticker' && (
        <div className="space-y-3">
          <div>
            <label className="text-[11px] text-stone-400">Accent / Ribbon Color</label>
            <input
              type="color"
              value={selected.color}
              onChange={(e) => updateElement(selected.id, { color: e.target.value })}
              className="w-full h-8 mt-1 rounded cursor-pointer"
            />
          </div>
          {selected.label !== undefined && (
            <div>
              <label className="text-[11px] text-stone-400">Main Label / Day</label>
              <input
                type="text"
                value={selected.label}
                onChange={(e) => updateElement(selected.id, { label: e.target.value })}
                className="w-full mt-1 bg-stone-800 px-2 py-1.5 rounded text-xs"
              />
            </div>
          )}
          {selected.subLabel !== undefined && (
            <div>
              <label className="text-[11px] text-stone-400">Month & Year</label>
              <input
                type="text"
                value={selected.subLabel}
                onChange={(e) => updateElement(selected.id, { subLabel: e.target.value })}
                className="w-full mt-1 bg-stone-800 px-2 py-1.5 rounded text-xs"
              />
            </div>
          )}
        </div>
      )}
    </aside>
  );
};
