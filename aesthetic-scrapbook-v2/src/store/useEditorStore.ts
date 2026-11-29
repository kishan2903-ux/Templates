import { create } from 'zustand';
import { CanvasElement, CanvasShape, PaperTextureType, ScrapbookTemplate } from '../types/scrapbook';
import { BUILTIN_TEMPLATES } from '../data/templates/builtins';

const CUSTOM_TPL_STORAGE_KEY = 'scrapbook_custom_templates_v2';

function loadSavedTemplates(): ScrapbookTemplate[] {
  try {
    const raw = localStorage.getItem(CUSTOM_TPL_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

interface EditorState {
  projectTitle: string;
  canvasWidth: number;
  canvasHeight: number;
  canvasShape: CanvasShape;
  backgroundColor: string;
  paperTexture: PaperTextureType;
  bgImageSrc: string;
  accentBorderColor: string;
  fairyLights: boolean;

  elements: CanvasElement[];
  selectedId: string | null;
  history: CanvasElement[][];
  historyIndex: number;
  customTemplates: ScrapbookTemplate[];

  setProjectTitle: (title: string) => void;
  setCanvasStyle: (patch: Partial<{
    canvasWidth: number;
    canvasHeight: number;
    canvasShape: CanvasShape;
    backgroundColor: string;
    paperTexture: PaperTextureType;
    bgImageSrc: string;
    accentBorderColor: string;
    fairyLights: boolean;
  }>) => void;

  selectElement: (id: string | null) => void;
  addElement: (el: CanvasElement) => void;
  updateElement: (id: string, attrs: Partial<CanvasElement>) => void;
  deleteElement: (id: string) => void;
  moveLayer: (id: string, direction: 'up' | 'down') => void;
  loadTemplate: (template: ScrapbookTemplate) => void;
  saveCurrentAsTemplate: (category?: string) => ScrapbookTemplate;
  undo: () => void;
  redo: () => void;
}

const initialTemplate = BUILTIN_TEMPLATES[0];

export const useEditorStore = create<EditorState>((set, get) => ({
  projectTitle: initialTemplate.title,
  canvasWidth: initialTemplate.canvasWidth,
  canvasHeight: initialTemplate.canvasHeight,
  canvasShape: initialTemplate.canvasShape,
  backgroundColor: initialTemplate.backgroundColor,
  paperTexture: initialTemplate.paperTexture,
  bgImageSrc: initialTemplate.bgImageSrc || '',
  accentBorderColor: initialTemplate.accentBorderColor,
  fairyLights: Boolean(initialTemplate.fairyLights),

  elements: initialTemplate.elements,
  selectedId: null,
  history: [initialTemplate.elements],
  historyIndex: 0,
  customTemplates: loadSavedTemplates(),

  setProjectTitle: (projectTitle) => set({ projectTitle }),

  setCanvasStyle: (patch) => set((state) => ({ ...state, ...patch })),

  selectElement: (selectedId) => set({ selectedId }),

  addElement: (el) => {
    const { elements, history, historyIndex } = get();
    const next = [...elements, el];
    const nextHistory = [...history.slice(0, historyIndex + 1), next];
    set({
      elements: next,
      selectedId: el.id,
      history: nextHistory,
      historyIndex: nextHistory.length - 1,
    });
  },

  updateElement: (id, attrs) => {
    const { elements, history, historyIndex } = get();
    const next = elements.map((item) =>
      item.id === id ? ({ ...item, ...attrs } as CanvasElement) : item
    );
    const nextHistory = [...history.slice(0, historyIndex + 1), next];
    set({
      elements: next,
      history: nextHistory,
      historyIndex: nextHistory.length - 1,
    });
  },

  deleteElement: (id) => {
    const { elements, history, historyIndex, selectedId } = get();
    const next = elements.filter((item) => item.id !== id);
    const nextHistory = [...history.slice(0, historyIndex + 1), next];
    set({
      elements: next,
      selectedId: selectedId === id ? null : selectedId,
      history: nextHistory,
      historyIndex: nextHistory.length - 1,
    });
  },

  moveLayer: (id, direction) => {
    const { elements } = get();
    const idx = elements.findIndex((e) => e.id === id);
    if (idx === -1) return;
    const targetIdx = direction === 'up' ? idx + 1 : idx - 1;
    if (targetIdx < 0 || targetIdx >= elements.length) return;
    const copy = [...elements];
    const [removed] = copy.splice(idx, 1);
    copy.splice(targetIdx, 0, removed);
    set({ elements: copy });
  },

  loadTemplate: (template) => {
    const cloned = JSON.parse(JSON.stringify(template.elements)) as CanvasElement[];
    set({
      projectTitle: template.title,
      canvasWidth: template.canvasWidth,
      canvasHeight: template.canvasHeight,
      canvasShape: template.canvasShape || 'rectangle',
      backgroundColor: template.backgroundColor,
      paperTexture: template.paperTexture || 'kraft_grain',
      bgImageSrc: template.bgImageSrc || '',
      accentBorderColor: template.accentBorderColor || '#8D6E63',
      fairyLights: Boolean(template.fairyLights),
      elements: cloned,
      selectedId: null,
      history: [cloned],
      historyIndex: 0,
    });
  },

  saveCurrentAsTemplate: (category = 'My Saved Designs') => {
    const state = get();
    const newTpl: ScrapbookTemplate = {
      id: `custom_${Date.now()}`,
      title: state.projectTitle || 'Custom Scrapbook',
      category,
      canvasWidth: state.canvasWidth,
      canvasHeight: state.canvasHeight,
      canvasShape: state.canvasShape,
      backgroundColor: state.backgroundColor,
      paperTexture: state.paperTexture,
      bgImageSrc: state.bgImageSrc,
      accentBorderColor: state.accentBorderColor,
      fairyLights: state.fairyLights,
      elements: JSON.parse(JSON.stringify(state.elements)),
    };
    const updated = [newTpl, ...state.customTemplates];
    try {
      localStorage.setItem(CUSTOM_TPL_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota warning if huge base64 image was used
    }
    set({ customTemplates: updated });
    return newTpl;
  },

  undo: () => {
    const { history, historyIndex } = get();
    if (historyIndex <= 0) return;
    const prevIdx = historyIndex - 1;
    set({ elements: history[prevIdx], historyIndex: prevIdx, selectedId: null });
  },

  redo: () => {
    const { history, historyIndex } = get();
    if (historyIndex >= history.length - 1) return;
    const nextIdx = historyIndex + 1;
    set({ elements: history[nextIdx], historyIndex: nextIdx, selectedId: null });
  },
}));
