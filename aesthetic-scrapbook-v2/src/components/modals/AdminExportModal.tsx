import React, { useState } from 'react';
import { X, Copy, Check } from 'lucide-react';
import { useEditorStore } from '../../store/useEditorStore';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminExportModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const {
    projectTitle,
    canvasWidth,
    canvasHeight,
    canvasShape,
    backgroundColor,
    paperTexture,
    accentBorderColor,
    fairyLights,
    elements,
  } = useEditorStore();

  if (!isOpen) return null;

  const templateObject = {
    id: projectTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    title: projectTitle,
    category: 'Custom Aesthetic',
    canvasWidth,
    canvasHeight,
    canvasShape,
    backgroundColor,
    paperTexture,
    accentBorderColor,
    fairyLights,
    elements,
  };

  const jsonOutput = JSON.stringify(templateObject, null, 2);

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/75 flex items-center justify-center z-50 p-4">
      <div className="bg-stone-900 border border-stone-700 rounded-xl max-w-xl w-full p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-amber-300">
            Template JSON Blueprint
          </h2>
          <button onClick={onClose} className="text-stone-400 hover:text-white">
            <X size={18} />
          </button>
        </div>
        <p className="text-xs text-stone-400">
          Note: Clicking "Save Template" in the top navbar already saves this layout directly into your Template Gallery! You can also copy this JSON to add it permanently to <code className="text-amber-200">src/data/templates/builtins.ts</code>.
        </p>
        <pre className="bg-stone-950 p-3 rounded-lg text-xs text-emerald-300 max-h-64 overflow-auto border border-stone-800">
          {jsonOutput}
        </pre>
        <div className="flex justify-end">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-medium"
          >
            {copied ? <Check size={15} /> : <Copy size={15} />}
            {copied ? 'Copied JSON!' : 'Copy JSON'}
          </button>
        </div>
      </div>
    </div>
  );
};
