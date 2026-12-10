import type { System } from './types'

export const systems: System[] = [
  {
    "id": "whatsapp",
    "name": {
      "en": "WhatsApp operations agent",
      "es": "Agente de operaciones por WhatsApp"
    },
    "status": {
      "en": "In production at 77Rentals",
      "es": "En producción en 77Rentals"
    },
    "what": {
      "en": "Answers the partners' WhatsApp group about bookings, availability, prices and balances from live Stays PMS data. It reads images and PDFs, replies by voice note on request and transcribes the cleaners' audio.",
      "es": "Responde en el grupo de WhatsApp de los socios consultas sobre reservas, disponibilidad, precios y saldos con datos en vivo del PMS Stays. Lee imágenes y PDF, responde con notas de voz si se lo piden y transcribe los audios de las aseadoras."
    },
    "steps": [
      {
        "lane": "people",
        "kind": "step",
        "title": {
          "en": "A partner asks in the WhatsApp group",
          "es": "Un socio pregunta en el grupo de WhatsApp"
        },
        "more": {
          "en": "Bookings, availability, prices or balances",
          "es": "Reservas, disponibilidad, precios o saldos"
        }
      },
      {
        "lane": "data",
        "kind": "step",
        "title": {
          "en": "Live data is read from the Stays PMS",
          "es": "Se leen los datos en vivo del PMS Stays"
        }
      },
      {
        "lane": "agent",
        "kind": "step",
        "title": {
          "en": "The agent answers in the group",
          "es": "El agente responde en el grupo"
        },
        "more": {
          "en": "By voice note if asked",
          "es": "Con nota de voz si se lo piden"
        }
      },
      {
        "lane": "agent",
        "kind": "step",
        "title": {
          "en": "It drafts a reservation or payment change",
          "es": "Prepara el borrador de un cambio de reserva o de pago"
        },
        "more": {
          "en": "Nothing is written yet",
          "es": "Todavía no se escribe nada"
        }
      },
      {
        "lane": "people",
        "kind": "gate",
        "title": {
          "en": "A partner has to confirm",
          "es": "Un socio tiene que confirmar"
        },
        "more": {
          "en": "A voice note never counts as a confirmation",
          "es": "Una nota de voz nunca cuenta como confirmación"
        },
        "approve": {
          "en": "Confirm as the partner",
          "es": "Confirmar como socio"
        }
      },
      {
        "lane": "data",
        "kind": "step",
        "title": {
          "en": "Only now is the change written",
          "es": "Solo ahora se escribe el cambio"
        }
      }
    ],
    "safe": {
      "en": "Nothing is written until a partner confirms. A health monitor checks the WhatsApp link every 5 minutes, restarts the bot when it drops and sends a phone alert with a Claude-written diagnosis.",
      "es": "Nada se escribe hasta que un socio confirma. Un monitor revisa la conexión con WhatsApp cada 5 minutos, reinicia el bot si se cae y manda una alerta al celular con un diagnóstico escrito por Claude."
    },
    "stack": [
      {
        "en": "TypeScript",
        "es": "TypeScript"
      },
      {
        "en": "Node.js",
        "es": "Node.js"
      },
      {
        "en": "Claude API (tool use, vision)",
        "es": "Claude API (tool use, vision)"
      },
      {
        "en": "ElevenLabs",
        "es": "ElevenLabs"
      },
      {
        "en": "Baileys",
        "es": "Baileys"
      },
      {
        "en": "systemd",
        "es": "systemd"
      },
      {
        "en": "GCP VM",
        "es": "GCP VM"
      }
    ]
  },
  {
    "id": "team",
    "name": {
      "en": "77Rentals agent team",
      "es": "Equipo de agentes de 77Rentals"
    },
    "status": {
      "en": "14 Claude Code subagents",
      "es": "14 subagentes de Claude Code"
    },
    "what": {
      "en": "Channel managers for Airbnb, Booking.com, Despegar and Stays, a revenue manager, a guest-side price tester, guest experience, content writers and an ops project manager that keeps one shared tracker.",
      "es": "Gestores de canal para Airbnb, Booking.com, Despegar y Stays, un revenue manager, un probador de precios desde el lado del huésped, experiencia del huésped, redactores de contenido y un project manager de operaciones que lleva un tablero único."
    },
    "steps": [
      {
        "lane": "agent",
        "kind": "step",
        "title": {
          "en": "Channel agents audit listings, prices and sync",
          "es": "Los agentes de canal auditan anuncios, precios y sincronización"
        }
      },
      {
        "lane": "data",
        "kind": "step",
        "title": {
          "en": "They work through the browser and the APIs",
          "es": "Trabajan desde el navegador y por API"
        },
        "more": {
          "en": "Claude in Chrome, Stays API, PriceLabs",
          "es": "Claude in Chrome, API de Stays, PriceLabs"
        }
      },
      {
        "lane": "agent",
        "kind": "limit",
        "title": {
          "en": "The price tester records what a guest is shown",
          "es": "El probador de precios registra lo que ve un huésped"
        },
        "more": {
          "en": "It never books",
          "es": "Nunca reserva"
        }
      },
      {
        "lane": "agent",
        "kind": "limit",
        "title": {
          "en": "Review replies are drafted and posts are staged",
          "es": "Las respuestas a reseñas quedan en borrador y los posts, listos"
        },
        "more": {
          "en": "The agent never sends them",
          "es": "El agente nunca los envía"
        }
      },
      {
        "lane": "people",
        "kind": "gate",
        "title": {
          "en": "Findings come back ranked by booking impact",
          "es": "Los hallazgos llegan ordenados por impacto en reservas"
        },
        "more": {
          "en": "A person approves what goes out",
          "es": "Una persona aprueba lo que sale"
        },
        "approve": {
          "en": "Review and approve",
          "es": "Revisar y aprobar"
        }
      },
      {
        "lane": "agent",
        "kind": "step",
        "title": {
          "en": "The ops project manager keeps one shared tracker",
          "es": "El project manager de operaciones lleva un tablero único"
        },
        "more": {
          "en": "And chases open items",
          "es": "Y persigue los pendientes"
        }
      }
    ],
    "safe": {
      "en": "Each subagent has one job and clear limits on what it may do without a person. An automation watchdog checks that every scheduled job, deploy and price feed is really running.",
      "es": "Cada subagente tiene una sola tarea y límites claros sobre lo que puede hacer sin una persona. Un vigilante de automatizaciones comprueba que cada tarea programada, despliegue y feed de precios de verdad está corriendo."
    },
    "stack": [
      {
        "en": "Claude Code subagents",
        "es": "Claude Code subagents"
      },
      {
        "en": "Claude in Chrome",
        "es": "Claude in Chrome"
      },
      {
        "en": "Stays API",
        "es": "Stays API"
      },
      {
        "en": "PriceLabs",
        "es": "PriceLabs"
      }
    ]
  },
  {
    "id": "frutsclips",
    "name": {
      "en": "FRUTSclips video studio",
      "es": "Estudio de video FRUTSclips"
    },
    "status": {
      "en": "9 Claude Code agents on a Raspberry Pi",
      "es": "9 agentes de Claude Code en una Raspberry Pi"
    },
    "what": {
      "en": "Nine Claude Code agents make short animated explainer videos for TikTok, from the script to the finished render.",
      "es": "Nueve agentes de Claude Code producen videos animados explicativos cortos para TikTok, del guion al video terminado."
    },
    "steps": [
      {
        "lane": "agent",
        "kind": "step",
        "title": {
          "en": "A story editor and a hook tester shape the script",
          "es": "Un editor de historia y un probador de ganchos pulen el guion"
        }
      },
      {
        "lane": "agent",
        "kind": "step",
        "title": {
          "en": "A voice director casts and directs the narrator",
          "es": "Un director de voz elige y dirige al narrador"
        },
        "more": {
          "en": "An ElevenLabs voice, then QA of the take",
          "es": "Voz de ElevenLabs y luego revisión de la toma"
        }
      },
      {
        "lane": "agent",
        "kind": "step",
        "title": {
          "en": "A frame checker QAs every scene",
          "es": "Un revisor de frames hace QA de cada escena"
        },
        "more": {
          "en": "PASS or FAIL, with fixes for the animators",
          "es": "PASS o FAIL, con correcciones para los animadores"
        }
      },
      {
        "lane": "data",
        "kind": "step",
        "title": {
          "en": "A runner renders and uploads on the Pi",
          "es": "Un runner renderiza y sube en la Pi"
        },
        "more": {
          "en": "One job at a time",
          "es": "Un trabajo a la vez"
        }
      },
      {
        "lane": "agent",
        "kind": "step",
        "title": {
          "en": "A watch checker reviews the render like a viewer",
          "es": "Otro agente mira el video terminado como lo vería el público"
        },
        "more": {
          "en": "Flags blank frames, dead air and story jumps",
          "es": "Marca frames vacíos, silencios y saltos de historia"
        }
      },
      {
        "lane": "people",
        "kind": "gate",
        "title": {
          "en": "I review and post every video",
          "es": "Yo reviso y publico cada video"
        },
        "approve": {
          "en": "Review and post",
          "es": "Revisar y publicar"
        }
      },
      {
        "lane": "agent",
        "kind": "step",
        "title": {
          "en": "A weekly agent reads TikTok Studio",
          "es": "Un agente lee TikTok Studio cada semana"
        },
        "more": {
          "en": "Read-only report with suggested rule changes",
          "es": "Reporte de solo lectura con ajustes sugeridos"
        }
      }
    ],
    "safe": {
      "en": "I review and post every video. Health and fix agents keep the Pi clean: the health check is read-only, and the fix agent works from a fixed allowlist, dry run first.",
      "es": "Yo reviso y publico cada video. Agentes de salud y arreglos mantienen la Pi limpia: la revisión de salud es de solo lectura y el agente de arreglos trabaja con una lista cerrada, primero en modo de prueba."
    },
    "stack": [
      {
        "en": "Claude Code subagents (Fable, Sonnet)",
        "es": "Claude Code subagents (Fable, Sonnet)"
      },
      {
        "en": "ElevenLabs",
        "es": "ElevenLabs"
      },
      {
        "en": "headless Chromium",
        "es": "headless Chromium"
      },
      {
        "en": "Raspberry Pi",
        "es": "Raspberry Pi"
      },
      {
        "en": "Claude in Chrome",
        "es": "Claude in Chrome"
      }
    ]
  },
  {
    "id": "fruts",
    "name": {
      "en": "fruts clip pipeline",
      "es": "fruts, pipeline de clips"
    },
    "status": {
      "en": "Runs unattended on a Raspberry Pi",
      "es": "Corre sin supervisión en una Raspberry Pi"
    },
    "what": {
      "en": "Finds the best moments in creator videos and cuts vertical clips with captions. A second lane researches, scripts and narrates short videos with an AI voice.",
      "es": "Encuentra los mejores momentos en videos de creadores y corta clips verticales con subtítulos. Una segunda línea investiga, escribe el guion y narra videos cortos con voz de IA."
    },
    "steps": [
      {
        "lane": "data",
        "kind": "step",
        "title": {
          "en": "systemd timers start each run",
          "es": "Los timers de systemd arrancan cada corrida"
        }
      },
      {
        "lane": "agent",
        "kind": "step",
        "title": {
          "en": "Claude finds the best moments in creator videos",
          "es": "Claude encuentra los mejores momentos en videos de creadores"
        }
      },
      {
        "lane": "data",
        "kind": "step",
        "title": {
          "en": "Vertical clips are cut with captions",
          "es": "Se cortan clips verticales con subtítulos"
        },
        "more": {
          "en": "ffmpeg",
          "es": "ffmpeg"
        }
      },
      {
        "lane": "agent",
        "kind": "limit",
        "title": {
          "en": "It stops at 6 clips and about $13 of API spend a day",
          "es": "Se detiene en 6 clips y unos $13 de gasto en APIs al día"
        }
      },
      {
        "lane": "people",
        "kind": "step",
        "title": {
          "en": "A daily digest goes out",
          "es": "Sale un resumen diario"
        }
      },
      {
        "lane": "agent",
        "kind": "limit",
        "title": {
          "en": "It posts nothing on its own",
          "es": "No publica nada por su cuenta"
        }
      }
    ],
    "safe": {
      "en": "Capped at 6 clips and about $13 of API spend per day. It sends a daily digest and posts nothing on its own.",
      "es": "Tope de 6 clips y unos $13 de gasto en APIs al día. Manda un resumen diario y no publica nada por su cuenta."
    },
    "stack": [
      {
        "en": "Python",
        "es": "Python"
      },
      {
        "en": "Claude API",
        "es": "Claude API"
      },
      {
        "en": "Deepgram",
        "es": "Deepgram"
      },
      {
        "en": "ElevenLabs",
        "es": "ElevenLabs"
      },
      {
        "en": "ffmpeg",
        "es": "ffmpeg"
      },
      {
        "en": "systemd timers",
        "es": "systemd timers"
      }
    ]
  },
  {
    "id": "scout",
    "name": {
      "en": "AI Scout",
      "es": "AI Scout"
    },
    "status": {
      "en": "Deployed to the Raspberry Pi",
      "es": "Desplegado en la Raspberry Pi"
    },
    "what": {
      "en": "An opportunity agent designed to run each morning: it finds AI events and programs that match my profile and sends me a short digest.",
      "es": "Un agente de oportunidades diseñado para correr cada mañana: encuentra eventos y programas de IA que encajan con mi perfil y me manda un resumen corto."
    },
    "steps": [
      {
        "lane": "data",
        "kind": "step",
        "title": {
          "en": "A systemd timer starts Claude Code, headless",
          "es": "Un timer de systemd arranca Claude Code en modo headless"
        }
      },
      {
        "lane": "agent",
        "kind": "limit",
        "title": {
          "en": "It can only search and read the web",
          "es": "Solo puede buscar y leer en la web"
        },
        "more": {
          "en": "Web search and fetch are its only tools",
          "es": "Sus únicas herramientas son búsqueda y lectura web"
        }
      },
      {
        "lane": "agent",
        "kind": "step",
        "title": {
          "en": "It ranks what it finds",
          "es": "Ordena lo que encuentra"
        },
        "more": {
          "en": "And skips anything seen in the last 60 days",
          "es": "Y descarta lo visto en los últimos 60 días"
        }
      },
      {
        "lane": "people",
        "kind": "step",
        "title": {
          "en": "A digest of up to 5 items arrives on WhatsApp",
          "es": "Llega por WhatsApp un resumen de hasta 5 opciones"
        }
      },
      {
        "lane": "agent",
        "kind": "limit",
        "title": {
          "en": "It never registers, submits a form or messages anyone",
          "es": "Nunca se inscribe, envía formularios ni le escribe a nadie"
        }
      }
    ],
    "safe": {
      "en": "Its only tools are web search and fetch. It never registers, submits a form or messages anyone.",
      "es": "Sus únicas herramientas son búsqueda y lectura web. Nunca se inscribe, envía formularios ni le escribe a nadie."
    },
    "stack": [
      {
        "en": "Claude Code (headless)",
        "es": "Claude Code (headless)"
      },
      {
        "en": "Python stdlib",
        "es": "Python stdlib"
      },
      {
        "en": "systemd timer",
        "es": "systemd timer"
      },
      {
        "en": "unit tests",
        "es": "unit tests"
      }
    ]
  },
  {
    "id": "retrato",
    "name": {
      "en": "Retrato Mágico",
      "es": "Retrato Mágico"
    },
    "status": {
      "en": "Voice agent on a Raspberry Pi 4",
      "es": "Agente de voz en una Raspberry Pi 4"
    },
    "what": {
      "en": "A talking portrait for guests: they ask a question out loud and a Claude character answers in its own voice, in English or Spanish. A motion sensor triggers its greetings.",
      "es": "Un retrato parlante para huéspedes: preguntan en voz alta y un personaje hecho con Claude responde con su propia voz, en español o inglés. Un sensor de movimiento activa sus saludos."
    },
    "steps": [
      {
        "lane": "people",
        "kind": "step",
        "title": {
          "en": "A guest presses a button and asks out loud",
          "es": "El huésped oprime un botón y pregunta en voz alta"
        }
      },
      {
        "lane": "data",
        "kind": "step",
        "title": {
          "en": "Speech-to-text turns the question into text",
          "es": "Speech-to-text convierte la pregunta en texto"
        }
      },
      {
        "lane": "agent",
        "kind": "step",
        "title": {
          "en": "A Claude character answers",
          "es": "Un personaje hecho con Claude responde"
        },
        "more": {
          "en": "With a web-search tool",
          "es": "Con una herramienta de búsqueda web"
        }
      },
      {
        "lane": "data",
        "kind": "step",
        "title": {
          "en": "An ElevenLabs voice speaks the answer",
          "es": "Una voz de ElevenLabs dice la respuesta"
        },
        "more": {
          "en": "On a Chromium kiosk",
          "es": "En un kiosko en Chromium"
        }
      },
      {
        "lane": "agent",
        "kind": "limit",
        "title": {
          "en": "Guest audio is never stored",
          "es": "El audio del huésped nunca se guarda"
        }
      }
    ],
    "safe": {
      "en": "Guest audio is never stored.",
      "es": "El audio del huésped nunca se guarda."
    },
    "stack": [
      {
        "en": "Python",
        "es": "Python"
      },
      {
        "en": "Claude API (web search)",
        "es": "Claude API (web search)"
      },
      {
        "en": "ElevenLabs",
        "es": "ElevenLabs"
      },
      {
        "en": "systemd",
        "es": "systemd"
      },
      {
        "en": "Raspberry Pi 4",
        "es": "Raspberry Pi 4"
      }
    ]
  },
  {
    "id": "starbridge",
    "name": {
      "en": "StarbridgeCO",
      "es": "StarbridgeCO"
    },
    "status": {
      "en": "Prototype",
      "es": "Prototipo"
    },
    "what": {
      "en": "Procurement intelligence for companies selling to Colombian government, education and health buyers, built on live SECOP II public-contracting data.",
      "es": "Inteligencia de contratación pública para empresas que le venden al gobierno, educación y salud en Colombia, sobre datos en vivo de SECOP II."
    },
    "steps": [
      {
        "lane": "data",
        "kind": "step",
        "title": {
          "en": "Live SECOP II data is ingested",
          "es": "Se ingieren datos en vivo de SECOP II"
        }
      },
      {
        "lane": "data",
        "kind": "step",
        "title": {
          "en": "Opportunity search, award history per entity and a contact directory",
          "es": "Búsqueda de oportunidades, historial de adjudicaciones por entidad y directorio de contactos"
        }
      },
      {
        "lane": "agent",
        "kind": "step",
        "title": {
          "en": "Claude writes a bid/no-bid brief",
          "es": "Claude escribe un resumen para decidir si licitar"
        }
      },
      {
        "lane": "people",
        "kind": "step",
        "title": {
          "en": "The company reads the brief and decides whether to bid",
          "es": "La empresa lee el resumen y decide si licita"
        }
      }
    ],
    "safe": null,
    "stack": [
      {
        "en": "Python",
        "es": "Python"
      },
      {
        "en": "FastAPI",
        "es": "FastAPI"
      },
      {
        "en": "Claude API",
        "es": "Claude API"
      },
      {
        "en": "SECOP II open data",
        "es": "SECOP II open data"
      }
    ]
  },
  {
    "id": "trade",
    "name": {
      "en": "Trade-compliance automation",
      "es": "Automatización de comercio exterior"
    },
    "status": {
      "en": "Project lead",
      "es": "Líder del proyecto"
    },
    "what": {
      "en": "Replacing an Excel/VBA model with Python for a manufacturing exporter's filings under Colombia's Plan Vallejo raw-material replenishment program (MinCIT/VUCE).",
      "es": "Reemplazo de un modelo en Excel/VBA por Python para los trámites de una empresa manufacturera exportadora en el programa de reposición de materias primas del Plan Vallejo (MinCIT/VUCE)."
    },
    "steps": [
      {
        "lane": "people",
        "kind": "step",
        "title": {
          "en": "I define the requirements and the prompts",
          "es": "Yo defino los requerimientos y los prompts"
        }
      },
      {
        "lane": "people",
        "kind": "step",
        "title": {
          "en": "A developer writes the code",
          "es": "Una desarrolladora escribe el código"
        }
      },
      {
        "lane": "data",
        "kind": "step",
        "title": {
          "en": "The Python model produces each calculation",
          "es": "El modelo en Python produce cada cálculo"
        }
      },
      {
        "lane": "people",
        "kind": "gate",
        "title": {
          "en": "Every calculation is checked against the old model",
          "es": "Cada cálculo se verifica contra el modelo anterior"
        },
        "approve": {
          "en": "Check against the old model",
          "es": "Verificar contra el modelo anterior"
        }
      },
      {
        "lane": "data",
        "kind": "step",
        "title": {
          "en": "Only then does Python replace Excel/VBA",
          "es": "Solo entonces Python reemplaza a Excel/VBA"
        }
      }
    ],
    "safe": {
      "en": "I define the requirements and prompts, a developer writes the code, and every calculation is checked against the old model before it replaces it.",
      "es": "Yo defino los requerimientos y los prompts, una desarrolladora escribe el código y cada cálculo se verifica contra el modelo anterior antes de reemplazarlo."
    },
    "stack": [
      {
        "en": "Python",
        "es": "Python"
      },
      {
        "en": "Claude Code",
        "es": "Claude Code"
      },
      {
        "en": "Verification against the legacy model",
        "es": "Verificación contra el modelo anterior"
      }
    ]
  }
]
