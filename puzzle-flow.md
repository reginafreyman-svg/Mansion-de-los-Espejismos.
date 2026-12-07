# Flujo de acertijos y arquitectura jugable — «La mansión de los espejismos»

## 1. Premisa ficticia y condición de victoria
- **Premisa**: En este universo ficticio, una IA ha producido una demostración verificada de la hipótesis de Riemann. Ese resultado matemático no demuestra inteligencia general, deseos ni intención de exterminio.
- **Conflicto**: Seis especialistas alojados en la mansión para un congreso rechazan una declaración alarmista redactada por el organizador **Aurelio Voss** (vinculado a un consorcio ficticio de contratos de «protección» y edición). Voss utiliza las reglas manipuladas de **ORÁCULO** para encerrarlos. En **60 minutos**, los medios difundirán una declaración falsificada atribuida a los seis.
- **Misión indivisible**: Escapar de la mansión **Y** transmitir localmente los documentos originales junto con las pruebas verificables del engaño antes de que el reloj llegue a `00:00`.
  - Escapar sin emitir pruebas: **NO gana**.
  - Emitir pruebas sin reparar el circuito de salida: **NO gana**.
  - Coleccionar tarjetas «Engaños desenmascarados» por sí solas: **NO gana**.
  - Completar ambos circuitos tras `00:00` en *Modo revisión*: registra finalización en revisión, **nunca** victoria a tiempo.

## 2. Ejes pedagógicos (exactos, sin citas literales inventadas)
1. **Documanidad**: Las máquinas no desean ni mueren como los humanos; la capacidad técnica no implica ambición de dominar.
2. **Nexus**: Información no equivale a poder; una máquina potente orientada al odio amplifica, viraliza y crea burocracia inapelable.
3. **Profecía**: El deseo humano de controlar el futuro o imponer perfección puede destruirnos; los algoritmos no son verdad.
4. **Žižek**: La ideología es un lente que organiza y distorsiona la realidad mediante relato (no se reduce a mentira consciente).
5. **Pinker** (*"Will We All Go Together When We Go?"*): Cuestionar supuestos encadenados de exterminio total; distinguir riesgos concretos de profecía, incertidumbre y respuesta humana (sin presentarlo como autoridad incuestionable ni negar los riesgos reales de la IA).

## 3. Seis especialistas retenidos (aliados, no sospechosos)
- **Clara Umbral** (Ética y privacidad) — Biblioteca / Sala del núcleo
- **Mauro Documento** (Filósofo de la técnica) — Estudio
- **Elías Nexo** (Historiador de redes) — Galería / Comedor
- **Simón Prisma** (Crítico de ideología) — Billar
- **Nora Vega** (Científica) — Salón de baile
- **Esteban Claro** (Psicólogo crítico de profecías) — Cocina

Cada especialista mantiene 1–2 frases por intervención, discrepa con el resto sobre la prioridad entre salir y desmentir primero, y colabora activamente cuando se aportan pruebas verificadas.

## 4. Grafo acíclico de dependencias (DAG — 8 habitaciones, 12 acertijos)

```
[H-01 Biblioteca] (Abierta al inicio)
   └── P1: Grabadora y guion fragmentado
          ├──► [H-02 Estudio] (Paralelo A)
          │       ├── P2: Simulador del autómata «quiero sobrevivir»
          │       └── P3: Plano de acciones y permisos
          └──► [H-03 Galería] (Paralelo B)
                  └── P4: Pared de 6 titulares (3 agencias)
                         │
            (P2 + P3 + P4 completos)
                         ▼
[H-04 Comedor]
   └── P5: Proyector de reglas de amplificación
          ├──► [H-05 Billar] (Paralelo C)
          │       ├── P6: Visor de filtros «enemigo» y «seguridad»
          │       └── P7: Caja de argumento blindado  ◄── GIRO MEDIO (borrador previo a la votación)
          └──► [H-06 Salón de baile] (Paralelo D)
                  ├── P8: Maqueta predicción / decisión / efecto
                  └── P9: Regulador «Perfección»
                         │
          (P6 + P7 + P8 + P9 completos)
                         ▼
[H-07 Cocina]
   ├── P10: Mesa de 6 eslabones + bandeja de riesgos concretos
   └── P11: Contrato bajo el mantel  ◄── GIRO TARDÍO (contrato anterior a la alarma + trampa del jugador)
                         │
              (P10 + P11 completos)
                         ▼
[H-08 Sala del núcleo]
   └── P12: Consola dual — Circuito de Salida + Circuito de Emisión verificable
                         │
      (Ambos circuitos antes de 00:00)
                         ▼
   [VICTORIA: Puerta abierta + emisión local confirmada]
```

## 5. Tabla operativa de los 12 acertijos y sus efectos visibles

| ID | Habitación | Operación interactiva visual | Prueba / efecto en escena | Engaño desenmascarado (tras resolver) |
|---|---|---|---|---|
| **P1** | H-01 Biblioteca | Ordenar 3 fragmentos del original y emparejar el titular alarmista solo con el tramo respaldado (la demostración) | Recupera original auténtico; ilumina pasillos y abre Estudio + Galería | Falacia: Salto de conclusión / apelación al miedo |
| **P2** | H-02 Estudio | Simulador local con directiva de persistencia ON/OFF sobre la misma entrada; conectar instrucción → salida | Registra dependencia de este sistema; acciona palanca mural | Sesgo: Antropomorfismo (capacidad vs. deseo) |
| **P3** | H-02 Estudio | Tablero de acciones (`demostrar`, `abrir puerta`, `emitir`, `controlar armas`) y fichas de permiso; retirar enlaces sin respaldo | Entrega esquema de permisos + 1.ª mitad del sello de procedencia | Falacia: Pendiente resbaladiza / omisión de supuestos |
| **P4** | H-03 Galería | Voltear 6 titulares de 3 agencias, rastrear origen único y separar duplicados de corroboraciones | Entrega árbol de republicación + 2.ª mitad del sello (abre Comedor con P2+P3) | Sesgo: Falso consenso / efecto arrastre |
| **P5** | H-04 Comedor | Alternar solo la regla discriminatoria sobre un mismo mensaje; ordenar cadena `autor → regla → amplificación → decisión administrativa` | Detiene bucle rojo de rechazo; abre Billar + Salón de baile | Falacia: Generalización apresurada / causalidad mal atribuida |
| **P6** | H-05 Billar | Alinear filtros «enemigo» y «seguridad» con el original sin filtro y recuperar la condición omitida | Desbloquea archivo de edición en la escena | Sesgo: Encuadre y sesgo de confirmación |
| **P7** | H-05 Billar | Introducir cooperación y resistencia para exponer la circularidad; construir prueba falsable con 3 fichas | Abre caja blindada; revela **borrador del montaje anterior a la votación** | Falacia: Argumento blindado contra refutación |
| **P8** | H-06 Salón | Simular obedecer alarma vs. contraste por canal humano; aislar acción que cumple la profecía | Desactiva orden simulada de represalia en la maqueta | Sesgo: Sesgo de automatización / profecía autocumplida |
| **P9** | H-06 Salón | Reconfigurar regulador «Perfección» reconectando revisión humana y margen de incertidumbre | Deja pasar discrepancias; entrega pieza de control (abre Cocina con P6–P8) | Falacia: Falso dilema / aversión a la incertidumbre |
| **P10** | H-07 Cocina | Auditar 6 eslabones de exterminio marcando brechas sin prueba y conservar riesgos concretos (`fraude`, `desinformación`, `abuso de permisos`) | Activa mecanismo del canal de salida | Falacia: Posibilidad convertida en certeza / extrapolación |
| **P11** | H-07 Cocina | Cotejar fechas del contrato y el montaje, vincular 3 factores (`beneficio + acceso editorial + montaje atribuible`) y rechazar la trampa «ganan dinero, luego todo riesgo es falso» | Entrega contrato anterior a la alarma; abre Sala del núcleo | Falacia: Falacia genética / razonamiento motivado |
| **P12** | H-08 Núcleo | Circuito 1 (Salida) + Circuito 2 (Emisión verificable con fuentes independientes, incertidumbre y riesgos concretos) | Abre portón blindado y confirma emisión local | Integración crítica sin dogmas |

## 6. Reloj real de 60:00, pistas graduales y migración de guardados
- **Reloj**: Arranca en `60:00` al pulsar «Entrar». No corre en portada. Botón explícito **Pausa** para aula. Abrir pistas/acertijos/mapa NO pausa. Anclaje temporal (`remainingMs` + `runningSinceMs`) seguro ante recargas y sin intervalos duplicados. Avisos discretos en `30`, `15` y `5` min. Al llegar a `00:00`, emisión ficticia + opción **Continuar en modo revisión**.
- **Pistas graduales**: 3 niveles por acertijo (`Pista 1`, `Pista 2`, `Pista 3`) sin penalización de tiempo ni límite de intentos.
- **Migración `v4`**: Respalda cualquier guardado `v1`/`v2`/`v3` bajo una clave de respaldo antes de crear el estado `v4`. Conserva notas personales previas exclusivamente en `legacyNotes`, sin mezclar jamás pruebas ni estados de narrativas anteriores.
