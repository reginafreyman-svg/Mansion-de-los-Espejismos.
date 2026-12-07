import React from 'react';
import { INTRO_FACADE_IMAGE, INTRO_HOOK_COPY } from '../data/riemannCaseData';
import { formatClockMs } from '../utils/gameEngine';
import { PixelHelpIcon, PixelMansionCrest } from './PixelIcons';

interface IntroScreenProps {
  hasProgress: boolean;
  solvedCount: number;
  totalPuzzles: number;
  remainingMs: number;
  isReviewMode: boolean;
  isWonOnTime: boolean;
  onStart: () => void;
  onRequestReset: () => void;
  onOpenHelp: () => void;
  onOpenTeacherSummary: () => void;
}

export const IntroScreen: React.FC<IntroScreenProps> = ({
  hasProgress,
  solvedCount,
  totalPuzzles,
  remainingMs,
  isReviewMode,
  isWonOnTime,
  onStart,
  onRequestReset,
  onOpenHelp,
  onOpenTeacherSummary,
}) => {
  return (
    <div className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#07111E] text-[#F2EFE9]">
      {/* Fachada pixel-art conservada */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={INTRO_FACADE_IMAGE}
          alt="Fachada nocturna de La mansión de los espejismos"
          className="pixel-art h-full w-full object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07111E] via-[#07111E]/72 to-[#07111E]/55" />
      </div>

      {/* Barra superior minimalista */}
      <header className="relative z-10 mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4 px-5 py-4">
        <div className="flex items-center gap-2.5 text-[#F3D37A]">
          <PixelMansionCrest className="h-5 w-5" />
          <span className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-wider uppercase">
            Congreso · Ficción educativa local
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenHelp}
            className="inline-flex items-center gap-1.5 border border-[#2A6270] bg-[#0B1C2C]/90 px-3 py-1.5 text-xs font-semibold text-[#D8E7EC] transition-colors hover:border-[#E2B95B] hover:text-[#F3D37A]"
          >
            <PixelHelpIcon className="h-3.5 w-3.5" />
            <span>Cómo jugar</span>
          </button>
          <button
            type="button"
            onClick={onOpenTeacherSummary}
            className="border border-[#2A6270] bg-[#0B1C2C]/90 px-3 py-1.5 text-xs font-semibold text-[#D8E7EC] transition-colors hover:border-[#E2B95B] hover:text-[#F3D37A]"
          >
            Guía docente
          </button>
        </div>
      </header>

      {/* Bloque central despejado */}
      <main className="relative z-10 mx-auto flex w-full max-w-[820px] flex-1 flex-col items-center justify-center px-5 py-8 text-center">
        <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.2em] text-[#E2B95B] uppercase">
          60 minutos antes de la emisión falsificada
        </p>

        <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-[#F6E2A8] sm:text-6xl">
          La mansión de los espejismos
        </h1>

        <p className="mt-5 max-w-[640px] border border-[#245562] bg-[#0A1826]/90 px-6 py-4 text-base leading-relaxed text-[#EFF4F6] sm:text-lg">
          {INTRO_HOOK_COPY}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onStart}
            className="pixel-frame-gold min-h-[48px] bg-[#C9A24D] px-7 py-3 font-[family-name:var(--font-display)] text-lg font-bold text-[#081321] transition-colors hover:bg-[#E2B95B] focus-visible:outline-2 focus-visible:outline-[#F8E7B9]"
          >
            {hasProgress ? 'Continuar en la mansión' : 'Entrar a la mansión'}
          </button>

          {hasProgress && (
            <button
              type="button"
              onClick={onRequestReset}
              className="min-h-[48px] border border-[#2A6270] bg-[#0C1D2E]/95 px-5 py-3 text-xs font-semibold text-[#C8DCE3] transition-colors hover:border-[#E2B95B] hover:text-[#F3D37A]"
            >
              Reiniciar partida
            </button>
          )}
        </div>

        {hasProgress && (
          <p className="mt-4 font-[family-name:var(--font-mono)] text-xs text-[#9CC0CA]">
            Partida guardada: {solvedCount}/{totalPuzzles} mecanismos resueltos ·{' '}
            {isWonOnTime
              ? `Misión cumplida (${formatClockMs(remainingMs)} restantes)`
              : isReviewMode
                ? 'Modo revisión activo'
                : `Tiempo restante: ${formatClockMs(remainingMs)}`}
          </p>
        )}
      </main>

      {/* Pie discreto */}
      <footer className="relative z-10 mx-auto flex w-full max-w-[1280px] items-center justify-between px-5 py-3 text-[11px] text-[#8AAAB4]">
        <span>El reloj de 60:00 no corre en portada; arranca al entrar.</span>
        <span>Ejecución local sin conexión · Guardado automático</span>
      </footer>
    </div>
  );
};
