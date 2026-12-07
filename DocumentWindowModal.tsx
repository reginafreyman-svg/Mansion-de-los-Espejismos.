import React, { useState } from 'react';
import type { RoomDocument } from '../types/game';
import { ModalWindow } from './ModalWindow';

interface DocumentWindowModalProps {
  document: RoomDocument;
  onClose: () => void;
}

export const DocumentWindowModal: React.FC<DocumentWindowModalProps> = ({
  document,
  onClose,
}) => {
  const [showFull, setShowFull] = useState(false);

  return (
    <ModalWindow
      title={document.title}
      eyebrow={`${document.sourceLabel} · ${document.timestamp}`}
      size="md"
      onClose={onClose}
      footerExtra={
        <button
          type="button"
          onClick={() => setShowFull((prev) => !prev)}
          className="border border-[#2A6270] bg-[#102935] px-3 py-2 text-xs font-semibold text-[#F3D37A] hover:border-[#E2B95B]"
        >
          {showFull ? 'Ocultar documento completo' : 'Ver documento completo'}
        </button>
      }
    >
      <div className="space-y-4">
        <p className="text-sm leading-relaxed text-[#EFF4F6]">{document.summary}</p>

        {showFull && (
          <div className="border border-[#245562] bg-[#081523] p-4">
            <p className="font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#E2B95B]">
              DOCUMENTO ÍNTEGRO
            </p>
            <p className="mt-2 font-[family-name:var(--font-mono)] text-xs leading-relaxed text-[#D8E7EC]">
              {document.fullText}
            </p>
          </div>
        )}
      </div>
    </ModalWindow>
  );
};
