import React, { useEffect, useId, useRef } from 'react';

interface ModalWindowProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  size?: 'md' | 'lg' | 'xl';
  maxWidthClass?: string;
  closeLabel?: string;
  onClose: () => void;
  children: React.ReactNode;
  footerExtra?: React.ReactNode;
}

const SIZE_WIDTH_MAP: Record<'md' | 'lg' | 'xl', string> = {
  md: 'max-w-2xl',
  lg: 'max-w-3xl',
  xl: 'max-w-5xl',
};

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const ModalWindow: React.FC<ModalWindowProps> = ({
  title,
  subtitle,
  eyebrow,
  size,
  maxWidthClass,
  closeLabel = 'Volver a la habitación',
  onClose,
  children,
  footerExtra,
}) => {
  const effectiveSubtitle = eyebrow ?? subtitle;
  const effectiveMaxWidth = maxWidthClass ?? (size ? SIZE_WIDTH_MAP[size] : 'max-w-2xl');
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;

    const dialogEl = dialogRef.current;
    if (dialogEl) {
      const focusables = dialogEl.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
      if (focusables.length > 0) {
        focusables[0].focus();
      } else {
        dialogEl.focus();
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        onCloseRef.current();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null || dialogRef.current?.contains(el));

        if (focusables.length === 0) {
          event.preventDefault();
          dialogRef.current.focus();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (event.shiftKey) {
          if (!active || active === first || !dialogRef.current.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else {
          if (!active || active === last || !dialogRef.current.contains(active)) {
            event.preventDefault();
            first.focus();
          }
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown, true);
    return () => {
      document.removeEventListener('keydown', handleKeyDown, true);
      const prev = previousFocusRef.current;
      if (prev && typeof prev.focus === 'function' && document.contains(prev)) {
        prev.focus();
      }
    };
  }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#040B14]/82 p-3 sm:p-5 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className={`pixel-frame-gold flex max-h-[88vh] w-full ${effectiveMaxWidth} flex-col bg-[#0C1D2E] text-[#F2EFE9] focus:outline-none`}
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-start justify-between gap-4 border-b border-[#1E4A56] px-5 py-4 sm:px-6">
          <div className="min-w-0">
            {effectiveSubtitle && (
              <p className="font-[family-name:var(--font-mono)] text-xs text-[#E2B95B]">
                {effectiveSubtitle}
              </p>
            )}
            <h2
              id={titleId}
              className="mt-0.5 font-[family-name:var(--font-display)] text-xl font-bold text-[#F3D37A] sm:text-2xl"
            >
              {title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#2A6270] bg-[#102935] text-base font-bold text-[#E4EEF1] transition-colors hover:border-[#E2B95B] hover:text-[#F3D37A] focus-visible:outline-2 focus-visible:outline-[#E2B95B]"
          >
            ×
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-5 py-4 sm:px-6 sm:py-5">{children}</div>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1E4A56] bg-[#0A1826] px-5 py-3 sm:px-6">
          <div className="flex flex-wrap items-center gap-2">{footerExtra}</div>
          <button
            type="button"
            onClick={onClose}
            className="border border-[#2A6270] bg-[#102935] px-4 py-2 text-xs font-semibold text-[#E4EEF1] transition-colors hover:border-[#E2B95B] hover:text-[#F3D37A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#E2B95B]"
          >
            {closeLabel}
          </button>
        </footer>
      </div>
    </div>
  );
};
