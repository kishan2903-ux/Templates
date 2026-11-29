import React, { useRef, useState, useEffect } from 'react';
import Konva from 'konva';
import { TopNavbar } from './components/editor/TopNavbar';
import { LeftSidebar } from './components/editor/LeftSidebar';
import { RightInspector } from './components/editor/RightInspector';
import { ScrapbookStage } from './components/canvas/ScrapbookStage';
import { AdminExportModal } from './components/modals/AdminExportModal';
import { useEditorStore } from './store/useEditorStore';
import { exportStageToPng } from './utils/exportImage';

export default function App() {
  const stageRef = useRef<Konva.Stage | null>(null);
  const [jsonModalOpen, setJsonModalOpen] = useState(false);
  const { projectTitle, selectedId, selectElement, deleteElement, undo, redo } = useEditorStore();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedId) {
        deleteElement(selectedId);
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedId, deleteElement, undo, redo]);

  const handleExport = () => {
    selectElement(null);
    setTimeout(() => {
      exportStageToPng(stageRef.current, `${projectTitle.toLowerCase().replace(/\s+/g, '-')}.png`);
    }, 80);
  };

  return (
    <div className="h-screen flex flex-col bg-stone-950 text-stone-100 select-none overflow-hidden">
      <TopNavbar onExportPng={handleExport} onOpenJsonModal={() => setJsonModalOpen(true)} />

      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        <LeftSidebar />

        <main className="flex-1 flex items-center justify-center bg-stone-950 p-3 md:p-6 overflow-auto">
          <ScrapbookStage stageRef={stageRef} />
        </main>

        <RightInspector />
      </div>

      <AdminExportModal isOpen={jsonModalOpen} onClose={() => setJsonModalOpen(false)} />
    </div>
  );
}
