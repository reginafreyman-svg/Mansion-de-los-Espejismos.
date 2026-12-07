import React from 'react';
import type { ActiveOverlay } from '../types/game';
import { formatClockMs } from '../utils/gameEngine';
import {
  PixelDossierIcon,
  PixelEyeIcon,
  PixelHelpIcon,
  PixelMapIcon,
  PixelMansionCrest,
} from './PixelIcons';

interface TopBarProps {
  activeOverlay: ActiveOverlay;
  remainingMs: number;
  paused: boolean;
  expired: boolean;
  reviewMode: boolean;
  wonOnTime: boolean;
  recoveredProofsCount: number;
  unmaskedCardsCount: number;
  totalCardsCount: number;
  onGoIntro: () => void;
  onTogglePause: () => void;
  onOpenMap: () => void;
  onOpenArchive: () => void;
  onOpenUnmasked: () => void;
  onOpenHelp: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeOverlay,
  remainingMs,
  paused,
  expired,
  reviewMode,
  wonOnTime,
  recoveredProofsCount,
  unmaskedCardsCount,
  totalCardsCount,
  onGoIntro,
  onTogglePause,
  onOpenMap,
  onOpenArchive,
  onOpenUnmasked,
  onOpenHelp,
}) => {
  const isCritical = !wonOnTime && !reviewMode && remainingMs <= 5 * 60 * 1000;
  const isWarning =
    !wonOnTime && !reviewMode && !isCritical && remainingMs <= 15 * 60 * 1000;

  const clockTone = wonOnTime
    ? 'border-[#54BA92] bg-[#0D2E2A] text-[#9BF0CE]'
    : reviewMode || expired
      ? 'border-[#A64F58] bg-[#261116] text-[#F9C6CB]'
      : paused
        ? 'border-[#C9A24D] bg-[#211B0F] text-[#F8E7B9]'
        : isCritical
          ? 'border-[#D9535F] bg-[#2D1015] text-[#FFD0D4]'
          : isWarning
            ? 'border-[#E2B95B] bg-[#241B0E] text-[#F8E2A8]'
            : 'border-[#255A67] bg-[#0B1E2D] text-[#F3D37A]';

  const navBtnClass = (active: boolean) =>
    `inline-flex h-9 items-center gap-1.5 border px-2.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#E2B95B] ${
      active
        ? 'border-[#E2B95B] bg-[#1A3E4A] text-[#F8E7B9]'
        : 'border-[#245562] bg-[#0D2130] text-[#D7E6EC] hover:border-[#E2B95B] hover:text-[#F3D37A]'
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-[#1D4854] bg-[#081523]/95 backdrop-blur-xs">
      <div className="mx-auto flex h-[54px] max-w-[1360px] items-center justify-between gap-3 px-3 sm:px-5">
        {/* Zona izquierda: identidad */}
        <button
          type="button"
          onClick={onGoIntro}
          className="flex min-w-0 items-center gap-2 text-left text-[#F3D37A] hover:text-[#F8E7B9] focus-visible:outline-2 focus-visible:outline-[#E2B95B]"
        >
          <PixelMansionCrest className="h-5 w-5 shrink-0" />
          <span className="truncate font-[family-name:var(--font-display)] text-base font-bold sm:text-lg">
            La mansión de los espejismos
          </span>
        </button>

        {/* Zona central: reloj real de 60:00 + Pausa explícita */}
        <div className="flex shrink-0 items-center gap-2">
          <div
            aria-label="Reloj de emisión"
            className={`flex h-9 items-center gap-2 border px-3 font-[family-name:var(--font-mono)] text-xs font-semibold tabular-nums ${clockTone}`}
          >
            <span>
              {wonOnTime
                ? `LOGRADO · ${formatClockMs(remainingMs)}`
                : reviewMode
                  ? '00:00 · MODO REVISIÓN'
                  : expired
                    ? '00:00 · EMISIÓN ACTIVA'
                    : paused
                      ? `${formatClockMs(remainingMs)} · PAUSA`
                      : `EMISIÓN ${formatClockMs(remainingMs)}`}
            </span>
          </div>

          {!wonOnTime && !expired && !reviewMode && (
            <button
              type="button"
              onClick={onTogglePause}
              className="h-9 border border-[#2A6270] bg-[#102935] px-2.5 text-xs font-semibold text-[#E4EEF1] transition-colors hover:border-[#E2B95B] hover:text-[#F3D37A] whitespace-nowrap shrink-0"
            >
              {paused ? 'Reanudar' : 'Pausa'}
            </button>
          )}
        </div>

        {/* Zona derecha: herramientas globales */}
        <nav aria-label="Herramientas globales" className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onOpenMap}
            className={navBtnClass(activeOverlay.type === 'MAP')}
          >
            <PixelMapIcon className="h-3.5 w-3.5" />
            <span>Mapa</span>
          </button>

          <button
            type="button"
            onClick={onOpenArchive}
            className={navBtnClass(activeOverlay.type === 'ARCHIVE')}
          >
            <PixelDossierIcon className="h-3.5 w-3.5" />
            <span>Archivo ({recoveredProofsCount})</span>
          </button>

          <button
            type="button"
            onClick={onOpenUnmasked}
            className={navBtnClass(activeOverlay.type === 'UNMASKED')}
          >
            <PixelEyeIcon className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Engaños</span>
            <span>
              ({unmaskedCardsCount}/{totalCardsCount})
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenHelp}
            className={navBtnClass(activeOverlay.type === 'HELP')}
            aria-label="Cómo jugar"
          >
            <PixelHelpIcon className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Ayuda</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
