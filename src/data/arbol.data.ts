// ============================================================================
//  DATOS DEL ÁRBOL ROFÉ  ·  ÚNICO archivo a editar para actualizar el avance.
//  Actualizar el estado semana a semana = editar aquí (estados, %, fechas).
//  Nada inventado: lo que falte se marca [EDITAR].
// ============================================================================
import type { Rama, Raiz, Tronco } from '../lib/tipos'

export const meta = {
  titulo: 'Ecosistema de Automatización e IA — Fundación ROFÉ',
  subtitulo: 'Jóvenes creaTIvos · Mujeres ROFÉ',
  autor: 'Samuel Rojas',
  corteDatos: '2026-07-15',
  inicio: 'junio 2026', // ~4 semanas de trabajo al corte
}

export const kpis = [
  { etiqueta: 'Procesos automatizados en producción', valor: '8' },
  { etiqueta: 'Frentes en construcción', valor: '3' },
  { etiqueta: 'Frentes futuros identificados', valor: '8' },
  { etiqueta: 'Participantes únicos consolidados', valor: '4.553' },
  { etiqueta: 'Matrículas históricas 2023–2026', valor: '18.195' },
  { etiqueta: 'Costo mensual de infraestructura', valor: '$0' },
]

// ============ RAÍCES ============
export const raices: Raiz[] = [
  { id: 'n8n', nombre: 'n8n self-hosted (PC local)', detalle: 'Orquestador de todos los flujos. Arranca solo con la sesión de Windows (Task Scheduler). Versión 2.8.4.' },
  { id: 'tunel', nombre: 'Túnel con dominio fijo (ngrok)', detalle: 'Recibe los webhooks de Telegram y Zoom sin pagar servidor. Antes el túnel rotaba y se caía; ahora es estable.' },
  { id: 'google', nombre: 'Service Accounts Google Workspace', detalle: 'Identidad técnica por proceso para Sheets/Drive — sin usar contraseñas personales.' },
  { id: 'seguridad', nombre: 'Seguridad y privacidad', detalle: 'Los datos personales NUNCA salen a repositorios públicos: solo cifras agregadas. RLS en Supabase, pseudonimizador propio, y purga verificada de secretos en git (2026-07-14).' },
  { id: 'red', nombre: 'Red corporativa dominada', detalle: 'Patrón SSL corporativo estandarizado para Python, git y n8n — cualquier script nuevo funciona a la primera.' },
]

// ============ TRONCO ============
export const tronco: Tronco = {
  id: 'bd-central',
  nombre: 'Base de Datos Centralizada (Supabase)',
  estado: 'en-progreso',
  progreso: 70,
  lema: 'La unión de todas las fuentes de datos: decide si lo demás se construye una vez… o se reconstruye muchas veces.',
  queEs: 'Una sola fuente de verdad para toda persona que pasa por la fundación: identidad única cruzada por email/cédula, historial completo por cohorte y programa.',
  logros: [
    'MVP en producción desde 2026-07-10, con panel público en Netlify',
    '2.875 participantes históricos únicos + cohorte 2026 con identidad cruzada',
    '18.195 matrículas consolidadas (cohortes 2023–2026, programas JC y MR)',
    'Sociodemográficos integrados: 775 JC + 531 MR (99% de la cohorte 2026)',
    'ETL diario automático (n8n, 9:45 am) que corrige en origen los filtros insuficientes de Q10',
    'Cuadre verificado 9/9 exacto contra el dashboard canónico',
    'Filtro por 9 ciudades en todos los gráficos (2026-07-14)',
  ],
  falta: [
    'Incorporar las fuentes paralelas que revelen las entrevistas por departamento',
    'Diccionario de datos y reglas de escritura (quién escribe qué y dónde)',
    'Conectar el Power BI de la fundación directo a Supabase → desaparecen los exportes manuales',
    'Asistencia e interacciones (correo, formularios) como tablas de eventos',
  ],
  valor: '5 de las 7 áreas que pidió dirección son preguntas sobre participantes. Sin esta BD, cada automatización responde con una versión distinta de la verdad.',
  links: [{ etiqueta: 'Panel en producción', url: 'https://classy-pasca-eecdd6.netlify.app' }],
}

// ============ RAMAS (orden = prioridad; índice 0 = rama más baja y gruesa) ============
export const ramas: Rama[] = [
  {
    id: 'participantes',
    nombre: 'Gestión inteligente de participantes',
    prioridad: 'P2',
    estado: 'en-progreso',
    progreso: 60,
    queEs: 'Que la información de cada participante se recoja, ordene y actualice sola.',
    hojas: [
      { id: 'q10', nombre: 'Consolidación Q10', estado: 'completado', fecha: '2026-06-25',
        detalle: 'Bot de Telegram + actualización automática cada 4 horas. 1.145 estudiantes 2026 · 4.553 históricos. Antes: descargas y copiados manuales.' },
      { id: 'riesgo', nombre: 'Panel de riesgo (escritorio)', estado: 'completado', fecha: '2026-06-26',
        detalle: ' 5 vistas interactivas que cruzan avance × matrícula × asistencia. Datos sensibles solo en el PC local, jamás publicados.' },
      { id: 'retirados', nombre: 'Panel de retirados', estado: 'completado', fecha: '2026-07-02',
        detalle: 'Pipeline de estudiantes cancelados con etapa de retiro. Cohorte 2026: 82 retirados únicos (353 históricos).' },
      { id: 'bd-mr', nombre: 'Actualización diaria BD Mujeres ROFÉ', estado: 'completado', fecha: '2026-07-08',
        detalle: 'Formulario → base de datos con cruce por cédula, todos los días 9:30 am. Backfill inicial: 286 filas actualizadas + 24 nuevas detectadas.' },
      { id: 'zoom-asistencia', nombre: 'Asistencia Zoom automática', estado: 'completado', fecha: '2026-07-13',
        detalle: 'Webhooks de Zoom → 704 registros → promedio de asistencia por estudiante (490) visible en el panel de riesgo. Pendiente menor: programar el cron diario 00:00 en n8n.' },
      { id: 'alertas', nombre: 'Alertas automáticas de deserción', estado: 'pendiente',
        detalle: 'Aviso por correo/Telegram cuando alguien entra en riesgo (asistencia + avance + estado). Requiere terminar el tronco: hoy ese cruce solo existe en un script local.' },
      { id: 'recordatorios', nombre: 'Recordatorios a participantes', estado: 'pendiente',
        detalle: 'Seguimientos automáticos. Necesita contacto + estado + historial de envíos en un solo lugar (la BD).' },
    ],
  },
  {
    id: 'analitica',
    nombre: 'Analítica y toma de decisiones',
    prioridad: 'P3',
    estado: 'en-progreso',
    progreso: 55,
    queEs: 'Que dirección y los financiadores vean cifras vivas sin que nadie arme reportes a mano.',
    hojas: [
      { id: 'dashboard', nombre: 'Dashboard institucional web', estado: 'completado', fecha: '2026-06-26',
        detalle: '4 pestañas (Q10, Avance, Comparativo, Admin) + panel Mujeres ROFÉ + panel de aprobación por cohorte + tendencia con historial diario. Rediseñado a pedido del supervisor (2026-07-07) y refactorizado en 3 fases.',
        fruto: { etiqueta: 'Ver dashboard', url: 'https://fundacion-rofe.github.io/Estadisticas/dashboard/' } },
      { id: 'panel-netlify', nombre: 'Panel de datos moderno (Netlify)', estado: 'completado', fecha: '2026-07-10',
        detalle: 'Frontend Next.js sobre la BD central: filtros por ciudad/programa/cohorte, demografía, emprendimiento, historial. En mejora continua.',
        fruto: { etiqueta: 'Ver panel', url: 'https://classy-pasca-eecdd6.netlify.app' } },
      { id: 'powerbi', nombre: 'Power BI conectado a la BD viva', estado: 'pendiente',
        detalle: 'La fundación ya paga Power BI: conectarlo a Supabase elimina los exportes manuales. A mediano plazo, los dashboards propios pueden reemplazar licencias.' },
      { id: 'reportes', nombre: 'Reportes automáticos a financiadores', estado: 'pendiente',
        detalle: 'Generados desde las vistas agregadas (mismo patrón sin datos personales ya validado).' },
      { id: 'predictivo', nombre: 'Modelo predictivo de permanencia', estado: 'pendiente',
        detalle: 'Anticipar deserción entrenando con las 4 cohortes ya consolidadas. Imposible sin el tronco terminado.' },
    ],
  },
  {
    id: 'workspace',
    nombre: 'Ecosistema Google Workspace',
    prioridad: 'P4',
    estado: 'en-progreso',
    progreso: 35,
    queEs: 'Que Calendar, Gmail, Sheets y Drive trabajen solos, orquestados por n8n.',
    hojas: [
      { id: 'meet', nombre: 'Creación automática de reuniones Meet/Zoom', estado: 'pendiente',
        detalle: 'Hoy 2 asistentes lo hacen a mano. Victoria rápida: reutiliza la app de Zoom ya construida para asistencia.' },
      { id: 'zoom-youtube', nombre: 'Grabaciones Zoom → YouTube', estado: 'pendiente',
        detalle: 'Subida manual hoy. Ya documentado y viable (2026-07-03) reutilizando la misma app de Zoom.' },
      { id: 'gmail', nombre: 'Clasificación de correo + borradores con IA', estado: 'pendiente',
        detalle: 'n8n + IA. Es la misma pieza que luego envía los recordatorios a participantes.' },
      { id: 'sheets-interfaz', nombre: 'Sheets como interfaz, no como almacén', estado: 'pendiente',
        detalle: 'Migrar la lógica que hoy vive en fórmulas hacia la BD. La consolidación Q10 ya resolvió su parte.' },
    ],
  },
  {
    id: 'web-mr',
    nombre: 'Website Mujeres ROFÉ',
    prioridad: 'extra',
    estado: 'en-progreso',
    progreso: 15,
    queEs: 'Mantenimiento y evolución del sitio institucional (Angular + Express + Mongo en DigitalOcean).',
    hojas: [
      { id: 'web-mr-doc', nombre: 'Documentación inicial del sitio', estado: 'completado', fecha: '2026-07-07',
        detalle: 'Arquitectura levantada y documentada. Bloqueado por: definir alcance de cambios + clonar repos remotos.' },
    ],
  },
  {
    id: 'consultoria',
    nombre: 'Consultoría IA por departamento',
    prioridad: 'P0 — ordenado por dirección, va primero',
    estado: 'pendiente',
    progreso: 0,
    queEs: 'Entrevista individual con cada rol de la oficina para levantar tareas repetitivas, fuentes de datos paralelas y dolores → matriz necesidad × rol × frecuencia × impacto. CADA DEPARTAMENTO SE CONVIERTE EN UNA RAMA NUEVA DE ESTE ÁRBOL.',
    // Sub-ramas jóvenes con yemas — visualmente deben verse como brotes queriendo crecer:
    brotes: [
      { id: 'd-monitores', nombre: 'Monitores / monitorias' },
      { id: 'd-coordinacion', nombre: 'Coordinación' },
      { id: 'd-contabilidad', nombre: 'Contabilidad' },
      { id: 'd-programacion', nombre: 'Programación / desarrollo' },
      { id: 'd-comunicaciones', nombre: 'Comunicaciones y marketing' },
      { id: 'd-direccion', nombre: 'Dirección' },
    ],
    hojas: [],
  },
  {
    id: 'convocatorias',
    nombre: 'Convocatorias y selección',
    prioridad: 'P5',
    estado: 'pendiente',
    progreso: 0,
    queEs: 'Lectura de hojas de vida con IA, clasificación y ranking de candidatos, correos del proceso.',
    hojas: [
      { id: 'cv', nombre: 'Lectura y ranking de CVs', estado: 'pendiente',
        detalle: 'Los postulantes de hoy son los participantes de mañana: deben nacer en la BD central, no en otra hoja aislada.' },
    ],
  },
  {
    id: 'asistentes',
    nombre: 'Asistentes virtuales / WhatsApp',
    prioridad: 'P6',
    estado: 'pendiente',
    progreso: 0,
    queEs: 'Chatbot web y WhatsApp 24/7 con escalamiento humano.',
    hojas: [
      { id: 'faq', nombre: 'Bot FAQ (programas, requisitos, fechas)', estado: 'pendiente',
        detalle: 'Puede arrancar sin la BD, con base de conocimiento curada.' },
      { id: 'whatsapp', nombre: 'WhatsApp Business con consulta de estado real', estado: 'pendiente',
        detalle: '"¿Cómo va mi curso?" solo tiene respuesta real si el bot consulta la BD. API de Meta tiene costo — presupuestar.' },
    ],
  },
  {
    id: 'documental',
    nombre: 'Organización documental institucional',
    prioridad: 'P7',
    estado: 'pendiente',
    progreso: 10,
    queEs: 'Clasificación y etiquetado automático en Drive, resúmenes de informes.',
    hojas: [
      { id: 'pseudonimizador', nombre: 'Pseudonimizador web', estado: 'completado', fecha: '2026-06-30',
        detalle: 'Compartir Excel sin exponer datos personales: procesa 22 MB / 44 pestañas directamente en el navegador. Ya publicado; pendiente demo al equipo.',
        fruto: { etiqueta: 'Ver herramienta', url: '[EDITAR: URL del pseudonimizador en GitHub Pages]' } },
      { id: 'drive', nombre: 'Clasificación documental en Drive', estado: 'pendiente',
        detalle: 'Workflow n8n + IA autocontenido. Buen candidato a victoria rápida según lo que digan las entrevistas.' },
    ],
  },
  {
    id: 'marketing',
    nombre: 'Marketing y difusión',
    prioridad: 'P8',
    estado: 'pendiente',
    progreso: 0,
    queEs: 'Generación de contenidos, correos masivos y segmentación de audiencias.',
    hojas: [
      { id: 'segmentacion', nombre: 'Segmentación de audiencias', estado: 'pendiente',
        detalle: 'Segmentar = consultar la BD por cohorte, ciudad, estado, programa. Depende del tronco.' },
      { id: 'contenidos', nombre: 'Generación de contenidos con IA', estado: 'pendiente',
        detalle: 'Puede avanzar en paralelo. Área candidata al plan de contratación futuro — hoy no hay quien la opere.' },
    ],
  },
]

// ============ PANEL: ROLES (anillos del tronco) ============
export const roles = {
  mensaje: '1 persona · 7 roles',
  nota: 'El cargo contratado es el primero de la lista. El plan de contratación futuro (p. ej. marketing) libera ramas para que el árbol crezca más rápido.',
  items: [
    { rol: 'Soporte técnico', nota: 'El cargo contratado' },
    { rol: 'Backend / ETL', nota: 'Python: pipelines Q10 → Sheets → Supabase' },
    { rol: 'Frontend', nota: 'Dashboard institucional + panel Next.js en Netlify' },
    { rol: 'Ingeniería y análisis de datos', nota: 'BD central con identidad única, 4 cohortes, cuadre 9/9 verificado' },
    { rol: 'DevOps', nota: 'n8n self-hosted, túnel fijo, arranque automático, deploy continuo' },
    { rol: 'Seguridad y privacidad', nota: 'Publicación sin PII, RLS, pseudonimizador, purga de secretos en git' },
    { rol: 'Consultoría IA interna', nota: 'Entrevistas por departamento ordenadas por dirección (P0)' },
  ],
}

// ============ PANEL: AHORRO (cifras de referencia — Samuel las ajusta) ============
export const ahorro = {
  nota: 'Cifras mensuales de referencia en USD — [EDITAR] antes de presentar.',
  items: [
    { propio: 'n8n self-hosted en PC local', evita: 'n8n Cloud / Zapier / Make', usdMes: '[EDITAR ~20–50]' },
    { propio: 'Dashboards web propios (GitHub Pages + Netlify, gratis)', evita: 'Licencias Power BI Pro por usuario que solo consulta', usdMes: '[EDITAR ~14/usuario]' },
    { propio: 'Supabase capa gratuita', evita: 'Base de datos gestionada de pago', usdMes: '[EDITAR ~25]' },
    { propio: 'Túnel ngrok gratuito con dominio fijo', evita: 'Servidor/VPS para webhooks', usdMes: '[EDITAR ~6–12]' },
  ],
}

// ============ PANEL: USO DE IA ============
export const usoIA = {
  hoy: [
    'Desarrollo asistido con Claude Code: 8 procesos en producción + BD central + 2 frontends, construidos por 1 persona en ~4 semanas',
    'Documentación viva: cada sesión de trabajo queda registrada en bitácora y notas de proceso (Obsidian)',
  ],
  siguiente: [
    'Alertas de deserción con criterio (cruce asistencia × avance × estado)',
    'Clasificación de correos y borradores automáticos (Gmail + n8n)',
    'Lectura y ranking de hojas de vida en convocatorias',
    'Chatbot FAQ / WhatsApp consultando el estado real del participante',
    'Clasificación documental en Drive y resúmenes automáticos de informes',
  ],
}

// ============ TIMELINE DE HITOS (para la franja inferior) ============
export const hitos = [
  { fecha: '2026-06-25', hito: 'Consolidación Q10 automática (bot + cada 4 h)', nodo: 'q10' },
  { fecha: '2026-06-26', hito: 'Dashboard institucional en línea + panel de riesgo', nodo: 'dashboard' },
  { fecha: '2026-06-30', hito: 'Pseudonimizador web publicado', nodo: 'pseudonimizador' },
  { fecha: '2026-07-02', hito: 'Pipeline de retirados + panel público', nodo: 'retirados' },
  { fecha: '2026-07-07', hito: 'Panel de aprobación por cohorte + rediseño de pestañas (pedido del supervisor)', nodo: 'dashboard' },
  { fecha: '2026-07-08', hito: 'Actualización diaria BD Mujeres ROFÉ', nodo: 'bd-mr' },
  { fecha: '2026-07-09', hito: 'Retirados 2026 con etapa de retiro + funnel de retención', nodo: 'retirados' },
  { fecha: '2026-07-10', hito: 'BD central: MVP en producción (Netlify) + doc de prioridades P0–P8', nodo: 'bd-central' },
  { fecha: '2026-07-13', hito: 'Asistencia Zoom automática de punta a punta', nodo: 'zoom-asistencia' },
  { fecha: '2026-07-14', hito: 'Filtro por ciudad en todo el panel + purga de seguridad en git', nodo: 'panel-netlify' },
]

// ============ NARRATIVA DEL MODO PRESENTACIÓN (8 pasos) ============
export const tour = [
  { foco: 'raices', titulo: 'Las raíces', texto: 'Todo esto corre solo, en infraestructura propia de costo $0: n8n local, túnel fijo, arranque automático.' },
  { foco: 'tronco', titulo: 'El tronco: la BD central', texto: 'La unión de toda la data. 70% construida, con cuadre exacto 9/9 verificado. Es el prerrequisito de casi todo lo demás.' },
  { foco: 'participantes', titulo: 'Gestión de participantes', texto: 'Cinco procesos ya corren solos todos los días: Q10, riesgo, retirados, BD Mujeres ROFÉ y asistencia Zoom.' },
  { foco: 'analitica', titulo: 'Analítica en vivo', texto: 'Dos paneles públicos ya funcionando, alimentados solos. Cifras vivas sin armar reportes a mano.' },
  { foco: 'timeline', titulo: 'El ritmo', texto: 'Todo esto en aproximadamente 4 semanas de trabajo.' },
  { foco: 'roles', titulo: '1 persona · 7 roles', texto: 'Una sola persona, contratada como soporte técnico, cubre backend, frontend, datos, DevOps, seguridad y consultoría IA.' },
  { foco: 'ahorro', titulo: 'Hecho propio y local', texto: 'Infraestructura propia frente a licencias de pago: el costo mensual de operación es $0.' },
  { foco: 'consultoria', titulo: 'El árbol sigue creciendo', texto: 'Cada departamento es una rama nueva: consultoría IA, convocatorias, WhatsApp, documental, marketing. Con tiempo y recursos, el árbol crece.' },
]
