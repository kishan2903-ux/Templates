import React, { useState } from 'react';
import { Undo2, Redo2, Download, BookmarkPlus, Check, Sparkles } from 'lucide-react';
import { useEditorStore } from '../../store/useEditorStore';
import { RATIO_PRESETS } from '../../data/assetsCatalog';

interface Props {
  onExportPng: () => void;
  onOpenJsonModal: () => void;
}

export const TopNavbar: React.FC<Props> = ({ onExportPng, onOpenJsonModal }) => {
  const [savedNotice, setSavedNotice] = useState(false);
  const {
    projectTitle,
    setProjectTitle,
    canvasWidth,
    canvasHeight,
    setCanvasStyle,
    saveCurrentAsTemplate,
    undo,
    redo,
    historyIndex,
    history,
  } = useEditorStore();

  const handleSaveTemplate = () => {
    saveCurrentAsTemplate('My Templates');
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2200);
  };

  return (
    <header className="h-14 bg-stone-900 border-b border-stone-800 px-3 md:px-4 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2 min-w-0">
        <div className="flex items-center gap-1.5 text-amber-300 font-semibold shrink-0">
          <Sparkles size={18} />
          <span className="hidden sm:inline">Scrapbook Studio</span>
        </div>
        <input
          type="text"
          value={projectTitle}
          onChange={(e) => setProjectTitle(e.target.value)}
          className="bg-stone-800 border border-stone-700 rounded px-2 py-1 text-xs md:text-sm text-stone-100 w-32 sm:w-48 truncate focus:outline-none focus:border-amber-400"
        />
      </div>

      {/* Canvas Size / Aspect Ratio Switcher */}
      <div className="hidden lg:flex items-center gap-1 bg-stone-800/70 p-1 rounded-lg border border-stone-700">
        {RATIO_PRESETS.map((r) => {
          const active = canvasWidth === r.w && canvasHeight === r.h;
          return (
            <button
              key={r.label}
              onClick={() => setCanvasStyle({ canvasWidth: r.w, canvasHeight: r.h })}
              className={`px-2 py-1 rounded text-xs transition ${
                active ? 'bg-amber-600 text-white font-medium' : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              {r.label}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-1.5">
        <button
          onClick={undo}
          disabled={historyIndex <= 0}
          title="Undo"
          className="p-2 rounded bg-stone-800 hover:bg-stone-700 disabled:opacity-40 text-stone-200"
        >
          <Undo2 size={15} />
        </button>
        <button
          onClick={redo}
          disabled={historyIndex >= history.length - 1}
          title="Redo"
          className="p-2 rounded bg-stone-800 hover:bg-stone-700 disabled:opacity-40 text-stone-200"
        >
          <Redo2 size={15} />
        </button>

        <button
          onClick={handleSaveTemplate}
          title="Add current layout to Template Gallery"
          className="flex items-center gap-1 px-2.5 py-1.5 rounded bg-stone-800 hover:bg-stone-700 text-xs text-amber-200 border border-amber-500/30"
        >
          {savedNotice ? <Check size={14} className="text-emerald-400" /> : <BookmarkPlus size={14} />}
          <span className="hidden md:inline">{savedNotice ? 'Added to Templates!' : 'Save Template'}</span>
        </button>

        <button
          onClick={onOpenJsonModal}
          className="hidden sm:inline-flex px-2.5 py-1.5 rounded bg-stone-800 hover:bg-stone-700 text-xs text-stone-300"
        >
          JSON
        </button>

        <button
          onClick={onExportPng}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 text-xs md:text-sm font-medium text-white"
        >
          <Download size={15} />
          <span className="hidden sm:inline">Download</span>
        </button>
      </div>
    </header>
  );
};
