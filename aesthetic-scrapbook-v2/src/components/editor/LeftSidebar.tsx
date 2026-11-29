import React, { useState } from 'react';
import {
  LayoutTemplate,
  ImagePlus,
  Type,
  Sticker,
  Palette,
  Calendar,
  BookOpen,
  Sparkles,
} from 'lucide-react';
import { useEditorStore } from '../../store/useEditorStore';
import { BUILTIN_TEMPLATES } from '../../data/templates/builtins';
import {
  CANVAS_SHAPES,
  RATIO_PRESETS,
  RICH_PALETTES,
  STICKER_PRESETS,
} from '../../data/assetsCatalog';
import { PaperTextureType } from '../../types/scrapbook';

export const LeftSidebar: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'templates' | 'elements' | 'calendar' | 'page'>('templates');
  const [bdayDate, setBdayDate] = useState('2026-09-09');
  const [calBadgeColor, setCalBadgeColor] = useState('#7A1C33');

  const {
    elements,
    selectedId,
    customTemplates,
    canvasWidth,
    canvasHeight,
    canvasShape,
    backgroundColor,
    paperTexture,
    fairyLights,
    addElement,
    updateElement,
    loadTemplate,
    setCanvasStyle,
  } = useEditorStore();

  const selectedPhoto = elements.find((e) => e.id === selectedId && e.type === 'photo_frame');

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);

    if (selectedPhoto) {
      updateElement(selectedPhoto.id, {
        imageSrc: url,
        imgScale: 1,
        imgOffsetX: 0,
        imgOffsetY: 0,
      });
    } else {
      addElement({
        id: `photo_${Date.now()}`,
        type: 'photo_frame',
        x: 180,
        y: 180,
        width: 225,
        height: 270,
        rotation: 0,
        zIndex: elements.length + 1,
        framePreset: 'polaroid',
        frameColor: '#FAF5EC',
        borderColor: '#D7C4AE',
        borderWidth: 1,
        paddingTop: 16,
        paddingSide: 16,
        paddingBottom: 50,
        borderRadius: 4,
        shadowBlur: 12,
        caption: 'Sweet Memory',
        captionColor: '#2B2118',
        imageSrc: url,
        imgScale: 1,
        imgOffsetX: 0,
        imgOffsetY: 0,
      });
    }
  };

  const handleBgImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setCanvasStyle({ bgImageSrc: url });
  };

  const handleAddCalendarStamp = () => {
    const d = new Date(bdayDate + 'T00:00:00');
    const day = String(d.getDate()).padStart(2, '0');
    const month = d.toLocaleString('en-US', { month: 'short' }).toUpperCase();
    const year = d.getFullYear();

    addElement({
      id: `cal_${Date.now()}`,
      type: 'sticker',
      stickerKind: 'calendar_badge',
      x: 240,
      y: 220,
      width: 118,
      height: 118,
      rotation: -3,
      zIndex: elements.length + 1,
      color: calBadgeColor,
      textColor: '#2C221A',
      label: day,
      subLabel: `${month} ${year}`,
      opacity: 1,
    });
  };

  const allTemplates = [...customTemplates, ...BUILTIN_TEMPLATES];

  return (
    <aside className="w-full md:w-76 bg-stone-900 border-t md:border-t-0 md:border-r border-stone-800 flex flex-col max-h-64 md:max-h-none">
      {/* 4-Tab Navigation */}
      <div className="grid grid-cols-4 border-b border-stone-800 text-[11px]">
        <button
          onClick={() => setActiveTab('templates')}
          className={`py-2.5 flex flex-col items-center gap-1 ${
            activeTab === 'templates' ? 'bg-stone-800 text-amber-300 font-medium' : 'text-stone-400 hover:text-stone-200'
          }`}
        >
          <LayoutTemplate size={15} /> Templates
        </button>
        <button
          onClick={() => setActiveTab('elements')}
          className={`py-2.5 flex flex-col items-center gap-1 ${
            activeTab === 'elements' ? 'bg-stone-800 text-amber-300 font-medium' : 'text-stone-400 hover:text-stone-200'
          }`}
        >
          <Sticker size={15} /> Add Items
        </button>
        <button
          onClick={() => setActiveTab('calendar')}
          className={`py-2.5 flex flex-col items-center gap-1 ${
            activeTab === 'calendar' ? 'bg-stone-800 text-amber-300 font-medium' : 'text-stone-400 hover:text-stone-200'
          }`}
        >
          <Calendar size={15} /> Bday Date
        </button>
        <button
          onClick={() => setActiveTab('page')}
          className={`py-2.5 flex flex-col items-center gap-1 ${
            activeTab === 'page' ? 'bg-stone-800 text-amber-300 font-medium' : 'text-stone-400 hover:text-stone-200'
          }`}
        >
          <Palette size={15} /> Page & BG
        </button>
      </div>

      {/* Tab Body */}
      <div className="p-3.5 flex-1 overflow-y-auto space-y-4">
        {/* TAB 1: TEMPLATES */}
        {activeTab === 'templates' && (
          <div className="space-y-2.5">
            <p className="text-[11px] text-stone-400">
              Select a handbook layout (use "Save Template" in top bar to add your own):
            </p>
            {allTemplates.map((tpl) => (
              <button
                key={tpl.id}
                onClick={() => loadTemplate(tpl)}
                className="w-full text-left p-2.5 rounded-lg bg-stone-800 hover:bg-stone-750 border border-stone-700 hover:border-amber-400/60 transition flex items-center gap-3"
              >
                <div
                  className="w-10 h-10 rounded border border-white/25 shrink-0 flex items-center justify-center text-[10px] font-bold"
                  style={{ backgroundColor: tpl.backgroundColor, color: tpl.accentBorderColor }}
                >
                  {tpl.canvasShape === 'open_book' ? 'BOOK' : 'PAGE'}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-medium text-stone-100 truncate">{tpl.title}</div>
                  <div className="text-[11px] text-stone-400">
                    {tpl.category} • {tpl.canvasShape.replace('_', ' ')}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* TAB 2: ADD ITEMS */}
        {activeTab === 'elements' && (
          <div className="space-y-4">
            <label className="flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-medium cursor-pointer">
              <ImagePlus size={16} />
              {selectedPhoto ? 'Replace Selected Photo' : 'Add Photo Frame'}
              <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
            </label>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() =>
                  addElement({
                    id: `heading_${Date.now()}`,
                    type: 'text_block',
                    role: 'heading',
                    x: 130,
                    y: 70,
                    width: 360,
                    height: 68,
                    rotation: 0,
                    zIndex: elements.length + 1,
                    paperStyle: 'solid',
                    text: 'My Aesthetic Heading',
                    fontSize: 32,
                    fontFamily: 'Great Vibes',
                    textColor: '#3E2723',
                    bgColor: '#FAF3E3',
                    bgOpacity: 0.85,
                    padding: 10,
                    borderRadius: 6,
                    align: 'center',
                  })
                }
                className="flex items-center justify-center gap-1.5 py-2 px-2 rounded bg-stone-800 hover:bg-stone-700 text-xs"
              >
                <Type size={14} /> + Heading
              </button>

              <button
                onClick={() =>
                  addElement({
                    id: `note_${Date.now()}`,
                    type: 'text_block',
                    role: 'note',
                    x: 170,
                    y: 240,
                    width: 270,
                    height: 185,
                    rotation: 0,
                    zIndex: elements.length + 1,
                    paperStyle: 'lined_pad',
                    text: 'Double-click to write your note here...',
                    fontSize: 20,
                    fontFamily: 'Caveat',
                    textColor: '#2C221A',
                    bgColor: '#FAF3E3',
                    bgOpacity: 0.96,
                    padding: 16,
                    borderRadius: 6,
                    align: 'left',
                  })
                }
                className="flex items-center justify-center gap-1.5 py-2 px-2 rounded bg-stone-800 hover:bg-stone-700 text-xs"
              >
                <Type size={14} /> + Lined Note
              </button>
            </div>

            <div>
              <p className="text-[11px] uppercase text-stone-400 mb-2">Scrapbook Stickers & Seals</p>
              <div className="grid grid-cols-2 gap-1.5">
                {STICKER_PRESETS.map((st, idx) => (
                  <button
                    key={idx}
                    onClick={() =>
                      addElement({
                        id: `sticker_${Date.now()}`,
                        type: 'sticker',
                        stickerKind: st.kind,
                        x: 240,
                        y: 240,
                        width: st.w,
                        height: st.h,
                        rotation: -3,
                        zIndex: elements.length + 1,
                        color: st.color,
                        textColor: st.textColor,
                        label: st.text,
                        opacity: 0.95,
                      })
                    }
                    className="p-2 rounded bg-stone-800 hover:bg-stone-700 text-left text-[11px] border border-stone-700 truncate"
                  >
                    <span
                      className="inline-block w-2.5 h-2.5 rounded-full mr-1.5 align-middle"
                      style={{ backgroundColor: st.color }}
                    />
                    {st.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: BIRTHDAY CALENDAR DATE GENERATOR */}
        {activeTab === 'calendar' && (
          <div className="space-y-4">
            <div className="p-3 rounded-lg bg-stone-800/80 border border-stone-700 space-y-3">
              <p className="text-xs font-medium text-amber-200 flex items-center gap-1.5">
                <Calendar size={14} /> Birthday Date Stamp Maker
              </p>
              <div>
                <label className="text-[11px] text-stone-400">Pick Date</label>
                <input
                  type="date"
                  value={bdayDate}
                  onChange={(e) => setBdayDate(e.target.value)}
                  className="w-full mt-1 bg-stone-900 border border-stone-700 rounded px-2.5 py-1.5 text-xs text-stone-100"
                />
              </div>

              <div>
                <label className="text-[11px] text-stone-400">Header Ribbon Color</label>
                <div className="flex items-center gap-2 mt-1">
                  {['#7A1C33', '#154752', '#6F4E37', '#1A402B', '#1C1E22'].map((c) => (
                    <button
                      key={c}
                      onClick={() => setCalBadgeColor(c)}
                      style={{ backgroundColor: c }}
                      className={`w-6 h-6 rounded-full border ${
                        calBadgeColor === c ? 'border-amber-300 scale-110' : 'border-white/25'
                      }`}
                    />
                  ))}
                  <input
                    type="color"
                    value={calBadgeColor}
                    onChange={(e) => setCalBadgeColor(e.target.value)}
                    className="w-7 h-6 rounded cursor-pointer"
                  />
                </div>
              </div>

              <button
                onClick={handleAddCalendarStamp}
                className="w-full py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-medium"
              >
                + Place Calendar Page on Canvas
              </button>
            </div>
          </div>
        )}

        {/* TAB 4: CUSTOM PAGE SHAPE, BOOK UPLOAD & BACKGROUND COLOR */}
        {activeTab === 'page' && (
          <div className="space-y-4">
            {/* Custom Background Color Picker */}
            <div>
              <label className="text-[11px] uppercase text-stone-400">Custom Background Color</label>
              <div className="flex items-center gap-2 mt-1.5">
                <input
                  type="color"
                  value={backgroundColor}
                  onChange={(e) => setCanvasStyle({ backgroundColor: e.target.value, bgImageSrc: '' })}
                  className="w-10 h-8 rounded cursor-pointer bg-transparent"
                />
                <span className="text-xs font-mono text-stone-300">{backgroundColor}</span>
              </div>
            </div>

            {/* Paper Texture Selector */}
            <div>
              <label className="text-[11px] uppercase text-stone-400">Handbook Paper Texture</label>
              <select
                value={paperTexture}
                onChange={(e) => setCanvasStyle({ paperTexture: e.target.value as PaperTextureType })}
                className="w-full mt-1 bg-stone-800 border border-stone-700 rounded px-2.5 py-1.5 text-xs"
              >
                <option value="kraft_grain">Vintage Kraft Grain & Ink</option>
                <option value="lined_journal">Ruled Diary Lines</option>
                <option value="dot_grid">Bullet Journal Dot Grid</option>
                <option value="linen_weave">Velvet / Linen Weave</option>
                <option value="none">Smooth Flat Paper</option>
              </select>
            </div>

            {/* Upload Your Own Book Page / Texture Image */}
            <div>
              <label className="text-[11px] uppercase text-stone-400">Custom Book Page Image</label>
              <label className="mt-1.5 flex items-center justify-center gap-1.5 w-full py-2 px-2 rounded bg-stone-800 hover:bg-stone-700 border border-dashed border-stone-600 text-xs cursor-pointer">
                <BookOpen size={14} className="text-amber-300" /> Upload Book / Paper Photo
                <input type="file" accept="image/*" onChange={handleBgImageUpload} className="hidden" />
              </label>
            </div>

            {/* Canvas Silhouette / Random Shape */}
            <div>
              <label className="text-[11px] uppercase text-stone-400">Page Silhouette Shape</label>
              <div className="grid grid-cols-2 gap-1.5 mt-1.5">
                {CANVAS_SHAPES.map((sh) => (
                  <button
                    key={sh.id}
                    onClick={() => setCanvasStyle({ canvasShape: sh.id })}
                    className={`p-2 rounded text-left border text-xs ${
                      canvasShape === sh.id
                        ? 'bg-amber-600/20 border-amber-400 text-amber-200'
                        : 'bg-stone-800 border-stone-700 text-stone-300'
                    }`}
                  >
                    <div className="font-medium">{sh.label}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Ambient Fairy Lights Toggle */}
            <label className="flex items-center justify-between p-2.5 rounded bg-stone-800 border border-stone-700 text-xs cursor-pointer">
              <span className="flex items-center gap-1.5">
                <Sparkles size={14} className="text-amber-300" /> Top Fairy Lights
              </span>
              <input
                type="checkbox"
                checked={fairyLights}
                onChange={(e) => setCanvasStyle({ fairyLights: e.target.checked })}
                className="accent-amber-500"
              />
            </label>

            {/* Page Dimensions (Mobile + Desktop) */}
            <div>
              <label className="text-[11px] uppercase text-stone-400">Page Size</label>
              <div className="grid grid-cols-2 gap-1.5 mt-1">
                {RATIO_PRESETS.map((r) => (
                  <button
                    key={r.label}
                    onClick={() => setCanvasStyle({ canvasWidth: r.w, canvasHeight: r.h })}
                    className={`py-1.5 px-2 rounded text-xs ${
                      canvasWidth === r.w && canvasHeight === r.h
                        ? 'bg-amber-600 text-white'
                        : 'bg-stone-800 text-stone-300'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Rich Aesthetic Palettes */}
            <div>
              <label className="text-[11px] uppercase text-stone-400">Curated Aesthetic Palettes</label>
              <div className="grid grid-cols-2 gap-1.5 mt-1.5">
                {RICH_PALETTES.map((p) => (
                  <button
                    key={p.name}
                    onClick={() =>
                      setCanvasStyle({
                        backgroundColor: p.bg,
                        accentBorderColor: p.border,
                        paperTexture: p.texture,
                        bgImageSrc: '',
                      })
                    }
                    className="p-2 rounded bg-stone-800 hover:bg-stone-700 border border-stone-700 flex items-center gap-2 text-[11px]"
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-white/30 shrink-0"
                      style={{ backgroundColor: p.bg }}
                    />
                    <span className="truncate">{p.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
