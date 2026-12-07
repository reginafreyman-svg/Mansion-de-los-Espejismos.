import React, { useState } from 'react';
import {
  P6_DATA,
  P7_DATA,
  P8_DATA,
  P9_DATA,
  P10_DATA,
  P11_DATA,
} from '../../data/riemannCaseData';
import {
  validateP6,
  validateP7,
  validateP8,
  validateP9,
  validateP10,
  validateP11,
} from '../../utils/gameEngine';

interface PuzzlePartProps {
  solved: boolean;
  onSolved: () => void;
  onAttemptFeedback: (ok: boolean, feedback: string) => void;
}

/* ============================================================================
   P6: VISOR DE FILTROS «ENEMIGO» Y «SEGURIDAD» (BILLAR)
   ============================================================================ */
export const PuzzleP6Filters: React.FC<PuzzlePartProps> = ({
  solved,
  onSolved,
  onAttemptFeedback,
}) => {
  const [mode, setMode] = useState<'enemigo' | 'seguridad' | 'original'>(
    solved ? 'original' : 'enemigo'
  );
  const [viewedModes, setViewedModes] = useState<string[]>(
    solved ? ['enemigo', 'seguridad', 'original'] : ['enemigo']
  );
  const [conditionId, setConditionId] = useState<string | null>(
    solved ? P6_DATA.expectedConditionId : null
  );

  const selectMode = (next: 'enemigo' | 'seguridad' | 'original') => {
    setMode(next);
    setViewedModes((prev) => (prev.includes(next) ? prev : [...prev, next]));
  };

  const view = P6_DATA.views[mode];

  const handleVerify = () => {
    const res = validateP6(viewedModes, conditionId);
    onAttemptFeedback(res.ok, res.feedback);
    if (res.ok) onSolved();
  };

  return (
    <div className="space-y-4">
      <div className="border border-[#245562] bg-[#081523] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-[family-name:var(--font-mono)] text-xs text-[#E2B95B]">
            PASO 1 · ALINEA LOS DOS FILTROS CON EL ORIGINAL SIN RECORTE
          </p>
          <div className="flex flex-wrap gap-1.5">
            {(['enemigo', 'seguridad', 'original'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => selectMode(m)}
                className={`border px-3 py-1.5 text-xs font-semibold ${
                  mode === m
                    ? 'border-[#E2B95B] bg-[#1A3E4A] text-[#F8E7B9]'
                    : 'border-[#245562] bg-[#0E2233] text-[#C4D7DD]'
                }`}
              >
                {P6_DATA.views[m].label}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`mt-3 border p-4 transition-colors ${
            mode === 'enemigo'
              ? 'border-[#96424B] bg-[#240F15]'
              : mode === 'seguridad'
                ? 'border-[#B68B3C] bg-[#241B0E]'
                : 'border-[#54BA92] bg-[#0D2B2A]'
          }`}
        >
          <p className="font-[family-name:var(--font-mono)] text-[11px] text-[#E2B95B]">
            VENTANA ACTIVA · {view.label.toUpperCase()}
          </p>
          <p className="mt-2 text-sm font-semibold text-[#F2EFE9]">{view.cropCaption}</p>
          <p className="mt-1.5 text-xs text-[#C7DCE3]">{view.frameHint}</p>
        </div>

        <p className="mt-2 font-[family-name:var(--font-mono)] text-[11px] text-[#8EC2CC]">
          Vistas comparadas: {viewedModes.length}/3
        </p>
      </div>

      <div className="border border-[#245562] bg-[#081523] p-4">
        <p className="font-[family-name:var(--font-mono)] text-xs text-[#E2B95B]">
          PASO 2 · RECUPERA LA CONDICIÓN QUE AMBOS FILTROS RECORTARON
        </p>
        <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
          {P6_DATA.omittedConditionOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              disabled={solved}
              onClick={() => setConditionId(opt.id)}
              className={`min-h-[52px] border px-3 py-2 text-left text-xs font-medium ${
                conditionId === opt.id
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
            className="border border-[#E2B95B] bg-[#C9A24D] px-5 py-2.5 text-xs font-bold text-[#081321] hover:bg-[#E2B95B]"
          >
            Guardar toma íntegra y abrir archivo
          </button>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   P7: CAJA DE ARGUMENTO BLINDADO (BILLAR — GIRO MEDIO)
   ============================================================================ */
export const PuzzleP7ArmoredBox: React.FC<PuzzlePartProps> = ({
  solved,
  onSolved,
  onAttemptFeedback,
}) => {
  const [testedCooperate, setTestedCooperate] = useState(solved);
  const [testedResist, setTestedResist] = useState(solved);
  const [observable, setObservable] = useState<string | null>(
    solved ? P7_DATA.expectedTiles.observable : null
  );
  const [condition, setCondition] = useState<string | null>(
    solved ? P7_DATA.expectedTiles.condition : null
  );
  const [revision, setRevision] = useState<string | null>(
    solved ? P7_DATA.expectedTiles.revision : null
  );

  const handleVerify = () => {
    const res = validateP7(testedCooperate, testedResist, {
      observable,
      condition,
      revision,
    });
    onAttemptFeedback(res.ok, res.feedback);
    if (res.ok) onSolved();
  };

  return (
    <div className="space-y-4">
      <div className="border border-[#245562] bg-[#081523] p-4">
        <p className="font-[family-name:var(--font-mono)] text-xs text-[#E2B95B]">
          PASO 1 · EXPÓN LA CIRCULARIDAD PROBANDO AMBOS HECHOS EN LA CAJA
        </p>
        <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
          <div className="border border-[#1E4A56] bg-[#0E2233] p-3">
            <button
              type="button"
              onClick={() => setTestedCooperate(true)}
              className="w-full border border-[#2A6270] bg-[#133240] px-3 py-2 text-xs font-semibold text-[#F2EFE9] hover:border-[#E2B95B]"
            >
              {P7_DATA.circularInputs.cooperate.label}
            </button>
            {testedCooperate && (
              <p className="mt-2 text-xs text-[#F3B0B6]">
                {P7_DATA.circularInputs.cooperate.boxOutput}
              </p>
            )}
          </div>
          <div className="border border-[#1E4A56] bg-[#0E2233] p-3">
            <button
              type="button"
              onClick={() => setTestedResist(true)}
              className="w-full border border-[#2A6270] bg-[#133240] px-3 py-2 text-xs font-semibold text-[#F2EFE9] hover:border-[#E2B95B]"
            >
              {P7_DATA.circularInputs.resist.label}
            </button>
            {testedResist && (
              <p className="mt-2 text-xs text-[#F3B0B6]">
                {P7_DATA.circularInputs.resist.boxOutput}
              </p>
            )}
          </div>
        </div>
        {testedCooperate && testedResist && (
          <p className="mt-2.5 font-[family-name:var(--font-mono)] text-xs text-[#F3D37A]">
            Circularidad visible: ambos hechos opuestos producen la misma acusación.
          </p>
        )}
      </div>

      <div className="border border-[#245562] bg-[#081523] p-4">
        <p className="font-[family-name:var(--font-mono)] text-xs text-[#E2B95B]">
          PASO 2 · CONSTRUYE UNA PRUEBA FALSABLE CON TRES FICHAS
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <div>
            <p className="text-xs font-semibold text-[#8EC2CC]">1. Resultado observable</p>
            <div className="mt-1.5 space-y-1.5">
              {P7_DATA.observableOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  disabled={solved}
                  onClick={() => setObservable(opt.id)}
                  className={`block w-full border px-2.5 py-2 text-left text-xs ${
                    observable === opt.id
                      ? 'border-[#E2B95B] bg-[#1A3E4A] text-[#F8E7B9]'
                      : 'border-[#245562] bg-[#0E2233] text-[#D8E7EC]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#8EC2CC]">2. Condición de cotejo</p>
            <div className="mt-1.5 space-y-1.5">
              {P7_DATA.conditionOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  disabled={solved}
                  onClick={() => setCondition(opt.id)}
                  className={`block w-full border px-2.5 py-2 text-left text-xs ${
                    condition === opt.id
                      ? 'border-[#E2B95B] bg-[#1A3E4A] text-[#F8E7B9]'
                      : 'border-[#245562] bg-[#0E2233] text-[#D8E7EC]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#8EC2CC]">3. Revisión posible</p>
            <div className="mt-1.5 space-y-1.5">
              {P7_DATA.revisionOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  disabled={solved}
                  onClick={() => setRevision(opt.id)}
                  className={`block w-full border px-2.5 py-2 text-left text-xs ${
                    revision === opt.id
                      ? 'border-[#E2B95B] bg-[#1A3E4A] text-[#F8E7B9]'
                      : 'border-[#245562] bg-[#0E2233] text-[#D8E7EC]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {!solved && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleVerify}
            className="border border-[#E2B95B] bg-[#C9A24D] px-5 py-2.5 text-xs font-bold text-[#081321] hover:bg-[#E2B95B]"
          >
            Aplicar prueba falsable y abrir caja
          </button>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   P8: MAQUETA PREDICCIÓN / DECISIÓN / EFECTO (SALÓN DE BAILE)
   ============================================================================ */
export const PuzzleP8ProphecyModel: React.FC<PuzzlePartProps> = ({
  solved,
  onSolved,
  onAttemptFeedback,
}) => {
  const [activeRoute, setActiveRoute] = useState<'obey' | 'verify'>(
    solved ? 'verify' : 'obey'
  );
  const [simObey, setSimObey] = useState(true);
  const [simVerify, setSimVerify] = useState(solved);
  const [triggerId, setTriggerId] = useState<string | null>(
    solved ? P8_DATA.expectedTriggerId : null
  );
  const [protocolId, setProtocolId] = useState<string | null>(
    solved ? P8_DATA.expectedProtocolId : null
  );

  const chooseRoute = (r: 'obey' | 'verify') => {
    setActiveRoute(r);
    if (r === 'obey') setSimObey(true);
    else setSimVerify(true);
  };

  const current = P8_DATA.routes[activeRoute];

  const handleVerify = () => {
    const res = validateP8(simObey, simVerify, triggerId, protocolId);
    onAttemptFeedback(res.ok, res.feedback);
    if (res.ok) onSolved();
  };

  return (
    <div className="space-y-4">
      <div className="border border-[#245562] bg-[#081523] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-[family-name:var(--font-mono)] text-xs text-[#E2B95B]">
            PASO 1 · SIMULA AMBAS RUTAS EN LA MAQUETA
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => chooseRoute('obey')}
              className={`border px-3 py-1.5 text-xs font-semibold ${
                activeRoute === 'obey'
                  ? 'border-[#E3848C] bg-[#311319] text-[#F9C6CB]'
                  : 'border-[#245562] bg-[#0E2233] text-[#C4D7DD]'
              }`}
            >
              Simular Ruta A
            </button>
            <button
              type="button"
              onClick={() => chooseRoute('verify')}
              className={`border px-3 py-1.5 text-xs font-semibold ${
                activeRoute === 'verify'
                  ? 'border-[#63D2A4] bg-[#0F322E] text-[#C8F7E3]'
                  : 'border-[#245562] bg-[#0E2233] text-[#C4D7DD]'
              }`}
            >
              Simular Ruta B
            </button>
          </div>
        </div>

        <p className="mt-3 text-xs font-bold text-[#F3D37A]">{current.label}</p>
        <div className="mt-2 grid gap-2 sm:grid-cols-3">
          {current.steps.map((step, idx) => (
            <div
              key={step}
              className="border border-[#1E4A56] bg-[#0E2233] p-2.5 text-xs text-[#E4EEF1]"
            >
              <span className="font-[family-name:var(--font-mono)] text-[#E2B95B]">
                0{idx + 1} ·{' '}
              </span>
              {step}
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-[#B8D0D8]">{current.outcome}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="border border-[#245562] bg-[#081523] p-3.5">
          <p className="font-[family-name:var(--font-mono)] text-xs text-[#E2B95B]">
            1. ACCIÓN QUE AYUDA A CUMPLIR LA PROFECÍA
          </p>
          <div className="mt-2 space-y-2">
            {P8_DATA.triggerOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                disabled={solved}
                onClick={() => setTriggerId(opt.id)}
                className={`block w-full border px-3 py-2 text-left text-xs ${
                  triggerId === opt.id
                    ? 'border-[#E2B95B] bg-[#1A3E4A] text-[#F8E7B9]'
                    : 'border-[#245562] bg-[#0E2233] text-[#D8E7EC]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="border border-[#245562] bg-[#081523] p-3.5">
          <p className="font-[family-name:var(--font-mono)] text-xs text-[#E2B95B]">
            2. ACCIÓN SOBRE LA ORDEN SIMULADA
          </p>
          <div className="mt-2 space-y-2">
            {P8_DATA.protocolOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                disabled={solved}
                onClick={() => setProtocolId(opt.id)}
                className={`block w-full border px-3 py-2 text-left text-xs ${
                  protocolId === opt.id
                    ? 'border-[#E2B95B] bg-[#1A3E4A] text-[#F8E7B9]'
                    : 'border-[#245562] bg-[#0E2233] text-[#D8E7EC]'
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
            className="border border-[#E2B95B] bg-[#C9A24D] px-5 py-2.5 text-xs font-bold text-[#081321] hover:bg-[#E2B95B]"
          >
            Desactivar orden simulada de represalia
          </button>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   P9: REGULADOR «PERFECCIÓN» (SALÓN DE BAILE)
   ============================================================================ */
export const PuzzleP9Regulator: React.FC<PuzzlePartProps> = ({
  solved,
  onSolved,
  onAttemptFeedback,
}) => {
  const [switches, setSwitches] = useState({
    suppressDisagreement: !solved,
    humanReview: solved,
    uncertaintyMargin: solved,
  });

  const toggle = (key: keyof typeof switches) => {
    setSwitches((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const signalFlowing =
    !switches.suppressDisagreement &&
    switches.humanReview &&
    switches.uncertaintyMargin;

  const handleVerify = () => {
    const res = validateP9(switches);
    onAttemptFeedback(res.ok, res.feedback);
    if (res.ok) onSolved();
  };

  return (
    <div className="space-y-4">
      <div className="border border-[#245562] bg-[#081523] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-[family-name:var(--font-mono)] text-xs text-[#E2B95B]">
            CONSOLA DEL REGULADOR · REESTABLECE EL PASO DE DISCREPANCIAS
          </p>
          <span
            className={`font-[family-name:var(--font-mono)] text-xs font-bold ${
              signalFlowing ? 'text-[#63D2A4]' : 'text-[#F39CA3]'
            }`}
          >
            {signalFlowing ? 'SEÑAL ACTIVA CON REVISIÓN' : 'COMUNICACIÓN BLOQUEADA'}
          </span>
        </div>

        <div className="mt-3 space-y-2.5">
          {P9_DATA.switches.map((sw) => {
            const val = switches[sw.id];
            return (
              <div
                key={sw.id}
                className="flex flex-wrap items-center justify-between gap-3 border border-[#1E4A56] bg-[#0E2233] px-3.5 py-3"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#F2EFE9]">{sw.label}</p>
                  <p className="mt-0.5 text-xs text-[#B8D0D8]">
                    {val ? sw.effectOn : sw.effectOff}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={solved}
                  onClick={() => toggle(sw.id)}
                  aria-pressed={val}
                  className={`min-w-[96px] border px-3 py-2 font-[family-name:var(--font-mono)] text-xs font-bold ${
                    val
                      ? 'border-[#E2B95B] bg-[#1C404A] text-[#F8E7B9]'
                      : 'border-[#2A6270] bg-[#0A1826] text-[#9EBBC4]'
                  }`}
                >
                  {val ? 'ACTIVO' : 'APAGADO'}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {!solved && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleVerify}
            className="border border-[#E2B95B] bg-[#C9A24D] px-5 py-2.5 text-xs font-bold text-[#081321] hover:bg-[#E2B95B]"
          >
            Aplicar ajuste y recoger pieza de control
          </button>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   P10: MESA DE SEIS ESLABONES Y RIESGOS CONCRETOS (COCINA)
   ============================================================================ */
export const PuzzleP10SixLinks: React.FC<PuzzlePartProps> = ({
  solved,
  onSolved,
  onAttemptFeedback,
}) => {
  const [linkStates, setLinkStates] = useState<Record<string, 'proof' | 'gap'>>(() =>
    P10_DATA.links.reduce(
      (acc, l) => {
        acc[l.id] = solved ? (l.hasProof ? 'proof' : 'gap') : 'proof';
        return acc;
      },
      {} as Record<string, 'proof' | 'gap'>
    )
  );
  const [keptRisks, setKeptRisks] = useState<string[]>(
    solved
      ? P10_DATA.concreteRisks.filter((r) => r.isConcrete).map((r) => r.id)
      : P10_DATA.concreteRisks.map((r) => r.id)
  );

  const toggleLink = (id: string, next: 'proof' | 'gap') => {
    setLinkStates((prev) => ({ ...prev, [id]: next }));
  };

  const toggleRisk = (id: string) => {
    setKeptRisks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleVerify = () => {
    const res = validateP10(linkStates, keptRisks);
    onAttemptFeedback(res.ok, res.feedback);
    if (res.ok) onSolved();
  };

  return (
    <div className="space-y-4">
      <div className="border border-[#245562] bg-[#081523] p-4">
        <p className="font-[family-name:var(--font-mono)] text-xs text-[#E2B95B]">
          PASO 1 · SEÑALA QUÉ ESLABONES TIENEN PRUEBA Y DÓNDE HAY BRECHA
        </p>
        <div className="mt-2.5 space-y-2">
          {P10_DATA.links.map((link) => {
            const val = linkStates[link.id];
            return (
              <div
                key={link.id}
                className="flex flex-wrap items-center justify-between gap-2 border border-[#1E4A56] bg-[#0E2233] px-3 py-2"
              >
                <span className="text-xs font-medium text-[#F2EFE9]">{link.label}</span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={solved}
                    onClick={() => toggleLink(link.id, 'proof')}
                    className={`border px-2.5 py-1 text-[11px] font-semibold ${
                      val === 'proof'
                        ? 'border-[#63D2A4] bg-[#0F322E] text-[#C8F7E3]'
                        : 'border-[#245562] bg-[#091825] text-[#9BBAC3]'
                    }`}
                  >
                    Con prueba
                  </button>
                  <button
                    type="button"
                    disabled={solved}
                    onClick={() => toggleLink(link.id, 'gap')}
                    className={`border px-2.5 py-1 text-[11px] font-semibold ${
                      val === 'gap'
                        ? 'border-[#E2B95B] bg-[#302112] text-[#F8D6A4]'
                        : 'border-[#245562] bg-[#091825] text-[#9BBAC3]'
                    }`}
                  >
                    Brecha sin prueba
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="border border-[#245562] bg-[#081523] p-4">
        <p className="font-[family-name:var(--font-mono)] text-xs text-[#E2B95B]">
          PASO 2 · BANDEJA DE RIESGOS CONCRETOS QUE DEBEN PERMANECER DOCUMENTADOS
        </p>
        <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
          {P10_DATA.concreteRisks.map((risk) => {
            const kept = keptRisks.includes(risk.id);
            return (
              <button
                key={risk.id}
                type="button"
                disabled={solved}
                onClick={() => toggleRisk(risk.id)}
                className={`flex items-center justify-between border px-3 py-2.5 text-left text-xs font-medium ${
                  kept
                    ? 'border-[#63D2A4] bg-[#0F2F33] text-[#E6FBF1]'
                    : 'border-[#245562] bg-[#0E2233] text-[#9BBAC3]'
                }`}
              >
                <span>{risk.label}</span>
                <span className="font-[family-name:var(--font-mono)] text-[11px]">
                  {kept ? 'EN BANDEJA' : 'DESCARTADO'}
                </span>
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
            className="border border-[#E2B95B] bg-[#C9A24D] px-5 py-2.5 text-xs font-bold text-[#081321] hover:bg-[#E2B95B]"
          >
            Validar auditoría y activar canal
          </button>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   P11: CONTRATO BAJO EL MANTEL (COCINA — GIRO TARDÍO + TRAMPA DEL JUGADOR)
   ============================================================================ */
export const PuzzleP11Contract: React.FC<PuzzlePartProps> = ({
  solved,
  onSolved,
  onAttemptFeedback,
}) => {
  const [timelineChecked, setTimelineChecked] = useState(solved);
  const [selectedFactors, setSelectedFactors] = useState<string[]>(
    solved ? P11_DATA.factorOptions.filter((f) => f.required).map((f) => f.id) : []
  );
  const [trapResponseId, setTrapResponseId] = useState<string | null>(
    solved ? P11_DATA.expectedTrapResponseId : null
  );

  const toggleFactor = (id: string) => {
    setSelectedFactors((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleVerify = () => {
    const res = validateP11(timelineChecked, selectedFactors, trapResponseId);
    onAttemptFeedback(res.ok, res.feedback);
    if (res.ok) onSolved();
  };

  return (
    <div className="space-y-4">
      <div className="border border-[#245562] bg-[#081523] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-[family-name:var(--font-mono)] text-xs text-[#E2B95B]">
            PASO 1 · COTEJO DE FECHAS DEL CONTRATO, MONTAJE Y ALARMA
          </p>
          <button
            type="button"
            onClick={() => setTimelineChecked(true)}
            className={`border px-3 py-1.5 text-xs font-semibold ${
              timelineChecked
                ? 'border-[#63D2A4] bg-[#0F322E] text-[#C8F7E3]'
                : 'border-[#E2B95B] bg-[#1E333E] text-[#F3D37A]'
            }`}
          >
            {timelineChecked ? 'Cotejo temporal confirmado' : 'Cotejar sellos horarios'}
          </button>
        </div>

        <ol className="mt-3 grid gap-2 sm:grid-cols-2">
          {P11_DATA.timeline.map((item) => (
            <li
              key={item.time}
              className="border border-[#1E4A56] bg-[#0E2233] px-3 py-2 text-xs text-[#E4EEF1]"
            >
              <span className="font-[family-name:var(--font-mono)] font-bold text-[#F3D37A]">
                {item.time} ·{' '}
              </span>
              {item.label}
            </li>
          ))}
        </ol>
      </div>

      <div className="border border-[#245562] bg-[#081523] p-4">
        <p className="font-[family-name:var(--font-mono)] text-xs text-[#E2B95B]">
          PASO 2 · ENLAZA LOS FACTORES NECESARIOS PARA PROBAR EL ENGAÑO (EL LUCRO SOLO NO BASTA)
        </p>
        <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
          {P11_DATA.factorOptions.map((f) => {
            const active = selectedFactors.includes(f.id);
            return (
              <button
                key={f.id}
                type="button"
                disabled={solved}
                onClick={() => toggleFactor(f.id)}
                className={`border px-3 py-2 text-left text-xs font-medium ${
                  active
                    ? 'border-[#E2B95B] bg-[#1A3E4A] text-[#F8E7B9]'
                    : 'border-[#245562] bg-[#0E2233] text-[#D8E7EC]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="border border-[#5A4224] bg-[#19150E] p-4">
        <p className="font-[family-name:var(--font-mono)] text-xs text-[#F3D37A]">
          PASO 3 · CONTRASTA ESTA CONCLUSIÓN CON TUS PRUEBAS
        </p>
        <p className="mt-1.5 text-sm font-semibold text-[#F8E7B9]">{P11_DATA.trapStatement}</p>
        <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
          {P11_DATA.trapResponses.map((opt) => (
            <button
              key={opt.id}
              type="button"
              disabled={solved}
              onClick={() => setTrapResponseId(opt.id)}
              className={`min-h-[48px] border px-3 py-2 text-left text-xs font-medium ${
                trapResponseId === opt.id
                  ? 'border-[#E2B95B] bg-[#243B44] text-[#F8E7B9]'
                  : 'border-[#3D3525] bg-[#0F1B26] text-[#D8E7EC]'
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
            className="border border-[#E2B95B] bg-[#C9A24D] px-5 py-2.5 text-xs font-bold text-[#081321] hover:bg-[#E2B95B]"
          >
            Validar contrato y abrir Sala del núcleo
          </button>
        </div>
      )}
    </div>
  );
};
