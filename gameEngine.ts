import {
  P1_DATA,
  P2_DATA,
  P3_DATA,
  P4_DATA,
  P5_DATA,
  P6_DATA,
  P7_DATA,
  P8_DATA,
  P9_DATA,
  P10_DATA,
  P11_DATA,
  P12_DATA,
  PROOF_BY_ID,
  PUZZLE_BY_ID,
  ROOMS,
  ROOM_BY_ID,
} from '../data/riemannCaseData';
import type {
  ClockState,
  GameProgressState,
  LegacyNotesArchive,
  PuzzleId,
  RoomId,
} from '../types/game';

export const STORAGE_KEY_V4 = 'mansion_de_los_espejismos_state_v4';
export const LEGACY_STORAGE_KEYS = [
  'mansion_de_los_espejismos_state_v3',
  'mansion_de_los_espejismos_state_v2',
  'mansion_de_los_espejismos_state_v1',
] as const;

export const TOTAL_MISSION_MS = 60 * 60 * 1000; // 60:00 exactos
export const CLOCK_MILESTONES_MIN = [30, 15, 5] as const;

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem?(key: string): void;
}

export function createInitialClock(): ClockState {
  return {
    totalMs: TOTAL_MISSION_MS,
    remainingMs: TOTAL_MISSION_MS,
    runningSinceMs: null,
    paused: false,
    expired: false,
    reviewMode: false,
    notifiedMilestones: [],
  };
}

export function createInitialState(): GameProgressState {
  return {
    version: 4,
    view: 'INTRO',
    currentRoomId: 'biblioteca',
    visitedRoomIds: ['biblioteca'],
    inspectedDocumentIds: [],
    solvedPuzzleIds: [],
    recoveredProofIds: [],
    unmaskedCardIds: [],
    revealedHintLevelByPuzzle: {},
    talkedLineIds: [],
    p12: {
      exitRepaired: false,
      broadcastSent: false,
      exitProofIds: [],
      broadcastProofIds: [],
      broadcastFramingId: null,
    },
    victory: {
      achievedOnTime: false,
      completedInReview: false,
      completedAtMs: null,
      remainingMsAtCompletion: null,
    },
    clock: createInitialClock(),
    roomNotes: {},
    legacyNotes: null,
    soundEnabled: true,
  };
}

/* ============================================================================
   RELOJ REAL DE 60:00 (ANCLAJE TEMPORAL SEGURO ANTE RECARGAS)
   ============================================================================ */

export function computeRemainingMs(clock: ClockState, nowMs: number = Date.now()): number {
  if (clock.expired) return 0;
  if (clock.paused || clock.reviewMode || clock.runningSinceMs === null) {
    return Math.max(0, Math.min(clock.totalMs, clock.remainingMs));
  }
  const elapsed = Math.max(0, nowMs - clock.runningSinceMs);
  return Math.max(0, clock.remainingMs - elapsed);
}

export function startOrResumeClock(clock: ClockState, nowMs: number = Date.now()): ClockState {
  if (clock.expired || clock.reviewMode) return clock;
  if (clock.runningSinceMs !== null && !clock.paused) return clock;
  return {
    ...clock,
    paused: false,
    runningSinceMs: nowMs,
  };
}

export function pauseClock(clock: ClockState, nowMs: number = Date.now()): ClockState {
  if (clock.expired || clock.reviewMode || clock.paused) return clock;
  const remaining = computeRemainingMs(clock, nowMs);
  return {
    ...clock,
    remainingMs: remaining,
    runningSinceMs: null,
    paused: true,
  };
}

export function freezeClockForIntro(clock: ClockState, nowMs: number = Date.now()): ClockState {
  if (clock.expired || clock.reviewMode || clock.runningSinceMs === null) return clock;
  const remaining = computeRemainingMs(clock, nowMs);
  return {
    ...clock,
    remainingMs: remaining,
    runningSinceMs: null,
  };
}

export function freezeClockOnVictory(clock: ClockState, nowMs: number = Date.now()): ClockState {
  const remaining = computeRemainingMs(clock, nowMs);
  return {
    ...clock,
    remainingMs: remaining,
    runningSinceMs: null,
    paused: false,
  };
}

export function expireClock(clock: ClockState): ClockState {
  return {
    ...clock,
    remainingMs: 0,
    runningSinceMs: null,
    paused: false,
    expired: true,
  };
}

export function enterReviewMode(clock: ClockState): ClockState {
  return {
    ...clock,
    remainingMs: 0,
    runningSinceMs: null,
    paused: false,
    expired: true,
    reviewMode: true,
  };
}

export function detectTriggeredMilestone(
  clock: ClockState,
  remainingMs: number
): number | null {
  if (clock.expired || clock.reviewMode || remainingMs <= 0) return null;
  for (const minutes of CLOCK_MILESTONES_MIN) {
    const thresholdMs = minutes * 60 * 1000;
    if (remainingMs <= thresholdMs && !clock.notifiedMilestones.includes(minutes)) {
      return minutes;
    }
  }
  return null;
}

export function formatClockMs(ms: number): string {
  const clamped = Math.max(0, Math.ceil(ms / 1000));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/* ============================================================================
   GRAFO ACÍCLICO DE HABITACIONES (DAG) Y ESTADO DE DESBLOQUEO
   ============================================================================ */

export interface RoomAccessStatus {
  roomId: RoomId;
  unlocked: boolean;
  missingPuzzleIds: PuzzleId[];
  solvedInRoom: number;
  totalInRoom: number;
  roomComplete: boolean;
}

export function getRoomAccessStatus(
  roomId: RoomId,
  solvedPuzzleIds: PuzzleId[]
): RoomAccessStatus {
  const room = ROOM_BY_ID[roomId];
  const solvedSet = new Set(solvedPuzzleIds);
  const missingPuzzleIds = room.requiredPuzzlesToUnlock.filter((id) => !solvedSet.has(id));
  const solvedInRoom = room.puzzleIds.filter((id) => solvedSet.has(id)).length;
  return {
    roomId,
    unlocked: missingPuzzleIds.length === 0,
    missingPuzzleIds,
    solvedInRoom,
    totalInRoom: room.puzzleIds.length,
    roomComplete: solvedInRoom === room.puzzleIds.length,
  };
}

export function getUnlockedRoomIds(solvedPuzzleIds: PuzzleId[]): RoomId[] {
  return ROOMS.filter((r) => getRoomAccessStatus(r.id, solvedPuzzleIds).unlocked).map(
    (r) => r.id
  );
}

/** Verifica que el grafo de dependencias no contiene ciclos ni rutas muertas. */
export function verifyDependencyGraphIsAcyclic(): {
  acyclic: boolean;
  topologicalOrder: RoomId[];
} {
  const visited = new Set<RoomId>();
  const visiting = new Set<RoomId>();
  const order: RoomId[] = [];
  let hasCycle = false;

  const visit = (roomId: RoomId) => {
    if (visiting.has(roomId)) {
      hasCycle = true;
      return;
    }
    if (visited.has(roomId)) return;
    visiting.add(roomId);
    const room = ROOM_BY_ID[roomId];
    for (const reqPuzzle of room.requiredPuzzlesToUnlock) {
      const parentRoom = PUZZLE_BY_ID[reqPuzzle].roomId;
      visit(parentRoom);
    }
    visiting.delete(roomId);
    visited.add(roomId);
    order.push(roomId);
  };

  for (const r of ROOMS) visit(r.id);
  return { acyclic: !hasCycle, topologicalOrder: order };
}

/* ============================================================================
   VALIDADORES DETERMINISTAS DE LOS 12 ACERTIJOS (SIN CONTRASEÑAS NI CUESTIONARIOS)
   ============================================================================ */

export interface ValidationOutcome {
  ok: boolean;
  feedback: string;
}

export function validateP1(order: string[], supportId: string | null): ValidationOutcome {
  const orderOk =
    order.length === P1_DATA.expectedOrder.length &&
    P1_DATA.expectedOrder.every((id, idx) => order[idx] === id);
  const supportOk = supportId === P1_DATA.expectedSupportId;
  if (!orderOk && !supportOk) {
    return {
      ok: false,
      feedback: 'Reordena los tres cortes según sus empalmes y revisa qué respalda realmente el titular.',
    };
  }
  if (!orderOk) {
    return {
      ok: false,
      feedback: 'El titular está bien acotado, pero los cortes del original siguen fuera de secuencia.',
    };
  }
  if (!supportOk) {
    return {
      ok: false,
      feedback: 'El original quedó en orden, pero el titular alarmista solo tiene respaldo en la demostración matemática.',
    };
  }
  return {
    ok: true,
    feedback: 'Original reconstruido y salto alarmista expuesto. Se abren Estudio y Galería.',
  };
}

export function validateP2(
  testedBothModes: boolean,
  connectionId: string | null,
  scopeId: string | null
): ValidationOutcome {
  if (!testedBothModes) {
    return {
      ok: false,
      feedback: 'Ejecuta el simulador con la directiva activa y desactivada antes de fijar el registro.',
    };
  }
  if (connectionId !== P2_DATA.expectedConnectionId) {
    return {
      ok: false,
      feedback: 'Observa qué cambió al mover el conmutador: la frase responde a la directiva activa.',
    };
  }
  if (scopeId !== P2_DATA.expectedScopeId) {
    return {
      ok: false,
      feedback: 'Este ensayo prueba dependencia en este sistema concreto, sin dictar sentencias absolutas sobre toda conciencia.',
    };
  }
  return {
    ok: true,
    feedback: 'Registro comparativo fijado y palanca accionada en el Estudio.',
  };
}

export function validateP3(enabledIds: string[]): ValidationOutcome {
  const set = new Set(enabledIds);
  const expected = new Set(P3_DATA.expectedEnabledIds);
  const exactMatch =
    set.size === expected.size &&
    Array.from(expected).every((id) => set.has(id));
  if (!exactMatch) {
    if (set.has('controlar-armas')) {
      return {
        ok: false,
        feedback: 'Mantienes un enlace sin ficha ni cableado físico. Retira la acción sin respaldo.',
      };
    }
    return {
      ok: false,
      feedback: 'Retiraste una acción que sí cuenta con permiso verificado dentro de la mansión.',
    };
  }
  return {
    ok: true,
    feedback: 'Plano depurado con rigor. Recibes la primera mitad del sello de procedencia.',
  };
}

export function validateP4(
  flippedIds: string[],
  markedDuplicateIds: string[],
  conclusionId: string | null
): ValidationOutcome {
  if (flippedIds.length < P4_DATA.headlines.length) {
    return {
      ok: false,
      feedback: 'Voltea los seis titulares para inspeccionar su código de origen antes de cerrar el árbol.',
    };
  }
  const allMarked = P4_DATA.headlines.every((h) => markedDuplicateIds.includes(h.id));
  if (!allMarked) {
    return {
      ok: false,
      feedback: 'Revisa los reversos: los seis titulares derivan del mismo despacho #VE-001.',
    };
  }
  if (conclusionId !== P4_DATA.expectedConclusionId) {
    return {
      ok: false,
      feedback: 'Los seis recortes comparten el mismo origen; separa copias repetidas de corroboraciones independientes.',
    };
  }
  return {
    ok: true,
    feedback: 'Árbol de republicación verificado. Recibes la segunda mitad del sello de procedencia.',
  };
}

export function validateP5(
  testedBothStates: boolean,
  chainOrder: string[]
): ValidationOutcome {
  if (!testedBothStates) {
    return {
      ok: false,
      feedback: 'Compara el mismo mensaje con la regla discriminatoria activa y desactivada.',
    };
  }
  const orderOk =
    chainOrder.length === P5_DATA.expectedChainOrder.length &&
    P5_DATA.expectedChainOrder.every((id, idx) => chainOrder[idx] === id);
  if (!orderOk) {
    return {
      ok: false,
      feedback: 'Revisa el orden causal: primero el autor define la regla, luego se amplifica y cierra el trámite.',
    };
  }
  return {
    ok: true,
    feedback: 'Bucle de rechazo detenido. Billar y Salón de baile quedan abiertos.',
  };
}

export function validateP6(
  viewedModes: string[],
  conditionId: string | null
): ValidationOutcome {
  const requiredModes = ['enemigo', 'seguridad', 'original'];
  if (!requiredModes.every((m) => viewedModes.includes(m))) {
    return {
      ok: false,
      feedback: 'Inspecciona los dos filtros y el original sin filtro para ver qué oculta cada encuadre.',
    };
  }
  if (conditionId !== P6_DATA.expectedConditionId) {
    return {
      ok: false,
      feedback: 'Coteja el original sin filtro: la frase exigía auditoría pública y medidas proporcionales.',
    };
  }
  return {
    ok: true,
    feedback: 'Condición omitida recuperada. El archivo de edición del Billar queda accesible.',
  };
}

export function validateP7(
  testedCooperate: boolean,
  testedResist: boolean,
  tiles: { observable: string | null; condition: string | null; revision: string | null }
): ValidationOutcome {
  if (!testedCooperate || !testedResist) {
    return {
      ok: false,
      feedback: 'Introduce ambos hechos (cooperar y oponerse) en la caja para hacer visible su circularidad.',
    };
  }
  const ok =
    tiles.observable === P7_DATA.expectedTiles.observable &&
    tiles.condition === P7_DATA.expectedTiles.condition &&
    tiles.revision === P7_DATA.expectedTiles.revision;
  if (!ok) {
    return {
      ok: false,
      feedback: 'Una prueba falsable requiere dato observable, cotejo real y disposición a cambiar la conclusión.',
    };
  }
  return {
    ok: true,
    feedback: 'Caja abierta: hallaste el borrador del montaje editado antes de la votación.',
  };
}

export function validateP8(
  simulatedObey: boolean,
  simulatedVerify: boolean,
  triggerId: string | null,
  protocolId: string | null
): ValidationOutcome {
  if (!simulatedObey || !simulatedVerify) {
    return {
      ok: false,
      feedback: 'Simula ambas rutas en la maqueta antes de cancelar la orden.',
    };
  }
  if (triggerId !== P8_DATA.expectedTriggerId) {
    return {
      ok: false,
      feedback: 'Observa qué acción en la ruta A dispara el incidente que la alarma anunciaba.',
    };
  }
  if (protocolId !== P8_DATA.expectedProtocolId) {
    return {
      ok: false,
      feedback: 'Cancela la represalia sin desactivar la vigilancia: contrastar reduce fallos sin prometer riesgo cero.',
    };
  }
  return {
    ok: true,
    feedback: 'Orden simulada de represalia desactivada en el Salón de baile.',
  };
}

export function validateP9(switches: {
  suppressDisagreement: boolean;
  humanReview: boolean;
  uncertaintyMargin: boolean;
}): ValidationOutcome {
  const ok = P9_DATA.switches.every((sw) => switches[sw.id] === sw.expected);
  if (!ok) {
    if (switches.suppressDisagreement) {
      return {
        ok: false,
        feedback: 'El bloqueo de discrepancias sigue activo y silencia cualquier aviso legítimo.',
      };
    }
    return {
      ok: false,
      feedback: 'Activa tanto la revisión humana como el margen de incertidumbre para estabilizar el regulador.',
    };
  }
  return {
    ok: true,
    feedback: 'Regulador estabilizado: el desacuerdo verificado vuelve a pasar y entrega la pieza de control.',
  };
}

export function validateP10(
  linkStates: Record<string, 'proof' | 'gap'>,
  keptRiskIds: string[]
): ValidationOutcome {
  const linksOk = P10_DATA.links.every((link) => {
    const chosen = linkStates[link.id];
    return link.hasProof ? chosen === 'proof' : chosen === 'gap';
  });
  if (!linksOk) {
    return {
      ok: false,
      feedback: 'Solo el logro matemático tiene prueba directa; marca brecha donde faltan evidencias.',
    };
  }
  const concreteIds = P10_DATA.concreteRisks
    .filter((r) => r.isConcrete)
    .map((r) => r.id);
  const keptSet = new Set(keptRiskIds);
  const risksOk =
    keptSet.size === concreteIds.length &&
    concreteIds.every((id) => keptSet.has(id));
  if (!risksOk) {
    return {
      ok: false,
      feedback: 'Conserva en la bandeja los tres riesgos concretos documentados y descarta la profecía inevitable.',
    };
  }
  return {
    ok: true,
    feedback: 'Brechas señaladas y riesgos concretos preservados. El mecanismo de salida se activa.',
  };
}

export function validateP11(
  inspectedTimeline: boolean,
  selectedFactorIds: string[],
  trapResponseId: string | null
): ValidationOutcome {
  if (!inspectedTimeline) {
    return {
      ok: false,
      feedback: 'Coteja primero el orden temporal entre el contrato (14:30), el montaje (16:15) y la alarma (18:55).',
    };
  }
  const required = P11_DATA.factorOptions.filter((f) => f.required).map((f) => f.id);
  const set = new Set(selectedFactorIds);
  const factorsOk =
    set.size === required.length && required.every((id) => set.has(id));
  if (!factorsOk) {
    return {
      ok: false,
      feedback: 'La atribución exige unir los tres factores probados: beneficio previo, acceso editorial y montaje atribuible.',
    };
  }
  if (trapResponseId !== P11_DATA.expectedTrapResponseId) {
    return {
      ok: false,
      feedback: 'Cuidado con la trampa: demostrar que Voss lucra con la alarma no refuta los riesgos reales documentados.',
    };
  }
  return {
    ok: true,
    feedback: 'Contrato verificado y trampa superada. La Sala del núcleo queda desbloqueada.',
  };
}

export function validateP12ExitCircuit(
  selectedProofIds: string[],
  recoveredProofIds: string[]
): ValidationOutcome {
  const recoveredSet = new Set(recoveredProofIds);
  if (!P12_DATA.expectedExitProofIds.every((id) => recoveredSet.has(id))) {
    return {
      ok: false,
      feedback: 'Aún faltan pruebas técnicas previas para reparar el circuito de salida.',
    };
  }
  const selectedSet = new Set(selectedProofIds);
  const ok =
    selectedSet.size === P12_DATA.expectedExitProofIds.length &&
    P12_DATA.expectedExitProofIds.every((id) => selectedSet.has(id));
  if (!ok) {
    return {
      ok: false,
      feedback: 'Para abrir la salida necesitas exactamente el esquema de permisos y la pieza de control con revisión humana.',
    };
  }
  return {
    ok: true,
    feedback: 'Circuito de Salida reparado: la compuerta principal de la mansión se ha abierto.',
  };
}

export function validateP12BroadcastCircuit(
  selectedProofIds: string[],
  framingId: string | null,
  recoveredProofIds: string[]
): ValidationOutcome {
  const recoveredSet = new Set(recoveredProofIds);
  const validSelected = selectedProofIds.filter((id) => recoveredSet.has(id));
  const channels = new Set(
    validSelected
      .map((id) => PROOF_BY_ID[id]?.independentChannel)
      .filter(Boolean)
  );
  const hasOriginal = validSelected.includes('proof-original');
  const hasMontageOrContract =
    validSelected.includes('proof-borrador-previo') &&
    validSelected.includes('proof-contrato-previo');

  if (!hasOriginal || !hasMontageOrContract || channels.size < 4) {
    return {
      ok: false,
      feedback:
        'Incluye pruebas de los cuatro canales independientes: original, árbol de prensa, permisos técnicos y montaje con contrato previo.',
    };
  }
  if (framingId !== P12_DATA.expectedFramingId) {
    return {
      ok: false,
      feedback:
        'El mensaje debe desmentir el montaje con pruebas y mantener tanto la incertidumbre como los riesgos concretos.',
    };
  }
  return {
    ok: true,
    feedback: 'Emisión verificable confirmada localmente con fuentes independientes.',
  };
}

/* ============================================================================
   APLICACIÓN DE PROGRESO Y CONDICIÓN ESTRICTA DE VICTORIA
   ============================================================================ */

export function recordPuzzleSolved(
  state: GameProgressState,
  puzzleId: PuzzleId
): GameProgressState {
  const meta = PUZZLE_BY_ID[puzzleId];
  const solvedPuzzleIds = state.solvedPuzzleIds.includes(puzzleId)
    ? state.solvedPuzzleIds
    : [...state.solvedPuzzleIds, puzzleId];
  const recoveredProofIds = state.recoveredProofIds.includes(meta.proofId)
    ? state.recoveredProofIds
    : [...state.recoveredProofIds, meta.proofId];
  const unmaskedCardIds = state.unmaskedCardIds.includes(meta.deceptionCard.id)
    ? state.unmaskedCardIds
    : [...state.unmaskedCardIds, meta.deceptionCard.id];

  return {
    ...state,
    solvedPuzzleIds,
    recoveredProofIds,
    unmaskedCardIds,
  };
}

export function evaluateVictoryAfterP12(
  state: GameProgressState,
  nowMs: number = Date.now()
): GameProgressState {
  if (!state.p12.exitRepaired || !state.p12.broadcastSent) {
    return state;
  }

  let next = recordPuzzleSolved(state, 'p12');
  const remainingNow = computeRemainingMs(next.clock, nowMs);
  const onTime = !next.clock.expired && !next.clock.reviewMode && remainingNow > 0;

  if (onTime) {
    next = {
      ...next,
      clock: freezeClockOnVictory(next.clock, nowMs),
      victory: {
        achievedOnTime: true,
        completedInReview: false,
        completedAtMs: nowMs,
        remainingMsAtCompletion: remainingNow,
      },
    };
  } else {
    next = {
      ...next,
      victory: {
        achievedOnTime: false,
        completedInReview: true,
        completedAtMs: nowMs,
        remainingMsAtCompletion: 0,
      },
    };
  }

  return next;
}

export function isMissionWonOnTime(state: GameProgressState): boolean {
  return (
    state.p12.exitRepaired &&
    state.p12.broadcastSent &&
    state.victory.achievedOnTime &&
    !state.clock.expired &&
    !state.clock.reviewMode
  );
}

/* ============================================================================
   MIGRACIÓN SEGURA A v4 (RESPALDO + LEGADO AISLADO, SIN MEZCLAR PRUEBAS)
   ============================================================================ */

function sanitizeStringRecord(raw: unknown): Record<string, string> {
  if (!raw || typeof raw !== 'object') return {};
  const result: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (typeof v === 'string' && v.trim().length > 0) {
      result[k] = v.trim();
    }
  }
  return result;
}

export function backupCurrentSave(
  storage: StorageLike | null,
  reason: string,
  nowMs: number = Date.now()
): string | null {
  if (!storage) return null;
  try {
    const currentRaw = storage.getItem(STORAGE_KEY_V4);
    if (!currentRaw) return null;
    const backupKey = `${STORAGE_KEY_V4}_backup_${reason}_${nowMs}`;
    storage.setItem(backupKey, currentRaw);
    return backupKey;
  } catch {
    return null;
  }
}

export function migrateAndLoadState(
  storage: StorageLike | null,
  nowMs: number = Date.now()
): GameProgressState {
  const fresh = createInitialState();
  if (!storage) return fresh;

  try {
    const rawV4 = storage.getItem(STORAGE_KEY_V4);
    if (rawV4) {
      const parsed = JSON.parse(rawV4) as Partial<GameProgressState>;
      if (parsed && parsed.version === 4 && parsed.clock) {
        const merged: GameProgressState = {
          ...fresh,
          ...parsed,
          version: 4,
          p12: { ...fresh.p12, ...(parsed.p12 ?? {}) },
          victory: { ...fresh.victory, ...(parsed.victory ?? {}) },
          clock: { ...fresh.clock, ...(parsed.clock ?? {}) },
        };
        // Verificar si el reloj venció mientras la página estaba cerrada
        if (
          !merged.victory.achievedOnTime &&
          !merged.clock.expired &&
          !merged.clock.reviewMode &&
          computeRemainingMs(merged.clock, nowMs) <= 0
        ) {
          merged.clock = expireClock(merged.clock);
        }
        return merged;
      }
      // Guardado v4 corrupto: respaldar antes de reiniciar
      storage.setItem(`${STORAGE_KEY_V4}_corrupt_backup_${nowMs}`, rawV4);
    }

    // Buscar guardados previos v3 / v2 / v1, respaldarlos y extraer solo notas a legacyNotes
    for (const legacyKey of LEGACY_STORAGE_KEYS) {
      const rawLegacy = storage.getItem(legacyKey);
      if (!rawLegacy) continue;
      const backupKey = `${legacyKey}_backup_${nowMs}`;
      storage.setItem(backupKey, rawLegacy);

      try {
        const parsedLegacy = JSON.parse(rawLegacy) as Record<string, unknown>;
        const roomNotes = sanitizeStringRecord(parsedLegacy.roomNotes);
        const provisionalHypotheses = sanitizeStringRecord(
          parsedLegacy.provisionalHypotheses
        );
        const existingLegacy = parsedLegacy.legacyNotes as LegacyNotesArchive | null | undefined;
        const mergedLegacyRoomNotes = {
          ...(existingLegacy?.roomNotes ?? {}),
          ...roomNotes,
        };
        const mergedLegacyHyps = {
          ...(existingLegacy?.provisionalHypotheses ?? {}),
          ...provisionalHypotheses,
        };
        const hasAnyNotes =
          Object.keys(mergedLegacyRoomNotes).length > 0 ||
          Object.keys(mergedLegacyHyps).length > 0;

        const versionNum =
          typeof parsedLegacy.version === 'number'
            ? parsedLegacy.version
            : legacyKey.endsWith('v3')
              ? 3
              : legacyKey.endsWith('v2')
                ? 2
                : 1;

        const soundEnabled =
          typeof parsedLegacy.soundEnabled === 'boolean'
            ? parsedLegacy.soundEnabled
            : true;

        return {
          ...fresh,
          soundEnabled,
          legacyNotes: hasAnyNotes
            ? {
                migratedFromVersion: versionNum,
                migratedAt: new Date(nowMs).toISOString(),
                backupKey,
                roomNotes: mergedLegacyRoomNotes,
                provisionalHypotheses: mergedLegacyHyps,
              }
            : null,
        };
      } catch {
        return fresh;
      }
    }
  } catch {
    return fresh;
  }

  return fresh;
}
