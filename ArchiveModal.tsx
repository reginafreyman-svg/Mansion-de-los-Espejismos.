import React, { useState } from 'react';
import { PROOF_BY_ID, ROOMS } from '../data/riemannCaseData';
import type { GameProgressState, RoomId } from '../types/game';
import { ModalWindow } from './ModalWindow';

interface ArchiveModalProps {
  state: GameProgressState;
  initialTab?: 'PROOFS' | 'NOTES' | 'LEGACY';
  onUpdateRoomNote: (roomId: RoomId, note: string) => void;
  onClose: () => void;
}

const CHANNEL_NAMES: Record<string, string> = {
  original: 'Original del congreso',
  prensa: 'Prensa y edición',
  tecnico: 'Registro técnico',
  financiero: 'Contrato comercial',
};

export const ArchiveModal: React.FC<ArchiveModalProps> = ({
  state,
  initialTab = 'PROOFS',
  onUpdateRoomNote,
  onClose,
}) => {
  const [tab, setTab] = useState<'PROOFS' | 'NOTES' | 'LEGACY'>(initialTab);
  const [expandedProofId, setExpandedProofId] = useState<string | null>(null);

  const recoveredProofs = state.recoveredProofIds
    .map((id) => PROOF_BY_ID[id])
    .filter(Boolean);

  return (
    <ModalWindow
      title="Archivo de pruebas y notas"
      eyebrow={`${recoveredProofs.length} pruebas verificables recuperadas`}
      size="lg"
      onClose={onClose}
    >
      <div className="space-y-4">
        {/* Selector de pestañas */}
        <div className="flex flex-wrap gap-2 border-b border-[#1E4A56] pb-3">
          <button
            type="button"
            onClick={() => setTab('PROOFS')}
            className={`border px-3 py-1.5 text-xs font-semibold ${
              tab === 'PROOFS'
                ? 'border-[#E2B95B] bg-[#1A3E4A] text-[#F8E7B9]'
                : 'border-[#245562] bg-[#0E2233] text-[#C4D7DD]'
            }`}
          >
            Pruebas recuperadas ({recoveredProofs.length})
          </button>

          <button
            type="button"
            onClick={() => setTab('NOTES')}
            className={`border px-3 py-1.5 text-xs font-semibold ${
              tab === 'NOTES'
                ? 'border-[#E2B95B] bg-[#1A3E4A] text-[#F8E7B9]'
                : 'border-[#245562] bg-[#0E2233] text-[#C4D7DD]'
            }`}
          >
            Notas personales
          </button>

          {state.legacyNotes && (
            <button
              type="button"
              onClick={() => setTab('LEGACY')}
              className={`border px-3 py-1.5 text-xs font-semibold ${
                tab === 'LEGACY'
                  ? 'border-[#E2B95B] bg-[#1A3E4A] text-[#F8E7B9]'
                  : 'border-[#245562] bg-[#0E2233] text-[#C4D7DD]'
              }`}
            >
              Notas de partida anterior (legado)
            </button>
          )}
        </div>

        {tab === 'PROOFS' && (
          <div className="space-y-3">
            {recoveredProofs.length === 0 ? (
              <p className="border border-[#1E4A56] bg-[#081523] p-4 text-sm text-[#B8D0D8]">
                El archivo se llenará automáticamente a medida que resuelvas los mecanismos de cada habitación. Comienza en la grabadora de la Biblioteca.
              </p>
            ) : (
              recoveredProofs.map((proof) => {
                const isOpen = expandedProofId === proof.id;
                return (
                  <article
                    key={proof.id}
                    className="border border-[#1E4A56] bg-[#081523] p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="font-[family-name:var(--font-mono)] text-[11px] text-[#E2B95B]">
                          {proof.sourceLabel} · {proof.timestamp} ·{' '}
                          {CHANNEL_NAMES[proof.independentChannel]}
                        </p>
                        <h3 className="mt-0.5 text-sm font-bold text-[#F2EFE9]">
                          {proof.title}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedProofId(isOpen ? null : proof.id)
                        }
                        className="border border-[#2A6270] bg-[#102935] px-2.5 py-1 text-[11px] font-semibold text-[#F3D37A] hover:border-[#E2B95B]"
                      >
                        {isOpen ? 'Ocultar registro' : 'Ver documento completo'}
                      </button>
                    </div>

                    <p className="mt-2 text-xs leading-relaxed text-[#D8E7EC]">
                      {proof.brief}
                    </p>

                    {isOpen && (
                      <p className="mt-3 border-t border-[#1C3F4B] pt-3 font-[family-name:var(--font-mono)] text-xs leading-relaxed text-[#C4DDE4]">
                        {proof.fullRecord}
                      </p>
                    )}
                  </article>
                );
              })
            )}
          </div>
        )}

        {tab === 'NOTES' && (
          <div className="space-y-3">
            <p className="text-xs text-[#B8D0D8]">
              Tus apuntes se guardan automáticamente en este navegador y no alteran las pruebas verificadas.
            </p>
            {ROOMS.map((room) => (
              <div key={room.id} className="space-y-1">
                <label
                  htmlFor={`note-${room.id}`}
                  className="block font-[family-name:var(--font-mono)] text-xs font-semibold text-[#F3D37A]"
                >
                  {room.code} · {room.name}
                </label>
                <textarea
                  id={`note-${room.id}`}
                  rows={2}
                  value={state.roomNotes[room.id] ?? ''}
                  onChange={(e) => onUpdateRoomNote(room.id, e.target.value)}
                  placeholder="Anota aquí fechas, fuentes o discrepancias..."
                  className="w-full border border-[#245562] bg-[#081523] px-3 py-2 text-xs text-[#F2EFE9] placeholder:text-[#6B8B96] focus:border-[#E2B95B] focus:outline-none"
                />
              </div>
            ))}
          </div>
        )}

        {tab === 'LEGACY' && state.legacyNotes && (
          <div className="space-y-3">
            <p className="border border-[#5A4725] bg-[#17160F] p-3 text-xs text-[#E8DFCA]">
              Archivo aislado de notas personales conservadas de una versión anterior (v
              {state.legacyNotes.migratedFromVersion}). Nunca se mezclan con las pruebas de esta partida.
            </p>

            {Object.entries(state.legacyNotes.roomNotes).length > 0 && (
              <div className="space-y-2">
                <p className="font-[family-name:var(--font-mono)] text-xs text-[#E2B95B]">
                  NOTAS ANTERIORES
                </p>
                {Object.entries(state.legacyNotes.roomNotes).map(([k, v]) => (
                  <div
                    key={k}
                    className="border border-[#1E4A56] bg-[#081523] p-3 text-xs text-[#D8E7EC]"
                  >
                    <span className="font-[family-name:var(--font-mono)] text-[#8EC2CC]">
                      {k}:{' '}
                    </span>
                    {v}
                  </div>
                ))}
              </div>
            )}

            {Object.entries(state.legacyNotes.provisionalHypotheses).length > 0 && (
              <div className="space-y-2">
                <p className="font-[family-name:var(--font-mono)] text-xs text-[#E2B95B]">
                  HIPÓTESIS ANTERIORES
                </p>
                {Object.entries(state.legacyNotes.provisionalHypotheses).map(
                  ([k, v]) => (
                    <div
                      key={k}
                      className="border border-[#1E4A56] bg-[#081523] p-3 text-xs text-[#D8E7EC]"
                    >
                      <span className="font-[family-name:var(--font-mono)] text-[#8EC2CC]">
                        {k}:{' '}
                      </span>
                      {v}
                    </div>
                  )
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </ModalWindow>
  );
};
