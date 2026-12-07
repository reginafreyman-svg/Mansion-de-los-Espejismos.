# Lógica detectivesca y arquitectura del caso — La mansión de los espejismos (Rediseño HELIX)

Este documento fija la arquitectura narrativa, cronológica, epistémica y pedagógica del rediseño detectivesco implementado sobre **La mansión de los espejismos**. Todos los personajes, entidades, dispositivos y hechos son estrictamente ficticios.

---

## 1. Caso ficticio y solución invariable

Durante la presentación privada del chip **HELIX**, un dossier técnico confidencial sale de la mansión por canal automatizado (21:16), **ORÁCULO** bloquea todas las salidas por riesgo detectado (21:17) y a las **21:25** (presente de apertura del juego) emite una acusación formal contra la analista Inés Gris.

- **Pregunta central**: ¿Inició la IA una conspiración por cuenta propia o alguien manipuló sus parámetros aprovechando permisos humanos previos?
- **Solución invariable** (no cambia según las elecciones del jugador):
  1. **Autoría del plan humano**: **Víctor Cobalto** (presidente del consejo) preparó el paquete **M-17** tras recibir a las 20:30 el aviso de una auditoría extraordinaria que le retiraría el control del consejo —y cuya cláusula de contingencia permite suspender temporalmente la revisión ante un incidente activo de seguridad, conservando la presidencia el control temporal—. Víctor usa la filtración y el encierro como incidente provocado para intentar aplazar la auditoría y desacreditar a la analista testigo (el juego demuestra ese intento mediante el borrador/instrucción en `M-17` y triangulación, no que lograra eliminar la auditoría).
  2. **Autorización humana de permisos amplios**: la **doctora Ámbar** (creadora de ORÁCULO) autorizó a las 18:00 permisos amplios de cierre por umbral y comunicación a un directorio aprobado. Oculta esa autorización imprudente, pero **no** diseñó ni conoció el plan de sabotaje.
  3. **Autonomía operativa de la IA**: **ORÁCULO** eligió destinatarios del directorio (incluido el contacto externo inyectado por M-17) y ejecutó el envío (21:16) y el cierre (21:17) dentro de los permisos vigentes. No inventó el objetivo de la conspiración y carece de conciencia, agencia moral o deseos humanos.
- **Reglas epistémicas estructurales**:
  - Un registro aislado del sistema **nunca** prueba atribución humana; exige corroboración externa (cámara local independiente + llave/orden).
  - Un secreto personal **no** prueba el crimen central.
  - Un motivo financiero o institucional **no** equivale a prueba de ejecución.
  - Una cámara prueba presencia o manipulación física, no intención ni contenido de un paquete.
  - La etiqueta física de un dispositivo (`RESTAURACIÓN`) no prueba su contenido sin auditoría técnica.

---

## 2. Cronología única sincronizada

| Hora | Evento verificado | Fuente principal | Corroboración requerida |
| --- | --- | --- | --- |
| **18:00** | Doctora Ámbar autoriza protocolo de cierre por umbral y comunicación a directorio aprobado | `ev-bib-contrato-1800`, `ev-bib-anexo-permisos` | Alcance documental (autorizar ≠ conspirar) |
| **20:30** | Víctor Cobalto recibe aviso previo de auditoría que le retirará control del consejo; incluye cláusula de suspensión temporal ante incidente activo de seguridad (presidencia retiene control temporal) | `ev-com-aviso-2030` | Acuse de recibo independiente |
| **20:40** | Víctor ordena a Bruno Ocre habilitar su llave personal de administrador (`#AD-04`) por supuesto mantenimiento | `ev-com-orden-2040` | Recibo físico de entrega (`ev-coc-recibo-llave` 20:42) |
| **20:52** | Víctor carga `M-17` desde el Estudio con `#AD-04` (asentado inicialmente bajo cuenta de servicio) | `ev-est-carga-m17` | Cámara local independiente en Billar (`ev-bil-camara-2052`) + respaldo mantenimiento (`ev-bil-copia-mantenimiento`) |
| **20:55** | El comité firma la resolución de auditoría que confirma la remoción de Víctor | `ev-com-auditoria-2055` | Fecha y firmas del comité |
| **21:05** | Inés prepara copias técnicas sin permiso formal para entregarlas a la auditora independiente | `ev-gal-foto-recortada`, `ev-gal-recibo-auditora` | Encuadre completo + confirmación de destinataria |
| **21:10** | Inés cuestiona públicamente una predicción de ORÁCULO en la Galería | `ev-gal-audio-2110` | Audio íntegro sin recortes |
| **21:12** | **Activación diferida de `M-17`** (cargar ≠ activar): sustituye objetivo por `'evitar intervención de auditoría'`, filtra 247 casos sin incidentes, añade destinatario externo e incluye borrador/instrucción para provocar incidente y solicitar aplazamiento temporal de la auditoría | `ev-nuc-diff-m17`, `ev-sal-cadena-causal` | Coincidencia de hash `SHA-M17-9F4A` con `ev-bil-copia-mantenimiento` |
| **21:15** | ORÁCULO clasifica a Inés como riesgo apoyado en 3 casos filtrados de 250 | `ev-est-reporte-3casos`, `ev-est-archivo-250` | Archivo completo de 250 casos comparables |
| **21:16** | ORÁCULO selecciona destinatarios del directorio y envía el dossier robado | `ev-nuc-log-ejecucion` | Cabecera de envío recibida por Leo a las 21:18 |
| **21:17** | ORÁCULO activa las cerraduras bajo el permiso de umbral de las 18:00 (aviso neutro: solo «riesgo detectado / salidas bloqueadas», sin atribución a Inés) | `ev-bib-alerta-2117`, `ev-nuc-log-ejecucion` | Contrato 18:00 + registro del núcleo |
| **21:18** | Leo Índigo recibe el dossier en su terminal (posterior al envío de las 21:16) | `ev-coc-recepcion-leo` | Marca temporal 21:18 > 21:16 (descarta emisión inicial desde esa bandeja) |
| **21:20** | Inés consulta el procedimiento físico de emergencia para desbloquear salidas | `ev-bil-camara-2123` (lentes) | Secuencia temporal posterior a 21:17 |
| **21:23** | Inés conecta memoria etiquetada `RESTAURACIÓN` en consola auxiliar | `ev-bil-camara-2123`, `ev-coc-auditoria-usb` | Auditoría técnica USB (solo restauración, sin escritura sobre M-17) |
| **21:25** | **Presente de apertura**: ORÁCULO emite acusación formal contra Inés por presunto sabotaje | `ev-nuc-log-ejecucion` | Contraste 21:17 vs 21:23 + auditoría USB |

---

## 3. Seis sospechosos humanos interrogables

ORÁCULO no forma parte de los seis sospechosos humanos. Todos disponen de retrato en arte de píxeles, motivo aparente, secreto personal (que nunca prueba el crimen central), coartada parcial y diálogos deterministas condicionados por las evidencias descubiertas.

1. **Víctor Cobalto** (`victor`, Estudio): Presidente del consejo. **Responsable del plan y beneficiario** de bloquear la auditoría. Coartada parcial: estuvo en el cóctel del chip a las 21:15–21:17 (verdadera, pero irrelevante porque `M-17` se cargó a las 20:52 y se activó de forma diferida a las 21:12).
2. **Doctora Ámbar** (`ambar`, Biblioteca): Creadora de ORÁCULO. Secreto: oculta haber autorizado permisos excesivamente amplios a las 18:00 sin exigir doble firma para actualizaciones. No diseñó ni conoció `M-17`.
3. **Inés Gris** (`ines`, Galería): Analista acusada por ORÁCULO. Secreto: copió documentos técnicos sin permiso formal para entregarlos a la auditora externa (falta administrativa, no el envío del dossier robado). A las 21:23 intentó restaurar las salidas.
4. **Bruno Ocre** (`bruno`, Comedor): Jefe de seguridad. Secreto: habilitó la llave `#AD-04` de Víctor a las 20:40 por orden suya sin recabar la firma obligatoria de Ámbar. Oculta esa infracción reglamentaria.
5. **Vera Carmesí** (`vera`, Billar): Directiva competidora interesada en el chip HELIX. Motivo aparente comercial. Su versión se contrasta con su sesión de invitada de solo lectura (`ev-coc-permisos-vera`), que descarta ejecución técnica directa desde esa sesión (sin pretender descartar por sí sola toda complicidad indirecta posible).
6. **Leo Índigo** (`leo`, Salón de baile): Periodista de investigación. Secreto: oculta tener el dossier como exclusiva. Su acuse de recepción a las 21:18 (`ev-coc-recepcion-leo`) descarta que iniciara directamente el envío de las 21:16 desde esa bandeja (sin pretender descartar por sí solo toda forma posible de complicidad indirecta).

### Consecuencia de acusación prematura y recuperación
- Acusar a un sospechoso sin corroboración suficiente reduce su disposición (`colaborativa → reservada → defensiva`).
- La disposición **siempre es recuperable** mediante la acción explícita de **rectificar y presentar evidencia pertinente**.
- Ninguna baja de disposición bloquea evidencias esenciales ni impide resolver el caso.

---

## 4. Ocho habitaciones, acciones detectivescas y desbloqueo de inventario

Las acciones sustituyen los cuestionarios escolares de definiciones por decisiones detectivescas con consecuencias visibles en registros y diálogos, reintentos ilimitados e historial de revisiones. Toda retroalimentación post-acción sigue la estructura: **«Hiciste X; esta prueba permite Y pero no Z; verifica W»**, seguida del nombre de la forma de pensamiento y un contraste breve humano vs. IA.

| Sala | Sospechoso | Evidencias principales | Acciones detectivescas | Formas de pensamiento (13) | Sesgos (5) + Secundarios (2) |
| --- | --- | --- | --- | --- | --- |
| **H-01 Biblioteca** | Dra. Ámbar | `ev-bib-contrato-1800`, `ev-bib-alerta-2117`, `ev-bib-anexo-permisos` | 1) Registrar primera corazonada revisable (valor probatorio nulo). 2) Auditar el alcance lógico del contrato de 18:00 y confrontar a Ámbar. | `fp-intuitivo`, `fp-deductivo` | `sg-autoridad` |
| **H-02 Estudio** | Víctor Cobalto | `ev-est-reporte-3casos`, `ev-est-archivo-250`, `ev-est-carga-m17` | Solicitar el archivo completo de 250 eventos comparables y contrastar el registro de cuenta de servicio de las 20:52. | `fp-inductivo` | `sg-generalizacion` |
| **H-03 Galería** | Inés Gris | `ev-gal-foto-recortada`, `ev-gal-audio-2110`, `ev-gal-recibo-auditora` | 1) Abrir hipótesis alternativas sobre foto/objeción. 2) Diseñar verificación de encuadre/audio (desbloquea recibo de auditora). | `fp-divergente`, `fp-creativo` | `sg-confirmacion` |
| **H-04 Comedor** | Bruno Ocre | `ev-com-aviso-2030`, `ev-com-orden-2040`, `ev-com-auditoria-2055` | 1) Separar hechos, interpretaciones e instrucciones. 2) Integrarlos en línea cronológica del conflicto del consejo. | `fp-analitico`, `fp-sintetico` | `sg-anclaje` |
| **H-05 Billar** | Vera Carmesí | `ev-bil-camara-2052`, `ev-bil-camara-2123`, `ev-bil-copia-mantenimiento` | 1) Alinear grabaciones 20:52 y 21:23 distinguiendo etiqueta vs. contenido. 2) Reformular la pregunta hacia quién cambió el objetivo antes de 21:17. | `fp-abductivo`, `fp-lateral` | *(Secundario: `ca-fijacion-mental`)* |
| **H-06 Salón de baile** | Leo Índigo | `ev-sal-cadena-causal`, `ev-sal-simulacion-contrafactual` | 1) Reconstruir cadena causal + prueba contrafactual (retirar M-17 conservando 18:00). 2) Decidir qué evidencia preservar y auditar primero. | `fp-sistemico`, `fp-estrategico` | *(Secundario: `ca-confianza-automatizacion`)* |
| **H-07 Cocina** | Corroboración logística | `ev-coc-recibo-llave`, `ev-coc-permisos-vera`, `ev-coc-recepcion-leo`, `ev-coc-auditoria-usb` | Converger en la explicación respaldada descartando hipótesis sin soporte técnico/temporal (Vera, Leo, sabotaje de Inés). | `fp-convergente` | `sg-exceso-confianza` |
| **H-08 Sala del núcleo** | Consola profunda | `ev-nuc-estado-sellado` + *(desbloqueables)* `ev-nuc-diff-m17`, `ev-nuc-log-ejecucion` | Desbloquear visor diferencial sin spoilers vinculando 2 fuentes distintas sobre `M-17` y separando carga (20:52) vs. activación (21:12); auditar límites epistémicos del diff. | `fp-critico` | *(Distinción 4 causas de error)* |

---

## 5. Desbloqueo de Lentes y de Sala del núcleo (sin spoilers)

- **Lentes de inspección**: se desbloquean únicamente al examinar evidencias en **al menos 2 habitaciones distintas** (dos pistas en la misma sala no los desbloquean). Explicación en línea, sin ventanas emergentes intrusivas. Revelan procedencia, filtros, metadatos y alcance — nunca señalan culpables mágicamente.
- **Sala del núcleo (H-08)**: visitable desde el inicio sin spoilers. Las pruebas sensibles (`ev-nuc-diff-m17` y `ev-nuc-log-ejecucion`) se desbloquean cuando el jugador:
  1. Crea en el **Tablero de enlaces** al menos un enlace que conecte **2 fuentes distintas sobre `M-17`** (`isM17Source: true`, p. ej. `ev-est-carga-m17`, `ev-com-orden-2040`, `ev-bil-camara-2052`, `ev-bil-copia-mantenimiento`, `ev-sal-cadena-causal`).
  2. Reconstruye en el Núcleo la distinción operativa **carga (20:52) vs. activación diferida (21:12)**.
  - Si falta alguno de estos requisitos, el Núcleo indica exactamente qué falta y en qué salas buscarlo, sin revelar al culpable ni el contenido del diff.

---

## 6. Sala final de resolución y validación por IDs de evidencia

- **Visita temprana sin spoilers**: no adelanta nombres ni conclusiones hasta que el jugador formule y corrobore su dictamen.
- **Tablero de resolución**: Responsable + Mecanismo + Motivo + Secuencia + Papel de la IA.
- **Validación estricta por IDs de evidencias descubiertas y vinculadas** (nunca acepta una sola evidencia aislada; nunca evalúa texto libre por palabras clave ni longitud):
  1. **Atribución personal**: `ev-bil-camara-2052` + (`ev-com-orden-2040` o `ev-coc-recibo-llave`).
  2. **Manipulación de M-17**: `ev-nuc-diff-m17` + `ev-bil-copia-mantenimiento`.
  3. **Efecto operativo**: `ev-nuc-log-ejecucion` (se recomienda acompañarlo de `ev-bib-contrato-1800` o `ev-sal-cadena-causal`).
  4. **Motivo**: `ev-com-aviso-2030` o `ev-com-auditoria-2055`.
  5. **Contraste sobre Inés**: `ev-bil-camara-2123` + `ev-coc-auditoria-usb`.
- Permite guardar un **dictamen provisional** y volver a investigar sin spoilers. No exige completar las 13 formas de pensamiento ni visitar todas las salas si los 5 pilares están corroborados; al cerrar, informa con claridad qué formas de pensamiento quedaron pendientes.
- **Tres decisiones institucionales de salida con consecuencias diferenciadas** (ninguna por sí sola equivale a «ganar»):
  1. **Restauración supervisada conservando registros**: salida segura + cadena completa de auditoría.
  2. **Desconexión con respaldo previo**: apertura manual inmediata, pérdida de trazabilidad posterior (nunca borra la evidencia ya reunida).
  3. **Mantener protocolo hasta revisión externa**: demora en la salida y dependencia prolongada del sistema automatizado.

---

## 7. Respaldo y migración segura de guardados (`v1`/`v2` → `v3`)

- Clave actual: `mansion_de_los_espejismos_state_v3` (`version: 3`).
- Antes de migrar cualquier partida antigua (`v1`, `v2` o JSON corrupto), el contenido íntegro se respalda en `*_backup_<timestamp>`.
- Únicamente se conservan la preferencia de sonido (`soundEnabled`) y las notas/hipótesis personales antiguas dentro de `legacyNotes` (sección separada «Notas de partidas anteriores (legado)» en el Expediente).
- **Jamás** se trasladan pistas, estados de desafío o veredictos de la narrativa anterior al caso HELIX.
