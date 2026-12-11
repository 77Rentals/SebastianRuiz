import type { Job, Pair } from './types'

export const jobs: Job[] = [
  {
    "when": {
      "en": "Mar 2021 to present",
      "es": "Mar 2021 a hoy"
    },
    "org": "Thankz Global Staffing",
    "place": {
      "en": "Los Angeles, remote from LATAM",
      "es": "Los Ángeles, remoto desde LATAM"
    },
    "title": {
      "en": "Head of Sales",
      "es": "Head of Sales"
    },
    "points": [
      {
        "en": "Introduced agentic AI workflows into SDR operations and trained the team on them: a 75% increase in operational efficiency, with a 2-person team handling the output of a traditional 8-person SDR org.",
        "es": "Introduje flujos de IA agéntica en la operación de SDRs y capacité al equipo para usarlos: 75% más de eficiencia operativa, con un equipo de 2 personas manejando la producción de un equipo tradicional de 8 SDRs."
      },
      {
        "en": "Built a Claude Code agent that researches each hiring lead, verifies the email in Apollo and drafts outreach in the house voice. A person reviews and sends every message.",
        "es": "Construí un agente de Claude Code que investiga cada lead, verifica el correo en Apollo y redacta el mensaje de prospección con la voz de la empresa. Una persona revisa y envía cada mensaje."
      },
      {
        "en": "Generated $760K–$950K+ in placement revenue and grew the customer base 200% through 30+ specialized AI and finance talent placements; led expansion into 14 countries.",
        "es": "Generé entre US$760K y US$950K+ en ingresos por colocación y aumenté la base de clientes en un 200% con más de 30 colocaciones especializadas de talento en IA y finanzas; lideré la expansión a 14 países."
      },
      {
        "en": "Deployed the sales stack (Jasper, Apollo, Reply.io, HubSpot, Tracker RMS, ZoomInfo, Waalaxy) and built LinkedIn into the company's #1 new-business channel through organic content and outbound.",
        "es": "Implementé el stack comercial (Jasper, Apollo, Reply.io, HubSpot, Tracker RMS, ZoomInfo, Waalaxy) y convertí LinkedIn en el canal número 1 de nuevos negocios de la empresa con contenido orgánico y prospección."
      }
    ]
  },
  {
    "when": {
      "en": "2022 to present, part-time",
      "es": "2022 a hoy, medio tiempo"
    },
    "org": "77Rentals",
    "place": {
      "en": "Colombia",
      "es": "Colombia"
    },
    "title": {
      "en": "Founder & AI Builder",
      "es": "Fundador y AI Builder"
    },
    "points": [
      {
        "en": "Operate a short-term rental business in Cartagena, Santa Marta and Bogotá with AI agents I wrote: the WhatsApp operations agent in production and 14 specialized Claude Code agents that audit channels and pricing, draft guest replies and content, and monitor every automation.",
        "es": "Opero un negocio de rentas cortas en Cartagena, Santa Marta y Bogotá con agentes de IA escritos por mí: el agente de operaciones por WhatsApp en producción y 14 agentes especializados de Claude Code que auditan canales y precios, redactan respuestas a huéspedes y contenido, y monitorean cada automatización."
      },
      {
        "en": "Built 77rentals.com (React, TypeScript, Tailwind, Supabase): live availability and prices from the Stays API, lease contracts with e-signature, a bilingual AI course and blog, and a pricing engine with a test mode that previews changes.",
        "es": "Construí 77rentals.com (React, TypeScript, Tailwind, Supabase): disponibilidad y precios en tiempo real desde la API de Stays, contratos de arrendamiento con firma electrónica, un curso y un blog de IA bilingües, y un motor de precios con un modo de prueba que muestra los cambios antes de aplicarlos."
      },
      {
        "en": "Built the partners' internal Ops app: payments per stay, a unit calendar, cleaning coordination with automatic reminders to the cleaner, and a chat with the WhatsApp agent by text or voice.",
        "es": "Construí la app interna de Ops de los socios: pagos por estadía, calendario por unidad, coordinación de aseo con recordatorios automáticos a la aseadora y un chat con el agente de WhatsApp por texto o voz."
      },
      {
        "en": "Member of Claude Startups, Anthropic's program for early-stage founders.",
        "es": "Miembro de Claude Startups, el programa de Anthropic para fundadores en etapa temprana."
      },
      {
        "en": "Offer AI consulting to Colombian SMBs (diagnostic sprints, WhatsApp agents in 30 days, Claude Code bootcamps) and coach Airbnb hosts through a course and the GuestPass guest-guide product.",
        "es": "Ofrezco consultoría de IA para pymes colombianas (sprints de diagnóstico, agentes de WhatsApp en 30 días, bootcamps de Claude Code) y asesoro a anfitriones de Airbnb con un curso y el producto de guías para huéspedes GuestPass."
      }
    ]
  },
  {
    "when": {
      "en": "Apr 2020 to Dec 2023",
      "es": "Abr 2020 a dic 2023"
    },
    "org": "SM Consulting",
    "place": {
      "en": "Bogotá, Colombia",
      "es": "Bogotá, Colombia"
    },
    "title": {
      "en": "Global Trade Consultant",
      "es": "Consultor de Comercio Global"
    },
    "points": [
      {
        "en": "Brokered and facilitated $70.6M+ in medical supply sales (3M masks, surgical gloves) during the global PPE shortage, connecting Chinese and Korean manufacturers with buyers in Colombia, the US and Qatar.",
        "es": "Gestioné y facilité más de US$70,6 M en ventas de insumos médicos (tapabocas 3M, guantes quirúrgicos) durante la escasez global de EPP, conectando fabricantes chinos y coreanos con compradores en Colombia, EE. UU. y Catar."
      },
      {
        "en": "Advised startups on business development, client acquisition, Colombian government contracting and US market entry.",
        "es": "Asesoré a startups en desarrollo de negocios, adquisición de clientes, contratación con el gobierno colombiano y entrada al mercado de EE. UU."
      }
    ]
  }
]

export const earlier: { title: Pair; text: Pair }[] = [
  {
    "title": {
      "en": "Sales Manager",
      "es": "Gerente de Ventas"
    },
    "text": {
      "en": "Virtual Emily, Miami. Oct 2020 to Mar 2021. Sales across 5 business lines in the US.",
      "es": "Virtual Emily, Miami. Oct 2020 a mar 2021. Ventas en 5 líneas de negocio en EE. UU."
    }
  },
  {
    "title": {
      "en": "Operations Manager",
      "es": "Gerente de Operaciones"
    },
    "text": {
      "en": "Hunter Logistix, Miami. Jan 2019 to May 2020. Dispatch operations across several US states.",
      "es": "Hunter Logistix, Miami. Ene 2019 a may 2020. Operaciones de despacho en varios estados de EE. UU."
    }
  },
  {
    "title": {
      "en": "Logistics Manager",
      "es": "Gerente de Logística"
    },
    "text": {
      "en": "Xtrategy Logistics, Tampa. Jan 2019 to Nov 2019. Logistics for a Silicon Valley mission of 65 Colombian executives.",
      "es": "Xtrategy Logistics, Tampa. Ene 2019 a nov 2019. Logística de una misión de 65 ejecutivos colombianos a Silicon Valley."
    }
  },
  {
    "title": {
      "en": "Business Development",
      "es": "Desarrollo de Negocios"
    },
    "text": {
      "en": "Vitae Spiritz, Shanghai. May 2018 to Sep 2018. Colombian brands at trade fairs, on Taobao and on WeChat.",
      "es": "Vitae Spiritz, Shanghái. May 2018 a sep 2018. Marcas colombianas en ferias, Taobao y WeChat."
    }
  }
]

export const skills: { label: Pair; text: Pair }[] = [
  {
    "label": {
      "en": "Agentic AI",
      "es": "IA agéntica"
    },
    "text": {
      "en": "Claude Code (custom agents and skills), Claude API (tool use, vision and PDF input, web search), human-in-the-loop design (approvals, spend caps, test modes), prompt engineering, browser agents with Claude in Chrome, voice agents (speech-to-text, ElevenLabs).",
      "es": "Claude Code (agentes y skills propios), API de Claude (tool use, entrada de imágenes y PDF, búsqueda web), diseño con humano en el ciclo (aprobaciones, topes de gasto, modo de prueba), prompt engineering, agentes de navegador con Claude in Chrome, agentes de voz (speech-to-text, ElevenLabs)."
    }
  },
  {
    "label": {
      "en": "Engineering and infrastructure, built with Claude Code",
      "es": "Ingeniería e infraestructura, construida con Claude Code"
    },
    "text": {
      "en": "TypeScript, Node.js, Python, FastAPI, React, Supabase, SQLite, Linux and systemd, GCP VMs, Raspberry Pi, GitHub Actions, automated tests (Vitest, pytest).",
      "es": "TypeScript, Node.js, Python, FastAPI, React, Supabase, SQLite, Linux y systemd, VMs en GCP, Raspberry Pi, GitHub Actions, pruebas automatizadas (Vitest, pytest)."
    }
  },
  {
    "label": {
      "en": "Automation, GTM and sales",
      "es": "Automatización, GTM y ventas"
    },
    "text": {
      "en": "n8n, Make, Zapier, Jasper, HubSpot, Apollo, ZoomInfo, Reply.io, Waalaxy, Tracker RMS, LinkedIn social selling, pipeline management, team leadership (8 SDRs), negotiation and closing.",
      "es": "n8n, Make, Zapier, Jasper, HubSpot, Apollo, ZoomInfo, Reply.io, Waalaxy, Tracker RMS, social selling en LinkedIn, gestión de pipeline, liderazgo de equipos (8 SDRs), negociación y cierre."
    }
  },
  {
    "label": {
      "en": "International trade",
      "es": "Comercio internacional"
    },
    "text": {
      "en": "Colombian government contracting, import and export brokering, US and LATAM market entry, trade agreements (Mercosur, EU).",
      "es": "Contratación con el gobierno colombiano, intermediación de importación y exportación, entrada a mercados de EE. UU. y LATAM, acuerdos comerciales (Mercosur, UE)."
    }
  },
  {
    "label": {
      "en": "Languages",
      "es": "Idiomas"
    },
    "text": {
      "en": "Spanish (native), English (fluent, professional).",
      "es": "Español (nativo), inglés (fluido, profesional)."
    }
  }
]
