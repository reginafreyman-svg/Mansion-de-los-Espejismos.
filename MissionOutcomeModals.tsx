import React from 'react';
import { PROOF_BY_ID } from '../data/riemannCaseData';
import type { GameProgressState } from '../types/game';
import { formatClockMs } from '../utils/gameEngine';
import { ModalWindow } from './ModalWindow';

interface TimeoutOverlayModalProps {
  solvedCount: number;
  totalPuzzles: number;
  onEnterReviewMode: () => void;
  onRequestReset: () => void;
  onClose: () => void;
}

export const TimeoutOverlayModal: React.FC<TimeoutOverlayModalProps> = ({
  solvedCount,
  totalPuzzles,
  onEnterReviewMode,
  onRequestReset,
  onClose,
}) => {
  return (
    <ModalWindow
      title="Tiempo agotado: la declaración falsificada salió al aire"
      eyebrow="00:00 · Final tardío (simulación local)"
      size="md"
      onClose={onClose}
      closeLabel="Cerrar aviso"
    >
      <div className="space-y-4 text-sm leading-relaxed text-[#E4EEF1]">
        <div className="border border-[#8D3E47] bg-[#240F14] p-4">
          <p className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#F8C2C8]">
            EMISIÓN FICTICIA EN CURSO · 00:00
          </p>
          <p className="mt-1.5 text-sm text-[#FBE4E7]">
            La cola automática de Aurelio Voss difundió el montaje alarmista atribuido a los seis especialistas antes de que ambos circuitos del Núcleo quedaran completados.
          </p>
        </div>

        <p className="text-xs text-[#C7DCE3]">
          Progreso conservado: <strong>{solvedCount}/{totalPuzzles}</strong> mecanismos resueltos. Puedes continuar recorriendo las habitaciones y completando los circuitos en{' '}
          <strong className="text-[#F3D37A]">Modo revisión</strong> sin perder tus pruebas (quedará registrado como revisión posterior, no como victoria a tiempo).
        </p>

        <div className="flex flex-wrap gap-3 pt-1">
          <button
            type="button"
            onClick={onEnterReviewMode}
            className="border border-[#E2B95B] bg-[#C9A24D] px-4 py-2.5 text-xs font-bold text-[#081321] hover:bg-[#E2B95B]"
          >
            Continuar en modo revisión
          </button>
          <button
            type="button"
            onClick={onRequestReset}
            className="border border-[#2A6270] bg-[#102935] px-4 py-2.5 text-xs font-semibold text-[#E4EEF1] hover:border-[#E2B95B]"
          >
            Intentar nueva partida de 60:00
          </button>
        </div>
      </div>
    </ModalWindow>
  );
};

interface VictoryOverlayModalProps {
  state: GameProgressState;
  onOpenUnmasked: () => void;
  onRequestReset: () => void;
  onClose: () => void;
}

export const VictoryOverlayModal: React.FC<VictoryOverlayModalProps> = ({
  state,
  onOpenUnmasked,
  onRequestReset,
  onClose,
}) => {
  const onTime = state.victory.achievedOnTime;
  const remainingText =
    state.victory.remainingMsAtCompletion !== null
      ? formatClockMs(state.victory.remainingMsAtCompletion)
      : '00:00';

  const transmittedProofs = state.p12.broadcastProofIds
    .map((id) => PROOF_BY_ID[id])
    .filter(Boolean);

  return (
    <ModalWindow
      title={
        onTime
          ? 'Puerta abierta y pruebas emitidas a tiempo'
          : 'Circuitos completados en modo revisión'
      }
      eyebrow={
        onTime
          ? `Victoria verificada · ${remainingText} restantes`
          : 'Finalización posterior a 00:00 · Modo revisión'
      }
      size="lg"
      onClose={onClose}
      closeLabel="Seguir explorando"
    >
      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="border border-[#54BA92] bg-[#0D2E2A] p-4">
            <p className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#7CE4B9]">
              CIRCUITO 1 · SALIDA FÍSICA
            </p>
            <p className="mt-1 text-sm font-bold text-[#F2EFE9]">
              Compuerta principal abierta
            </p>
            <p className="mt-1 text-xs text-[#C7E9DF]">
              Los seis especialistas salen de la mansión con el protocolo de revisión humana restablecido.
            </p>
          </div>

          <div className="border border-[#54BA92] bg-[#0D2E2A] p-4">
            <p className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#7CE4B9]">
              CIRCUITO 2 · EMISIÓN LOCAL CONFIRMADA
            </p>
            <p className="mt-1 text-sm font-bold text-[#F2EFE9]">
              {onTime
                ? 'Montaje sustituido antes de la emisión'
                : 'Paquete verificable reconstruido en revisión'}
            </p>
            <p className="mt-1 text-xs text-[#C7E9DF]">
              Se difunde localmente el original íntegro, el árbol de copias y el contrato previo conservando incertidumbre y riesgos concretos.
            </p>
          </div>
        </div>

        {!onTime && (
          <p className="border border-[#5A4725] bg-[#17160F] p-3 text-xs text-[#F3D37A]">
            Nota: completaste ambos circuitos tras agotarse los 60 minutos. Esta sesión queda registrada como revisión completada, no como victoria dentro de tiempo.
          </p>
        )}

        <div className="border border-[#1E4A56] bg-[#081523] p-4">
          <p className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#E2B95B]">
            PRUEBAS TRANSMITIDAS EN EL PAQUETE LOCAL
          </p>
          <ul className="mt-2 space-y-1.5 text-xs text-[#D8E7EC]">
            {transmittedProofs.map((p) => (
              <li key={p.id}>
                <strong className="text-[#F8E7B9]">{p.title}</strong> ({p.sourceLabel} · {p.timestamp})
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onOpenUnmasked}
            className="border border-[#E2B95B] bg-[#1A3E4A] px-4 py-2 text-xs font-semibold text-[#F8E7B9] hover:bg-[#23505F]"
          >
            Revisar Engaños desenmascarados ({state.unmaskedCardIds.length})
          </button>
          <button
            type="button"
            onClick={onRequestReset}
            className="border border-[#2A6270] bg-[#102935] px-4 py-2 text-xs font-semibold text-[#E4EEF1] hover:border-[#E2B95B]"
          >
            Nueva partida de 60:00
          </button>
        </div>
      </div>
    </ModalWindow>
  );
};

interface ResetConfirmModalProps {
  onConfirmReset: () => void;
  onClose: () => void;
}

export const ResetConfirmModal: React.FC<ResetConfirmModalProps> = ({
  onConfirmReset,
  onClose,
}) => {
  return (
    <ModalWindow
      title="¿Reiniciar la partida?"
      eyebrow="Respaldo local automático antes de borrar"
      size="md"
      onClose={onClose}
      closeLabel="Cancelar"
    >
      <div className="space-y-4 text-sm text-[#D8E7EC]">
        <p>
          Se guardará primero una copia de respaldo local del estado actual y se conservarán intactas tus notas de legado anteriores. Luego comenzará una nueva partida desde la Biblioteca con el reloj en <strong>60:00</strong>.
        </p>
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="border border-[#2A6270] bg-[#102935] px-4 py-2 text-xs font-semibold text-[#E4EEF1]"
          >
            Mantener partida actual
          </button>
          <button
            type="button"
            onClick={onConfirmReset}
            className="border border-[#D9535F] bg-[#7D222B] px-4 py-2 text-xs font-bold text-[#FFF2F3] hover:bg-[#9B2C37]"
          >
            Respaldar y reiniciar ahora
          </button>
        </div>
      </div>
    </ModalWindow>
  );
};
