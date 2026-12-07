import React, { useState } from 'react';
import { P12_DATA, PROOF_BY_ID } from '../../data/riemannCaseData';
import type { P12CircuitState } from '../../types/game';
import {
  validateP12BroadcastCircuit,
  validateP12ExitCircuit,
} from '../../utils/gameEngine';

interface CoreConsolePuzzleProps {
  p12: P12CircuitState;
  recoveredProofIds: string[];
  onCompleteExitCircuit: (proofIds: string[]) => void;
  onCompleteBroadcastCircuit: (proofIds: string[], framingId: string) => void;
  onAttemptFeedback: (ok: boolean, feedback: string) => void;
}

export const CoreConsolePuzzle: React.FC<CoreConsolePuzzleProps> = ({
  p12,
  recoveredProofIds,
  onCompleteExitCircuit,
  onCompleteBroadcastCircuit,
  onAttemptFeedback,
}) => {
  const [exitSelection, setExitSelection] = useState<string[]>(
    p12.exitRepaired ? p12.exitProofIds : []
  );
  const [broadcastSelection, setBroadcastSelection] = useState<string[]>(
    p12.broadcastSent ? p12.broadcastProofIds : []
  );
  const [framingId, setFramingId] = useState<string | null>(
    p12.broadcastSent ? p12.broadcastFramingId : null
  );

  const toggleExitProof = (id: string) => {
    setExitSelection((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleBroadcastProof = (id: string) => {
    setBroadcastSelection((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleVerifyExit = () => {
    const res = validateP12ExitCircuit(exitSelection, recoveredProofIds);
    onAttemptFeedback(res.ok, res.feedback);
    if (res.ok) onCompleteExitCircuit(exitSelection);
  };

  const handleVerifyBroadcast = () => {
    const res = validateP12BroadcastCircuit(
      broadcastSelection,
      framingId,
      recoveredProofIds
    );
    onAttemptFeedback(res.ok, res.feedback);
    if (res.ok && framingId) {
      onCompleteBroadcastCircuit(broadcastSelection, framingId);
    }
  };

  const CHANNEL_LABEL: Record<string, string> = {
    original: 'Canal: Original',
    prensa: 'Canal: Prensa',
    tecnico: 'Canal: Técnico',
    financiero: 'Canal: Financiero',
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <div
          className={`border px-3.5 py-2.5 ${
            p12.exitRepaired
              ? 'border-[#63D2A4] bg-[#0F322E]'
              : 'border-[#5D2930] bg-[#210D13]'
          }`}
        >
          <p className="font-[family-name:var(--font-mono)] text-[11px] text-[#D8E7EC]">
            CIRCUITO 1 · SALIDA FÍSICA
          </p>
          <p className="mt-0.5 text-sm font-bold text-[#F2EFE9]">
            {p12.exitRepaired ? 'COMPUERTA ABIERTA' : 'COMPUERTA SELLADA'}
          </p>
        </div>

        <div
          className={`border px-3.5 py-2.5 ${
            p12.broadcastSent
              ? 'border-[#63D2A4] bg-[#0F322E]'
              : 'border-[#5D2930] bg-[#210D13]'
          }`}
        >
          <p className="font-[family-name:var(--font-mono)] text-[11px] text-[#D8E7EC]">
            CIRCUITO 2 · EMISIÓN LOCAL
          </p>
          <p className="mt-0.5 text-sm font-bold text-[#F2EFE9]">
            {p12.broadcastSent ? 'PAQUETE VERIFICADO EMITIDO' : 'MONTAJE EN COLA DE ESPERA'}
          </p>
        </div>
      </div>

      {/* CIRCUITO 1: SALIDA */}
      <section className="border border-[#245562] bg-[#081523] p-4">
        <p className="font-[family-name:var(--font-mono)] text-xs text-[#E2B95B]">
          CIRCUITO 1 · REPARAR DESBLOQUEO DE SALIDA
        </p>
        <p className="mt-1 text-xs text-[#B8D0D8]">
          Conecta exactamente las dos piezas técnicas que autorizan el desbloqueo físico con revisión humana.
        </p>

        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {P12_DATA.exitCandidateProofIds.map((proofId) => {
            const proof = PROOF_BY_ID[proofId];
            if (!proof) return null;
            const owned = recoveredProofIds.includes(proofId);
            const active = exitSelection.includes(proofId);
            return (
              <button
                key={proofId}
                type="button"
                disabled={p12.exitRepaired || !owned}
                onClick={() => toggleExitProof(proofId)}
                className={`border px-3 py-2.5 text-left text-xs transition-colors ${
                  active
                    ? 'border-[#63D2A4] bg-[#0F322E] text-[#E6FBF1]'
                    : 'border-[#245562] bg-[#0E2233] text-[#D8E7EC]'
                } disabled:opacity-50`}
              >
                <span className="block font-semibold">{proof.title}</span>
                <span className="mt-0.5 block font-[family-name:var(--font-mono)] text-[10px] text-[#8EC2CC]">
                  {owned ? proof.sourceLabel : 'Prueba pendiente de recuperar'}
                </span>
              </button>
            );
          })}
        </div>

        {!p12.exitRepaired && (
          <div className="mt-3 flex justify-end">
            <button
              type="button"
              onClick={handleVerifyExit}
              className="border border-[#E2B95B] bg-[#C9A24D] px-4 py-2 text-xs font-bold text-[#081321] hover:bg-[#E2B95B]"
            >
              Activar circuito de salida
            </button>
          </div>
        )}
      </section>

      {/* CIRCUITO 2: EMISIÓN */}
      <section className="border border-[#245562] bg-[#081523] p-4">
        <p className="font-[family-name:var(--font-mono)] text-xs text-[#E2B95B]">
          CIRCUITO 2 · SUSTITUIR EMISIÓN POR PAQUETE VERIFICABLE LOCAL
        </p>
        <p className="mt-1 text-xs text-[#B8D0D8]">
          Reúne pruebas de cuatro canales independientes (original, prensa, técnico y financiero) y fija el encuadre verificable.
        </p>

        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {P12_DATA.broadcastCandidateProofIds.map((proofId) => {
            const proof = PROOF_BY_ID[proofId];
            if (!proof) return null;
            const owned = recoveredProofIds.includes(proofId);
            const active = broadcastSelection.includes(proofId);
            return (
              <button
                key={proofId}
                type="button"
                disabled={p12.broadcastSent || !owned}
                onClick={() => toggleBroadcastProof(proofId)}
                className={`border px-3 py-2.5 text-left text-xs transition-colors ${
                  active
                    ? 'border-[#E2B95B] bg-[#1A3E4A] text-[#F8E7B9]'
                    : 'border-[#245562] bg-[#0E2233] text-[#D8E7EC]'
                } disabled:opacity-50`}
              >
                <span className="block font-semibold">{proof.title}</span>
                <span className="mt-0.5 block font-[family-name:var(--font-mono)] text-[10px] text-[#8EC2CC]">
                  {owned ? CHANNEL_LABEL[proof.independentChannel] : 'Prueba no recuperada'}
                </span>
              </button>
            );
          })}
        </div>

        <p className="mt-3 font-[family-name:var(--font-mono)] text-[11px] text-[#8EC2CC]">
          ENCUADRE DEL MENSAJE A TRANSMITIR LOCALMENTE
        </p>
        <div className="mt-1.5 space-y-2">
          {P12_DATA.framingOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              disabled={p12.broadcastSent}
              onClick={() => setFramingId(opt.id)}
              className={`block w-full border px-3 py-2.5 text-left text-xs font-medium ${
                framingId === opt.id
                  ? 'border-[#E2B95B] bg-[#1A3E4A] text-[#F8E7B9]'
                  : 'border-[#245562] bg-[#0E2233] text-[#D8E7EC]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {!p12.broadcastSent && (
          <div className="mt-3 flex justify-end">
            <button
              type="button"
              onClick={handleVerifyBroadcast}
              className="border border-[#63D2A4] bg-[#1C6B5B] px-4 py-2 text-xs font-bold text-[#F2EFE9] hover:bg-[#23816E]"
            >
              Emitir paquete verificado localmente
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
