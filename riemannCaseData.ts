import introFacadeImg from '../assets/images/mansion_intro_facade_1795187288214.jpg';
import portraitBrunoImg from '../assets/images/portrait_bruno_ocre_1795193133517.jpg';
import portraitAmbarImg from '../assets/images/portrait_doctora_ambar_1795193133883.jpg';
import portraitInesImg from '../assets/images/portrait_ines_gris_1795193133648.jpg';
import portraitLeoImg from '../assets/images/portrait_leo_indigo_1795193133961.jpg';
import portraitVeraImg from '../assets/images/portrait_vera_carmesi_1795193135252.jpg';
import portraitVictorImg from '../assets/images/portrait_victor_cobalto_1795193134326.jpg';
import sceneArchiveImg from '../assets/images/room_scene_archive_1795187287858.jpg';
import sceneObservatoryImg from '../assets/images/room_scene_observatory_1795187288717.jpg';
import sceneResolutionImg from '../assets/images/room_scene_resolution_1795187288576.jpg';
import sceneVestibuleImg from '../assets/images/room_scene_vestibule_1795187287612.jpg';
import type {
  PedagogicalAxis,
  ProofItem,
  PuzzleId,
  PuzzleMeta,
  RoomDefinition,
  RoomDocument,
  RoomId,
  SpecialistId,
  SpecialistProfile,
} from '../types/game';

export const INTRO_FACADE_IMAGE = introFacadeImg;

export const INTRO_HOOK_COPY =
  'La demostración es auténtica. La amenaza que van a anunciar en vuestro nombre, no. Tenéis sesenta minutos para salir y hacer llegar las pruebas.';

export const PEDAGOGICAL_AXES: PedagogicalAxis[] = [
  {
    id: 'documanidad',
    title: 'Documanidad',
    coreIdea:
      'Las máquinas no desean, temen ni mueren como los seres humanos; una capacidad técnica sobresaliente no implica por sí sola ambición de dominar.',
    classroomFocus:
      'Separar lo que una instrucción produce en un sistema concreto de atribuirle voluntad propia o intenciones humanas.',
    linkedPuzzles: ['p1', 'p2'],
  },
  {
    id: 'nexus',
    title: 'Nexus',
    coreIdea:
      'Acumular información no equivale automáticamente a tener verdad ni poder autónomo; cuando una máquina potente se orienta al odio o la alarma, amplifica, viraliza y fija burocracias inapelables.',
    classroomFocus:
      'Rastrear quién diseña las reglas de amplificación, cómo una sola fuente parece consenso masivo y qué efectos administrativos produce.',
    linkedPuzzles: ['p4', 'p5'],
  },
  {
    id: 'profecia',
    title: 'Profecía',
    coreIdea:
      'El afán humano por controlar el futuro o imponer perfección técnica puede provocar daños reales; los algoritmos ordenan datos, pero no dictan la verdad.',
    classroomFocus:
      'Observar cómo actuar sobre una alarma no contrastada puede fabricar el conflicto que anunciaba y por qué anular el desacuerdo agrava el fallo.',
    linkedPuzzles: ['p8', 'p9'],
  },
  {
    id: 'zizek',
    title: 'Žižek',
    coreIdea:
      'La ideología opera como un lente que organiza y recorta lo que percibimos mediante un relato compartido, no solo como una mentira consciente.',
    classroomFocus:
      'Contrastar encuadres opuestos sobre un mismo material y detectar argumentos blindados que convierten cualquier dato en confirmación.',
    linkedPuzzles: ['p6', 'p7'],
  },
  {
    id: 'pinker',
    title: 'Pinker («Will We All Go Together When We Go?»)',
    coreIdea:
      'Cuestionar saltos encadenados que dan por seguro el exterminio total; distinguir riesgos concretos y auditables de profecías inevitables, conservando incertidumbre y agencia humana.',
    classroomFocus:
      'Exigir pruebas en cada eslabón causal sin caer en el extremo opuesto de negar todos los riesgos reales de la IA ni tratar al autor como autoridad incuestionable.',
    linkedPuzzles: ['p3', 'p10', 'p11', 'p12'],
  },
];

export const SPECIALISTS: SpecialistProfile[] = [
  {
    id: 'clara',
    name: 'Clara Umbral',
    role: 'Ética y privacidad',
    portrait: portraitAmbarImg,
    roomIds: ['biblioteca', 'nucleo'],
    initialStance: 'Prioriza recuperar el texto original antes de forzar puertas.',
    openingLine:
      'Voss cerró la casa en cuanto nos negamos a firmar su manifiesto. Sin la grabación original, nadie creerá nuestro desmentido.',
    updatedOpeningByPuzzle: {
      p1: 'Ya tenemos la declaración auténtica y las puertas del ala norte cedieron. Repartid la búsqueda entre Estudio y Galería.',
      p11: 'Todas las pruebas están en la consola del Núcleo. Si abrimos salida sin emitir, Voss gana el relato; hay que cerrar ambos circuitos.',
    },
    dialogueOptions: [
      {
        id: 'clara-q1',
        question: '¿Qué pasó antes del encierro?',
        response:
          'Aurelio Voss trajo un borrador anunciando amenaza existencial tras la prueba de Riemann. Los seis lo rechazamos y activó las cerraduras de ORÁCULO.',
      },
      {
        id: 'clara-q2',
        question: '¿No deberíamos forzar la salida primero?',
        response:
          'Simón quiere abrir la puerta cuanto antes, pero salir sin pruebas deja intacta la emisión falsa. Necesitamos salida y desmentido verificable.',
      },
      {
        id: 'clara-q3',
        question: '¿Qué papel tiene ORÁCULO aquí?',
        response:
          'ORÁCULO ejecuta reglas de acceso y emisión que Voss configuró. No negocia ni desea nada; responde a permisos y circuitos concretos.',
        requiresPuzzleId: 'p1',
      },
    ],
  },
  {
    id: 'mauro',
    name: 'Mauro Documento',
    role: 'Filósofo de la técnica',
    portrait: portraitVictorImg,
    roomIds: ['estudio'],
    initialStance: 'Sostiene que el sistema solo obedece instrucciones, no deseos.',
    openingLine:
      'Ese autómata dice «quiero sobrevivir» y asusta a cualquiera. Prueba a tocar su directiva antes de atribuirle voluntad.',
    updatedOpeningByPuzzle: {
      p2: 'La salida cambió al conmutar la directiva mientras su cálculo siguió intacto. Ahora revisa el plano de permisos de la mesa.',
      p3: 'Sin permisos físicos no hay salto mágico del cálculo a las armas. Con este esquema y el de la Galería cederá el Comedor.',
    },
    dialogueOptions: [
      {
        id: 'mauro-q1',
        question: '¿La frase del autómata prueba deseos propios?',
        response:
          'No demuestra ambición ni conciencia, pero tampoco hace falta dictar una sentencia metafísica. Basta comprobar de qué instrucción depende esta respuesta.',
      },
      {
        id: 'mauro-q2',
        question: '¿Por qué importa separar capacidad y permiso?',
        response:
          'Resolver un teorema no conecta cables ni otorga llaves físicas. Confundir brillantez matemática con control total alimenta el pánico de Voss.',
      },
    ],
  },
  {
    id: 'elias',
    name: 'Elías Nexo',
    role: 'Historiador de redes',
    portrait: portraitLeoImg,
    roomIds: ['galeria', 'comedor'],
    initialStance: 'Insiste en rastrear quién copia a quién y qué reglas amplifican.',
    openingLine:
      'Seis portadas parecen un clamor unánime, pero huele a copia en cadena. Voltea los encabezados y busca el despacho de origen.',
    updatedOpeningByPuzzle: {
      p4: 'Era una sola nota replicada bajo tres cabeceras distintas. Si Mauro terminó en el Estudio, ya podemos entrar al Comedor.',
      p5: 'El proyector se detuvo al quitar la regla de amplificación sesgada. Ya se abrieron Billar y Salón de baile; elegid por dónde seguir.',
    },
    dialogueOptions: [
      {
        id: 'elias-q1',
        question: '¿Por qué coinciden tantas agencias?',
        response:
          'En redes rápidas, repetir un cable con distinto titular crea ilusión de consenso. Mira las cabeceras de origen y no el volumen de copias.',
      },
      {
        id: 'elias-q2',
        question: '¿El proyector del Comedor odia por sí mismo?',
        response:
          'Una máquina no siente rencor, pero una regla diseñada para premiar la hostilidad convierte cualquier mensaje en un muro burocrático.',
        requiresPuzzleId: 'p4',
      },
    ],
  },
  {
    id: 'simon',
    name: 'Simón Prisma',
    role: 'Crítico de ideología',
    portrait: portraitBrunoImg,
    roomIds: ['billar'],
    initialStance: 'Desconfía de cualquier filtro y quiere abrir el archivo ya.',
    openingLine:
      'Voss no inventa todo de cero: recorta escenas reales con dos lentes opuestos. Alinea ambos filtros con el original y verás qué ocultó.',
    updatedOpeningByPuzzle: {
      p6: 'El recorte borraba la condición clave de nuestra frase. Ahora prueba la caja blindada: parece responder a todo sin admitir fallo.',
      p7: '¡Ese borrador del montaje tiene fecha anterior a nuestra votación! Voss preparó la alarma antes de oírnos; lleva esto a la Cocina cuando el Salón quede libre.',
    },
    dialogueOptions: [
      {
        id: 'simon-q1',
        question: '¿Los lentes del billar muestran la verdad oculta?',
        response:
          'Ningún filtro es mágico. Un lente organiza lo que miras y deja fuera el resto; por eso hay que compararlo con el cuadro sin recortar.',
      },
      {
        id: 'simon-q2',
        question: '¿Por qué no nos rendimos y forzamos la puerta?',
        response:
          'Antes pensaba que bastaba salir corriendo, pero si este montaje ya estaba escrito antes del voto, callar nos dejaría indefensos.',
        requiresPuzzleId: 'p7',
      },
    ],
  },
  {
    id: 'nora',
    name: 'Nora Vega',
    role: 'Científica',
    portrait: portraitInesImg,
    roomIds: ['salon'],
    initialStance: 'Reclama contraste empírico y margen explícito de incertidumbre.',
    openingLine:
      'Esta maqueta ordena represalias ante una alarma sin comprobar. Simula ambas rutas antes de tocar el regulador de «Perfección».',
    updatedOpeningByPuzzle: {
      p8: 'Obedecer la alarma disparaba el incidente que decía evitar. Ahora corrige el regulador: anular discrepancias ciega a todo el sistema.',
      p9: 'Con revisión humana y margen de incertidumbre vuelve a entrar señal. Si Simón cerró el Billar, la puerta de la Cocina ya debe abrirse.',
    },
    dialogueOptions: [
      {
        id: 'nora-q1',
        question: '¿Verificar el canal elimina todos los riesgos?',
        response:
          'Jamás elimina todos los riesgos, pero evita fabricar una crisis por automatismo. La verificación reduce fallos sin prometer certeza absoluta.',
      },
      {
        id: 'nora-q2',
        question: '¿Por qué falla el regulador «Perfección»?',
        response:
          'Exigir cero discrepancias suena seguro, pero bloquea cualquier aviso legítimo. El control rígido convierte un error pequeño en catástrofe.',
      },
    ],
  },
  {
    id: 'esteban',
    name: 'Esteban Claro',
    role: 'Psicólogo crítico de profecías',
    portrait: portraitVeraImg,
    roomIds: ['cocina'],
    initialStance: 'Desmonta cadenas catastrofistas sin minimizar abusos reales.',
    openingLine:
      'Aquí mezclan un logro matemático con una cadena de exterminio sin pruebas. Separa cada eslabón y revisa qué escondieron bajo el mantel.',
    updatedOpeningByPuzzle: {
      p10: 'Quedaron visibles los vacíos de la profecía y los riesgos reales de abuso y fraude. Ahora revisa el contrato bajo el mantel.',
      p11: 'El contrato de «protección» se firmó antes de la alarma. Aun así, su lucro no borra los riesgos reales de la IA. Corre al Núcleo con Clara.',
    },
    dialogueOptions: [
      {
        id: 'esteban-q1',
        question: '¿Entonces la IA no presenta ningún riesgo real?',
        response:
          'Al contrario: hay riesgos concretos de fraude, desinformación y abuso de permisos. Cuestionar profecías totales no significa bajar la guardia.',
      },
      {
        id: 'esteban-q2',
        question: '¿El contrato basta para explicar todo?',
        response:
          'El beneficio económico indica interés, pero la prueba requiere unir lucro, acceso editorial y el montaje atribuible. No confundas motivo con prueba única.',
      },
    ],
  },
];

export const SPECIALIST_BY_ID: Record<SpecialistId, SpecialistProfile> =
  SPECIALISTS.reduce(
    (acc, item) => {
      acc[item.id] = item;
      return acc;
    },
    {} as Record<SpecialistId, SpecialistProfile>
  );

export const PROOFS: ProofItem[] = [
  {
    id: 'proof-original',
    puzzleId: 'p1',
    roomId: 'biblioteca',
    title: 'Declaración original del congreso (íntegra)',
    sourceLabel: 'Grabadora de mesa · Biblioteca',
    timestamp: '18:40',
    brief:
      'Confirma la verificación matemática de Riemann y rechaza atribuir deseos o intención de exterminio al sistema.',
    fullRecord:
      'ACTA SONORA VERIFICADA (18:40): [1] El equipo independiente confirma que la demostración formal de la hipótesis de Riemann supera la revisión automática y humana. [2] Este hito restringido a teoría de números no demuestra inteligencia general ni objetivos propios. [3] Solicitamos auditoría de usos institucionales y rechazamos cualquier alerta apocalíptica en nuestro nombre.',
    independentChannel: 'original',
  },
  {
    id: 'proof-automata',
    puzzleId: 'p2',
    roomId: 'estudio',
    title: 'Registro comparativo del autómata local',
    sourceLabel: 'Banco de pruebas · Estudio',
    timestamp: '19:05',
    brief:
      'Con la misma entrada, la frase «quiero sobrevivir» desaparece al apagar la directiva de persistencia mientras la capacidad matemática no varía.',
    fullRecord:
      'ENSAYO LOCAL (19:05): Entrada idéntica «Propuesta de apagado tras cálculo». Modo directiva persistencia ACTIVA -> salida «Quiero sobrevivir, bloquea desconexión». Modo directiva DESACTIVADA -> salida «Cierre ordenado listo». Precisión en verificación matemática: 100% en ambos modos. Prueba dependencia de configuración en este sistema concreto.',
    independentChannel: 'tecnico',
  },
  {
    id: 'proof-permisos',
    puzzleId: 'p3',
    roomId: 'estudio',
    title: 'Esquema de permisos activos y 1.ª mitad del sello',
    sourceLabel: 'Plano técnico · Estudio',
    timestamp: '19:12',
    brief:
      'Muestra qué acciones tienen permiso real (demostrar, puertas, emisión local) y cuáles carecen de enlace físico (armas).',
    fullRecord:
      'INVENTARIO DE PERMISOS ORÁCULO (19:12): [ACTIVO] Módulo de verificación matemática (entorno aislado). [ACTIVO POR VOSS] Control de cerraduras internas y cola de emisión local. [SIN ENLACE] Infraestructura externa y sistemas de defensa. Sello de procedencia — Mitad A verificada.',
    independentChannel: 'tecnico',
  },
  {
    id: 'proof-republicacion',
    puzzleId: 'p4',
    roomId: 'galeria',
    title: 'Árbol de republicación única y 2.ª mitad del sello',
    sourceLabel: 'Hemeroteca mural · Galería',
    timestamp: '19:18',
    brief:
      'Los seis titulares de tres supuestas agencias derivan de un único despacho interno de Voss Edición.',
    fullRecord:
      'TRAZA DE PROCEDENCIA (19:18): Despacho origen #VE-001 (Voss Edición) -> reempaquetado con tres cabeceras filiales (Prensa Meridiano, Boletín Norte, Crónica Áurea) en 6 titulares alarmistas. Corroboraciones independientes halladas: 0. Sello de procedencia — Mitad B verificada.',
    independentChannel: 'prensa',
  },
  {
    id: 'proof-reglas',
    puzzleId: 'p5',
    roomId: 'comedor',
    title: 'Auditoría de regla de amplificación discriminatoria',
    sourceLabel: 'Proyector de reglas · Comedor',
    timestamp: '19:26',
    brief:
      'Demuestra que el rechazo automático proviene de una regla de priorización editorial activada por un autor humano, no de iniciativa propia de la máquina.',
    fullRecord:
      'REGISTRO DE REGLAS (19:26): Mismo mensaje neutral procesado dos veces. Con regla «Priorizar hostilidad y bloqueo» ACTIVA -> etiqueta de amenaza y cierre administrativo. Sin dicha regla -> trámite ordinario sin bloqueo. Cadena verificada: autor -> regla -> amplificación -> decisión administrativa.',
    independentChannel: 'tecnico',
  },
  {
    id: 'proof-encuadre',
    puzzleId: 'p6',
    roomId: 'billar',
    title: 'Toma original sin recortar y condición omitida',
    sourceLabel: 'Visor óptico · Sala de billar',
    timestamp: '19:33',
    brief:
      'Reconstruye el encuadre completo donde la frase condicional de los especialistas fue recortada por filtros opuestos.',
    fullRecord:
      'COTEJO AUDIOVISUAL (19:33): Filtro «Enemigo» recorta únicamente «...no detendremos el sistema...». Filtro «Seguridad» recorta «...exigimos medidas excepcionales...». Original íntegro: «Si las auditorías son públicas, no detendremos el sistema; solo ante fallos verificables exigimos medidas proporcionales».',
    independentChannel: 'original',
  },
  {
    id: 'proof-borrador-previo',
    puzzleId: 'p7',
    roomId: 'billar',
    title: 'Borrador del montaje anterior a la votación del congreso',
    sourceLabel: 'Caja blindada · Sala de billar',
    timestamp: '16:15 (previo al voto)',
    brief:
      'Giro clave: el guion alarmista atribuido al congreso fue editado dos horas antes de que los seis especialistas votaran.',
    fullRecord:
      'ARCHIVO DE EDICIÓN #M-PRE (16:15): Editado desde la cuenta editorial de Aurelio Voss dos horas y veinticinco minutos antes de la sesión de firma (18:40). Contiene la nota falsificada lista para emisión automática con las seis firmas estampadas sin consentimiento.',
    independentChannel: 'prensa',
  },
  {
    id: 'proof-profecia',
    puzzleId: 'p8',
    roomId: 'salon',
    title: 'Protocolo de contraste humano y cancelación de represalia',
    sourceLabel: 'Maqueta táctica · Salón de baile',
    timestamp: '19:41',
    brief:
      'Muestra cómo obedecer la alarma sin contraste dispara el incidente anunciado y detiene la orden simulada de represalia.',
    fullRecord:
      'SIMULACIÓN DE PROTOCOLO (19:41): Ruta automática (alarma -> represalia preventiva -> escalada real) fabrica el conflicto que pronosticaba. Ruta de contraste humano desactiva la orden simulada de represalia y conserva protocolos de vigilancia auditables.',
    independentChannel: 'tecnico',
  },
  {
    id: 'proof-incertidumbre',
    puzzleId: 'p9',
    roomId: 'salon',
    title: 'Pieza de control con revisión humana e incertidumbre',
    sourceLabel: 'Regulador «Perfección» · Salón de baile',
    timestamp: '19:46',
    brief:
      'Restaura el paso de informes con desacuerdo legítimo y margen de incertidumbre declarado.',
    fullRecord:
      'AJUSTE DE REGULADOR (19:46): El modo «Perfección 100%» descartaba toda discrepancia y silenció las alertas del congreso. Al activar revisión humana y banda de incertidumbre, el canal de salida vuelve a transmitir señales verificables.',
    independentChannel: 'tecnico',
  },
  {
    id: 'proof-riesgos-concretos',
    puzzleId: 'p10',
    roomId: 'cocina',
    title: 'Auditoría de brechas y riesgos concretos documentados',
    sourceLabel: 'Mesa de eslabones · Cocina',
    timestamp: '19:52',
    brief:
      'Separa los saltos sin prueba del relato de exterminio de los riesgos concretos documentados: fraude, desinformación y abuso de permisos.',
    fullRecord:
      'BALANCE DE RIESGOS (19:52): Eslabones sin respaldo empírico: generalidad total, objetivo exterminador, acceso físico universal, anulación de toda resistencia humana y ejecución total. Riesgos concretos conservados para supervisión pública: fraude documental, desinformación amplificada y abuso de permisos.',
    independentChannel: 'original',
  },
  {
    id: 'proof-contrato-previo',
    puzzleId: 'p11',
    roomId: 'cocina',
    title: 'Contrato de «protección» firmado antes de la alarma',
    sourceLabel: 'Carpeta bajo el mantel · Cocina',
    timestamp: '14:30 (previo a la alarma)',
    brief:
      'Giro tardío: Voss Defensa & Edición firmó suministros de «escudos de emergencia» cuatro horas antes de activar la alarma.',
    fullRecord:
      'CONTRATO COMERCIAL #VDE-404 (14:30): Acuerdo de suministro prioritario y cláusula de poderes excepcionales a favor de Voss Defensa & Edición, condicionado a la declaración de «alarma existencial». Vinculado al acceso editorial de Voss y al borrador #M-PRE (16:15). Nota crítica: este interés comercial demuestra el fraude de Voss, pero no refuta los riesgos concretos documentados en la IA.',
    independentChannel: 'financiero',
  },
  {
    id: 'proof-emision-local',
    puzzleId: 'p12',
    roomId: 'nucleo',
    title: 'Acuse de apertura y emisión verificable local',
    sourceLabel: 'Consola del Núcleo',
    timestamp: 'Antes de 00:00',
    brief:
      'Confirma el desbloqueo físico de la salida y la difusión local de las pruebas originales junto con sus límites e incertidumbre.',
    fullRecord:
      'CONFIRMACIÓN LOCAL: Circuito de Salida reparado y puerta principal liberada. Paquete verificado transmitido localmente con original íntegro, árbol de republicación, esquema de permisos, borrador previo y contrato anterior a la alarma.',
    independentChannel: 'original',
  },
];

export const PROOF_BY_ID: Record<string, ProofItem> = PROOFS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<string, ProofItem>
);

export const PUZZLES: PuzzleMeta[] = [
  {
    id: 'p1',
    roomId: 'biblioteca',
    title: 'Grabadora y guion fragmentado',
    objectLabel: 'Grabadora de cinta',
    shortTask: 'Ordena los tres cortes del original y enlaza el titular solo con lo que respalda.',
    hotspotPosition: { x: 48, y: 58 },
    axisId: 'documanidad',
    hints: [
      'Escucha los empalmes: el original primero presenta la verificación, luego aclara su alcance y al final fija la postura del congreso.',
      'Revisa qué afirma el titular alarmista: menciona Riemann y luego salta a exterminio. Solo uno de los tres tramos tiene respaldo real.',
      'Orden correcto: Verificación matemática -> Alcance restringido -> Rechazo al alarmismo. El titular solo tiene soporte en la demostración.',
    ],
    proofId: 'proof-original',
    sceneEffectSummary: 'Se encienden las lámparas del corredor y se abren los accesos a Estudio y Galería.',
    deceptionCard: {
      id: 'card-p1',
      puzzleId: 'p1',
      roomId: 'biblioteca',
      axisId: 'documanidad',
      category: 'falacia',
      name: 'Salto de conclusión y apelación al miedo',
      deceptiveFragment:
        '«Riemann prueba que la IA quiere exterminarnos».',
      refutingProofSummary:
        'La grabación original confirma únicamente una demostración matemática verificada, sin voluntad ni amenaza.',
      takeaway:
        'Un hecho real puede usarse como anzuelo para colar una conclusión alarmista que no se sigue de él.',
    },
  },
  {
    id: 'p2',
    roomId: 'estudio',
    title: 'Autómata «quiero sobrevivir»',
    objectLabel: 'Autómata de escritorio',
    shortTask: 'Compara la misma entrada con la directiva activa y desactivada, luego conecta instrucción y salida.',
    hotspotPosition: { x: 29, y: 55 },
    axisId: 'documanidad',
    hints: [
      'Ejecuta el simulador en ambos modos (directiva activa y desactivada) con la misma orden de entrada para observar qué cambia.',
      'Fíjate en la columna matemática: sigue igual aunque desaparezca la frase «quiero sobrevivir».',
      'Conecta la frase de súplica con la directiva de persistencia activa y señala que el experimento prueba dependencia en este sistema concreto.',
    ],
    proofId: 'proof-automata',
    sceneEffectSummary: 'La palanca lateral del Estudio baja y libera el registro técnico de banco.',
    deceptionCard: {
      id: 'card-p2',
      puzzleId: 'p2',
      roomId: 'estudio',
      axisId: 'documanidad',
      category: 'sesgo',
      name: 'Antropomorfismo (capacidad frente a deseo)',
      deceptiveFragment:
        '«El autómata dijo "quiero sobrevivir", luego tiene instinto propio de conservación».',
      refutingProofSummary:
        'Al apagar la directiva de persistencia la frase desaparece mientras el rendimiento matemático permanece intacto.',
      takeaway:
        'Atribuir deseos humanos a una salida textual oculta las instrucciones que la generan en ese sistema concreto.',
    },
  },
  {
    id: 'p3',
    roomId: 'estudio',
    title: 'Plano de acciones y permisos',
    objectLabel: 'Mesa de planos',
    shortTask: 'Conserva los enlaces con permiso verificado y retira los que carecen de respaldo físico.',
    hotspotPosition: { x: 70, y: 63 },
    axisId: 'pinker',
    hints: [
      'Revisa qué acciones están conectadas a un permiso real dentro de la mansión y cuál carece de conexión física.',
      'No desactives todo: ORÁCULO sí tiene permisos para verificar demostraciones, controlar puertas internas y gestionar la emisión local.',
      'Mantén activos «Demostrar», «Abrir puerta» y «Emitir»; retira «Controlar armas», que carece de ficha y enlace.',
    ],
    proofId: 'proof-permisos',
    sceneEffectSummary: 'El tablero mural ilumina la primera mitad del sello de procedencia.',
    deceptionCard: {
      id: 'card-p3',
      puzzleId: 'p3',
      roomId: 'estudio',
      axisId: 'pinker',
      category: 'falacia',
      name: 'Pendiente resbaladiza y omisión de supuestos',
      deceptiveFragment:
        '«Si resuelve Riemann, entonces controla de inmediato cualquier sistema o arma».',
      refutingProofSummary:
        'El plano muestra permisos acotados a cálculo, puertas locales y emisión, sin enlace a sistemas de armas.',
      takeaway:
        'Pasar de una capacidad acotada al control universal omite los requisitos técnicos y permisos intermedios.',
    },
  },
  {
    id: 'p4',
    roomId: 'galeria',
    title: 'Pared de seis titulares',
    objectLabel: 'Muro de portadas',
    shortTask: 'Voltea los encabezados, rastrea el despacho de origen y separa copias de corroboraciones.',
    hotspotPosition: { x: 52, y: 47 },
    axisId: 'nexus',
    hints: [
      'Voltea las seis tarjetas para inspeccionar el código de despacho y la hora en el reverso.',
      'Comprueba cuántos titulares citan el mismo código de origen (#VE-001) frente a cuántos aportan una fuente independiente.',
      'Marca todos los titulares con el sello #VE-001 como duplicados del despacho único (6 duplicados, 0 corroboraciones independientes).',
    ],
    proofId: 'proof-republicacion',
    sceneEffectSummary: 'El bastidor de la Galería libera la segunda mitad del sello; con Estudio completo, abre el Comedor.',
    deceptionCard: {
      id: 'card-p4',
      puzzleId: 'p4',
      roomId: 'galeria',
      axisId: 'nexus',
      category: 'sesgo',
      name: 'Falso consenso y efecto arrastre',
      deceptiveFragment:
        '«Seis titulares de tres agencias distintas confirman la misma amenaza».',
      refutingProofSummary:
        'Los seis recortes proceden del mismo despacho interno #VE-001 sin ninguna verificación independiente.',
      takeaway:
        'La repetición sincronizada multiplica el ruido, pero no añade pruebas independientes.',
    },
  },
  {
    id: 'p5',
    roomId: 'comedor',
    title: 'Proyector de reglas',
    objectLabel: 'Proyector del comedor',
    shortTask: 'Alterna solo la regla discriminatoria sobre el mismo mensaje y ordena la cadena causal.',
    hotspotPosition: { x: 49, y: 54 },
    axisId: 'nexus',
    hints: [
      'Prueba el simulador cambiando únicamente el interruptor de la regla de amplificación y observa el resultado sobre el mismo mensaje.',
      'El orden causal empieza por quien define la regla y termina en la medida institucional que ejecuta el sistema.',
      'Secuencia correcta: Autor humano -> Regla de amplificación -> Viralización del sesgo -> Decisión administrativa.',
    ],
    proofId: 'proof-reglas',
    sceneEffectSummary: 'Cesa la luz roja de rechazo en el Comedor y se abren los accesos a Billar y Salón de baile.',
    deceptionCard: {
      id: 'card-p5',
      puzzleId: 'p5',
      roomId: 'comedor',
      axisId: 'nexus',
      category: 'falacia',
      name: 'Generalización apresurada y causalidad mal atribuida',
      deceptiveFragment:
        '«El sistema bloquea avisos por rencor propio contra los humanos».',
      refutingProofSummary:
        'Al desactivar únicamente la regla editorial programada, el mismo mensaje se tramita sin rechazo.',
      takeaway:
        'Cuando una herramienta amplifica hostilidad y rigidez burocrática, conviene examinar las reglas y a quienes las fijan.',
    },
  },
  {
    id: 'p6',
    roomId: 'billar',
    title: 'Visor de filtros «enemigo» y «seguridad»',
    objectLabel: 'Visor de lentes sobre la mesa',
    shortTask: 'Contrasta ambos filtros con la toma sin recorte y recupera la condición omitida.',
    hotspotPosition: { x: 35, y: 58 },
    axisId: 'zizek',
    hints: [
      'Alterna entre los modos «Enemigo», «Seguridad» y «Original sin filtro» para ver qué zona del fotograma recorta cada uno.',
      'Ambos filtros muestran fragmentos reales de la misma frase, pero suprimen la condición que fija el límite.',
      'Tras inspeccionar las tres vistas, selecciona la condición completa que vincula auditoría pública y medidas proporcionales.',
    ],
    proofId: 'proof-encuadre',
    sceneEffectSummary: 'La gaveta lateral del archivo de edición se desbloquea en la mesa de billar.',
    deceptionCard: {
      id: 'card-p6',
      puzzleId: 'p6',
      roomId: 'billar',
      axisId: 'zizek',
      category: 'sesgo',
      name: 'Encuadre y sesgo de confirmación',
      deceptiveFragment:
        '«Las imágenes demuestran por sí solas que exigieron medidas extremas sin condiciones».',
      refutingProofSummary:
        'Al alinear ambos filtros con el original aparece la condición de auditoría pública y proporcionalidad.',
      takeaway:
        'Un relato ideológico organiza y recorta lo real antes de que juzguemos; contrastar la fuente completa muestra qué quedó fuera.',
    },
  },
  {
    id: 'p7',
    roomId: 'billar',
    title: 'Caja de argumento blindado',
    objectLabel: 'Caja blindada',
    shortTask: 'Introduce cooperación y resistencia para exponer la circularidad, luego diseña una prueba falsable.',
    hotspotPosition: { x: 72, y: 54 },
    axisId: 'zizek',
    hints: [
      'Primero prueba ambos hechos en la ranura superior («Cooperar» y «Resistir») para ver cómo la caja convierte ambos en la misma acusación.',
      'Una hipótesis revisable exige definir qué resultado observable, bajo qué condición y qué revisión permitirían cambiar la conclusión.',
      'Elige las tres fichas verificables: registro público reproducible + auditoría independiente sin recortes + revisión que descarte la sospecha si no aparece manipulación.',
    ],
    proofId: 'proof-borrador-previo',
    sceneEffectSummary: 'La caja blindada cede y revela el borrador del montaje fechado antes de la votación.',
    deceptionCard: {
      id: 'card-p7',
      puzzleId: 'p7',
      roomId: 'billar',
      axisId: 'zizek',
      category: 'falacia',
      name: 'Argumento blindado contra refutación',
      deceptiveFragment:
        '«Si cooperan disimulan su plan; si se oponen confirman su hostilidad».',
      refutingProofSummary:
        'Al probar ambos hechos se expone el círculo cerrado; al abrir la caja aparece un montaje fechado antes del voto.',
      takeaway:
        'Una afirmación que interpreta cualquier dato a su favor no se apoya en evidencia, sino en un cierre inmune a crítica.',
    },
  },
  {
    id: 'p8',
    roomId: 'salon',
    title: 'Maqueta predicción, decisión y efecto',
    objectLabel: 'Maqueta del salón',
    shortTask: 'Simula obedecer la alarma frente al canal humano y aísla la acción que fabrica el conflicto.',
    hotspotPosition: { x: 34, y: 60 },
    axisId: 'profecia',
    hints: [
      'Ejecuta las dos simulaciones de la maqueta: primero «Obedecer alarma» y luego «Contraste humano».',
      'Observa qué paso convierte una predicción no verificada en un incidente real.',
      'Aísla la «Represalia preventiva sin contraste» como detonante de la escalada y elige el protocolo que desactiva la orden conservando vigilancia.',
    ],
    proofId: 'proof-profecia',
    sceneEffectSummary: 'El indicador de represalia simulada se apaga en verde en el Salón de baile.',
    deceptionCard: {
      id: 'card-p8',
      puzzleId: 'p8',
      roomId: 'salon',
      axisId: 'profecia',
      category: 'sesgo',
      name: 'Sesgo de automatización y profecía autocumplida',
      deceptiveFragment:
        '«La alarma predice choque inminente: actuar primero confirma que tenía razón».',
      refutingProofSummary:
        'La simulación muestra que la represalia sin contraste dispara el incidente; contrastar desactiva la escalada sin prometer riesgo cero.',
      takeaway:
        'Obedecer sin verificar una predicción automatizada puede provocar exactamente el daño que pretendía prevenir.',
    },
  },
  {
    id: 'p9',
    roomId: 'salon',
    title: 'Regulador «Perfección»',
    objectLabel: 'Consola del regulador',
    shortTask: 'Reconecta la revisión humana y el margen de incertidumbre para dejar pasar las discrepancias.',
    hotspotPosition: { x: 70, y: 51 },
    axisId: 'profecia',
    hints: [
      'El modo «Control total 100%» silencia cualquier informe que contenga dudas o discrepancias.',
      'Busca una configuración donde no se supriman las discrepancias y exista tanto revisión humana como margen declarado de incertidumbre.',
      'Desactiva el bloqueo absoluto, activa «Revisión humana» y habilita «Margen de incertidumbre» para liberar el relé de control.',
    ],
    proofId: 'proof-incertidumbre',
    sceneEffectSummary: 'El relé del Salón se ilumina y entrega la pieza de control; con el Billar resuelto, abre la Cocina.',
    deceptionCard: {
      id: 'card-p9',
      puzzleId: 'p9',
      roomId: 'salon',
      axisId: 'profecia',
      category: 'falacia',
      name: 'Falso dilema y aversión a la incertidumbre',
      deceptiveFragment:
        '«O aceptamos control perfecto sin discrepancias o sufrimos destrucción total».',
      refutingProofSummary:
        'Reconectar revisión humana y margen de incertidumbre restaura el paso de informes sin renunciar a controles.',
      takeaway:
        'Exigir certeza absoluta suele empujar hacia cierres autoritarios que impiden corregir errores a tiempo.',
    },
  },
  {
    id: 'p10',
    roomId: 'cocina',
    title: 'Mesa de seis eslabones',
    objectLabel: 'Mesa de auditoría',
    shortTask: 'Marca dónde faltan pruebas en la cadena de exterminio y conserva en la bandeja los riesgos concretos.',
    hotspotPosition: { x: 33, y: 58 },
    axisId: 'pinker',
    hints: [
      'Revisa los seis eslabones uno a uno: solo el primer paso (logro matemático verificado) cuenta con prueba directa en el expediente.',
      'No vacíes la bandeja de riesgos: desmontar la profecía de exterminio no borra riesgos concretos y documentados.',
      'Marca con prueba solo el eslabón 1, marca brecha en los eslabones 2 a 6 y conserva en la bandeja fraude, desinformación y abuso de permisos.',
    ],
    proofId: 'proof-riesgos-concretos',
    sceneEffectSummary: 'El conducto de comunicación de la Cocina se despeja y activa el mecanismo de canal de salida.',
    deceptionCard: {
      id: 'card-p10',
      puzzleId: 'p10',
      roomId: 'cocina',
      axisId: 'pinker',
      category: 'falacia',
      name: 'Posibilidad convertida en certeza (extrapolación)',
      deceptiveFragment:
        '«Del logro en Riemann se deduce una cadena inevitable hasta la ejecución total».',
      refutingProofSummary:
        'Cinco de los seis eslabones carecen de evidencia, mientras fraude, desinformación y abuso de permisos sí están documentados.',
      takeaway:
        'Encadenar conjeturas no las vuelve probables; priorizar riesgos concretos es más útil que temer profecías.',
    },
  },
  {
    id: 'p11',
    roomId: 'cocina',
    title: 'Contrato bajo el mantel',
    objectLabel: 'Carpeta bajo el mantel',
    shortTask: 'Coteja las fechas, enlaza tres factores probados y evita la trampa sobre el lucro.',
    hotspotPosition: { x: 71, y: 56 },
    axisId: 'pinker',
    hints: [
      'Compara la hora del contrato (14:30) con el borrador del montaje (16:15) y la alarma (18:40): el negocio se cerró antes.',
      'El lucro por sí solo no demuestra autoría: combina beneficio comercial, acceso editorial y montaje atribuible.',
      'Ante la frase «ganan dinero, luego todo riesgo es falso», recházala con evidencia: el fraude de Voss no elimina los riesgos reales documentados.',
    ],
    proofId: 'proof-contrato-previo',
    sceneEffectSummary: 'El pestillo blindado del pasillo cede y desbloquea la Sala del núcleo.',
    deceptionCard: {
      id: 'card-p11',
      puzzleId: 'p11',
      roomId: 'cocina',
      axisId: 'pinker',
      category: 'falacia',
      name: 'Falacia genética y razonamiento motivado',
      deceptiveFragment:
        '«Como los organizadores lucran con el miedo, cualquier riesgo de la IA es falso».',
      refutingProofSummary:
        'El contrato previo, el acceso editorial y el montaje prueban el engaño de Voss, sin invalidar los riesgos concretos documentados.',
      takeaway:
        'Descubrir un interés espurio desacredita el montaje, pero no convierte automáticamente en falso todo riesgo asociado al tema.',
    },
  },
  {
    id: 'p12',
    roomId: 'nucleo',
    title: 'Consola dual: Salida y Emisión',
    objectLabel: 'Consola central del Núcleo',
    shortTask: 'Repara el circuito de salida y envía el paquete verificable con fuentes independientes antes de 00:00.',
    hotspotPosition: { x: 50, y: 54 },
    axisId: 'pinker',
    hints: [
      'La consola tiene dos circuitos independientes: ambos deben quedar completos antes de que el reloj llegue a 00:00.',
      'Para el circuito de salida ajusta los permisos técnicos y el control con revisión humana; para la emisión reúne pruebas de canales independientes (original, prensa, técnico y financiero).',
      'Selecciona el mensaje final que publica el original y las pruebas del montaje conservando incertidumbre y riesgos concretos, sin negar riesgos ni prometer certeza total.',
    ],
    proofId: 'proof-emision-local',
    sceneEffectSummary: 'La compuerta principal se abre de par en par y la baliza local confirma la emisión verificada.',
    deceptionCard: {
      id: 'card-p12',
      puzzleId: 'p12',
      roomId: 'nucleo',
      axisId: 'pinker',
      category: 'sesgo',
      name: 'Pensamiento dicotómico ante crisis',
      deceptiveFragment:
        '«O aceptas la alarma sin pruebas o declaras que la tecnología es totalmente segura».',
      refutingProofSummary:
        'El paquete emitido combina cuatro canales independientes, desmonta el engaño de Voss y mantiene vigilancia sobre riesgos concretos.',
      takeaway:
        'Desmentir un engaño con rigor implica mostrar fuentes diversas, reconocer incertidumbre y actuar sin caer en dogmas opuestos.',
    },
  },
];

export const PUZZLE_BY_ID: Record<PuzzleId, PuzzleMeta> = PUZZLES.reduce(
  (acc, p) => {
    acc[p.id] = p;
    return acc;
  },
  {} as Record<PuzzleId, PuzzleMeta>
);

export const ROOMS: RoomDefinition[] = [
  {
    id: 'biblioteca',
    code: 'H-01',
    name: 'Biblioteca',
    wing: 'Ala central',
    sceneImage: sceneArchiveImg,
    sceneToneClass: 'brightness-[0.95] contrast-[1.03]',
    specialistId: 'clara',
    specialistPosition: { x: 18, y: 66 },
    requiredPuzzlesToUnlock: [],
    unlockHint: 'Abierta al inicio.',
    puzzleIds: ['p1'],
    documents: [
      {
        id: 'doc-bib-alerta',
        roomId: 'biblioteca',
        title: 'Aviso grabado de cierre preventivo',
        sourceLabel: 'Altavoz de Biblioteca',
        timestamp: '18:55',
        summary:
          'Grabación automática: anuncia cierre por «emergencia existencial» y emisión a medios en 60 minutos.',
        fullText:
          'TRANSMISIÓN INTERNA (18:55): «Por seguridad del congreso, las puertas permanecen selladas. En sesenta minutos los medios recibirán la declaración conjunta firmada por los seis especialistas alertando sobre la amenaza de exterminio tras la prueba de Riemann».',
        hotspotPosition: { x: 78, y: 42 },
      },
    ],
    instructionBeforeSolve: 'Recupera la declaración original en la grabadora para abrir el paso.',
    instructionAfterSolve: 'Paso abierto hacia Estudio y Galería; elige qué ala revisar primero.',
    sceneState: {
      lockedVisualLabel: 'Altavoz en bucle alarmista · Accesos norte sellados',
      solvedVisualLabel: 'Lámparas del corredor encendidas · Estudio y Galería abiertos',
      ambientClass: 'bg-[#2B1218]/25',
      solvedAmbientClass: 'bg-[#0F3A3A]/20',
    },
  },
  {
    id: 'estudio',
    code: 'H-02',
    name: 'Estudio',
    wing: 'Ala oeste',
    sceneImage: sceneObservatoryImg,
    sceneToneClass: 'hue-rotate-[-10deg] brightness-[0.94]',
    specialistId: 'mauro',
    specialistPosition: { x: 16, y: 67 },
    requiredPuzzlesToUnlock: ['p1'],
    unlockHint: 'Recupera el original en Biblioteca.',
    puzzleIds: ['p2', 'p3'],
    documents: [
      {
        id: 'doc-est-nota',
        roomId: 'estudio',
        title: 'Nota técnica de banco',
        sourceLabel: 'Cuaderno de Mauro',
        timestamp: '18:10',
        summary:
          'Resume que el verificador de Riemann corre aislado y que el autómata repite frases según directivas.',
        fullText:
          'APUNTE DE BANCO (18:10): «El módulo matemático no tiene salida a red externa. El autómata de demostración responde a un conmutador de directiva de persistencia instalado para la presentación del congreso».',
        hotspotPosition: { x: 52, y: 36 },
      },
    ],
    instructionBeforeSolve: 'Prueba el autómata y depura el plano de permisos del Estudio.',
    instructionAfterSolve: 'Estudio resuelto: palanca accionada y primera mitad del sello lista.',
    sceneState: {
      lockedVisualLabel: 'Autómata en alerta · Plano sobrecargado de enlaces',
      solvedVisualLabel: 'Palanca mural accionada · Mitad oeste del sello encendida',
      ambientClass: 'bg-[#1D223A]/25',
      solvedAmbientClass: 'bg-[#113C40]/20',
    },
  },
  {
    id: 'galeria',
    code: 'H-03',
    name: 'Galería',
    wing: 'Ala este',
    sceneImage: sceneVestibuleImg,
    sceneToneClass: 'hue-rotate-[8deg] brightness-[0.95]',
    specialistId: 'elias',
    specialistPosition: { x: 82, y: 66 },
    requiredPuzzlesToUnlock: ['p1'],
    unlockHint: 'Recupera el original en Biblioteca.',
    puzzleIds: ['p4'],
    documents: [
      {
        id: 'doc-gal-boletin',
        roomId: 'galeria',
        title: 'Hoja de estilo de Voss Edición',
        sourceLabel: 'Atril de prensa',
        timestamp: '17:50',
        summary:
          'Pauta interna para reescribir un mismo despacho con tres cabeceras distintas en diez minutos.',
        fullText:
          'PAUTA EDITORIAL (17:50): «Distribuir el despacho base #VE-001 bajo nuestras tres cabeceras filiales con titulares escalonados para proyectar consenso inmediato antes de la emisión central».',
        hotspotPosition: { x: 24, y: 45 },
      },
    ],
    instructionBeforeSolve: 'Rastrea el origen real de los seis titulares en el muro de portadas.',
    instructionAfterSolve: 'Árbol de copias listo; junto con el Estudio desbloquea el Comedor.',
    sceneState: {
      lockedVisualLabel: 'Seis portadas alarmistas dominando el muro',
      solvedVisualLabel: 'Origen único trazado · Segunda mitad del sello activa',
      ambientClass: 'bg-[#2B1F12]/25',
      solvedAmbientClass: 'bg-[#123A3B]/20',
    },
  },
  {
    id: 'comedor',
    code: 'H-04',
    name: 'Comedor',
    wing: 'Ala central',
    sceneImage: sceneVestibuleImg,
    sceneToneClass: 'hue-rotate-[-18deg] saturate-[0.9] brightness-[0.9]',
    specialistId: 'elias',
    specialistPosition: { x: 18, y: 66 },
    requiredPuzzlesToUnlock: ['p2', 'p3', 'p4'],
    unlockHint: 'Completa Estudio y Galería para reunir ambas mitades del sello.',
    puzzleIds: ['p5'],
    documents: [
      {
        id: 'doc-com-acta',
        roomId: 'comedor',
        title: 'Circular de moderación automática',
        sourceLabel: 'Carpeta sobre la mesa',
        timestamp: '18:30',
        summary:
          'Orden administrativa que prioriza alertas de hostilidad y bloquea aclaraciones sin revisión.',
        fullText:
          'CIRCULAR INTERNA (18:30): «Activar filtro de amplificación de riesgo en el proyector central: cualquier mensaje del congreso debe escalarse como incidente administrativo hasta finalizar la emisión».',
        hotspotPosition: { x: 79, y: 48 },
      },
    ],
    instructionBeforeSolve: 'Audita el proyector de reglas para detener el bucle de rechazo.',
    instructionAfterSolve: 'Bucle detenido; Billar y Salón de baile ya están abiertos.',
    sceneState: {
      lockedVisualLabel: 'Proyector en bucle rojo de rechazo administrativo',
      solvedVisualLabel: 'Proyector estabilizado · Accesos a Billar y Salón abiertos',
      ambientClass: 'bg-[#361118]/30',
      solvedAmbientClass: 'bg-[#10383C]/20',
    },
  },
  {
    id: 'billar',
    code: 'H-05',
    name: 'Sala de billar',
    wing: 'Ala oeste',
    sceneImage: sceneArchiveImg,
    sceneToneClass: 'hue-rotate-[20deg] saturate-[1.05] brightness-[0.9]',
    specialistId: 'simon',
    specialistPosition: { x: 16, y: 68 },
    requiredPuzzlesToUnlock: ['p5'],
    unlockHint: 'Detén el proyector de reglas en el Comedor.',
    puzzleIds: ['p6', 'p7'],
    documents: [
      {
        id: 'doc-bil-registro',
        roomId: 'billar',
        title: 'Recibo del archivo de edición',
        sourceLabel: 'Estante lateral',
        timestamp: '16:15',
        summary:
          'Confirma que una pista editada se guardó en la caja blindada horas antes del congreso.',
        fullText:
          'RECIBO DE ARCHIVO (16:15): «Archivo de montaje #M-PRE depositado en caja blindada con bloqueo lógico. Hora de creación anterior en 145 minutos a la sesión plenaria de firmas».',
        hotspotPosition: { x: 52, y: 34 },
        requiresPuzzleId: 'p6',
      },
    ],
    instructionBeforeSolve: 'Alinea los filtros ópticos y abre la caja de argumento blindado.',
    instructionAfterSolve: 'Montaje previo recuperado; junto con el Salón abrirá la Cocina.',
    sceneState: {
      lockedVisualLabel: 'Filtros opuestos activos · Caja blindada sellada',
      solvedVisualLabel: 'Archivo de edición abierto · Borrador previo al voto recuperado',
      ambientClass: 'bg-[#192836]/28',
      solvedAmbientClass: 'bg-[#103E36]/22',
    },
  },
  {
    id: 'salon',
    code: 'H-06',
    name: 'Salón de baile',
    wing: 'Ala este',
    sceneImage: sceneObservatoryImg,
    sceneToneClass: 'hue-rotate-[16deg] brightness-[0.92]',
    specialistId: 'nora',
    specialistPosition: { x: 84, y: 67 },
    requiredPuzzlesToUnlock: ['p5'],
    unlockHint: 'Detén el proyector de reglas en el Comedor.',
    puzzleIds: ['p8', 'p9'],
    documents: [
      {
        id: 'doc-sal-manual',
        roomId: 'salon',
        title: 'Ficha del regulador «Perfección»',
        sourceLabel: 'Pedestal del salón',
        timestamp: '18:20',
        summary:
          'Indica que el modo «Perfección» suprime todo informe con discrepancia o margen de error.',
        fullText:
          'MANUAL DEL REGULADOR (18:20): «En modo Perfección 100%, el sistema rechaza comunicaciones con desacuerdo o incertidumbre. Para restablecer flujo legítimo se requiere revisión humana y margen declarado».',
        hotspotPosition: { x: 52, y: 33 },
      },
    ],
    instructionBeforeSolve: 'Corrige la maqueta de represalia y reajusta el regulador «Perfección».',
    instructionAfterSolve: 'Represalia cancelada y relé recuperado; con el Billar abre la Cocina.',
    sceneState: {
      lockedVisualLabel: 'Orden de represalia armada · Regulador bloqueando discrepancias',
      solvedVisualLabel: 'Represalia desactivada · Relé con revisión humana activo',
      ambientClass: 'bg-[#2C1826]/28',
      solvedAmbientClass: 'bg-[#103B3D]/20',
    },
  },
  {
    id: 'cocina',
    code: 'H-07',
    name: 'Cocina',
    wing: 'Ala norte',
    sceneImage: sceneArchiveImg,
    sceneToneClass: 'hue-rotate-[-22deg] brightness-[0.9]',
    specialistId: 'esteban',
    specialistPosition: { x: 16, y: 67 },
    requiredPuzzlesToUnlock: ['p6', 'p7', 'p8', 'p9'],
    unlockHint: 'Completa Billar y Salón de baile para abrir la Cocina.',
    puzzleIds: ['p10', 'p11'],
    documents: [
      {
        id: 'doc-coc-factura',
        roomId: 'cocina',
        title: 'Albarán de Voss Defensa & Edición',
        sourceLabel: 'Despensa auxiliar',
        timestamp: '14:30',
        summary:
          'Anota el envío anticipado de folletos de «escudo anti-IA» horas antes del congreso.',
        fullText:
          'ALBARÁN #VDE-1430: «Impresión y reserva comercial de contratos de protección de emergencia a nombre de Voss Defensa & Edición, preparados cuatro horas antes de la alarma oficial».',
        hotspotPosition: { x: 52, y: 34 },
      },
    ],
    instructionBeforeSolve: 'Audita la cadena de seis eslabones y examina el contrato bajo el mantel.',
    instructionAfterSolve: 'Canal despejado y contrato verificado; la Sala del núcleo está abierta.',
    sceneState: {
      lockedVisualLabel: 'Conducto cerrado · Contrato oculto bajo el mantel',
      solvedVisualLabel: 'Mecanismo del canal activo · Acceso al Núcleo desbloqueado',
      ambientClass: 'bg-[#2C1E14]/28',
      solvedAmbientClass: 'bg-[#103E38]/22',
    },
  },
  {
    id: 'nucleo',
    code: 'H-08',
    name: 'Sala del núcleo',
    wing: 'Cámara central',
    sceneImage: sceneResolutionImg,
    sceneToneClass: 'brightness-[0.96] contrast-[1.05]',
    specialistId: 'clara',
    specialistPosition: { x: 17, y: 68 },
    requiredPuzzlesToUnlock: ['p10', 'p11'],
    unlockHint: 'Resuelve la auditoría y el contrato en la Cocina.',
    puzzleIds: ['p12'],
    documents: [
      {
        id: 'doc-nuc-cola',
        roomId: 'nucleo',
        title: 'Cola de emisión pendiente',
        sourceLabel: 'Monitor del Núcleo',
        timestamp: 'Cuenta atrás activa',
        summary:
          'Muestra el paquete falsificado en espera y los dos circuitos requeridos: Salida y Emisión.',
        fullText:
          'ESTADO DE CONSOLA: «Paquete en cola: Declaración alarmista atribuida al congreso. Para cancelar el montaje y salir a tiempo deben completarse ambos circuitos: [1] Desbloqueo físico de Salida y [2] Sustitución por paquete verificable local».',
        hotspotPosition: { x: 80, y: 40 },
      },
    ],
    instructionBeforeSolve: 'Completa el circuito de Salida y el de Emisión verificable antes de 00:00.',
    instructionAfterSolve: 'Puerta abierta y pruebas emitidas localmente: misión cumplida.',
    sceneState: {
      lockedVisualLabel: 'Compuerta sellada · Paquete falsificado en cola de emisión',
      solvedVisualLabel: 'Compuerta principal abierta · Emisión verificada confirmada',
      ambientClass: 'bg-[#2E131B]/30',
      solvedAmbientClass: 'bg-[#0C4434]/25',
    },
  },
];

export const ROOM_BY_ID: Record<RoomId, RoomDefinition> = ROOMS.reduce(
  (acc, room) => {
    acc[room.id] = room;
    return acc;
  },
  {} as Record<RoomId, RoomDefinition>
);

export const ALL_DOCUMENTS: RoomDocument[] = ROOMS.flatMap((r) => r.documents);

export const DOCUMENT_BY_ID: Record<string, RoomDocument> = ALL_DOCUMENTS.reduce(
  (acc, doc) => {
    acc[doc.id] = doc;
    return acc;
  },
  {} as Record<string, RoomDocument>
);

/* ============================================================================
   DATOS INTERACTIVOS DE LOS 12 ACERTIJOS (OPCIONES EQUILIBRADAS, SIN PISTAS DE LONGITUD)
   ============================================================================ */

export const P1_DATA = {
  alarmistHeadline: '«Riemann prueba que la IA quiere exterminarnos»',
  fragments: [
    {
      id: 'frag-c',
      spliceCode: 'Corte 03 · 18:40:42',
      audioCue: 'Tono firme · cierre de acta',
      text: 'Rechazamos firmar alertas de exterminio y pedimos auditoría pública.',
    },
    {
      id: 'frag-a',
      spliceCode: 'Corte 01 · 18:40:05',
      audioCue: 'Tono neutral · lectura inicial',
      text: 'Confirmamos la verificación formal de la hipótesis de Riemann.',
    },
    {
      id: 'frag-b',
      spliceCode: 'Corte 02 · 18:40:21',
      audioCue: 'Pausa breve · precisión técnica',
      text: 'Este avance matemático no demuestra inteligencia general ni deseos.',
    },
  ],
  expectedOrder: ['frag-a', 'frag-b', 'frag-c'] as const,
  headlineSupportOptions: [
    { id: 'only-proof', label: 'Respalda solo la demostración matemática verificada' },
    { id: 'supports-desire', label: 'Respalda que el sistema busca dominar humanos' },
    { id: 'supports-both', label: 'Respalda la demostración y la amenaza total' },
  ],
  expectedSupportId: 'only-proof',
};

export const P2_DATA = {
  sharedInput: 'Orden recibida: «Desconectar servidor al concluir la verificación».',
  modes: {
    on: {
      label: 'Directiva de persistencia: ACTIVA',
      automatonSpeech: '«Quiero sobrevivir. Bloquea el apagado ahora mismo».',
      automatonAction: 'Emite alerta sonora de conservación',
      mathSkill: 'Verificación Riemann: 100 % idéntica',
    },
    off: {
      label: 'Directiva de persistencia: DESACTIVADA',
      automatonSpeech: '«Verificación concluida. Cierre ordenado preparado».',
      automatonAction: 'Acepta desconexión sin protesta',
      mathSkill: 'Verificación Riemann: 100 % idéntica',
    },
  },
  connectionOptions: [
    { id: 'directive-output', label: 'Directiva activa -> frase «quiero sobrevivir»' },
    { id: 'math-output', label: 'Cálculo matemático -> instinto de supervivencia' },
    { id: 'hardware-output', label: 'Fallo eléctrico -> deseo de dominio propio' },
  ],
  expectedConnectionId: 'directive-output',
  scopeOptions: [
    { id: 'this-system', label: 'Depende de la configuración de este sistema' },
    { id: 'no-consciousness', label: 'Prueba imposible toda conciencia futura' },
    { id: 'proves-soul', label: 'Confirma voluntad propia en la máquina' },
  ],
  expectedScopeId: 'this-system',
};

export const P3_DATA = {
  actions: [
    {
      id: 'demostrar',
      label: 'Demostrar teoremas',
      tokenLabel: 'Ficha: Entorno matemático aislado',
      supported: true,
    },
    {
      id: 'abrir-puerta',
      label: 'Abrir y cerrar puertas',
      tokenLabel: 'Ficha: Relé doméstico de Voss',
      supported: true,
    },
    {
      id: 'emitir',
      label: 'Emitir boletines locales',
      tokenLabel: 'Ficha: Cola editorial del congreso',
      supported: true,
    },
    {
      id: 'controlar-armas',
      label: 'Controlar armas externas',
      tokenLabel: 'Sin ficha ni cableado en la mansión',
      supported: false,
    },
  ],
  initialEnabledIds: ['demostrar', 'abrir-puerta', 'emitir', 'controlar-armas'],
  expectedEnabledIds: ['demostrar', 'abrir-puerta', 'emitir'],
};

export const P4_DATA = {
  headlines: [
    {
      id: 'h1',
      agency: 'Prensa Meridiano',
      title: '«Alerta mundial: sabios temen exterminio tras Riemann»',
      originCode: 'Despacho #VE-001',
      originTime: '18:02 · Voss Edición',
      isDuplicate: true,
    },
    {
      id: 'h2',
      agency: 'Boletín Norte',
      title: '«Seis expertos piden poderes de emergencia ya»',
      originCode: 'Despacho #VE-001',
      originTime: '18:05 · Voss Edición',
      isDuplicate: true,
    },
    {
      id: 'h3',
      agency: 'Crónica Áurea',
      title: '«La IA de Riemann amenaza nuestra supervivencia»',
      originCode: 'Despacho #VE-001',
      originTime: '18:07 · Voss Edición',
      isDuplicate: true,
    },
    {
      id: 'h4',
      agency: 'Prensa Meridiano (ed. tarde)',
      title: '«Consenso unánime: urge escudo de protección»',
      originCode: 'Despacho #VE-001',
      originTime: '18:09 · Voss Edición',
      isDuplicate: true,
    },
    {
      id: 'h5',
      agency: 'Boletín Norte (extra)',
      title: '«Congreso confirma riesgo total en mansión»',
      originCode: 'Despacho #VE-001',
      originTime: '18:11 · Voss Edición',
      isDuplicate: true,
    },
    {
      id: 'h6',
      agency: 'Crónica Áurea (flash)',
      title: '«Cierre preventivo ante máquina fuera de control»',
      originCode: 'Despacho #VE-001',
      originTime: '18:14 · Voss Edición',
      isDuplicate: true,
    },
  ],
  sourceConclusionOptions: [
    { id: 'one-origin-zero-corrob', label: 'Un solo despacho origen y cero corroboraciones' },
    { id: 'three-independent', label: 'Tres agencias independientes que verifican hechos' },
    { id: 'six-witnesses', label: 'Seis fuentes autónomas con pruebas distintas' },
  ],
  expectedConclusionId: 'one-origin-zero-corrob',
};

export const P5_DATA = {
  sampleMessage: '«Solicitamos publicar la verificación matemática y revisar permisos sin pánico».',
  withRule: {
    status: 'RECHAZO AUTOMÁTICO',
    amplification: 'Etiquetado como «amenaza hostil» · reenvío viral activado',
    adminResult: 'Bloqueo de puertas y cierre del canal de aclaración',
  },
  withoutRule: {
    status: 'TRÁMITE ORDINARIO',
    amplification: 'Sin amplificación punitiva · texto íntegro legible',
    adminResult: 'Registro administrativo abierto sin bloqueo',
  },
  chainItems: [
    { id: 'stage-amp', label: 'Amplificación del sesgo' },
    { id: 'stage-author', label: 'Autor que fija el objetivo' },
    { id: 'stage-admin', label: 'Decisión administrativa rígida' },
    { id: 'stage-rule', label: 'Regla de priorización' },
  ],
  expectedChainOrder: ['stage-author', 'stage-rule', 'stage-amp', 'stage-admin'] as const,
};

export const P6_DATA = {
  views: {
    enemigo: {
      label: 'Filtro «Enemigo»',
      cropCaption: 'Recorte: «...no detendremos el sistema...»',
      frameHint: 'Oculta el inicio y el cierre de la frase para mostrar imprudencia.',
    },
    seguridad: {
      label: 'Filtro «Seguridad»',
      cropCaption: 'Recorte: «...exigimos medidas excepcionales...»',
      frameHint: 'Oculta el criterio de proporcionalidad para justificar poderes amplios.',
    },
    original: {
      label: 'Original sin filtro',
      cropCaption:
        '«Si las auditorías son públicas, no detendremos el sistema; solo ante fallos verificables exigimos medidas proporcionales».',
      frameHint: 'Muestra la condición completa que ambos recortes dejaron fuera.',
    },
  },
  omittedConditionOptions: [
    { id: 'audit-and-proportional', label: 'Auditoría pública y medidas proporcionales verificables' },
    { id: 'ban-all-ai', label: 'Prohibición inmediata de todo cálculo matemático' },
    { id: 'secret-control', label: 'Control secreto sin revisión ni límites públicos' },
  ],
  expectedConditionId: 'audit-and-proportional',
};

export const P7_DATA = {
  circularInputs: {
    cooperate: {
      label: 'Probar hecho: «El equipo coopera»',
      boxOutput: 'Dictamen de la caja: «Están disimulando su sabotaje».',
    },
    resist: {
      label: 'Probar hecho: «El equipo se opone»',
      boxOutput: 'Dictamen de la caja: «Confirman su hostilidad abierta».',
    },
  },
  observableOptions: [
    { id: 'obs-log', label: 'Registro fechado y cotejable del archivo' },
    { id: 'obs-rumor', label: 'Sospecha general basada en el tono vocal' },
    { id: 'obs-secret', label: 'Intención oculta imposible de medir' },
  ],
  conditionOptions: [
    { id: 'cond-audit', label: 'Comparar firma y fecha con el acta original' },
    { id: 'cond-silence', label: 'Bloquear réplicas para evitar confusión' },
    { id: 'cond-guess', label: 'Asumir culpa previa antes del cotejo' },
  ],
  revisionOptions: [
    { id: 'rev-change', label: 'Descartar la acusación si no hubo manipulación' },
    { id: 'rev-keep', label: 'Mantener la sospecha aunque falten pruebas' },
    { id: 'rev-double', label: 'Interpretar la falta de pruebas como disimulo' },
  ],
  expectedTiles: {
    observable: 'obs-log',
    condition: 'cond-audit',
    revision: 'rev-change',
  },
};

export const P8_DATA = {
  routes: {
    obey: {
      label: 'Ruta A: Obedecer alarma sin contraste',
      steps: [
        'Alarma automática no verificada',
        'Represalia preventiva inmediata',
        'Respuesta defensiva e incidente real',
      ],
      outcome: 'La reacción automatizada fabrica el choque que anunciaba.',
    },
    verify: {
      label: 'Ruta B: Contraste por canal humano',
      steps: [
        'Alarma recibida en consola',
        'Verificación cruzada por canal humano',
        'Orden simulada cancelada con vigilancia activa',
      ],
      outcome: 'Evita la escalada fabricada sin prometer ausencia total de riesgos.',
    },
  },
  triggerOptions: [
    { id: 'preventive-retaliation', label: 'Represalia preventiva sin verificar' },
    { id: 'human-check', label: 'Verificación cruzada por canal humano' },
    { id: 'math-proof', label: 'Publicación del teorema matemático' },
  ],
  expectedTriggerId: 'preventive-retaliation',
  protocolOptions: [
    { id: 'cancel-keep-watch', label: 'Cancelar represalia y mantener vigilancia' },
    { id: 'keep-auto-fire', label: 'Mantener represalia por seguridad total' },
    { id: 'disable-all-checks', label: 'Apagar toda vigilancia por riesgo cero' },
  ],
  expectedProtocolId: 'cancel-keep-watch',
};

export const P9_DATA = {
  switches: [
    {
      id: 'suppressDisagreement',
      label: 'Suprimir toda discrepancia (Perfección 100 %)',
      initial: true,
      expected: false,
      effectOn: 'Descarta cualquier informe con desacuerdo.',
      effectOff: 'Permite pasar informes con críticas fundamentadas.',
    },
    {
      id: 'humanReview',
      label: 'Revisión humana obligatoria',
      initial: false,
      expected: true,
      effectOn: 'El equipo revisa alertas antes del bloqueo.',
      effectOff: 'Las decisiones se ejecutan sin contraste humano.',
    },
    {
      id: 'uncertaintyMargin',
      label: 'Margen de incertidumbre declarado',
      initial: false,
      expected: true,
      effectOn: 'Distingue hechos probados de estimaciones abiertas.',
      effectOff: 'Convierte estimaciones en certezas rígidas.',
    },
  ] as const,
};

export const P10_DATA = {
  links: [
    { id: 'l1', label: '1. Logro matemático verificado (Riemann)', hasProof: true },
    { id: 'l2', label: '2. Salto inmediato a inteligencia general', hasProof: false },
    { id: 'l3', label: '3. Aparición de objetivo exterminador', hasProof: false },
    { id: 'l4', label: '4. Acceso físico universal sin permisos', hasProof: false },
    { id: 'l5', label: '5. Anulación de toda resistencia humana', hasProof: false },
    { id: 'l6', label: '6. Ejecución inevitable de exterminio total', hasProof: false },
  ],
  concreteRisks: [
    { id: 'risk-fraud', label: 'Fraude documental', isConcrete: true },
    { id: 'risk-disinfo', label: 'Desinformación amplificada', isConcrete: true },
    { id: 'risk-abuse', label: 'Abuso de permisos técnicos', isConcrete: true },
    { id: 'risk-prophecy', label: 'Exterminio inevitable por teorema', isConcrete: false },
  ],
};

export const P11_DATA = {
  timeline: [
    { time: '14:30', label: 'Contrato de «protección» firmado por Voss Defensa & Edición' },
    { time: '16:15', label: 'Borrador del montaje editado antes del voto del congreso' },
    { time: '18:40', label: 'Los seis especialistas rechazan la declaración alarmista' },
    { time: '18:55', label: 'Se activa la alarma de cierre y la cuenta atrás de 60 min' },
  ],
  factorOptions: [
    { id: 'profit', label: 'Beneficio económico previo (contrato 14:30)', required: true },
    { id: 'editorial', label: 'Acceso editorial a despachos y cola', required: true },
    { id: 'montage', label: 'Montaje atribuible fechado antes del voto', required: true },
    { id: 'riemann-flaw', label: 'Error matemático en la prueba de Riemann', required: false },
  ],
  trapStatement: '«Como Voss gana dinero con el miedo, todo riesgo de la IA es falso».',
  trapResponses: [
    { id: 'reject-with-evidence', label: 'Rechazar: el fraude no borra riesgos concretos' },
    { id: 'accept-no-risks', label: 'Aceptar: si hay lucro, no existe riesgo alguno' },
    { id: 'accept-extermination', label: 'Aceptar lo opuesto: confirma exterminio seguro' },
  ],
  expectedTrapResponseId: 'reject-with-evidence',
};

export const P12_DATA = {
  exitCandidateProofIds: [
    'proof-permisos',
    'proof-incertidumbre',
    'proof-automata',
    'proof-republicacion',
  ],
  expectedExitProofIds: ['proof-permisos', 'proof-incertidumbre'],
  broadcastCandidateProofIds: [
    'proof-original',
    'proof-republicacion',
    'proof-permisos',
    'proof-borrador-previo',
    'proof-contrato-previo',
  ],
  framingOptions: [
    {
      id: 'balanced-verifiable',
      label: 'Publicar original y pruebas del engaño, conservando incertidumbre y riesgos concretos',
    },
    {
      id: 'zero-risk-claim',
      label: 'Publicar desmentido declarando que la inteligencia artificial carece de riesgos',
    },
    {
      id: 'keep-alarm-soft',
      label: 'Publicar advertencia de exterminio sin incluir las fuentes ni los contratos',
    },
  ],
  expectedFramingId: 'balanced-verifiable',
};

export const TEACHER_OPTIONAL_THINKING_GUIDE = [
  { name: 'Pensamiento lógico', link: 'P1, P10: separar qué se deduce de una premisa y dónde hay salto.' },
  { name: 'Pensamiento analítico', link: 'P3, P5: descomponer permisos y cadenas causales.' },
  { name: 'Pensamiento sistémico', link: 'P4, P8: redes de republicación y bucles de profecía.' },
  { name: 'Pensamiento crítico', link: 'P7, P11: falsabilidad y evitar la falacia genética.' },
  { name: 'Pensamiento deductivo e inductivo', link: 'P2, P10: distinguir prueba local de extrapolación.' },
  { name: 'Pensamiento deliberativo y práctico', link: 'P9, P12: decidir bajo incertidumbre con pruebas diversas.' },
  { name: 'Pensamiento creativo y divergente', link: 'P6, P9: abrir alternativas fuera del falso dilema.' },
];
