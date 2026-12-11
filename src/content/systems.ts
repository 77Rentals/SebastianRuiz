import type { Pair, System } from './types'

/* The systems board. `core` systems are the transferable ones a recruiter should
   see first; the rest sit under "More builds". Prose stays in plain words
   (technical names belong in `stack`). Facts come from the CV: reframe, never invent. */

const deployed77: Pair = {
  en: 'Deployed at: 77Rentals, my short-term-rental company in 3 cities',
  es: 'Implementado en: 77Rentals, mi empresa de rentas cortas en 3 ciudades',
}

const same = (s: string): Pair => ({ en: s, es: s })

export const systems: System[] = [
  {
    id: 'whatsapp',
    group: 'core',
    tab: { en: 'WhatsApp operations agent', es: 'Agente de operaciones por WhatsApp' },
    name: {
      en: 'WhatsApp operations agent on a live business system',
      es: 'Agente de operaciones por WhatsApp sobre un sistema de negocio en tiempo real',
    },
    status: { en: 'In production', es: 'En producción' },
    deployedAt: deployed77,
    facts: {
      what: {
        en: 'Answers the team in WhatsApp from live booking and payment data. It reads images, PDFs and voice notes, and drafts changes to records.',
        es: 'Responde al equipo en WhatsApp con datos de reservas y pagos en tiempo real. Lee imágenes, PDF y notas de voz, y prepara borradores de cambios en los registros.',
      },
      where: {
        en: 'On a cloud VM, connected to the booking system (Stays). It monitors itself: a check every 5 minutes restarts it when the WhatsApp link drops and sends a phone alert with a Claude-written diagnosis.',
        es: 'En una VM en la nube, conectado al sistema de reservas (Stays). Se monitorea solo: una revisión cada 5 minutos lo reinicia si se cae la conexión con WhatsApp y manda una alerta al celular con un diagnóstico escrito por Claude.',
      },
      safeguard: {
        en: 'Nothing is written until a person confirms. A voice note never counts as a confirmation.',
        es: 'Nada se escribe hasta que una persona confirma. Una nota de voz nunca cuenta como confirmación.',
      },
    },
    steps: [
      {
        lane: 'people',
        kind: 'step',
        title: { en: 'A teammate asks in the WhatsApp group', es: 'Alguien del equipo pregunta en el grupo de WhatsApp' },
        more: { en: 'Bookings, availability, prices or balances', es: 'Reservas, disponibilidad, precios o saldos' },
      },
      {
        lane: 'data',
        kind: 'step',
        title: { en: 'Live data is read from the booking system', es: 'Se leen los datos en tiempo real del sistema de reservas' },
      },
      {
        lane: 'agent',
        kind: 'step',
        title: { en: 'The agent answers in the group', es: 'El agente responde en el grupo' },
        more: { en: 'By voice note if asked', es: 'Con nota de voz si se lo piden' },
      },
      {
        lane: 'agent',
        kind: 'step',
        title: { en: 'It drafts a booking or payment change', es: 'Prepara el borrador de un cambio de reserva o de pago' },
        more: { en: 'Nothing is written yet', es: 'Todavía no se escribe nada' },
      },
      {
        lane: 'people',
        kind: 'gate',
        title: { en: 'A person has to confirm', es: 'Una persona tiene que confirmar' },
        more: { en: 'A voice note never counts as a confirmation', es: 'Una nota de voz nunca cuenta como confirmación' },
        approve: { en: 'Confirm the change', es: 'Confirmar el cambio' },
      },
      {
        lane: 'data',
        kind: 'step',
        title: { en: 'Only now is the change written', es: 'Solo ahora se escribe el cambio' },
      },
    ],
    stack: [
      same('TypeScript'),
      same('Node.js'),
      { en: 'Claude API (tool use, vision)', es: 'API de Claude (tool use, visión)' },
      same('ElevenLabs'),
      same('Baileys'),
      same('systemd'),
      { en: 'GCP VM', es: 'VM de GCP' },
    ],
  },
  {
    id: 'sales',
    group: 'core',
    tab: { en: 'Sales research and outreach agent', es: 'Agente de investigación y prospección comercial' },
    name: { en: 'Sales research and outreach agent', es: 'Agente de investigación y prospección comercial' },
    status: { en: 'Thankz Global Staffing', es: 'Thankz Global Staffing' },
    facts: {
      what: {
        en: 'Researches each hiring lead, verifies the email in Apollo and drafts outreach in the house voice.',
        es: 'Investiga cada lead, verifica el correo en Apollo y redacta el mensaje de prospección con la voz de la empresa.',
      },
      where: {
        en: 'In Claude Code, inside the sales work I lead at Thankz Global Staffing.',
        es: 'En Claude Code, dentro del trabajo comercial que lidero en Thankz Global Staffing.',
      },
      safeguard: {
        en: 'A person reviews and sends every message.',
        es: 'Una persona revisa y envía cada mensaje.',
      },
    },
    steps: [
      {
        lane: 'agent',
        kind: 'step',
        title: { en: 'The agent researches a hiring lead', es: 'El agente investiga un lead' },
      },
      {
        lane: 'data',
        kind: 'step',
        title: { en: 'It verifies the email in Apollo', es: 'Verifica el correo en Apollo' },
      },
      {
        lane: 'agent',
        kind: 'step',
        title: { en: 'It drafts outreach in the house voice', es: 'Redacta el mensaje con la voz de la empresa' },
        more: { en: 'A draft, not a sent message', es: 'Un borrador, no un mensaje enviado' },
      },
      {
        lane: 'people',
        kind: 'gate',
        title: { en: 'A person reviews and sends every message', es: 'Una persona revisa y envía cada mensaje' },
        approve: { en: 'Review and send', es: 'Revisar y enviar' },
      },
    ],
    stack: [{ en: 'Claude Code subagent', es: 'Subagente de Claude Code' }, same('Apollo')],
  },
  {
    id: 'trade',
    group: 'core',
    tab: { en: 'Excel-to-Python migration', es: 'Migración de Excel a Python' },
    name: {
      en: 'Excel/VBA-to-Python migration for regulatory filings',
      es: 'Migración de Excel/VBA a Python para trámites regulatorios',
    },
    status: { en: 'Project lead', es: 'Líder del proyecto' },
    facts: {
      what: {
        en: "Replaces an Excel/VBA model with Python for a manufacturing exporter's filings under Colombia's Plan Vallejo raw-material replenishment program (MinCIT/VUCE).",
        es: 'Reemplaza un modelo en Excel/VBA por Python para los trámites de una empresa manufacturera exportadora en el programa de reposición de materias primas del Plan Vallejo (MinCIT/VUCE).',
      },
      where: {
        en: 'A project I lead: I own the requirements and the prompts, and a developer writes the code.',
        es: 'Un proyecto que lidero: yo defino los requerimientos y los prompts, y una desarrolladora escribe el código.',
      },
      safeguard: {
        en: 'Every calculation is checked against the old model before Python replaces it.',
        es: 'Cada cálculo se verifica contra el modelo anterior antes de que Python lo reemplace.',
      },
    },
    steps: [
      {
        lane: 'people',
        kind: 'step',
        title: { en: 'I define the requirements and the prompts', es: 'Yo defino los requerimientos y los prompts' },
      },
      {
        lane: 'people',
        kind: 'step',
        title: { en: 'A developer writes the code', es: 'Una desarrolladora escribe el código' },
      },
      {
        lane: 'data',
        kind: 'step',
        title: { en: 'The Python model produces each calculation', es: 'El modelo en Python produce cada cálculo' },
      },
      {
        lane: 'people',
        kind: 'gate',
        title: { en: 'Every calculation is checked against the old model', es: 'Cada cálculo se verifica contra el modelo anterior' },
        approve: { en: 'Check against the old model', es: 'Verificar contra el modelo anterior' },
      },
      {
        lane: 'data',
        kind: 'step',
        title: { en: 'Only then does Python replace Excel/VBA', es: 'Solo entonces Python reemplaza a Excel/VBA' },
      },
    ],
    stack: [
      same('Python'),
      same('Claude Code'),
      { en: 'Verification against the legacy model', es: 'Verificación contra el modelo anterior' },
    ],
  },
  {
    id: 'team',
    group: 'core',
    tab: { en: '14-agent operations team', es: 'Equipo de operaciones de 14 agentes' },
    name: { en: '14-agent operations team', es: 'Equipo de operaciones de 14 agentes' },
    status: { en: '14 specialized agents', es: '14 agentes especializados' },
    deployedAt: deployed77,
    facts: {
      what: {
        en: "Specialized agents audit third-party platforms (Airbnb, Booking.com, Despegar) and the core booking system, test prices from the customer's side, draft customer replies, keep one ops tracker and check that every scheduled job is running.",
        es: 'Agentes especializados auditan plataformas de terceros (Airbnb, Booking.com, Despegar) y el sistema central de reservas, prueban precios desde el lado del cliente, redactan respuestas a clientes, llevan un tablero único de operaciones y comprueban que cada tarea programada se está ejecutando.',
      },
      where: {
        en: "In Claude Code, working through the browser and the platforms' APIs.",
        es: 'En Claude Code, trabajando desde el navegador y con las API de las plataformas.',
      },
      safeguard: {
        en: 'The price tester never books, and no agent sends a reply or a post. A person approves what goes out.',
        es: 'El probador de precios nunca reserva, y ningún agente envía una respuesta ni un post. Una persona aprueba lo que sale.',
      },
    },
    steps: [
      {
        lane: 'agent',
        kind: 'step',
        title: { en: 'Platform agents audit listings, prices and sync', es: 'Los agentes de plataforma auditan anuncios, precios y sincronización' },
      },
      {
        lane: 'data',
        kind: 'step',
        title: { en: 'They work through the browser and the APIs', es: 'Trabajan desde el navegador y por API' },
      },
      {
        lane: 'agent',
        kind: 'limit',
        title: { en: 'The price tester records what a customer is shown', es: 'El probador de precios registra lo que ve un cliente' },
        more: { en: 'It never books', es: 'Nunca reserva' },
      },
      {
        lane: 'agent',
        kind: 'limit',
        title: { en: 'Review replies are drafted and posts are staged', es: 'Las respuestas a reseñas quedan en borrador y los posts, listos' },
        more: { en: 'The agent never sends them', es: 'El agente nunca los envía' },
      },
      {
        lane: 'people',
        kind: 'gate',
        title: { en: 'Findings come back ranked by booking impact', es: 'Los hallazgos llegan ordenados por impacto en reservas' },
        more: { en: 'A person approves what goes out', es: 'Una persona aprueba lo que sale' },
        approve: { en: 'Review and approve', es: 'Revisar y aprobar' },
      },
      {
        lane: 'agent',
        kind: 'step',
        title: { en: 'A coordinating agent keeps one shared tracker', es: 'Un agente coordinador lleva un tablero único' },
        more: { en: 'And chases open items', es: 'Y persigue los pendientes' },
      },
    ],
    stack: [
      { en: 'Claude Code subagents', es: 'Subagentes de Claude Code' },
      same('Claude in Chrome'),
      { en: 'Stays API', es: 'API de Stays' },
      same('PriceLabs'),
    ],
  },
  {
    id: 'starbridge',
    group: 'more',
    tab: { en: 'Public-procurement intelligence', es: 'Inteligencia de contratación pública' },
    name: { en: 'Public-procurement intelligence (prototype)', es: 'Inteligencia de contratación pública (prototipo)' },
    status: { en: 'Prototype', es: 'Prototipo' },
    facts: {
      what: {
        en: 'Live SECOP II open data with opportunity search, award history per buyer and Claude-written bid/no-bid briefs, for companies selling to Colombian government, education and health buyers.',
        es: 'Datos abiertos de SECOP II en tiempo real con búsqueda de oportunidades, historial de adjudicaciones por entidad y resúmenes escritos por Claude para decidir si licitar, para empresas que le venden al gobierno, educación y salud en Colombia.',
      },
      where: {
        en: 'A working prototype called StarbridgeCO, not a production system.',
        es: 'Un prototipo funcional llamado StarbridgeCO, no un sistema en producción.',
      },
      safeguard: {
        en: 'It writes the brief. The company decides whether to bid.',
        es: 'Escribe el resumen. La empresa decide si licita.',
      },
    },
    steps: [
      {
        lane: 'data',
        kind: 'step',
        title: { en: 'Live SECOP II data is ingested', es: 'Se ingieren datos de SECOP II en tiempo real' },
      },
      {
        lane: 'data',
        kind: 'step',
        title: {
          en: 'Opportunity search, award history per buyer and a contact directory',
          es: 'Búsqueda de oportunidades, historial de adjudicaciones por entidad y directorio de contactos',
        },
      },
      {
        lane: 'agent',
        kind: 'step',
        title: { en: 'Claude writes a bid/no-bid brief', es: 'Claude escribe un resumen para decidir si licitar' },
      },
      {
        lane: 'people',
        kind: 'step',
        title: { en: 'The company reads the brief and decides whether to bid', es: 'La empresa lee el resumen y decide si licita' },
      },
    ],
    stack: [same('Python'), same('FastAPI'), { en: 'Claude API', es: 'API de Claude' }, { en: 'SECOP II open data', es: 'Datos abiertos de SECOP II' }],
  },
  {
    id: 'scout',
    group: 'more',
    tab: { en: 'Scheduled research agent', es: 'Agente de investigación programado' },
    name: {
      en: 'Scheduled research agent with least-privilege tools',
      es: 'Agente de investigación programado con herramientas mínimas',
    },
    status: { en: 'Deployed on a Raspberry Pi', es: 'Desplegado en una Raspberry Pi' },
    facts: {
      what: {
        en: 'Designed to run each morning: it ranks new AI events and programs against my profile, skips anything seen in the last 60 days and sends a digest of up to 5 to WhatsApp.',
        es: 'Diseñado para ejecutarse cada mañana: ordena eventos y programas de IA nuevos según mi perfil, descarta lo visto en los últimos 60 días y manda por WhatsApp un resumen de hasta 5 opciones.',
      },
      where: {
        en: 'Deployed on a Raspberry Pi and started by a scheduled timer. Unit-tested.',
        es: 'Desplegado en una Raspberry Pi y arrancado por un timer programado. Con pruebas unitarias.',
      },
      safeguard: {
        en: 'Its only tools are web search and reading pages. It cannot register, submit a form or message anyone.',
        es: 'Sus únicas herramientas son buscar en la web y leer páginas. No puede inscribirse, enviar formularios ni escribirle a nadie.',
      },
    },
    steps: [
      {
        lane: 'data',
        kind: 'step',
        title: { en: 'A scheduled timer starts Claude Code', es: 'Un timer programado arranca Claude Code' },
      },
      {
        lane: 'agent',
        kind: 'limit',
        title: { en: 'It can only search and read the web', es: 'Solo puede buscar y leer en la web' },
        more: { en: 'Those are its only tools', es: 'Son sus únicas herramientas' },
      },
      {
        lane: 'agent',
        kind: 'step',
        title: { en: 'It ranks what it finds', es: 'Ordena lo que encuentra' },
        more: { en: 'And skips anything seen in the last 60 days', es: 'Y descarta lo visto en los últimos 60 días' },
      },
      {
        lane: 'people',
        kind: 'step',
        title: { en: 'A digest of up to 5 items arrives on WhatsApp', es: 'Llega por WhatsApp un resumen de hasta 5 opciones' },
      },
      {
        lane: 'agent',
        kind: 'limit',
        title: {
          en: 'It never registers, submits a form or messages anyone',
          es: 'Nunca se inscribe, envía formularios ni le escribe a nadie',
        },
      },
    ],
    stack: [
      { en: 'Claude Code (headless)', es: 'Claude Code (headless)' },
      { en: 'Python stdlib', es: 'Python estándar' },
      { en: 'systemd timer', es: 'Timer de systemd' },
      { en: 'Unit tests', es: 'Pruebas unitarias' },
    ],
  },
  {
    id: 'voice',
    group: 'more',
    tab: { en: 'Bilingual voice agent', es: 'Agente de voz bilingüe' },
    name: {
      en: 'Bilingual real-time voice agent on edge hardware',
      es: 'Agente de voz bilingüe en tiempo real sobre hardware local',
    },
    status: { en: 'Raspberry Pi 4', es: 'Raspberry Pi 4' },
    facts: {
      what: {
        en: 'A talking portrait (Retrato Mágico): a guest asks a question out loud and a Claude character answers in its own voice, in English or Spanish, searching the web when it needs to.',
        es: 'Un retrato parlante (Retrato Mágico): el huésped pregunta en voz alta y un personaje hecho con Claude responde con su propia voz, en español o inglés, y busca en la web cuando lo necesita.',
      },
      where: {
        en: 'On a Raspberry Pi 4 set up as a kiosk, with a motion sensor that triggers its greetings.',
        es: 'En una Raspberry Pi 4 configurada como quiosco, con un sensor de movimiento que activa sus saludos.',
      },
      safeguard: { en: 'No audio is stored.', es: 'No se guarda ningún audio.' },
    },
    steps: [
      {
        lane: 'people',
        kind: 'step',
        title: { en: 'A guest presses a button and asks out loud', es: 'El huésped oprime un botón y pregunta en voz alta' },
      },
      {
        lane: 'data',
        kind: 'step',
        title: { en: 'Speech-to-text turns the question into text', es: 'Speech-to-text convierte la pregunta en texto' },
      },
      {
        lane: 'agent',
        kind: 'step',
        title: { en: 'A Claude character answers', es: 'Un personaje hecho con Claude responde' },
        more: { en: 'With a web-search tool', es: 'Con una herramienta de búsqueda web' },
      },
      {
        lane: 'data',
        kind: 'step',
        title: { en: 'An ElevenLabs voice speaks the answer', es: 'Una voz de ElevenLabs dice la respuesta' },
      },
      {
        lane: 'agent',
        kind: 'limit',
        title: { en: 'Guest audio is never stored', es: 'El audio del huésped nunca se guarda' },
      },
    ],
    stack: [
      same('Python'),
      { en: 'Claude API (web search)', es: 'API de Claude (búsqueda web)' },
      same('ElevenLabs'),
      same('systemd'),
      { en: 'Chromium kiosk', es: 'Quiosco en Chromium' },
      same('Raspberry Pi 4'),
    ],
  },
  {
    id: 'media',
    group: 'more',
    tab: { en: 'Media automation', es: 'Automatización de medios' },
    name: {
      en: 'Media automation with agent QA and cost caps',
      es: 'Automatización de medios con QA de agentes y topes de costo',
    },
    status: { en: 'Runs unattended on a Raspberry Pi', es: 'Funciona sin supervisión en una Raspberry Pi' },
    facts: {
      what: {
        en: 'Two builds. Nine agents take a short explainer video from script to render, with agent QA at each stage: hook scoring, a PASS/FAIL check of every frame and a viewer-style review. A scheduled pipeline finds highlights in long videos and cuts captioned clips.',
        es: 'Dos proyectos. Nueve agentes llevan un video explicativo corto del guion al render, con QA de agentes en cada etapa: calificación de ganchos, revisión PASS/FAIL de cada frame y una revisión como la haría el público. Un pipeline programado encuentra los mejores momentos en videos largos y corta clips con subtítulos.',
      },
      where: {
        en: 'On a Raspberry Pi, on scheduled timers, one render job at a time.',
        es: 'En una Raspberry Pi, con timers programados, un render a la vez.',
      },
      safeguard: {
        en: 'The clip pipeline is capped at 6 clips and about $13 of API spend a day and never publishes. I review and post every video.',
        es: 'El pipeline de clips tiene tope de 6 clips y unos US$13 de gasto en APIs al día, y nunca publica. Yo reviso y publico cada video.',
      },
    },
    steps: [
      {
        lane: 'data',
        kind: 'step',
        title: { en: 'Scheduled timers start each run', es: 'Los timers programados arrancan cada ejecución' },
      },
      {
        lane: 'agent',
        kind: 'step',
        title: { en: 'Agents find the highlights or shape the script', es: 'Los agentes encuentran los mejores momentos o pulen el guion' },
        more: { en: 'A story editor and a hook tester work on each script', es: 'Un editor de historia y un probador de ganchos trabajan cada guion' },
      },
      {
        lane: 'data',
        kind: 'step',
        title: { en: 'Rendering happens on the Raspberry Pi', es: 'El render se hace en la Raspberry Pi' },
        more: { en: 'One job at a time', es: 'Un trabajo a la vez' },
      },
      {
        lane: 'agent',
        kind: 'step',
        title: { en: 'Checker agents review every frame and the finished video', es: 'Agentes revisores miran cada frame y el video terminado' },
        more: { en: 'Blank frames, dead air and story jumps get flagged', es: 'Marcan frames vacíos, silencios y saltos de historia' },
      },
      {
        lane: 'agent',
        kind: 'limit',
        title: {
          en: 'The clip pipeline stops at 6 clips and about $13 of API spend a day',
          es: 'El pipeline de clips se detiene en 6 clips y unos US$13 de gasto en APIs al día',
        },
      },
      {
        lane: 'agent',
        kind: 'limit',
        title: { en: 'Nothing is published on its own', es: 'Nada se publica por su cuenta' },
      },
      {
        lane: 'people',
        kind: 'gate',
        title: { en: 'I review and post every video', es: 'Yo reviso y publico cada video' },
        approve: { en: 'Review and post', es: 'Revisar y publicar' },
      },
    ],
    stack: [
      same('Python'),
      { en: 'Claude API', es: 'API de Claude' },
      { en: 'Claude Code subagents (Fable, Sonnet)', es: 'Subagentes de Claude Code (Fable, Sonnet)' },
      same('Deepgram'),
      same('ElevenLabs'),
      same('ffmpeg'),
      { en: 'headless Chromium', es: 'Chromium headless' },
      { en: 'systemd timers', es: 'Timers de systemd' },
      same('Raspberry Pi'),
    ],
  },
]
