import type { Capability, Lane, Pair } from './types'

/* Every visible string that is not a list item lives here, in both languages.
   Facts come from the CV (cv/build_cv.py, cv/build_cv_es.py). Reframe, never invent.
   Spanish uses "US$" for dollar amounts: in Colombia a bare "$" means pesos. */

export const links = {
  cv: { en: '/cv/Sebastian_Ruiz_CV.pdf', es: '/cv/Sebastian_Ruiz_CV_ES.pdf' } satisfies Pair,
  email: 'sebastianrmconsulting@gmail.com',
  whatsapp: 'https://wa.me/573502053147',
  phone: '+57 350 205 3147',
  linkedin: 'https://www.linkedin.com/in/juansruiz11/',
  linkedinLabel: 'linkedin.com/in/juansruiz11',
  rentals: 'https://www.77rentals.com',
  portrait: '/assets/seb-portrait.jpg',
}

export const meta = {
  home: {
    title: {
      en: 'Sebastian Ruiz | AI Implementation & Automation Lead',
      es: 'Sebastian Ruiz | Líder de Implementación y Automatización con IA',
    },
    description: {
      en: 'Sebastian Ruiz builds production AI agents with Claude Code and the Claude API and gets teams to use them, with human approval, spend caps and test modes. Bilingual EN/ES, based in Bogotá, Colombia. 8+ years of B2B sales across the US and LATAM.',
      es: 'Sebastian Ruiz construye agentes de IA en producción con Claude Code y la API de Claude y logra que los equipos los usen, con aprobación humana, topes de gasto y modos de prueba. Bilingüe EN/ES, en Bogotá, Colombia. Más de 8 años de ventas B2B en EE. UU. y LATAM.',
    },
  },
  journey: {
    title: { en: 'My journey | Sebastian Ruiz', es: 'Mi historia | Sebastian Ruiz' },
    description: {
      en: 'From Bogotá to Tampa, Shanghai and Silicon Valley: the story of Sebastian Ruiz, a bilingual AI implementation and automation lead in Colombia who builds production AI agents with Claude Code and the Claude API.',
      es: 'De Bogotá a Tampa, Shanghái y Silicon Valley: la historia de Sebastian Ruiz, líder bilingüe de implementación y automatización con IA en Colombia, que construye agentes de IA en producción con Claude Code y la API de Claude.',
    },
  },
}

/** The role line, used in the hero, the mid-page band and the footer. */
export const openTo = {
  roles: {
    en: 'Open to AI implementation, solutions and automation roles',
    es: 'Abierto a roles de implementación, soluciones y automatización con IA',
  },
  where: { en: 'Colombia or remote LATAM', es: 'Colombia o remoto en LATAM' },
}

export const nav = {
  skip: { en: 'Skip to content', es: 'Saltar al contenido' },
  main: { en: 'Main', es: 'Principal' },
  menu: { en: 'Menu', es: 'Menú' },
  switchLang: { en: 'Cambiar a español', es: 'Switch to English' },
  items: [
    { href: '/#ai-systems', label: { en: 'Systems', es: 'Sistemas' } },
    { href: '/#experience', label: { en: 'Experience', es: 'Experiencia' } },
    { href: '/#agents', label: { en: 'Agents', es: 'Agentes' } },
    { href: '/#education', label: { en: 'Credentials', es: 'Credenciales' } },
    { href: '/journey.html', label: { en: 'My journey', es: 'Mi historia' } },
    { href: '/#contact', label: { en: 'Contact', es: 'Contacto' } },
  ],
  downloadCv: { en: 'Download CV', es: 'Descargar CV' },
  cvShort: { en: 'CV', es: 'CV' },
}

export const footer = {
  role: { en: 'AI Implementation & Automation Lead. Bogotá, Colombia.', es: 'Líder de Implementación y Automatización con IA. Bogotá, Colombia.' },
  built: { en: 'Built with Claude Code.', es: 'Hecho con Claude Code.' },
  label: { en: 'Footer', es: 'Pie de página' },
  columns: {
    cv: { en: 'CV', es: 'CV' },
    site: { en: 'Site', es: 'Sitio' },
    contact: { en: 'Contact', es: 'Contacto' },
  },
  cvEn: { en: 'Download in English', es: 'Descargar en inglés' },
  cvEs: { en: 'Download in Spanish', es: 'Descargar en español' },
  systems: { en: 'Systems', es: 'Sistemas' },
  experience: { en: 'Experience', es: 'Experiencia' },
  journey: { en: 'My journey', es: 'Mi historia' },
  email: { en: 'Email', es: 'Correo' },
}

export const hero = {
  role: { en: 'AI Implementation & Automation Lead', es: 'Líder de Implementación y Automatización con IA' },
  statement: {
    en: 'I build AI agents and get teams to use them.',
    es: 'Construyo agentes de IA y logro que los equipos los usen.',
  },
  sub: {
    en: 'At Thankz Global Staffing, agentic workflows let a team of 2 handle the output of an 8-person SDR org. In my own company, a WhatsApp agent answers from live booking data and changes nothing until a person confirms. Built with Claude Code and the Claude API.',
    es: 'En Thankz Global Staffing, los flujos de IA agéntica permiten que un equipo de 2 personas maneje la producción de un equipo de 8 SDRs. En mi propia empresa, un agente de WhatsApp responde con datos de reservas en tiempo real y no cambia nada hasta que una persona confirma. Hecho con Claude Code y la API de Claude.',
  },
  contact: { en: 'Contact me', es: 'Contáctame' },
  portraitAlt: { en: 'Portrait of Sebastian Ruiz', es: 'Retrato de Sebastian Ruiz' },
}

/* The hero diagram: real inputs flow into the agents, every path crosses the
   yellow approval node, and only then becomes an outcome. Labels name the kind
   of system, with the real tool in brackets. */
export const pipeline = {
  label: {
    en: 'How the agents are wired: sources feed the agents, a person approves, and only then is there an outcome.',
    es: 'Cómo están conectados los agentes: las fuentes alimentan a los agentes, una persona aprueba y solo entonces hay un resultado.',
  },
  columns: {
    sources: { en: 'Sources', es: 'Fuentes' },
    agents: { en: 'Agents', es: 'Agentes' },
    gate: { en: 'A person', es: 'Una persona' },
    outcomes: { en: 'Outcomes', es: 'Resultados' },
  },
  sources: [
    { id: 's0', label: { en: 'Team chat (WhatsApp)', es: 'Chat del equipo (WhatsApp)' } },
    { id: 's1', label: { en: 'Live business system (booking API)', es: 'Sistema del negocio en tiempo real (API de reservas)' } },
    { id: 's2', label: { en: 'Third-party platforms', es: 'Plataformas de terceros' } },
    { id: 's3', label: { en: 'CRM and lead data (Apollo)', es: 'CRM y datos de leads (Apollo)' } },
  ],
  agents: [
    { id: 'a0', label: { en: 'Operations agent', es: 'Agente de operaciones' } },
    { id: 'a1', label: { en: '14-agent specialist team', es: 'Equipo de 14 agentes especializados' } },
    { id: 'a2', label: { en: 'Sales research and outreach agent', es: 'Agente de investigación y prospección comercial' } },
  ],
  gate: { id: 'gate', label: { en: 'A person approves', es: 'Una persona aprueba' } },
  outcomes: [
    { id: 'o0', label: { en: 'Record changes, confirmed by a person', es: 'Cambios en registros, confirmados por una persona' } },
    { id: 'o1', label: { en: 'Findings ranked by impact', es: 'Hallazgos ordenados por impacto' } },
    { id: 'o2', label: { en: 'Outreach a person reviews and sends', es: 'Mensajes que una persona revisa y envía' } },
  ],
  edges: [
    ['s0', 'a0'], ['s1', 'a0'], ['s1', 'a1'], ['s2', 'a1'], ['s3', 'a2'],
    ['a0', 'gate'], ['a1', 'gate'], ['a2', 'gate'],
    ['gate', 'o0'], ['gate', 'o1'], ['gate', 'o2'],
  ] as [string, string][],
  running: {
    title: { en: 'Running unattended', es: 'Funcionan sin supervisión' },
    items: [
      { en: 'The operations agent and its health monitor, on a cloud VM', es: 'El agente de operaciones y su monitor de salud, en una VM en la nube' },
      { en: 'Media pipelines on a Raspberry Pi, with daily caps', es: 'Pipelines de medios en una Raspberry Pi, con topes diarios' },
    ],
  },
}

export const results = {
  title: { en: 'Results', es: 'Resultados' },
  dotsLabel: { en: 'Eight circles, two of them filled', es: 'Ocho círculos, dos de ellos rellenos' },
  teamLine: {
    en: 'A team of 2 handling the output of an 8-person SDR org.',
    es: 'Un equipo de 2 con la producción de un equipo de 8 SDRs.',
  },
  teamNote: {
    en: 'At Thankz Global Staffing I brought agentic AI workflows into SDR operations and trained the team on them. Operational efficiency went up 75%.',
    es: 'En Thankz Global Staffing introduje flujos de IA agéntica en la operación de SDRs y capacité al equipo para usarlos. La eficiencia operativa subió 75%.',
  },
  figures: [
    {
      figure: { en: '$760K–$950K+', es: 'US$760K–US$950K+' },
      text: { en: 'Placement revenue generated at Thankz Global Staffing', es: 'Ingresos por colocación generados en Thankz Global Staffing' },
    },
    {
      figure: { en: '200%', es: '200%' },
      text: {
        en: 'Customer base growth, through 30+ specialized AI and finance talent placements',
        es: 'Crecimiento de la base de clientes, con más de 30 colocaciones especializadas de talento en IA y finanzas',
      },
    },
  ],
}

/* The short paragraph that lights up word by word as it scrolls past. */
export const story = {
  segments: [
    {
      en: 'I spent 8+ years in B2B sales and client work across the US and LATAM, in front of C-level clients and non-technical teams.',
      es: 'Pasé más de 8 años en ventas B2B y trabajo con clientes en EE. UU. y LATAM, frente a clientes C-level y equipos no técnicos.',
    },
    {
      en: 'Now I build AI agents and put them to work inside real business operations.',
      es: 'Ahora construyo agentes de IA y los pongo a trabajar dentro de la operación real de un negocio.',
    },
    {
      en: 'Anything that can change data or spend money ships with human approval, a spend cap or a test mode.',
      es: 'Todo lo que puede cambiar datos o gastar dinero sale con aprobación humana, tope de gasto o modo de prueba.',
    },
  ],
}

export const board = {
  title: { en: 'Systems I built', es: 'Sistemas que construí' },
  lead: {
    en: 'Each one shows a complete run: who acts at each step, and where a person has to approve. Yellow steps wait for a person. Red steps are fixed limits.',
    es: 'Cada uno muestra una ejecución completa: quién actúa en cada paso y dónde tiene que aprobar una persona. Los pasos amarillos esperan a una persona. Los rojos son límites fijos.',
  },
  tabs: { en: 'Systems', es: 'Sistemas' },
  more: { en: 'More builds', es: 'Más proyectos' },
  legend: {
    people: { en: 'A person', es: 'Una persona' },
    agent: { en: 'An agent', es: 'Un agente' },
    data: { en: 'Data and tools', es: 'Datos y herramientas' },
    gate: { en: 'Waits for a person', es: 'Espera a una persona' },
    limit: { en: 'Fixed limit', es: 'Límite fijo' },
  },
  lanes: {
    people: { en: 'People', es: 'Personas' },
    agent: { en: 'Agent', es: 'Agente' },
    data: { en: 'Data and tools', es: 'Datos y herramientas' },
  } satisfies Record<Lane, Pair>,
  facts: {
    what: { en: 'What it does', es: 'Qué hace' },
    where: { en: 'Where it runs', es: 'Dónde funciona' },
    safeguard: { en: 'Safeguard', es: 'Salvaguarda' },
  },
  run: { en: 'One complete run', es: 'Una ejecución completa' },
  play: { en: 'Play it step by step', es: 'Verla paso a paso' },
  approved: { en: 'Done by a person', es: 'Hecho por una persona' },
  hint: {
    en: 'Waiting for a person. Press the button in the yellow step to continue.',
    es: 'Esperando a una persona. Presiona el botón del paso amarillo para continuar.',
  },
  stack: { en: 'Stack', es: 'Stack' },
}

/* Mid-page band after the systems: the moment interest peaks. */
export const band = {
  alt: { en: 'Sebastian and his dog Cosmo on a hike in Colombia', es: 'Sebastian y su perro Cosmo en una caminata en Colombia' },
  big: { en: 'One of my hands is bionic, engineered and built in Colombia.', es: 'Una de mis manos es biónica, diseñada y construida en Colombia.' },
  small: {
    en: 'I studied at the University of Tampa, worked three months in Shanghai, ran the logistics of a Silicon Valley mission for 65 Colombian executives, and I travel with my dog, Cosmo.',
    es: 'Estudié en la Universidad de Tampa, trabajé tres meses en Shanghái, manejé la logística de una misión a Silicon Valley para 65 ejecutivos colombianos y viajo con mi perro, Cosmo.',
  },
  journey: { en: 'Read my journey (2 min)', es: 'Lee mi historia (2 min)' },
}

export const roster = {
  title: { en: 'The agents and skills I wrote', es: 'Los agentes y skills que escribí' },
  lead: { en: 'Each agent has one job and a written limit.', es: 'Cada agente tiene una sola tarea y un límite por escrito.' },
  summary: { en: '24 agents across 8 capabilities, plus 3 skills.', es: '24 agentes en 8 capacidades, más 3 skills.' },
  note: { en: 'Limits are marked in red.', es: 'Los límites van en rojo.' },
  show: { en: 'Show all 24 agents', es: 'Ver los 24 agentes' },
  hide: { en: 'Hide the list', es: 'Ocultar la lista' },
  filterLabel: { en: 'Filter by capability', es: 'Filtrar por capacidad' },
  all: { en: 'Everything', es: 'Todo' },
  capabilities: {
    sales: { en: 'Sales research and outreach', es: 'Investigación y prospección comercial' },
    platforms: { en: 'Platform auditors and integrations', es: 'Auditores de plataformas e integraciones' },
    pricing: { en: 'Pricing and revenue', es: 'Precios e ingresos' },
    comms: { en: 'Customer communication drafts', es: 'Borradores de comunicación con clientes' },
    content: { en: 'Content and SEO writers', es: 'Redactores de contenido y SEO' },
    ops: { en: 'Ops coordination and automation watchdog', es: 'Coordinación de operaciones y vigilancia de automatizaciones' },
    infra: { en: 'Infrastructure health, self-repair and analytics', es: 'Salud de infraestructura, autorreparación y analítica' },
    media: { en: 'Media production with QA', es: 'Producción de medios con QA' },
    skills: { en: 'Skills for non-technical teammates', es: 'Skills para compañeros no técnicos' },
  } satisfies Record<Capability, Pair>,
}

export const experience = {
  title: { en: 'Experience', es: 'Experiencia' },
  earlierWhen: { en: '2018 to 2021', es: '2018 a 2021' },
  earlierWhere: { en: 'Miami, Tampa and Shanghai', es: 'Miami, Tampa y Shanghái' },
  earlierTitle: { en: 'Earlier roles', es: 'Experiencia anterior' },
}

export const credentials = {
  title: { en: 'Education and certifications', es: 'Educación y certificaciones' },
  items: [
    { name: { en: 'Claude Certified Associate – Foundations', es: 'Claude Certified Associate – Foundations' }, text: { en: 'Anthropic. Certification.', es: 'Anthropic. Certificación.' } },
    {
      name: { en: 'Claude Startups', es: 'Claude Startups' },
      text: { en: "Member of Anthropic's program for early-stage founders.", es: 'Miembro del programa de Anthropic para fundadores en etapa temprana.' },
    },
    {
      name: { en: 'Profesional en Soluciones IA/ML (AI/ML Solutions)', es: 'Profesional en Soluciones IA/ML' },
      text: {
        en: "Oracle University, through the Experta Tech program of Bogotá's Economic Development Secretariat (SDDE).",
        es: 'Oracle University, con el programa Experta Tech de la Secretaría Distrital de Desarrollo Económico (SDDE) de Bogotá.',
      },
    },
    {
      name: { en: 'B.S. in Entrepreneurship & International Business', es: 'B.S. in Entrepreneurship & International Business' },
      text: { en: 'The University of Tampa, 2019. Honors student, minor in Criminology.', es: 'The University of Tampa, 2019. Estudiante de honores, minor en Criminología.' },
    },
    { name: { en: 'MBA, on pause', es: 'MBA, en pausa' }, text: { en: 'Indiana Tech', es: 'Indiana Tech' } },
  ],
  skillsTitle: { en: 'Skills', es: 'Habilidades' },
}

export const contact = {
  title: { en: "Let's talk", es: 'Hablemos' },
  lead: {
    en: "Looking for someone to put AI agents to work inside your operations, or to lead the team that deploys them? I'm open to AI implementation, solutions and automation roles in Colombia and remote across LATAM, and to sales and GTM roles at AI companies.",
    es: '¿Buscas a alguien que ponga agentes de IA a trabajar dentro de tu operación, o que lidere el equipo que los implementa? Estoy abierto a roles de implementación, soluciones y automatización con IA en Colombia y remoto en LATAM, y a roles de ventas y GTM en empresas de IA.',
  },
  email: { en: 'Email', es: 'Correo' },
  downloadCv: { en: 'Download CV (PDF)', es: 'Descargar CV (PDF)' },
  toJourney: { en: 'Read my journey', es: 'Lee mi historia' },
  toSystems: { en: 'See the systems I built', es: 'Ve los sistemas que construí' },
  ways: { en: 'Other ways to reach me', es: 'Otras formas de contactarme' },
}

export const journey = {
  role: { en: 'My journey', es: 'Mi historia' },
  quote: { en: 'The secret of getting ahead is getting started.', es: 'El secreto para salir adelante es empezar.' },
  sub: {
    en: "I took that advice literally, from a Bogotá classroom to Shanghai markets and Silicon Valley boardrooms. Here's the journey it started.",
    es: 'Tomé ese consejo al pie de la letra, desde un salón de clases en Bogotá hasta los mercados de Shanghái y las salas de juntas en Silicon Valley. Esta es la historia que comenzó.',
  },
  shortTitle: { en: 'The short version', es: 'La versión corta' },
  short: [
    {
      en: 'I left Bogotá for the University of Tampa in 2015, worked in Shanghai and on a Silicon Valley mission, and came home to Colombia in 2020.',
      es: 'Salí de Bogotá hacia la Universidad de Tampa en 2015, trabajé en Shanghái y en una misión a Silicon Valley, y volví a Colombia en 2020.',
    },
    {
      en: 'Since 2021 I have led sales at Thankz Global Staffing, where I brought agentic AI workflows into the team and trained people to use them.',
      es: 'Desde 2021 lidero ventas en Thankz Global Staffing, donde introduje flujos de IA agéntica en el equipo y capacité a la gente para usarlos.',
    },
    {
      en: 'Today I build production AI agents with Claude Code and the Claude API, and my own company, 77Rentals, runs on them.',
      es: 'Hoy construyo agentes de IA en producción con Claude Code y la API de Claude, y mi propia empresa, 77Rentals, funciona con ellos.',
    },
  ],
  route: [
    { when: { en: '2015', es: '2015' }, where: { en: 'Tampa', es: 'Tampa' } },
    { when: { en: '2018', es: '2018' }, where: { en: 'Shanghai', es: 'Shanghái' } },
    { when: { en: '2019', es: '2019' }, where: { en: 'Silicon Valley', es: 'Silicon Valley' } },
    { when: { en: '2020', es: '2020' }, where: { en: 'Colombia', es: 'Colombia' } },
    { when: { en: 'Today', es: 'Hoy' }, where: { en: 'Global', es: 'Global' } },
  ],
  aboutAlt: { en: 'Sebastian and his dog Cosmo on a hike in Colombia', es: 'Sebastian y su perro Cosmo en una caminata en Colombia' },
  aboutTitle: { en: 'About me', es: 'Sobre mí' },
  /* The 77Rentals link sits between `before` and `after`. */
  about: {
    before: {
      en: "Hi! I'm Sebastian, from Colombia. I build AI agents and put them to work inside real businesses. I lead sales as Head of Sales at Thankz Global Staffing, and I run my own venture, ",
      es: '¡Hola! Soy Sebastian, de Colombia. Construyo agentes de IA y los pongo a trabajar dentro de negocios reales. Lidero ventas como Head of Sales en Thankz Global Staffing, y opero mi propio emprendimiento, ',
    },
    after: { en: ', on agents I wrote with Claude Code.', es: ', con agentes que escribí en Claude Code.' },
  },
  aboutCaption: {
    en: 'I travel Colombia and the world with my loyal companion, Cosmo.',
    es: 'Recorro Colombia y el mundo junto a mi fiel compañero, Cosmo.',
  },
  tags: [
    { en: 'Head of Sales, Thankz', es: 'Head of Sales, Thankz' },
    { en: 'Founder, 77Rentals', es: 'Fundador, 77Rentals' },
    { en: 'AI Builder, Claude Code', es: 'AI Builder, Claude Code' },
    { en: 'Member, Claude Startups', es: 'Miembro, Claude Startups' },
  ],
  title: { en: 'The journey', es: 'La historia' },
  getInTouch: { en: 'Get in touch', es: 'Ponte en contacto' },
  beyondTitle: { en: 'Beyond the resume', es: 'Más allá del CV' },
  beyondLead: { en: 'The résumé covers the work. This is everything else.', es: 'El CV cubre el trabajo. Esto es todo lo demás.' },
  hand: {
    title: { en: 'Bionic, and Colombian-made', es: 'Biónico, y hecho en Colombia' },
    text: {
      en: 'I have one hand. My other is a bionic hand, engineered and built right here in Colombia. A daily reminder of what this country is capable of.',
      es: 'Tengo una sola mano. La otra es una mano biónica, diseñada y construida aquí mismo en Colombia. Un recordatorio diario de lo que este país es capaz de hacer.',
    },
  },
  others: [
    { title: { en: 'Native in two languages', es: 'Nativo en dos idiomas' }, text: { en: 'English and Spanish, native in both. I think in whichever one gets the deal done.', es: 'Inglés y español, nativo en ambos. Pienso en el idioma que cierre el negocio.' } },
    { title: { en: 'Disney kid at heart', es: 'Un niño de Disney de corazón' }, text: { en: 'During my Tampa years, I visited Disney World almost every Wednesday. Still not over it.', es: 'Durante mis años en Tampa, visitaba Disney World casi todos los miércoles. Todavía no lo supero.' } },
    { title: { en: 'Certified nerd', es: 'Nerd certificado' }, text: { en: 'Comic-Con regular, superhero completionist, and proud of it.', es: 'Asistente frecuente a Comic-Con, coleccionista de superhéroes, y orgulloso de serlo.' } },
    { title: { en: 'Football fan', es: 'Fanático del fútbol' }, text: { en: 'Rarely miss a match. Ask me about my team.', es: 'Rara vez me pierdo un partido. Pregúntame por mi equipo.' } },
  ],
}
