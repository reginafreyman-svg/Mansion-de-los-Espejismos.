import React, { useState } from 'react';
import { PROOF_BY_ID, PUZZLE_BY_ID, ROOM_BY_ID } from '../../data/riemannCaseData';
import type { GameProgressState, PuzzleId } from '../../types/game';
import { ModalWindow } from '../ModalWindow';
import { CoreConsolePuzzle } from './CoreConsolePuzzle';
import {
  PuzzleP1Recorder,
  PuzzleP2Automaton,
  PuzzleP3Permissions,
  PuzzleP4Headlines,
  PuzzleP5Projector,
} from './EarlyPuzzles';
import {
  PuzzleP6Filters,
  PuzzleP7ArmoredBox,
  PuzzleP8ProphecyModel,
  PuzzleP9Regulator,
  PuzzleP10SixLinks,
  PuzzleP11Contract,
} from './MidLatePuzzles';

interface PuzzleWindowModalProps {
  puzzleId: PuzzleId;
  state: GameProgressState;
  onPuzzleSolved: (puzzleId: PuzzleId) => void;
  onRevealHint: (puzzleId: PuzzleId, nextLevel: number) => void;
  onCompleteP12Exit: (proofIds: string[]) => void;
  onCompleteP12Broadcast: (proofIds: string[], framingId: string) => void;
  onAttemptSound: (ok: boolean) => void;
  onClose: () => void;
}

export const PuzzleWindowModal: React.FC<PuzzleWindowModalProps> = ({
  puzzleId,
  state,
  onPuzzleSolved,
  onRevealHint,
  onCompleteP12Exit,
  onCompleteP12Broadcast,
  onAttemptSound,
  onClose,
}) => {
  const meta = PUZZLE_BY_ID[puzzleId];
  const room = ROOM_BY_ID[meta.roomId];
  const solved = state.solvedPuzzleIds.includes(puzzleId);
  const revealedHintLevel = state.revealedHintLevelByPuzzle[puzzleId] ?? 0;

  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const handleAttemptFeedback = (ok: boolean, text: string) => {
    setFeedback({ ok, text });
    onAttemptSound(ok);
  };

  const handleNextHint = () => {
    if (revealedHintLevel < 3) {
      onRevealHint(puzzleId, revealedHintLevel + 1);
    }
  };

  const renderPuzzleBody = () => {
    const commonProps = {
      solved,
      onSolved: () => onPuzzleSolved(puzzleId),
      onAttemptFeedback: handleAttemptFeedback,
    };

    switch (puzzleId) {
      case 'p1':
        return <PuzzleP1Recorder {...commonProps} />;
      case 'p2':
        return <PuzzleP2Automaton {...commonProps} />;
      case 'p3':
        return <PuzzleP3Permissions {...commonProps} />;
      case 'p4':
        return <PuzzleP4Headlines {...commonProps} />;
      case 'p5':
        return <PuzzleP5Projector {...commonProps} />;
      case 'p6':
        return <PuzzleP6Filters {...commonProps} />;
      case 'p7':
        return <PuzzleP7ArmoredBox {...commonProps} />;
      case 'p8':
        return <PuzzleP8ProphecyModel {...commonProps} />;
      case 'p9':
        return <PuzzleP9Regulator {...commonProps} />;
      case 'p10':
        return <PuzzleP10SixLinks {...commonProps} />;
      case 'p11':
        return <PuzzleP11Contract {...commonProps} />;
      case 'p12':
        return (
          <CoreConsolePuzzle
            p12={state.p12}
            recoveredProofIds={state.recoveredProofIds}
            onCompleteExitCircuit={onCompleteP12Exit}
            onCompleteBroadcastCircuit={onCompleteP12Broadcast}
            onAttemptFeedback={handleAttemptFeedback}
          />
        );
    }
  };

  const proof = PROOF_BY_ID[meta.proofId];
  const card = meta.deceptionCard;

  return (
    <ModalWindow
      title={meta.title}
      eyebrow={`${room.code} · ${room.name} · ${meta.objectLabel}`}
      size="xl"
      onClose={onClose}
      footerExtra={
        !solved && (
          <button
            type="button"
            disabled={revealedHintLevel >= 3}
            onClick={handleNextHint}
            className="border border-[#2A6270] bg-[#102935] px-3 py-2 text-xs font-semibold text-[#F3D37A] transition-colors hover:border-[#E2B95B] disabled:opacity-45"
          >
            {revealedHintLevel === 0
              ? 'Pedir pista 1/3 (sin penalización)'
              : revealedHintLevel < 3
                ? `Pedir pista ${revealedHintLevel + 1}/3`
                : 'Todas las pistas mostradas (3/3)'}
          </button>
        )
      }
    >
      <div className="space-y-4">
        <p className="text-sm text-[#D5E6EC]">{meta.shortTask}</p>

        {/* Pistas graduales de 3 niveles sin descontar tiempo */}
        {revealedHintLevel > 0 && !solved && (
          <div className="border border-[#5A4725] bg-[#17160F] p-3.5">
            <p className="font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#F3D37A]">
              PISTAS GRADUALES ({revealedHintLevel}/3 · SIN PENALIZACIÓN)
            </p>
            <ol className="mt-2 space-y-1.5 text-xs text-[#E8DFCA]">
              {meta.hints.slice(0, revealedHintLevel).map((h, i) => (
                <li key={h}>
                  <span className="font-[family-name:var(--font-mono)] font-bold text-[#E2B95B]">
                    Pista {i + 1}:{' '}
                  </span>
                  {h}
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Aparato interactivo */}
        {renderPuzzleBody()}

        {/* Retroalimentación inmediata */}
        {feedback && (
          <div
            role="status"
            aria-live="polite"
            className={`border px-4 py-3 text-xs font-medium ${
              feedback.ok
                ? 'border-[#54BA92] bg-[#0D2E2A] text-[#D7FBF0]'
                : 'border-[#A64F58] bg-[#261116] text-[#F9D0D5]'
            }`}
          >
            {feedback.text}
          </div>
        )}

        {/* REVELACIÓN SOLO TRAS RESOLVER: efecto en escena + tarjeta Engaño desenmascarado */}
        {solved && (
          <div className="grid gap-3 border-t border-[#1E4A56] pt-4 sm:grid-cols-2">
            <div className="border border-[#54BA92] bg-[#0D2B2A] p-4">
              <p className="font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#7CE4B9]">
                CAMBIO EN LA HABITACIÓN Y PRUEBA RECUPERADA
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#F2EFE9]">
                {meta.sceneEffectSummary}
              </p>
              {proof && (
                <p className="mt-2 text-xs text-[#C6E8DE]">
                  <strong className="text-[#F3D37A]">{proof.title}:</strong> {proof.brief}
                </p>
              )}
            </div>

            <div className="border border-[#C9A24D] bg-[#142533] p-4">
              <p className="font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#F3D37A]">
                ENGAÑO DESENMASCARADO ·{' '}
                {card.category === 'sesgo' ? 'SESGO COGNITIVO' : 'FALACIA ARGUMENTATIVA'}
              </p>
              <p className="mt-1 text-sm font-bold text-[#F8E7B9]">{card.name}</p>
              <p className="mt-1.5 text-xs text-[#E8C5C8]">
                Fragmento engañoso: {card.deceptiveFragment}
              </p>
              <p className="mt-1 text-xs text-[#D5E6EC]">
                Prueba que lo refuta: {card.refutingProofSummary}
              </p>
            </div>
          </div>
        )}
      </div>
    </ModalWindow>
  );
};
