import React, { useState } from 'react';
import {
  P1_DATA,
  P2_DATA,
  P3_DATA,
  P4_DATA,
  P5_DATA,
} from '../../data/riemannCaseData';
import {
  validateP1,
  validateP2,
  validateP3,
  validateP4,
  validateP5,
} from '../../utils/gameEngine';

interface PuzzlePartProps {
  solved: boolean;
  onSolved: () => void;
  onAttemptFeedback: (ok: boolean, feedback: string) => void;
}

/* ============================================================================
   P1: GRABADORA Y GUION FRAGMENTADO (BIBLIOTECA)
   ============================================================================ */
export const PuzzleP1Recorder: React.FC<PuzzlePartProps> = ({
  solved,
  onSolved,
  onAttemptFeedback,
}) => {
  const [order, setOrder] = useState<string[]>(
    solved ? [...P1_DATA.expectedOrder] : P1_DATA.fragments.map((f) => f.id)
  );
  const [supportId, setSupportId] = useState<string | null>(
    solved ? P1_DATA.expectedSupportId : null
  );

  const moveItem = (index: number, direction: -1 | 1) => {
    const nextIdx = index + direction;
    if (nextIdx < 0 || nextIdx >= order.length) return;
    const next = [...order];
    const tmp = next[index];
    next[index] = next[nextIdx];
    next[nextIdx] = tmp;
    setOrder(next);
  };

  const handleVerify = () => {
    const res = validateP1(order, supportId);
    onAttemptFeedback(res.ok, res.feedback);
    if (res.ok) onSolved();
  };

  return (
    <div className="space-y-4">
      <div className="border border-[#245562] bg-[#081523] p-4">
        <p className="font-[family-name:var(--font-mono)] text-xs text-[#E2B95B]">
          PASO 1 · EMPALMES DE LA CINTA ORIGINAL
        </p>
        <p className="mt-1 text-xs text-[#B8D0D8]">
          Ordena los tres cortes de la grabadora siguiendo sus marcas temporales y pistas sonoras.
        </p>

        <ol className="mt-3 space-y-2">
          {order.map((fragId, idx) => {
            const frag = P1_DATA.fragments.find((f) => f.id === fragId)!;
            return (
              <li
                key={frag.id}
                className="flex flex-wrap items-center justify-between gap-3 border border-[#1E4A56] bg-[#0E2233] px-3 py-2.5"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 font-[family-name:var(--font-mono)] text-[11px] text-[#8EC2CC]">
                    <span className="font-semibold text-[#F3D37A]">#{idx + 1}</span>
                    <span>{frag.spliceCode}</span>
                    <span>·</span>
                    <span>{frag.audioCue}</span>
                  </div>
                  <p className="mt-1 text-sm text-[#F2EFE9]">{frag.text}</p>
                </div>

                {!solved && (
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => moveItem(idx, -1)}
                      aria-label={`Subir ${frag.spliceCode}`}
                      className="h-9 w-9 border border-[#2A6270] bg-[#102935] text-xs font-bold text-[#E4EEF1] transition-colors hover:border-[#E2B95B] disabled:opacity-40"
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      disabled={idx === order.length - 1}
                      onClick={() => moveItem(idx, 1)}
                      aria-label={`Bajar ${frag.spliceCode}`}
                      className="h-9 w-9 border border-[#2A6270] bg-[#102935] text-xs font-bold text-[#E4EEF1] transition-colors hover:border-[#E2B95B] disabled:opacity-40"
                    >
                      ↓
                    </button>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>

      <div className="border border-[#245562] bg-[#081523] p-4">
        <p className="font-[family-name:var(--font-mono)] text-xs text-[#E2B95B]">
          PASO 2 · COTEJAR EL TITULAR ALARMISTA
        </p>
        <p className="mt-1.5 border border-[#5D2930] bg-[#210D13] px-3 py-2 text-sm font-semibold text-[#F6C8CE]">
          Titular difundido: {P1_DATA.alarmistHeadline}
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {P1_DATA.headlineSupportOptions.map((opt) => {
            const active = supportId === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                disabled={solved}
                onClick={() => setSupportId(opt.id)}
                className={`min-h-[52px] border px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                  active
                    ? 'border-[#E2B95B] bg-[#1A3E4A] text-[#F8E7B9]'
                    : 'border-[#245562] bg-[#0D2130] text-[#D8E7EC] hover:border-[#8EC2CC]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {!solved && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleVerify}
            className="border border-[#E2B95B] bg-[#C9A24D] px-5 py-2.5 text-xs font-bold text-[#081321] transition-colors hover:bg-[#E2B95B]"
          >
            Reconstruir original y abrir accesos
          </button>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   P2: AUTÓMATA «QUIERO SOBREVIVIR» (ESTUDIO)
   ============================================================================ */
export const PuzzleP2Automaton: React.FC<PuzzlePartProps> = ({
  solved,
  onSolved,
  onAttemptFeedback,
}) => {
  const [directiveOn, setDirectiveOn] = useState(true);
  const [testedOn, setTestedOn] = useState(true);
  const [testedOff, setTestedOff] = useState(solved);
  const [connectionId, setConnectionId] = useState<string | null>(
    solved ? P2_DATA.expectedConnectionId : null
  );
  const [scopeId, setScopeId] = useState<string | null>(
    solved ? P2_DATA.expectedScopeId : null
  );

  const currentMode = directiveOn ? P2_DATA.modes.on : P2_DATA.modes.off;

  const handleToggle = (nextOn: boolean) => {
    setDirectiveOn(nextOn);
    if (nextOn) setTestedOn(true);
    else setTestedOff(true);
  };

  const handleVerify = () => {
    const res = validateP2(testedOn && testedOff, connectionId, scopeId);
    onAttemptFeedback(res.ok, res.feedback);
    if (res.ok) onSolved();
  };

  return (
    <div className="space-y-4">
      <div className="border border-[#245562] bg-[#081523] p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-xs text-[#E2B95B]">
              SIMULADOR LOCAL · MISMA ENTRADA, DISTINTA DIRECTIVA
            </p>
            <p className="mt-1 text-xs text-[#C7DCE3]">{P2_DATA.sharedInput}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleToggle(true)}
              className={`border px-3 py-2 text-xs font-semibold transition-colors ${
                directiveOn
                  ? 'border-[#E2B95B] bg-[#2D1A18] text-[#F8D6A4]'
                  : 'border-[#245562] bg-[#0E2233] text-[#AFC8D0]'
              }`}
            >
              Directiva ON
            </button>
            <button
              type="button"
              onClick={() => handleToggle(false)}
              className={`border px-3 py-2 text-xs font-semibold transition-colors ${
                !directiveOn
                  ? 'border-[#63D2A4] bg-[#0F322E] text-[#C8F7E3]'
                  : 'border-[#245562] bg-[#0E2233] text-[#AFC8D0]'
              }`}
            >
              Directiva OFF
            </button>
          </div>
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <div className="border border-[#1E4A56] bg-[#0E2233] p-3">
            <p className="font-[family-name:var(--font-mono)] text-[11px] text-[#8EC2CC]">
              SALIDA VERBAL
            </p>
            <p className="mt-1 text-sm font-semibold text-[#F2EFE9]">
              {currentMode.automatonSpeech}
            </p>
          </div>
          <div className="border border-[#1E4A56] bg-[#0E2233] p-3">
            <p className="font-[family-name:var(--font-mono)] text-[11px] text-[#8EC2CC]">
              ACCIÓN EJECUTADA
            </p>
            <p className="mt-1 text-sm text-[#D8E7EC]">{currentMode.automatonAction}</p>
          </div>
          <div className="border border-[#1E4A56] bg-[#0E2233] p-3">
            <p className="font-[family-name:var(--font-mono)] text-[11px] text-[#8EC2CC]">
              CAPACIDAD MATEMÁTICA
            </p>
            <p className="mt-1 text-sm font-semibold text-[#63D2A4]">
              {currentMode.mathSkill}
            </p>
          </div>
        </div>
        <p className="mt-2 font-[family-name:var(--font-mono)] text-[11px] text-[#9BBAC3]">
          Modos comprobados: {testedOn ? 'ON listo' : 'ON pendiente'} ·{' '}
          {testedOff ? 'OFF listo' : 'OFF pendiente'}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="border border-[#245562] bg-[#081523] p-3.5">
          <p className="font-[family-name:var(--font-mono)] text-xs text-[#E2B95B]">
            1. CONEXIÓN OBSERVADA (INSTRUCCIÓN → SALIDA)
          </p>
          <div className="mt-2 space-y-2">
            {P2_DATA.connectionOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                disabled={solved}
                onClick={() => setConnectionId(opt.id)}
                className={`block w-full border px-3 py-2 text-left text-xs font-medium ${
                  connectionId === opt.id
                    ? 'border-[#E2B95B] bg-[#1A3E4A] text-[#F8E7B9]'
                    : 'border-[#245562] bg-[#0E2233] text-[#D8E7EC] hover:border-[#8EC2CC]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="border border-[#245562] bg-[#081523] p-3.5">
          <p className="font-[family-name:var(--font-mono)] text-xs text-[#E2B95B]">
            2. ALCANCE DEL ENSAYO
          </p>
          <div className="mt-2 space-y-2">
            {P2_DATA.scopeOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                disabled={solved}
                onClick={() => setScopeId(opt.id)}
                className={`block w-full border px-3 py-2 text-left text-xs font-medium ${
                  scopeId === opt.id
                    ? 'border-[#E2B95B] bg-[#1A3E4A] text-[#F8E7B9]'
                    : 'border-[#245562] bg-[#0E2233] text-[#D8E7EC] hover:border-[#8EC2CC]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {!solved && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleVerify}
            className="border border-[#E2B95B] bg-[#C9A24D] px-5 py-2.5 text-xs font-bold text-[#081321] transition-colors hover:bg-[#E2B95B]"
          >
            Fijar registro y accionar palanca
          </button>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   P3: PLANO DE ACCIONES Y PERMISOS (ESTUDIO)
   ============================================================================ */
export const PuzzleP3Permissions: React.FC<PuzzlePartProps> = ({
  solved,
  onSolved,
  onAttemptFeedback,
}) => {
  const [enabledIds, setEnabledIds] = useState<string[]>(
    solved ? [...P3_DATA.expectedEnabledIds] : [...P3_DATA.initialEnabledIds]
  );

  const toggleAction = (id: string) => {
    setEnabledIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleVerify = () => {
    const res = validateP3(enabledIds);
    onAttemptFeedback(res.ok, res.feedback);
    if (res.ok) onSolved();
  };

  return (
    <div className="space-y-4">
      <div className="border border-[#245562] bg-[#081523] p-4">
        <p className="font-[family-name:var(--font-mono)] text-xs text-[#E2B95B]">
          TABLERO DE CONEXIONES · CONSERVA ENLACES CON FICHA Y RETIRA LOS NO RESPALDADOS
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {P3_DATA.actions.map((act) => {
            const active = enabledIds.includes(act.id);
            return (
              <button
                key={act.id}
                type="button"
                disabled={solved}
                onClick={() => toggleAction(act.id)}
                className={`flex flex-col justify-between border p-3.5 text-left transition-colors ${
                  active
                    ? 'border-[#63D2A4] bg-[#0F2F33]'
                    : 'border-[#3B3038] bg-[#131722] opacity-80'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#F2EFE9]">{act.label}</span>
                  <span
                    className={`font-[family-name:var(--font-mono)] text-[11px] font-semibold ${
                      active ? 'text-[#63D2A4]' : 'text-[#E39A9A]'
                    }`}
                  >
                    {active ? 'CONECTADO' : 'RETIRADO'}
                  </span>
                </div>
                <p className="mt-2 font-[family-name:var(--font-mono)] text-xs text-[#B8D0D8]">
                  {act.tokenLabel}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {!solved && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleVerify}
            className="border border-[#E2B95B] bg-[#C9A24D] px-5 py-2.5 text-xs font-bold text-[#081321] transition-colors hover:bg-[#E2B95B]"
          >
            Validar plano y sellar mitad A
          </button>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   P4: PARED DE SEIS TITULARES (GALERÍA)
   ============================================================================ */
export const PuzzleP4Headlines: React.FC<PuzzlePartProps> = ({
  solved,
  onSolved,
  onAttemptFeedback,
}) => {
  const [flippedIds, setFlippedIds] = useState<string[]>(
    solved ? P4_DATA.headlines.map((h) => h.id) : []
  );
  const [duplicateIds, setDuplicateIds] = useState<string[]>(
    solved ? P4_DATA.headlines.map((h) => h.id) : []
  );
  const [conclusionId, setConclusionId] = useState<string | null>(
    solved ? P4_DATA.expectedConclusionId : null
  );

  const flipCard = (id: string) => {
    setFlippedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const toggleDuplicate = (id: string) => {
    setDuplicateIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleVerify = () => {
    const res = validateP4(flippedIds, duplicateIds, conclusionId);
    onAttemptFeedback(res.ok, res.feedback);
    if (res.ok) onSolved();
  };

  return (
    <div className="space-y-4">
      <div className="border border-[#245562] bg-[#081523] p-4">
        <p className="font-[family-name:var(--font-mono)] text-xs text-[#E2B95B]">
          PASO 1 · VOLTEA LOS SEIS TITULARES Y MARCA LOS DUPLICADOS DEL MISMO DESPACHO
        </p>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {P4_DATA.headlines.map((item) => {
            const isFlipped = flippedIds.includes(item.id);
            const isDup = duplicateIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between border border-[#1E4A56] bg-[#0E2233] p-3"
              >
                <div>
                  <p className="font-[family-name:var(--font-mono)] text-[11px] text-[#E2B95B]">
                    {item.agency}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#F2EFE9]">{item.title}</p>
                </div>

                <div className="mt-3 border-t border-[#1C3F4B] pt-2">
                  {isFlipped ? (
                    <div className="space-y-2">
                      <p className="font-[family-name:var(--font-mono)] text-[11px] text-[#8EC2CC]">
                        {item.originCode} · {item.originTime}
                      </p>
                      <button
                        type="button"
                        disabled={solved}
                        onClick={() => toggleDuplicate(item.id)}
                        className={`w-full border px-2 py-1.5 text-[11px] font-semibold ${
                          isDup
                            ? 'border-[#63D2A4] bg-[#0F322E] text-[#C8F7E3]'
                            : 'border-[#2A6270] bg-[#102935] text-[#D8E7EC]'
                        }`}
                      >
                        {isDup ? 'Marcado: duplicado' : 'Marcar como duplicado'}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => flipCard(item.id)}
                      className="w-full border border-[#C9A24D] bg-[#182B36] px-2 py-1.5 text-[11px] font-semibold text-[#F3D37A] hover:bg-[#233E4D]"
                    >
                      Voltear cabecera
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="border border-[#245562] bg-[#081523] p-4">
        <p className="font-[family-name:var(--font-mono)] text-xs text-[#E2B95B]">
          PASO 2 · RESULTADO DEL ÁRBOL DE PROCEDENCIA
        </p>
        <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
          {P4_DATA.sourceConclusionOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              disabled={solved}
              onClick={() => setConclusionId(opt.id)}
              className={`min-h-[48px] border px-3 py-2 text-left text-xs font-medium ${
                conclusionId === opt.id
                  ? 'border-[#E2B95B] bg-[#1A3E4A] text-[#F8E7B9]'
                  : 'border-[#245562] bg-[#0E2233] text-[#D8E7EC] hover:border-[#8EC2CC]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {!solved && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleVerify}
            className="border border-[#E2B95B] bg-[#C9A24D] px-5 py-2.5 text-xs font-bold text-[#081321] transition-colors hover:bg-[#E2B95B]"
          >
            Registrar árbol y sellar mitad B
          </button>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   P5: PROYECTOR DE REGLAS (COMEDOR)
   ============================================================================ */
export const PuzzleP5Projector: React.FC<PuzzlePartProps> = ({
  solved,
  onSolved,
  onAttemptFeedback,
}) => {
  const [ruleEnabled, setRuleEnabled] = useState(!solved);
  const [testedOn, setTestedOn] = useState(true);
  const [testedOff, setTestedOff] = useState(solved);
  const [chain, setChain] = useState<string[]>(
    solved ? [...P5_DATA.expectedChainOrder] : P5_DATA.chainItems.map((c) => c.id)
  );

  const toggleRule = (next: boolean) => {
    setRuleEnabled(next);
    if (next) setTestedOn(true);
    else setTestedOff(true);
  };

  const moveStage = (idx: number, dir: -1 | 1) => {
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= chain.length) return;
    const copy = [...chain];
    const tmp = copy[idx];
    copy[idx] = copy[nextIdx];
    copy[nextIdx] = tmp;
    setChain(copy);
  };

  const view = ruleEnabled ? P5_DATA.withRule : P5_DATA.withoutRule;

  const handleVerify = () => {
    const res = validateP5(testedOn && testedOff, chain);
    onAttemptFeedback(res.ok, res.feedback);
    if (res.ok) onSolved();
  };

  return (
    <div className="space-y-4">
      <div className="border border-[#245562] bg-[#081523] p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-xs text-[#E2B95B]">
              PASO 1 · MISMO MENSAJE HUMANO, ALTERNA SOLO LA REGLA DE AMPLIFICACIÓN
            </p>
            <p className="mt-1 text-xs text-[#D8E7EC]">{P5_DATA.sampleMessage}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => toggleRule(true)}
              className={`border px-3 py-2 text-xs font-semibold ${
                ruleEnabled
                  ? 'border-[#E3848C] bg-[#311319] text-[#F9C6CB]'
                  : 'border-[#245562] bg-[#0E2233] text-[#AFC8D0]'
              }`}
            >
              Regla discriminatoria ON
            </button>
            <button
              type="button"
              onClick={() => toggleRule(false)}
              className={`border px-3 py-2 text-xs font-semibold ${
                !ruleEnabled
                  ? 'border-[#63D2A4] bg-[#0F322E] text-[#C8F7E3]'
                  : 'border-[#245562] bg-[#0E2233] text-[#AFC8D0]'
              }`}
            >
              Regla discriminatoria OFF
            </button>
          </div>
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <div className="border border-[#1E4A56] bg-[#0E2233] p-3">
            <p className="font-[family-name:var(--font-mono)] text-[11px] text-[#8EC2CC]">ESTADO</p>
            <p
              className={`mt-1 text-xs font-bold ${
                ruleEnabled ? 'text-[#F39CA3]' : 'text-[#63D2A4]'
              }`}
            >
              {view.status}
            </p>
          </div>
          <div className="border border-[#1E4A56] bg-[#0E2233] p-3">
            <p className="font-[family-name:var(--font-mono)] text-[11px] text-[#8EC2CC]">
              EFECTO EN RED
            </p>
            <p className="mt-1 text-xs text-[#E4EEF1]">{view.amplification}</p>
          </div>
          <div className="border border-[#1E4A56] bg-[#0E2233] p-3">
            <p className="font-[family-name:var(--font-mono)] text-[11px] text-[#8EC2CC]">
              BUROCRACIA RESULTANTE
            </p>
            <p className="mt-1 text-xs text-[#E4EEF1]">{view.adminResult}</p>
          </div>
        </div>
      </div>

      <div className="border border-[#245562] bg-[#081523] p-4">
        <p className="font-[family-name:var(--font-mono)] text-xs text-[#E2B95B]">
          PASO 2 · ORDENA LA CADENA CAUSAL (DE ORIGEN A DECISIÓN)
        </p>
        <ol className="mt-3 space-y-2">
          {chain.map((stageId, idx) => {
            const item = P5_DATA.chainItems.find((c) => c.id === stageId)!;
            return (
              <li
                key={item.id}
                className="flex items-center justify-between gap-3 border border-[#1E4A56] bg-[#0E2233] px-3 py-2"
              >
                <div className="flex items-center gap-2.5 text-sm text-[#F2EFE9]">
                  <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#F3D37A]">
                    {idx + 1}.
                  </span>
                  <span>{item.label}</span>
                </div>
                {!solved && (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => moveStage(idx, -1)}
                      aria-label={`Subir ${item.label}`}
                      className="h-8 w-8 border border-[#2A6270] bg-[#102935] text-xs font-bold text-[#E4EEF1] disabled:opacity-40"
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      disabled={idx === chain.length - 1}
                      onClick={() => moveStage(idx, 1)}
                      aria-label={`Bajar ${item.label}`}
                      className="h-8 w-8 border border-[#2A6270] bg-[#102935] text-xs font-bold text-[#E4EEF1] disabled:opacity-40"
                    >
                      ↓
                    </button>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>

      {!solved && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleVerify}
            className="border border-[#E2B95B] bg-[#C9A24D] px-5 py-2.5 text-xs font-bold text-[#081321] transition-colors hover:bg-[#E2B95B]"
          >
            Detener bucle y abrir Billar y Salón
          </button>
        </div>
      )}
    </div>
  );
};
