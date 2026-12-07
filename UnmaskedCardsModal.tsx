import React from 'react';
import { PUZZLES, ROOM_BY_ID } from '../data/riemannCaseData';
import { ModalWindow } from './ModalWindow';

interface UnmaskedCardsModalProps {
  unmaskedCardIds: string[];
  highlightCardId?: string;
  onClose: () => void;
}

export const UnmaskedCardsModal: React.FC<UnmaskedCardsModalProps> = ({
  unmaskedCardIds,
  highlightCardId,
  onClose,
}) => {
  const revealedCount = unmaskedCardIds.length;

  return (
    <ModalWindow
      title="Engaños desenmascarados"
      eyebrow={`${revealedCount}/${PUZZLES.length} tarjetas descubiertas al resolver mecanismos`}
      size="xl"
      onClose={onClose}
    >
      <div className="space-y-4">
        <p className="text-xs leading-relaxed text-[#C7DCE3]">
          Cada tarjeta aparece después de desmontar un engaño con pruebas reales. Diferencia entre{' '}
          <strong className="text-[#F3D37A]">sesgo cognitivo</strong> (patrón al interpretar información) y{' '}
          <strong className="text-[#7CE4B9]">falacia argumentativa</strong> (error en el enlace entre premisas y conclusión). Estas tarjetas no diagnostican a nadie ni bastan por sí solas para ganar.
        </p>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PUZZLES.map((puzzle) => {
            const card = puzzle.deceptionCard;
            const unlocked = unmaskedCardIds.includes(card.id);
            const room = ROOM_BY_ID[card.roomId];
            const highlighted = highlightCardId === card.id;

            if (!unlocked) {
              return (
                <div
                  key={card.id}
                  className="flex flex-col justify-between border border-[#1B3A45] bg-[#081320] p-4 opacity-75"
                >
                  <div>
                    <p className="font-[family-name:var(--font-mono)] text-[11px] text-[#7D9EA8]">
                      {room.code} · {room.name}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#9BBAC3]">
                      Engaño aún cubierto
                    </p>
                  </div>
                  <p className="mt-3 text-xs text-[#6E8E98]">
                    Resuelve «{puzzle.objectLabel}» con pruebas para revelar el fragmento, su refutación y su nombre.
                  </p>
                </div>
              );
            }

            return (
              <article
                key={card.id}
                className={`flex flex-col justify-between border p-4 ${
                  highlighted
                    ? 'border-[#F3D37A] bg-[#163440]'
                    : 'border-[#2A6270] bg-[#0C2030]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-[family-name:var(--font-mono)] text-[10px]">
                    <span className="text-[#9BBAC3]">
                      {room.code} · {room.name}
                    </span>
                    <span
                      className={
                        card.category === 'sesgo'
                          ? 'font-bold text-[#F3D37A]'
                          : 'font-bold text-[#7CE4B9]'
                      }
                    >
                      {card.category === 'sesgo'
                        ? 'SESGO COGNITIVO'
                        : 'FALACIA ARGUMENTATIVA'}
                    </span>
                  </div>

                  <h3 className="mt-1.5 text-sm font-bold text-[#F8E7B9]">
                    {card.name}
                  </h3>

                  <p className="mt-2 border-t border-[#1D4652] pt-2 text-xs text-[#F3C5CA]">
                    <strong className="text-[#F8DCE0]">Engaño:</strong>{' '}
                    {card.deceptiveFragment}
                  </p>

                  <p className="mt-1.5 text-xs text-[#D5E6EC]">
                    <strong className="text-[#7CE4B9]">Prueba:</strong>{' '}
                    {card.refutingProofSummary}
                  </p>
                </div>

                <p className="mt-2.5 border-t border-[#1D4652] pt-2 text-[11px] text-[#B8D0D8]">
                  {card.takeaway}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </ModalWindow>
  );
};
