import type { Lane, Pair, Team } from './types'

/* Every visible string that is not a list item lives here, in both languages.
   Facts come from the CV (cv/build_cv.py, cv/build_cv_es.py). Invent nothing. */

export const links = {
  cv: { en: '/cv/Sebastian_Ruiz_CV.pdf', es: '/cv/Sebastian_Ruiz_CV_ES.pdf' } satisfies Pair,
  email: 'sebastianrmconsulting@gmail.com',
  whatsapp: 'https://wa.me/573502053147',
  phone: '+57 350 205 3147',
  linkedin: 'https://www.linkedin.com/in/juansruiz11/',
  linkedinLabel: 'linkedin.com/in/juansruiz11',
  rentals: 'https://www.77rentals.com',
}

export const meta = {
  home: {
    title: {
      en: 'Sebastian Ruiz | AI Implementation & Automation Lead',
      es: 'Sebastian Ruiz | Líder de Implementación y Automatización con IA',
    },
    description: {
      en: 'Sebastian Ruiz builds production AI agents with Claude Code and the Claude API and puts them to work inside real business operations, with human approval, spend caps and dry runs. Bilingual EN/ES, based in Bogotá, Colombia. 8+ years of B2B sales across the US and LATAM.',
      es: 'Sebastian Ruiz construye agentes de IA en producción con Claude Code y la API de Claude y los pone a trabajar dentro de la operación real de un negocio, con aprobación humana, topes de gasto y modo de prueba. Bilingüe EN/ES, en Bogotá, Colombia. Más de 8 años de ventas B2B en EE. UU. y LATAM.',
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

export const nav = {
  skip: { en: 'Skip to content', es: 'Saltar al contenido' },
  main: { en: 'Main', es: 'Principal' },
  menu: { en: 'Menu', es: 'Menú' },
  switchLang: { en: 'Cambiar a español', es: 'Switch to English' },
  items: [
    { href: '/#ai-systems', label: { en: 'Systems', es: 'Sistemas' } },
    { href: '/#agents', label: { en: 'Agents', es: 'Agentes' } },
    { href: '/#experience', label: { en: 'Experience', es: 'Experiencia' } },
    { href: '/#education', label: { en: 'Credentials', es: 'Credenciales' } },
    { href: '/journey.html', label: { en: 'My journey', es: 'Mi historia' } },
    { href: '/#contact', label: { en: 'Contact', es: 'Contacto' } },
  ],
  downloadCv: { en: 'Download CV', es: 'Descargar CV' },
}

export const footer = {
  place: { en: 'Bogotá, Colombia. Built with Claude Code.', es: 'Bogotá, Colombia. Hecho con Claude Code.' },
  label: { en: 'Footer', es: 'Pie de página' },
  home: { en: 'Home', es: 'Inicio' },
  journey: { en: 'My journey', es: 'Mi historia' },
  cv: { en: 'CV (PDF)', es: 'CV (PDF)' },
}

export const hero = {
  role: { en: 'AI Implementation & Automation Lead', es: 'Líder de Implementación y Automatización con IA' },
  statement: {
    en: 'I build AI agents and put them to work inside real business operations.',
    es: 'Construyo agentes de IA y los pongo a trabajar dentro de la operación real de un negocio.',
  },
  sub: {
    en: 'Built with Claude Code and the Claude API. Anything that can change data or spend money ships with human approval, a spend cap or a dry-run mode. Behind it are 8+ years of B2B sales and client work across the US and LATAM.',
    es: 'Hechos con Claude Code y la API de Claude. Todo lo que puede cambiar datos o gastar plata sale con aprobación humana, tope de gasto o modo de prueba. Detrás hay más de 8 años de ventas B2B y trabajo con clientes en EE. UU. y LATAM.',
  },
  contact: { en: 'Contact me', es: 'Contáctame' },
  facts: [
    { en: 'Bogotá, Colombia', es: 'Bogotá, Colombia' },
    { en: 'English and Spanish', es: 'Español e inglés' },
    { en: 'Member of Claude Startups', es: 'Miembro de Claude Startups' },
  ],
  portraitAlt: {
    en: 'Sebastian Ruiz at his desk, wearing a 77Rentals jacket',
    es: 'Sebastian Ruiz en su escritorio, con una chaqueta de 77Rentals',
  },
}

/* The hero diagram: real inputs flow into the agents, every path crosses the
   yellow approval node, and only then becomes an outcome. */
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
    { id: 's0', label: { en: "Partners' WhatsApp group", es: 'Grupo de WhatsApp de los socios' } },
    { id: 's1', label: { en: 'Stays PMS, live booking data', es: 'PMS Stays, datos de reservas en vivo' } },
    { id: 's2', label: { en: 'Airbnb, Booking.com and Despegar listings', es: 'Anuncios en Airbnb, Booking.com y Despegar' } },
    { id: 's3', label: { en: 'Video renders on a Raspberry Pi', es: 'Renders de video en una Raspberry Pi' } },
  ],
  agents: [
    { id: 'a0', label: { en: 'WhatsApp operations agent', es: 'Agente de operaciones por WhatsApp' } },
    { id: 'a1', label: { en: '14 Claude Code subagents for channels and pricing', es: '14 subagentes de Claude Code para canales y precios' } },
    { id: 'a2', label: { en: 'FRUTSclips, a 9-agent video studio', es: 'FRUTSclips, estudio de video de 9 agentes' } },
  ],
  gate: { id: 'gate', label: { en: 'A person approves', es: 'Una persona aprueba' } },
  outcomes: [
    { id: 'o0', label: { en: 'Reservation and payment changes, confirmed by a partner', es: 'Cambios de reservas y pagos, confirmados por un socio' } },
    { id: 'o1', label: { en: 'Findings ranked by booking impact', es: 'Hallazgos ordenados por impacto en reservas' } },
    { id: 'o2', label: { en: 'Videos I review and post', es: 'Videos que yo reviso y publico' } },
  ],
  edges: [
    ['s0', 'a0'], ['s1', 'a0'], ['s1', 'a1'], ['s2', 'a1'], ['s3', 'a2'],
    ['a0', 'gate'], ['a1', 'gate'], ['a2', 'gate'],
    ['gate', 'o0'], ['gate', 'o1'], ['gate', 'o2'],
  ] as [string, string][],
  running: {
    title: { en: 'Running unattended', es: 'Corriendo sin supervisión' },
    items: [
      { en: 'WhatsApp agent and its health monitor, on a GCP VM', es: 'Agente de WhatsApp y su monitor de salud, en una VM de GCP' },
      { en: 'fruts and FRUTSclips pipelines, on a Raspberry Pi with daily caps', es: 'Pipelines de fruts y FRUTSclips, en una Raspberry Pi con topes diarios' },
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
  ledger: [
    { figure: '$760K–$950K+', text: { en: 'Placement revenue generated at Thankz Global Staffing', es: 'Ingresos por colocación generados en Thankz Global Staffing' } },
    { figure: '200%', text: { en: 'Customer base growth, through 30+ specialized AI and finance talent placements', es: 'Crecimiento de la base de clientes, con más de 30 colocaciones especializadas de talento en IA y finanzas' } },
    { figure: '14', text: { en: 'Countries in the expansion I led at Thankz', es: 'Países en la expansión que lideré en Thankz' } },
    { figure: '24 + 3', text: { en: 'Custom Claude Code subagents and skills I wrote', es: 'Subagentes y skills de Claude Code escritos por mí' } },
    { figure: '$70.6M+', text: { en: 'Medical supply sales brokered and facilitated during the global PPE shortage', es: 'Ventas de insumos médicos gestionadas y facilitadas durante la escasez global de EPP' } },
  ],
  creds: [
    { name: 'Claude Startups', text: { en: "Member of Anthropic's program for early-stage founders", es: 'Miembro del programa de Anthropic para fundadores en etapa temprana' } },
    { name: 'Claude Certified Associate – Foundations', text: { en: 'Certification by Anthropic', es: 'Certificación de Anthropic' } },
    { name: 'Profesional en Soluciones IA/ML', text: { en: "Oracle University, through Bogotá's Experta Tech program", es: 'Oracle University, con el programa Experta Tech de Bogotá' } },
  ],
}

export const board = {
  title: { en: 'Systems I built', es: 'Sistemas que construí' },
  lead: {
    en: 'Pick a system and follow one run through it. Each step sits in the lane of who does it. A yellow step stops the run until a person acts, so here that person is you.',
    es: 'Elige un sistema y sigue una corrida de principio a fin. Cada paso está en el carril de quien lo hace. Un paso amarillo detiene la corrida hasta que una persona actúa, y aquí esa persona eres tú.',
  },
  tabs: { en: 'Systems', es: 'Sistemas' },
  legend: {
    people: { en: 'A person', es: 'Una persona' },
    agent: { en: 'An agent', es: 'Un agente' },
    data: { en: 'Data and tools', es: 'Datos y herramientas' },
    gate: { en: 'Waits for a person', es: 'Espera a una persona' },
    limit: { en: 'Hard limit', es: 'Límite fijo' },
  },
  lanes: {
    people: { en: 'People', es: 'Personas' },
    agent: { en: 'Agent', es: 'Agente' },
    data: { en: 'Data and tools', es: 'Datos y herramientas' },
  } satisfies Record<Lane, Pair>,
  approved: { en: 'Done by a person', es: 'Hecho por una persona' },
  hint: {
    en: 'Waiting for a person. Press the button in the yellow step to let the run continue.',
    es: 'Esperando a una persona. Oprime el botón del paso amarillo para que la corrida siga.',
  },
  again: { en: 'Run it again', es: 'Correr de nuevo' },
  safe: { en: 'How it stays safe', es: 'Cómo se mantiene seguro' },
  stands: { en: 'Where it stands', es: 'En qué va' },
  prototype: { en: 'A working prototype, not a production system.', es: 'Un prototipo funcional, no un sistema en producción.' },
  stack: { en: 'Stack', es: 'Stack' },
}

export const roster = {
  title: { en: 'The agents and skills I wrote', es: 'Los agentes y skills que escribí' },
  lead: {
    en: '24 Claude Code subagents and 3 skills, each with one job and clear limits on what it may do without a person. The limits are marked in red.',
    es: '24 subagentes de Claude Code y 3 skills, cada uno con una sola tarea y límites claros sobre lo que puede hacer sin una persona. Los límites van en rojo.',
  },
  filterLabel: { en: 'Filter by team', es: 'Filtrar por equipo' },
  all: { en: 'Everything', es: 'Todo' },
  filters: {
    rentals: { en: '77Rentals operations', es: 'Operación de 77Rentals' },
    clips: { en: 'FRUTSclips studio', es: 'Estudio FRUTSclips' },
    sales: { en: 'Sales', es: 'Ventas' },
    skills: { en: 'Skills', es: 'Skills' },
  } satisfies Record<Team, Pair>,
  teams: {
    rentals: { en: '77Rentals operations', es: 'Operación de 77Rentals' },
    clips: { en: 'FRUTSclips video studio', es: 'Estudio de video FRUTSclips' },
    sales: { en: 'Sales at Thankz', es: 'Ventas en Thankz' },
    skills: { en: 'Custom skill', es: 'Skill propia' },
  } satisfies Record<Team, Pair>,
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

export const beyondTeaser = {
  alt: { en: 'Sebastian and his dog Cosmo on a hike in Colombia', es: 'Sebastian y su perro Cosmo en una caminata en Colombia' },
  big: { en: 'One of my hands is bionic, engineered and built in Colombia.', es: 'Una de mis manos es biónica, diseñada y construida en Colombia.' },
  small: {
    en: 'I studied at the University of Tampa, worked three months in Shanghai, ran the logistics of a Silicon Valley mission for 65 Colombian executives, and I travel with my dog, Cosmo.',
    es: 'Estudié en la Universidad de Tampa, trabajé tres meses en Shanghái, manejé la logística de una misión a Silicon Valley para 65 ejecutivos colombianos y viajo con mi perro, Cosmo.',
  },
  cta: { en: 'Read my journey', es: 'Lee mi historia' },
}

export const contact = {
  title: { en: "Let's talk", es: 'Hablemos' },
  lead: {
    en: "Looking for someone to put AI agents to work inside your operations, or to lead the team that deploys them? I'm open to AI implementation, automation and solutions roles in Colombia and remote across LATAM, and to sales and GTM roles at AI companies.",
    es: '¿Buscas a alguien que ponga agentes de IA a trabajar dentro de tu operación, o que lidere el equipo que los implementa? Estoy abierto a roles de implementación, automatización y soluciones con IA en Colombia y remoto en LATAM, y a roles de ventas y GTM en empresas de IA.',
  },
  email: { en: 'Email', es: 'Correo' },
  downloadCv: { en: 'Download CV (PDF)', es: 'Descargar CV (PDF)' },
  toJourney: { en: 'Read my journey', es: 'Lee mi historia' },
  toSystems: { en: 'See the systems I built', es: 'Ve los sistemas que construí' },
}

export const journey = {
  role: { en: 'My journey', es: 'Mi historia' },
  quote: { en: 'The secret of getting ahead is getting started.', es: 'El secreto para salir adelante es empezar.' },
  sub: {
    en: "I took that advice literally, from a Bogotá classroom to Shanghai markets and Silicon Valley boardrooms. Here's the journey it started.",
    es: 'Tomé ese consejo al pie de la letra, desde un salón de clases en Bogotá hasta los mercados de Shanghái y las salas de juntas en Silicon Valley. Esta es la historia que comenzó.',
  },
  route: [
    { when: { en: '2015', es: '2015' }, where: { en: 'Tampa', es: 'Tampa' } },
    { when: { en: '2018', es: '2018' }, where: { en: 'Shanghai', es: 'Shanghái' } },
    { when: { en: '2019', es: '2019' }, where: { en: 'Silicon Valley', es: 'Silicon Valley' } },
    { when: { en: '2020', es: '2020' }, where: { en: 'Colombia', es: 'Colombia' } },
    { when: { en: 'Today', es: 'Hoy' }, where: { en: 'Global', es: 'Global' } },
  ],
  aboutTitle: { en: 'About me', es: 'Sobre mí' },
  /* The 77Rentals link sits between `before` and `after`. */
  about: {
    before: {
      en: "Hi! I'm Sebastian, 29, from Colombia. I build AI agents and put them to work inside real businesses. I lead sales as Head of Sales at Thankz Talent Solutions, and I run my own venture, ",
      es: '¡Hola! Soy Sebastian, 29 años, de Colombia. Construyo agentes de IA y los pongo a trabajar dentro de negocios reales. Lidero ventas como Head of Sales en Thankz Talent Solutions, y opero mi propio emprendimiento, ',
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
    { title: { en: 'Native in two languages', es: 'Nativo en dos idiomas' }, text: { en: 'English and Spanish, native in both. I think in whichever one gets the deal done.', es: 'Inglés y español, nativo en ambos. Pienso en el que sea que cierre el trato.' } },
    { title: { en: 'Disney kid at heart', es: 'Un niño de Disney de corazón' }, text: { en: 'During my Tampa years, I visited Disney World almost every Wednesday. Still not over it.', es: 'Durante mis años en Tampa, visitaba Disney World casi todos los miércoles. Todavía no lo supero.' } },
    { title: { en: 'Certified nerd', es: 'Nerd certificado' }, text: { en: 'Comic-Con regular, superhero completionist, and proud of it.', es: 'Asistente frecuente a Comic-Con, coleccionista de superhéroes, y orgulloso de serlo.' } },
    { title: { en: 'Football fan', es: 'Fanático del fútbol' }, text: { en: 'Rarely miss a match. Ask me about my team.', es: 'Rara vez me pierdo un partido. Pregúntame por mi equipo.' } },
  ],
}
