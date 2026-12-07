import React from 'react';
import {
  PEDAGOGICAL_AXES,
  TEACHER_OPTIONAL_THINKING_GUIDE,
} from '../data/riemannCaseData';
import { ModalWindow } from './ModalWindow';

interface TeacherSummaryModalProps {
  onClose: () => void;
}

export const TeacherSummaryModal: React.FC<TeacherSummaryModalProps> = ({
  onClose,
}) => {
  return (
    <ModalWindow
      title="Guía docente y ejes pedagógicos"
      eyebrow="Sesión de 60 minutos · Ejecución local sin APIs"
      size="xl"
      onClose={onClose}
      closeLabel="Cerrar guía"
    >
      <div className="space-y-5 text-xs leading-relaxed text-[#D8E7EC]">
        <section className="border border-[#1E4A56] bg-[#081523] p-4">
          <p className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#F3D37A]">
            ENFOQUE DIDÁCTICO DEL ESCAPE ROOM
          </p>
          <p className="mt-1.5 text-sm text-[#EFF4F6]">
            Esta aventura ficticia parte de una demostración verificada de la hipótesis de Riemann para trabajar pensamiento crítico frente al alarmismo, la manipulación mediática y la responsabilidad humana sobre sistemas técnicos. No dicta conclusiones universales sobre conciencia artificial ni niega los riesgos reales de la IA (fraude, desinformación, abuso de permisos).
          </p>
          <p className="mt-2 text-xs text-[#B8D0D8]">
            En aula, usa el botón <strong>Pausa</strong> de la barra superior para abrir breves debates tras los giros narrativos (borrador previo al voto en Billar y contrato anterior a la alarma en Cocina).
          </p>
        </section>

        <section className="space-y-2.5">
          <p className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#E2B95B]">
            LOS CINCO EJES PEDAGÓGICOS Y SU CONEXIÓN CON LOS ACERTIJOS
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {PEDAGOGICAL_AXES.map((axis) => (
              <article
                key={axis.id}
                className="border border-[#1E4A56] bg-[#0B1E2D] p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#F8E7B9]">{axis.title}</h3>
                  <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#7CE4B9]">
                    {axis.linkedPuzzles.map((p) => p.toUpperCase()).join(' · ')}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-[#E4EEF1]">{axis.coreIdea}</p>
                <p className="mt-1.5 border-t border-[#1D4652] pt-1.5 text-[11px] text-[#A8C6CF]">
                  Debate en clase: {axis.classroomFocus}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="border border-[#245562] bg-[#081523] p-4">
          <p className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#E2B95B]">
            REFERENCIA OPCIONAL DE REFLEXIÓN (NO OBLIGATORIA PARA JUGAR)
          </p>
          <p className="mt-1 text-xs text-[#B8D0D8]">
            Si deseas vincular la puesta en común posterior con tipos de pensamiento, puedes usar esta correspondencia orientativa sin convertirla en puntuación ni requisito de victoria:
          </p>
          <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
            {TEACHER_OPTIONAL_THINKING_GUIDE.map((item) => (
              <div
                key={item.name}
                className="border border-[#1A3D48] bg-[#0E2233] px-3 py-2"
              >
                <span className="font-semibold text-[#F3D37A]">{item.name}:</span>{' '}
                <span className="text-[#D8E7EC]">{item.link}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </ModalWindow>
  );
};
