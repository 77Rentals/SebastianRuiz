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
        "en": "Built and led an 8-person SDR team.",
        "es": "Formé y lideré un equipo de 8 SDRs."
      },
      {
        "en": "Generated $760K+ in placement revenue and grew the customer base 200% through 30+ specialized AI and finance talent placements; led expansion to talent from 14 countries.",
        "es": "Generé más de US$760K en ingresos por colocación y aumenté la base de clientes en un 200% con más de 30 colocaciones especializadas de talento en IA y finanzas; lideré la expansión a talento de 14 países."
      },
      {
        "en": "Deployed the sales stack (Apollo, Reply.io, HubSpot, Tracker RMS, ZoomInfo, Waalaxy) and built LinkedIn into the company's #1 new-business channel through organic content and outbound.",
        "es": "Implementé el stack comercial (Apollo, Reply.io, HubSpot, Tracker RMS, ZoomInfo, Waalaxy) y convertí LinkedIn en el canal número 1 de nuevos negocios de la empresa con contenido orgánico y prospección."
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
        "en": "Founded the company and run it part-time.",
        "es": "Fundé la empresa y la dirijo medio tiempo."
      },
      {
        "en": "Member of Claude Startups, Anthropic's program for early-stage founders.",
        "es": "Miembro de Claude Startups, el programa de Anthropic para fundadores en etapa temprana."
      },
      {
        "en": "Offer AI consulting and hands-on Claude Code training to small and mid-size businesses in Colombia.",
        "es": "Ofrezco consultoría de IA y capacitación práctica en Claude Code a pymes colombianas."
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
      "en": "n8n, Make, Zapier, HubSpot, Apollo, ZoomInfo, Reply.io, Waalaxy, Tracker RMS, LinkedIn social selling, pipeline management, team leadership (8 SDRs), negotiation and closing.",
      "es": "n8n, Make, Zapier, HubSpot, Apollo, ZoomInfo, Reply.io, Waalaxy, Tracker RMS, social selling en LinkedIn, gestión de pipeline, liderazgo de equipos (8 SDRs), negociación y cierre."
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
      "en": "Spanish and English, both native.",
      "es": "Español e inglés, ambos nativos."
    }
  }
]
