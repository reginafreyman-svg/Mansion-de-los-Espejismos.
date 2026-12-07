import React from 'react';
import { ROOMS } from '../data/riemannCaseData';
import type { PuzzleId, RoomId } from '../types/game';
import { getRoomAccessStatus } from '../utils/gameEngine';
import { ModalWindow } from './ModalWindow';

interface MansionMapModalProps {
  currentRoomId: RoomId;
  solvedPuzzleIds: PuzzleId[];
  onSelectRoom: (roomId: RoomId) => void;
  onClose: () => void;
}

const FLOOR_TIERS: Array<{ label: string; roomIds: RoomId[] }> = [
  { label: '1. Inicio', roomIds: ['biblioteca'] },
  { label: '2. Alas paralelas (A)', roomIds: ['estudio', 'galeria'] },
  { label: '3. Paso central', roomIds: ['comedor'] },
  { label: '4. Alas paralelas (B)', roomIds: ['billar', 'salon'] },
  { label: '5. Ante-cámara', roomIds: ['cocina'] },
  { label: '6. Objetivo final', roomIds: ['nucleo'] },
];

export const MansionMapModal: React.FC<MansionMapModalProps> = ({
  currentRoomId,
  solvedPuzzleIds,
  onSelectRoom,
  onClose,
}) => {
  return (
    <ModalWindow
      title="Plano de la mansión"
      eyebrow="8 habitaciones · Rutas paralelas y accesos"
      size="lg"
      onClose={onClose}
    >
      <div className="space-y-3">
        <p className="text-xs text-[#C7DCE3]">
          Puedes recorrer las alas paralelas en el orden que prefieras. Los accesos cerrados indican qué falta resolver.
        </p>

        <div className="space-y-2.5">
          {FLOOR_TIERS.map((tier) => (
            <div key={tier.label} className="space-y-1.5">
              <p className="font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#E2B95B]">
                {tier.label}
              </p>
              <div
                className={`grid gap-2.5 ${
                  tier.roomIds.length === 2 ? 'sm:grid-cols-2' : 'grid-cols-1'
                }`}
              >
                {tier.roomIds.map((rid) => {
                  const room = ROOMS.find((r) => r.id === rid)!;
                  const status = getRoomAccessStatus(rid, solvedPuzzleIds);
                  const isCurrent = currentRoomId === rid;

                  return (
                    <button
                      key={rid}
                      type="button"
                      disabled={!status.unlocked}
                      onClick={() => {
                        onSelectRoom(rid);
                        onClose();
                      }}
                      className={`flex items-start justify-between gap-3 border p-3 text-left transition-colors ${
                        isCurrent
                          ? 'border-[#E2B95B] bg-[#183B47]'
                          : status.unlocked
                            ? status.roomComplete
                              ? 'border-[#54BA92] bg-[#0D2C29] hover:border-[#8FF0C8]'
                              : 'border-[#2A6270] bg-[#0E2233] hover:border-[#E2B95B]'
                            : 'border-[#243442] bg-[#09131E] opacity-70'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#F3D37A]">
                            {room.code}
                          </span>
                          <span className="text-sm font-bold text-[#F2EFE9]">
                            {room.name}
                          </span>
                          {isCurrent && (
                            <span className="font-[family-name:var(--font-mono)] text-[10px] text-[#F8E7B9]">
                              · AQUÍ
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-xs text-[#B8D0D8]">
                          {status.unlocked
                            ? status.roomComplete
                              ? `Completada (${status.solvedInRoom}/${status.totalInRoom})`
                              : `Abierta (${status.solvedInRoom}/${status.totalInRoom} mecanismos)`
                            : `Cerrada: ${room.unlockHint}`}
                        </p>
                      </div>

                      <span
                        className={`shrink-0 font-[family-name:var(--font-mono)] text-[11px] font-semibold ${
                          status.roomComplete
                            ? 'text-[#7CE4B9]'
                            : status.unlocked
                              ? 'text-[#F3D37A]'
                              : 'text-[#89A1AC]'
                        }`}
                      >
                        {status.roomComplete
                          ? 'LISTA'
                          : status.unlocked
                            ? 'ENTRAR'
                            : 'CERRADA'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </ModalWindow>
  );
};
