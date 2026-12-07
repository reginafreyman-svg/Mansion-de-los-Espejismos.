import React from 'react';
import {
  PUZZLE_BY_ID,
  ROOMS,
  SPECIALIST_BY_ID,
} from '../data/riemannCaseData';
import type {
  GameProgressState,
  PuzzleId,
  RoomDefinition,
  RoomId,
  SpecialistId,
} from '../types/game';
import { getRoomAccessStatus, getUnlockedRoomIds } from '../utils/gameEngine';
import { PixelCheckIcon, PixelClueIcon, PixelKeyIcon } from './PixelIcons';

interface RoomExplorerProps {
  room: RoomDefinition;
  state: GameProgressState;
  onSelectRoom: (roomId: RoomId) => void;
  onOpenDocument: (documentId: string) => void;
  onOpenPuzzle: (puzzleId: PuzzleId) => void;
  onOpenSpecialist: (specialistId: SpecialistId) => void;
  onOpenMap: () => void;
  onOpenVictory: () => void;
}

export const RoomExplorer: React.FC<RoomExplorerProps> = ({
  room,
  state,
  onSelectRoom,
  onOpenDocument,
  onOpenPuzzle,
  onOpenSpecialist,
  onOpenMap,
  onOpenVictory,
}) => {
  const access = getRoomAccessStatus(room.id, state.solvedPuzzleIds);
  const unlockedIds = getUnlockedRoomIds(state.solvedPuzzleIds);
  const unlockedIdx = unlockedIds.indexOf(room.id);
  const prevUnlockedRoomId =
    unlockedIdx > 0 ? unlockedIds[unlockedIdx - 1] : null;
  const nextUnlockedRoomId =
    unlockedIdx >= 0 && unlockedIdx < unlockedIds.length - 1
      ? unlockedIds[unlockedIdx + 1]
      : null;

  const specialist = SPECIALIST_BY_ID[room.specialistId];
  const visibleDocuments = room.documents.filter(
    (doc) => !doc.requiresPuzzleId || state.solvedPuzzleIds.includes(doc.requiresPuzzleId)
  );

  // Salas recién desbloqueadas aún sin completar para guiar sin bloquear
  const nextPendingRooms = ROOMS.filter((r) => {
    if (r.id === room.id) return false;
    const st = getRoomAccessStatus(r.id, state.solvedPuzzleIds);
    return st.unlocked && !st.roomComplete;
  });

  const instruction = access.roomComplete
    ? room.instructionAfterSolve
    : room.instructionBeforeSolve;

  const isCoreVictoryVisual =
    room.id === 'nucleo' && state.p12.exitRepaired && state.p12.broadcastSent;

  return (
    <div className="mx-auto flex w-full max-w-[1340px] flex-col gap-2.5 px-3 py-2.5 sm:px-5">
      {/* Cabecera compacta: título + UNA instrucción <=16 palabras + flechas de navegación */}
      <div className="flex flex-wrap items-center justify-between gap-2 border border-[#1E4A56] bg-[#0B1C2C] px-3.5 py-2">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
            <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#E2B95B]">
              {room.code}
            </span>
            <h1 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#F3D37A] sm:text-xl">
              {room.name}
            </h1>
            <span className="text-xs text-[#91B4BE]">· {room.wing}</span>
          </div>
          <p className="mt-0.5 text-xs font-medium text-[#E5EFF2] sm:text-sm">
            {instruction}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            disabled={!prevUnlockedRoomId}
            onClick={() => prevUnlockedRoomId && onSelectRoom(prevUnlockedRoomId)}
            className="h-9 border border-[#245562] bg-[#0E2434] px-3 text-xs font-semibold text-[#D8E7EC] transition-colors hover:border-[#E2B95B] disabled:opacity-35"
          >
            ← Anterior
          </button>
          <button
            type="button"
            disabled={!nextUnlockedRoomId}
            onClick={() => nextUnlockedRoomId && onSelectRoom(nextUnlockedRoomId)}
            className="h-9 border border-[#245562] bg-[#0E2434] px-3 text-xs font-semibold text-[#D8E7EC] transition-colors hover:border-[#E2B95B] disabled:opacity-35"
          >
            Siguiente →
          </button>
        </div>
      </div>

      {/* ESCENA PIXEL-ART PRINCIPAL: grande, despejada y reactiva a cada mecanismo resuelto */}
      <div className="pixel-frame relative h-[clamp(360px,calc(100vh-215px),560px)] w-full overflow-hidden bg-[#06101B]">
        <img
          src={room.sceneImage}
          alt={`Escena de ${room.name}`}
          className={`pixel-art h-full w-full object-cover object-center transition-all duration-300 ${room.sceneToneClass} ${
            access.roomComplete ? 'brightness-[1.06]' : ''
          }`}
        />

        {/* Capa ambiental reactiva que cambia visiblemente al resolver acertijos */}
        <div
          className={`pointer-events-none absolute inset-0 transition-colors duration-300 ${
            access.roomComplete
              ? room.sceneState.solvedAmbientClass
              : room.sceneState.ambientClass
          }`}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06101B]/85 via-transparent to-[#06101B]/45" />

        {/* Indicador visual reactivo del cambio físico en la habitación */}
        <div className="pointer-events-none absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
          <div
            className={`border px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-semibold ${
              access.roomComplete
                ? 'border-[#54BA92] bg-[#092723]/92 text-[#A7F3D5]'
                : 'border-[#5C3A28] bg-[#1A1315]/90 text-[#F3D37A]'
            }`}
          >
            {access.roomComplete
              ? `ESTADO: ${room.sceneState.solvedVisualLabel}`
              : `ESTADO: ${room.sceneState.lockedVisualLabel}`}
          </div>

          {room.id === 'nucleo' && (
            <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[11px]">
              <span
                className={`border px-2.5 py-1 font-semibold ${
                  state.p12.exitRepaired
                    ? 'border-[#54BA92] bg-[#0B2E29]/95 text-[#A7F3D5]'
                    : 'border-[#8D3E47] bg-[#240F14]/95 text-[#F6C2C7]'
                }`}
              >
                PUERTA: {state.p12.exitRepaired ? 'ABIERTA' : 'SELLADA'}
              </span>
              <span
                className={`border px-2.5 py-1 font-semibold ${
                  state.p12.broadcastSent
                    ? 'border-[#54BA92] bg-[#0B2E29]/95 text-[#A7F3D5]'
                    : 'border-[#8D3E47] bg-[#240F14]/95 text-[#F6C2C7]'
                }`}
              >
                EMISIÓN: {state.p12.broadcastSent ? 'CONFIRMADA' : 'FALSA EN COLA'}
              </span>
            </div>
          )}
        </div>

        {/* RETRATO DEL ESPECIALISTA RETENIDO (ALIADO) */}
        <button
          type="button"
          onClick={() => onOpenSpecialist(specialist.id)}
          style={{
            left: `${room.specialistPosition.x}%`,
            top: `${room.specialistPosition.y}%`,
          }}
          className="group absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2.5 border-2 border-[#C9A24D] bg-[#0A1927]/95 p-1.5 pr-3 text-left shadow-lg transition-transform hover:scale-[1.03] hover:border-[#F8E7B9] focus-visible:outline-2 focus-visible:outline-[#F8E7B9]"
        >
          <img
            src={specialist.portrait}
            alt={specialist.name}
            className="pixel-art h-11 w-11 shrink-0 border border-[#245562] object-cover"
          />
          <div className="min-w-0">
            <span className="block font-[family-name:var(--font-mono)] text-[10px] text-[#E2B95B]">
              Hablar con
            </span>
            <span className="block text-xs font-bold text-[#F2EFE9] group-hover:text-[#F8E7B9]">
              {specialist.name}
            </span>
          </div>
        </button>

        {/* HOTSPOTS DE DOCUMENTOS DE LA HABITACIÓN */}
        {visibleDocuments.map((doc) => {
          const read = state.inspectedDocumentIds.includes(doc.id);
          return (
            <button
              key={doc.id}
              type="button"
              onClick={() => onOpenDocument(doc.id)}
              style={{
                left: `${doc.hotspotPosition.x}%`,
                top: `${doc.hotspotPosition.y}%`,
              }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 flex min-h-[42px] items-center gap-2 border-2 px-3 py-1.5 text-left text-xs font-semibold shadow-lg transition-transform hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-[#F8E7B9] ${
                read
                  ? 'border-[#3A7B89] bg-[#0B1E2B]/92 text-[#C4DDE4]'
                  : 'border-[#E2B95B] bg-[#122634]/95 text-[#F8E7B9]'
              }`}
            >
              <PixelClueIcon className="h-4 w-4 shrink-0 text-[#E2B95B]" />
              <span>{doc.title}</span>
            </button>
          );
        })}

        {/* HOTSPOTS DE MECANISMOS / ACERTIJOS INTERACTIVOS */}
        {room.puzzleIds.map((pid) => {
          const puzzle = PUZZLE_BY_ID[pid];
          const solved = state.solvedPuzzleIds.includes(pid);
          return (
            <button
              key={pid}
              type="button"
              onClick={() => onOpenPuzzle(pid)}
              style={{
                left: `${puzzle.hotspotPosition.x}%`,
                top: `${puzzle.hotspotPosition.y}%`,
              }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 flex min-h-[46px] items-center gap-2 border-2 px-3.5 py-2 text-left text-xs font-bold shadow-lg transition-transform hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-[#F8E7B9] ${
                solved
                  ? 'border-[#54BA92] bg-[#0D302B]/95 text-[#C8F7E3]'
                  : 'border-[#F3D37A] bg-[#1C3844]/95 text-[#FFF2C9]'
              }`}
            >
              {solved ? (
                <PixelCheckIcon className="h-4 w-4 shrink-0 text-[#63D2A4]" />
              ) : (
                <PixelKeyIcon className="h-4 w-4 shrink-0 text-[#F3D37A]" />
              )}
              <span>
                {puzzle.objectLabel}
                <span className="block font-[family-name:var(--font-mono)] text-[10px] font-normal opacity-90">
                  {solved ? 'Resuelto · Revisar' : 'Abrir mecanismo'}
                </span>
              </span>
            </button>
          );
        })}

        {/* ACCESO DIRECTO AL RESUMEN FINAL SI AMBOS CIRCUITOS DEL NÚCLEO ESTÁN COMPLETOS */}
        {isCoreVictoryVisual && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
            <button
              type="button"
              onClick={onOpenVictory}
              className="pixel-frame-gold bg-[#C9A24D] px-6 py-2.5 font-[family-name:var(--font-display)] text-sm font-bold text-[#081321] hover:bg-[#E2B95B]"
            >
              Ver confirmación de salida y emisión
            </button>
          </div>
        )}
      </div>

      {/* Franja inferior compacta: accesos abiertos para continuar sin buscar en menús */}
      <div className="flex flex-wrap items-center justify-between gap-2 border border-[#1E4A56] bg-[#0A1826] px-3.5 py-2 text-xs">
        <div className="flex flex-wrap items-center gap-2 text-[#B8D0D8]">
          <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#E2B95B]">
            PROGRESO DE SALA: {access.solvedInRoom}/{access.totalInRoom}
          </span>
          {access.roomComplete && nextPendingRooms.length > 0 && (
            <>
              <span className="text-[#3C6C79]">|</span>
              <span>Accesos disponibles:</span>
              {nextPendingRooms.slice(0, 2).map((target) => (
                <button
                  key={target.id}
                  type="button"
                  onClick={() => onSelectRoom(target.id)}
                  className="border border-[#E2B95B] bg-[#173642] px-2.5 py-1 text-xs font-semibold text-[#F8E7B9] hover:bg-[#224B5B]"
                >
                  Ir a {target.name} →
                </button>
              ))}
            </>
          )}
        </div>

        <button
          type="button"
          onClick={onOpenMap}
          className="text-xs font-semibold text-[#F3D37A] hover:underline"
        >
          Ver plano completo ({unlockedIds.length}/{ROOMS.length} salas abiertas)
        </button>
      </div>
    </div>
  );
};
