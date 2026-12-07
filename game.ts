export type GameView = 'INTRO' | 'ROOM';

export type RoomId =
  | 'biblioteca'
  | 'estudio'
  | 'galeria'
  | 'comedor'
  | 'billar'
  | 'salon'
  | 'cocina'
  | 'nucleo';

export type PuzzleId =
  | 'p1'
  | 'p2'
  | 'p3'
  | 'p4'
  | 'p5'
  | 'p6'
  | 'p7'
  | 'p8'
  | 'p9'
  | 'p10'
  | 'p11'
  | 'p12';

export type SpecialistId =
  | 'clara'
  | 'mauro'
  | 'elias'
  | 'simon'
  | 'nora'
  | 'esteban';

export type PedagogicalAxisId =
  | 'documanidad'
  | 'nexus'
  | 'profecia'
  | 'zizek'
  | 'pinker';

export type DeceptionCategory = 'sesgo' | 'falacia';

export interface PedagogicalAxis {
  id: PedagogicalAxisId;
  title: string;
  coreIdea: string;
  classroomFocus: string;
  linkedPuzzles: PuzzleId[];
}

export interface SpecialistDialogueLine {
  id: string;
  question: string;
  response: string;
  requiresPuzzleId?: PuzzleId;
}

export interface SpecialistProfile {
  id: SpecialistId;
  name: string;
  role: string;
  portrait: string;
  roomIds: RoomId[];
  initialStance: string;
  openingLine: string;
  updatedOpeningByPuzzle?: Partial<Record<PuzzleId, string>>;
  dialogueOptions: SpecialistDialogueLine[];
}

export interface RoomDocument {
  id: string;
  roomId: RoomId;
  title: string;
  sourceLabel: string;
  timestamp: string;
  summary: string;
  fullText: string;
  hotspotPosition: { x: number; y: number };
  requiresPuzzleId?: PuzzleId;
}

export interface ProofItem {
  id: string;
  puzzleId: PuzzleId;
  roomId: RoomId;
  title: string;
  sourceLabel: string;
  timestamp: string;
  brief: string;
  fullRecord: string;
  independentChannel: 'original' | 'prensa' | 'tecnico' | 'financiero';
}

export interface UnmaskedDeceptionCard {
  id: string;
  puzzleId: PuzzleId;
  roomId: RoomId;
  axisId: PedagogicalAxisId;
  category: DeceptionCategory;
  name: string;
  deceptiveFragment: string;
  refutingProofSummary: string;
  takeaway: string;
}

export interface PuzzleMeta {
  id: PuzzleId;
  roomId: RoomId;
  title: string;
  objectLabel: string;
  shortTask: string;
  hotspotPosition: { x: number; y: number };
  axisId: PedagogicalAxisId;
  hints: [string, string, string];
  proofId: string;
  sceneEffectSummary: string;
  deceptionCard: UnmaskedDeceptionCard;
}

export interface RoomSceneState {
  lockedVisualLabel: string;
  solvedVisualLabel: string;
  ambientClass: string;
  solvedAmbientClass: string;
}

export interface RoomDefinition {
  id: RoomId;
  code: string;
  name: string;
  wing: string;
  sceneImage: string;
  sceneToneClass: string;
  specialistId: SpecialistId;
  specialistPosition: { x: number; y: number };
  requiredPuzzlesToUnlock: PuzzleId[];
  unlockHint: string;
  puzzleIds: PuzzleId[];
  documents: RoomDocument[];
  instructionBeforeSolve: string;
  instructionAfterSolve: string;
  sceneState: RoomSceneState;
}

export interface ClockState {
  totalMs: number;
  remainingMs: number;
  runningSinceMs: number | null;
  paused: boolean;
  expired: boolean;
  reviewMode: boolean;
  notifiedMilestones: number[];
}

export interface LegacyNotesArchive {
  migratedFromVersion: number;
  migratedAt: string;
  backupKey: string;
  roomNotes: Record<string, string>;
  provisionalHypotheses: Record<string, string>;
}

export interface P12CircuitState {
  exitRepaired: boolean;
  broadcastSent: boolean;
  exitProofIds: string[];
  broadcastProofIds: string[];
  broadcastFramingId: string | null;
}

export interface GameProgressState {
  version: 4;
  view: GameView;
  currentRoomId: RoomId;
  visitedRoomIds: RoomId[];
  inspectedDocumentIds: string[];
  solvedPuzzleIds: PuzzleId[];
  recoveredProofIds: string[];
  unmaskedCardIds: string[];
  revealedHintLevelByPuzzle: Partial<Record<PuzzleId, number>>;
  talkedLineIds: string[];
  p12: P12CircuitState;
  victory: {
    achievedOnTime: boolean;
    completedInReview: boolean;
    completedAtMs: number | null;
    remainingMsAtCompletion: number | null;
  };
  clock: ClockState;
  roomNotes: Partial<Record<RoomId, string>>;
  legacyNotes: LegacyNotesArchive | null;
  soundEnabled: boolean;
}

export type ActiveOverlay =
  | { type: 'NONE' }
  | { type: 'DOCUMENT'; documentId: string }
  | { type: 'PUZZLE'; puzzleId: PuzzleId }
  | { type: 'SPECIALIST'; specialistId: SpecialistId }
  | { type: 'MAP' }
  | { type: 'ARCHIVE'; initialTab?: 'PROOFS' | 'NOTES' | 'LEGACY' }
  | { type: 'UNMASKED'; highlightCardId?: string }
  | { type: 'HELP' }
  | { type: 'TEACHER' }
  | { type: 'TIMEOUT' }
  | { type: 'VICTORY' }
  | { type: 'RESET_CONFIRM' };
