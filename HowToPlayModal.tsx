import React from 'react';
import { ModalWindow } from './ModalWindow';

interface HowToPlayModalProps {
  onClose: () => void;
}

export const HowToPlayModal: React.FC<HowToPlayModalProps> = ({ onClose }) => {
  return (
    <ModalWindow
      title="Cómo jugar"
      eyebrow="Guía breve · Escape educativo local"
      size="md"
      onClose={onClose}
      closeLabel="Entendido"
    >
      <div className="space-y-4 text-xs leading-relaxed text-[#D8E7EC] sm:text-sm">
        <div className="border border-[#1E4A56] bg-[#081523] p-3.5">
          <p className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#F3D37A]">
            1. TU MISIÓN ANTES DE 00:00
          </p>
          <p className="mt-1">
            Debes lograr dos objetivos a la vez en la Sala del núcleo: reparar el{' '}
            <strong className="text-[#F8E7B9]">Circuito de Salida</strong> y emitir el{' '}
            <strong className="text-[#F8E7B9]">paquete de pruebas verificables</strong> (simulación local). Salir sin pruebas o emitir sin abrir la puerta no basta para ganar.
          </p>
        </div>

        <div className="border border-[#1E4A56] bg-[#081523] p-3.5">
          <p className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#F3D37A]">
            2. MECANISMOS, PISTAS Y ESPECIALISTAS
          </p>
          <p className="mt-1">
            Explora los objetos de cada sala, prueba los simuladores y conversa con los seis especialistas retenidos. Si te bloqueas, cada mecanismo ofrece{' '}
            <strong className="text-[#7CE4B9]">3 niveles de pistas graduales</strong> sin descontar tiempo ni limitar intentos.
          </p>
        </div>

        <div className="border border-[#1E4A56] bg-[#081523] p-3.5">
          <p className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#F3D37A]">
            3. RELOJ DE 60:00 Y MODO REVISIÓN
          </p>
          <p className="mt-1">
            El reloj corre mientras investigas y se conserva al recargar la página. Puedes pulsar{' '}
            <strong className="text-[#F8E7B9]">Pausa</strong> en clase cuando necesites debatir. Si el reloj llega a 00:00 podrás continuar en{' '}
            <strong className="text-[#F8E7B9]">Modo revisión</strong> conservando tu avance.
          </p>
        </div>

        <p className="text-xs text-[#9BBAC3]">
          Atajos: pulsa <kbd className="border border-[#2A6270] px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[#F3D37A]">Esc</kbd> para cerrar cualquier ventana y usa{' '}
          <kbd className="border border-[#2A6270] px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[#F3D37A]">Tab</kbd> para navegar con teclado.
        </p>
      </div>
    </ModalWindow>
  );
};
