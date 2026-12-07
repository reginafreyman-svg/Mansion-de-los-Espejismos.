import React, { useState } from 'react';
import { SPECIALIST_BY_ID } from '../data/riemannCaseData';
import type { PuzzleId, SpecialistId } from '../types/game';
import { ModalWindow } from './ModalWindow';

interface SpecialistDialogueModalProps {
  specialistId: SpecialistId;
  solvedPuzzleIds: PuzzleId[];
  talkedLineIds: string[];
  onRecordTalkedLine: (lineId: string) => void;
  onClose: () => void;
}

export const SpecialistDialogueModal: React.FC<SpecialistDialogueModalProps> = ({
  specialistId,
  solvedPuzzleIds,
  talkedLineIds,
  onRecordTalkedLine,
  onClose,
}) => {
  const profile = SPECIALIST_BY_ID[specialistId];
  const [selectedLineId, setSelectedLineId] = useState<string | null>(null);
  const [showProfileNote, setShowProfileNote] = useState(false);

  // Elegir la línea de apertura más reciente según los mecanismos ya resueltos
  let openingText = profile.openingLine;
  if (profile.updatedOpeningByPuzzle) {
    const entries = Object.entries(profile.updatedOpeningByPuzzle) as Array<
      [PuzzleId, string]
    >;
    for (const [pid, text] of entries) {
      if (solvedPuzzleIds.includes(pid) && text) {
        openingText = text;
      }
    }
  }

  const availableQuestions = profile.dialogueOptions.filter(
    (opt) => !opt.requiresPuzzleId || solvedPuzzleIds.includes(opt.requiresPuzzleId)
  );

  const selectedLine =
    availableQuestions.find((q) => q.id === selectedLineId) ?? null;

  const handleAsk = (lineId: string) => {
    setSelectedLineId(lineId);
    onRecordTalkedLine(lineId);
  };

  return (
    <ModalWindow
      title={profile.name}
      eyebrow={`Especialista retenido · ${profile.role}`}
      size="md"
      onClose={onClose}
      footerExtra={
        <button
          type="button"
          onClick={() => setShowProfileNote((prev) => !prev)}
          className="border border-[#2A6270] bg-[#102935] px-3 py-2 text-xs font-semibold text-[#F3D37A] hover:border-[#E2B95B]"
        >
          {showProfileNote ? 'Ocultar postura' : 'Ver postura en el congreso'}
        </button>
      }
    >
      <div className="space-y-4">
        <div className="flex items-start gap-4 border border-[#1E4A56] bg-[#081523] p-4">
          <img
            src={profile.portrait}
            alt={profile.name}
            className="pixel-art h-16 w-16 shrink-0 border-2 border-[#C9A24D] object-cover"
          />
          <p className="text-sm leading-relaxed text-[#EFF4F6]">
            «{selectedLine ? selectedLine.response : openingText}»
          </p>
        </div>

        {showProfileNote && (
          <div className="border border-[#245562] bg-[#0B1E2D] px-4 py-3 text-xs text-[#C7DCE3]">
            <span className="font-[family-name:var(--font-mono)] font-semibold text-[#E2B95B]">
              POSTURA:
            </span>{' '}
            {profile.initialStance}
          </div>
        )}

        <div className="space-y-2">
          <p className="font-[family-name:var(--font-mono)] text-[11px] text-[#8EC2CC]">
            CONSULTAR A {profile.name.toUpperCase()}
          </p>
          {availableQuestions.map((q) => {
            const active = selectedLineId === q.id;
            const askedBefore = talkedLineIds.includes(q.id);
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => handleAsk(q.id)}
                className={`flex w-full items-center justify-between gap-3 border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                  active
                    ? 'border-[#E2B95B] bg-[#1A3E4A] text-[#F8E7B9]'
                    : 'border-[#245562] bg-[#0E2233] text-[#E4EEF1] hover:border-[#E2B95B]'
                }`}
              >
                <span>{q.question}</span>
                {askedBefore && (
                  <span className="font-[family-name:var(--font-mono)] text-[10px] text-[#8EC2CC]">
                    Consultado
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </ModalWindow>
  );
};
