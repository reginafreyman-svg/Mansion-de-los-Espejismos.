import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArchiveModal } from './components/ArchiveModal';
import { DocumentWindowModal } from './components/DocumentWindowModal';
import { HowToPlayModal } from './components/HowToPlayModal';
import { IntroScreen } from './components/IntroScreen';
import { MansionMapModal } from './components/MansionMapModal';
import {
  ResetConfirmModal,
  TimeoutOverlayModal,
  VictoryOverlayModal,
} from './components/MissionOutcomeModals';
import { PixelVolumeIcon } from './components/PixelIcons';
import { PuzzleWindowModal } from './components/puzzles/PuzzleWindowModal';
import { RoomExplorer } from './components/RoomExplorer';
import { SpecialistDialogueModal } from './components/SpecialistDialogueModal';
import { TeacherSummaryModal } from './components/TeacherSummaryModal';
import { TopBar } from './components/TopBar';
import { UnmaskedCardsModal } from './components/UnmaskedCardsModal';
import {
  DOCUMENT_BY_ID,
  PUZZLES,
  PUZZLE_BY_ID,
  ROOM_BY_ID,
} from './data/riemannCaseData';
import type {
  ActiveOverlay,
  GameProgressState,
  PuzzleId,
  RoomId,
} from './types/game';
import {
  backupCurrentSave,
  computeRemainingMs,
  createInitialState,
  detectTriggeredMilestone,
  enterReviewMode,
  evaluateVictoryAfterP12,
  expireClock,
  freezeClockForIntro,
  getRoomAccessStatus,
  migrateAndLoadState,
  pauseClock,
  recordPuzzleSolved,
  startOrResumeClock,
  STORAGE_KEY_V4,
} from './utils/gameEngine';
import { playSound } from './utils/sound';

export default function App() {
  const [state, setState] = useState<GameProgressState>(() =>
    migrateAndLoadState(typeof window !== 'undefined' ? window.localStorage : null)
  );
  const [activeOverlay, setActiveOverlay] = useState<ActiveOverlay>({ type: 'NONE' });
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [notice, setNotice] = useState<string | null>(null);

  // Guardado automático local en v4 (sin mutar remainingMs en cada tick)
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_V4, JSON.stringify(state));
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }, [state]);

  // Reloj real de 60:00 con un único intervalo limpio mientras la partida está en curso
  const isClockActivelyTicking =
    state.view === 'ROOM' &&
    !state.clock.paused &&
    !state.clock.expired &&
    !state.clock.reviewMode &&
    !state.victory.achievedOnTime &&
    state.clock.runningSinceMs !== null;

  useEffect(() => {
    if (!isClockActivelyTicking) return;
    const id = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(id);
  }, [isClockActivelyTicking]);

  const remainingMs = useMemo(
    () => computeRemainingMs(state.clock, nowMs),
    [state.clock, nowMs]
  );

  // Detectar avisos en 30 / 15 / 5 min y expiración exacta en 00:00
  useEffect(() => {
    if (!isClockActivelyTicking) return;

    if (remainingMs <= 0) {
      playSound('revise', state.soundEnabled);
      setState((prev) => ({
        ...prev,
        clock: expireClock(prev.clock),
      }));
      setActiveOverlay({ type: 'TIMEOUT' });
      return;
    }

    const milestone = detectTriggeredMilestone(state.clock, remainingMs);
    if (milestone !== null) {
      playSound('lensOff', state.soundEnabled);
      setNotice(`Aviso de emisión: quedan ${milestone} minutos antes de la difusión falsificada.`);
      setState((prev) => ({
        ...prev,
        clock: {
          ...prev.clock,
          notifiedMilestones: prev.clock.notifiedMilestones.includes(milestone)
            ? prev.clock.notifiedMilestones
            : [...prev.clock.notifiedMilestones, milestone],
        },
      }));
    }
  }, [isClockActivelyTicking, remainingMs, state.clock, state.soundEnabled]);

  useEffect(() => {
    if (!notice) return;
    const t = window.setTimeout(() => setNotice(null), 5500);
    return () => window.clearTimeout(t);
  }, [notice]);

  const currentRoom = ROOM_BY_ID[state.currentRoomId] ?? ROOM_BY_ID.biblioteca;

  const hasSavedProgress =
    state.solvedPuzzleIds.length > 0 ||
    state.inspectedDocumentIds.length > 0 ||
    state.clock.remainingMs < state.clock.totalMs ||
    state.clock.expired;

  const handleEnterMansion = () => {
    const now = Date.now();
    setNowMs(now);
    playSound('room', state.soundEnabled);
    setActiveOverlay({ type: 'NONE' });
    setState((prev) => ({
      ...prev,
      view: 'ROOM',
      clock: prev.victory.achievedOnTime
        ? prev.clock
        : startOrResumeClock(prev.clock, now),
    }));
  };

  const handleGoIntro = () => {
    const now = Date.now();
    setNowMs(now);
    setActiveOverlay({ type: 'NONE' });
    setState((prev) => ({
      ...prev,
      view: 'INTRO',
      clock: freezeClockForIntro(prev.clock, now),
    }));
  };

  const handleTogglePause = () => {
    const now = Date.now();
    setNowMs(now);
    playSound('click', state.soundEnabled);
    setState((prev) => ({
      ...prev,
      clock: prev.clock.paused
        ? startOrResumeClock(prev.clock, now)
        : pauseClock(prev.clock, now),
    }));
  };

  const handleSelectRoom = useCallback(
    (roomId: RoomId) => {
      const access = getRoomAccessStatus(roomId, state.solvedPuzzleIds);
      if (!access.unlocked) {
        playSound('revise', state.soundEnabled);
        setNotice(`Acceso cerrado: ${ROOM_BY_ID[roomId].unlockHint}`);
        return;
      }
      playSound('room', state.soundEnabled);
      setActiveOverlay({ type: 'NONE' });
      setState((prev) => ({
        ...prev,
        currentRoomId: roomId,
        visitedRoomIds: prev.visitedRoomIds.includes(roomId)
          ? prev.visitedRoomIds
          : [...prev.visitedRoomIds, roomId],
      }));
    },
    [state.solvedPuzzleIds, state.soundEnabled]
  );

  const handleOpenDocument = (documentId: string) => {
    playSound('clue', state.soundEnabled);
    setState((prev) => ({
      ...prev,
      inspectedDocumentIds: prev.inspectedDocumentIds.includes(documentId)
        ? prev.inspectedDocumentIds
        : [...prev.inspectedDocumentIds, documentId],
    }));
    setActiveOverlay({ type: 'DOCUMENT', documentId });
  };

  const handlePuzzleSolved = (puzzleId: PuzzleId) => {
    playSound('confirm', state.soundEnabled);
    const meta = PUZZLE_BY_ID[puzzleId];
    setNotice(`Mecanismo resuelto: ${meta.sceneEffectSummary}`);
    setState((prev) => recordPuzzleSolved(prev, puzzleId));
  };

  const handleRevealHint = (puzzleId: PuzzleId, nextLevel: number) => {
    playSound('click', state.soundEnabled);
    setState((prev) => ({
      ...prev,
      revealedHintLevelByPuzzle: {
        ...prev.revealedHintLevelByPuzzle,
        [puzzleId]: Math.min(3, Math.max(prev.revealedHintLevelByPuzzle[puzzleId] ?? 0, nextLevel)),
      },
    }));
  };

  const handleCompleteP12Exit = (proofIds: string[]) => {
    const now = Date.now();
    setNowMs(now);
    playSound('confirm', state.soundEnabled);
    setState((prev) => {
      const updated = evaluateVictoryAfterP12(
        {
          ...prev,
          p12: {
            ...prev.p12,
            exitRepaired: true,
            exitProofIds: proofIds,
          },
        },
        now
      );
      if (updated.p12.exitRepaired && updated.p12.broadcastSent) {
        setActiveOverlay({ type: 'VICTORY' });
      }
      return updated;
    });
  };

  const handleCompleteP12Broadcast = (proofIds: string[], framingId: string) => {
    const now = Date.now();
    setNowMs(now);
    playSound('confirm', state.soundEnabled);
    setState((prev) => {
      const updated = evaluateVictoryAfterP12(
        {
          ...prev,
          p12: {
            ...prev.p12,
            broadcastSent: true,
            broadcastProofIds: proofIds,
            broadcastFramingId: framingId,
          },
        },
        now
      );
      if (updated.p12.exitRepaired && updated.p12.broadcastSent) {
        setActiveOverlay({ type: 'VICTORY' });
      }
      return updated;
    });
  };

  const handleEnterReviewMode = () => {
    playSound('click', state.soundEnabled);
    setActiveOverlay({ type: 'NONE' });
    setState((prev) => ({
      ...prev,
      clock: enterReviewMode(prev.clock),
    }));
  };

  const handleConfirmReset = () => {
    const now = Date.now();
    setNowMs(now);
    backupCurrentSave(
      typeof window !== 'undefined' ? window.localStorage : null,
      'manual_reset',
      now
    );
    playSound('click', state.soundEnabled);
    setActiveOverlay({ type: 'NONE' });
    setNotice(null);
    setState((prev) => ({
      ...createInitialState(),
      soundEnabled: prev.soundEnabled,
      legacyNotes: prev.legacyNotes,
    }));
  };

  const handleRecordTalkedLine = (lineId: string) => {
    playSound('click', state.soundEnabled);
    setState((prev) => ({
      ...prev,
      talkedLineIds: prev.talkedLineIds.includes(lineId)
        ? prev.talkedLineIds
        : [...prev.talkedLineIds, lineId],
    }));
  };

  const handleUpdateRoomNote = (roomId: RoomId, note: string) => {
    setState((prev) => ({
      ...prev,
      roomNotes: {
        ...prev.roomNotes,
        [roomId]: note,
      },
    }));
  };

  if (state.view === 'INTRO') {
    return (
      <>
        <IntroScreen
          hasProgress={hasSavedProgress}
          solvedCount={state.solvedPuzzleIds.length}
          totalPuzzles={PUZZLES.length}
          remainingMs={remainingMs}
          isReviewMode={state.clock.reviewMode}
          isWonOnTime={state.victory.achievedOnTime}
          onStart={handleEnterMansion}
          onRequestReset={() => setActiveOverlay({ type: 'RESET_CONFIRM' })}
          onOpenHelp={() => setActiveOverlay({ type: 'HELP' })}
          onOpenTeacherSummary={() => setActiveOverlay({ type: 'TEACHER' })}
        />

        {activeOverlay.type === 'HELP' && (
          <HowToPlayModal onClose={() => setActiveOverlay({ type: 'NONE' })} />
        )}
        {activeOverlay.type === 'TEACHER' && (
          <TeacherSummaryModal onClose={() => setActiveOverlay({ type: 'NONE' })} />
        )}
        {activeOverlay.type === 'RESET_CONFIRM' && (
          <ResetConfirmModal
            onConfirmReset={handleConfirmReset}
            onClose={() => setActiveOverlay({ type: 'NONE' })}
          />
        )}
      </>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#081321] text-[#F2EFE9]">
      <TopBar
        activeOverlay={activeOverlay}
        remainingMs={remainingMs}
        paused={state.clock.paused}
        expired={state.clock.expired}
        reviewMode={state.clock.reviewMode}
        wonOnTime={state.victory.achievedOnTime}
        recoveredProofsCount={state.recoveredProofIds.length}
        unmaskedCardsCount={state.unmaskedCardIds.length}
        totalCardsCount={PUZZLES.length}
        onGoIntro={handleGoIntro}
        onTogglePause={handleTogglePause}
        onOpenMap={() => setActiveOverlay({ type: 'MAP' })}
        onOpenArchive={() => setActiveOverlay({ type: 'ARCHIVE', initialTab: 'PROOFS' })}
        onOpenUnmasked={() => setActiveOverlay({ type: 'UNMASKED' })}
        onOpenHelp={() => setActiveOverlay({ type: 'HELP' })}
      />

      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="border-b border-[#C9A24D]/70 bg-[#12313B] px-4 py-1.5 text-xs font-medium text-[#F5E6BF]"
        >
          <div className="mx-auto flex max-w-[1340px] items-center justify-between gap-4">
            <span className="flex-1 text-left sm:text-center">{notice}</span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              className="shrink-0 text-[#F3D37A] hover:underline"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}

      {state.clock.paused && (
        <div
          role="status"
          className="border-b border-[#C9A24D] bg-[#211B0F] px-4 py-1.5 text-center text-xs font-semibold text-[#F8E7B9]"
        >
          Reloj en pausa para debate en aula. Pulsa «Reanudar» en la barra superior cuando continúes.
        </div>
      )}

      <main className="flex-1">
        <RoomExplorer
          room={currentRoom}
          state={state}
          onSelectRoom={handleSelectRoom}
          onOpenDocument={handleOpenDocument}
          onOpenPuzzle={(puzzleId) => setActiveOverlay({ type: 'PUZZLE', puzzleId })}
          onOpenSpecialist={(specialistId) =>
            setActiveOverlay({ type: 'SPECIALIST', specialistId })
          }
          onOpenMap={() => setActiveOverlay({ type: 'MAP' })}
          onOpenVictory={() => setActiveOverlay({ type: 'VICTORY' })}
        />
      </main>

      <footer className="mt-auto border-t border-[#183C47] bg-[#07101C]">
        <div className="mx-auto flex h-[38px] max-w-[1340px] items-center justify-between gap-3 px-3 text-[11px] text-[#89A8B2] sm:px-5">
          <span className="truncate">
            Misión: escapar y emitir pruebas locales antes de 00:00 · Guardado automático
          </span>

          <div className="flex shrink-0 items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveOverlay({ type: 'TEACHER' })}
              className="text-[#C4D7DD] hover:text-[#F3D37A]"
            >
              Docente
            </button>

            <button
              type="button"
              onClick={() =>
                setState((prev) => ({
                  ...prev,
                  soundEnabled: !prev.soundEnabled,
                }))
              }
              className="inline-flex items-center gap-1 text-[#A6C0C8] hover:text-[#F3D37A]"
            >
              <PixelVolumeIcon
                className="h-3.5 w-3.5"
                muted={!state.soundEnabled}
              />
              <span>{state.soundEnabled ? 'Sonido' : 'Silencio'}</span>
            </button>

            <button
              type="button"
              onClick={handleGoIntro}
              className="text-[#A6C0C8] hover:text-[#F3D37A]"
            >
              Inicio
            </button>

            <button
              type="button"
              onClick={() => setActiveOverlay({ type: 'RESET_CONFIRM' })}
              className="text-[#A6C0C8] hover:text-[#F3D37A]"
            >
              Reiniciar
            </button>
          </div>
        </div>
      </footer>

      {/* UNA SOLA VENTANA MODAL ACTIVA (SIN MODALES APILADOS) */}
      {activeOverlay.type === 'DOCUMENT' && DOCUMENT_BY_ID[activeOverlay.documentId] && (
        <DocumentWindowModal
          document={DOCUMENT_BY_ID[activeOverlay.documentId]}
          onClose={() => setActiveOverlay({ type: 'NONE' })}
        />
      )}

      {activeOverlay.type === 'PUZZLE' && (
        <PuzzleWindowModal
          puzzleId={activeOverlay.puzzleId}
          state={state}
          onPuzzleSolved={handlePuzzleSolved}
          onRevealHint={handleRevealHint}
          onCompleteP12Exit={handleCompleteP12Exit}
          onCompleteP12Broadcast={handleCompleteP12Broadcast}
          onAttemptSound={(ok) => playSound(ok ? 'confirm' : 'revise', state.soundEnabled)}
          onClose={() => setActiveOverlay({ type: 'NONE' })}
        />
      )}

      {activeOverlay.type === 'SPECIALIST' && (
        <SpecialistDialogueModal
          specialistId={activeOverlay.specialistId}
          solvedPuzzleIds={state.solvedPuzzleIds}
          talkedLineIds={state.talkedLineIds}
          onRecordTalkedLine={handleRecordTalkedLine}
          onClose={() => setActiveOverlay({ type: 'NONE' })}
        />
      )}

      {activeOverlay.type === 'MAP' && (
        <MansionMapModal
          currentRoomId={state.currentRoomId}
          solvedPuzzleIds={state.solvedPuzzleIds}
          onSelectRoom={handleSelectRoom}
          onClose={() => setActiveOverlay({ type: 'NONE' })}
        />
      )}

      {activeOverlay.type === 'ARCHIVE' && (
        <ArchiveModal
          state={state}
          initialTab={activeOverlay.initialTab}
          onUpdateRoomNote={handleUpdateRoomNote}
          onClose={() => setActiveOverlay({ type: 'NONE' })}
        />
      )}

      {activeOverlay.type === 'UNMASKED' && (
        <UnmaskedCardsModal
          unmaskedCardIds={state.unmaskedCardIds}
          highlightCardId={activeOverlay.highlightCardId}
          onClose={() => setActiveOverlay({ type: 'NONE' })}
        />
      )}

      {activeOverlay.type === 'HELP' && (
        <HowToPlayModal onClose={() => setActiveOverlay({ type: 'NONE' })} />
      )}

      {activeOverlay.type === 'TEACHER' && (
        <TeacherSummaryModal onClose={() => setActiveOverlay({ type: 'NONE' })} />
      )}

      {activeOverlay.type === 'TIMEOUT' && (
        <TimeoutOverlayModal
          solvedCount={state.solvedPuzzleIds.length}
          totalPuzzles={PUZZLES.length}
          onEnterReviewMode={handleEnterReviewMode}
          onRequestReset={() => setActiveOverlay({ type: 'RESET_CONFIRM' })}
          onClose={() => setActiveOverlay({ type: 'NONE' })}
        />
      )}

      {activeOverlay.type === 'VICTORY' && (
        <VictoryOverlayModal
          state={state}
          onOpenUnmasked={() => setActiveOverlay({ type: 'UNMASKED' })}
          onRequestReset={() => setActiveOverlay({ type: 'RESET_CONFIRM' })}
          onClose={() => setActiveOverlay({ type: 'NONE' })}
        />
      )}

      {activeOverlay.type === 'RESET_CONFIRM' && (
        <ResetConfirmModal
          onConfirmReset={handleConfirmReset}
          onClose={() => setActiveOverlay({ type: 'NONE' })}
        />
      )}
    </div>
  );
}
