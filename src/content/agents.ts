import type { Agent } from './types'

// `role` is what the agent does in plain words; `name` is its real identifier.
// [[double brackets]] mark the limit an agent works under; the roster renders them in red.
export const agents: Agent[] = [
  {
    "capability": "platforms",
    "name": "airbnb-host-manager",
    "role": {
      "en": "Listing and review audit",
      "es": "Auditoría de anuncios y reseñas"
    },
    "text": {
      "en": "Audits live Airbnb listings, sync and reviews.",
      "es": "Audita anuncios de Airbnb, sincronización y reseñas."
    }
  },
  {
    "capability": "platforms",
    "name": "booking-extranet-manager",
    "role": {
      "en": "Rate plan and policy audit",
      "es": "Auditoría de tarifas y políticas"
    },
    "text": {
      "en": "Rate plans, deals, Genius and policies on Booking.com.",
      "es": "Planes de tarifa, promociones, Genius y políticas en Booking.com."
    }
  },
  {
    "capability": "platforms",
    "name": "despegar-extranet-manager",
    "role": {
      "en": "Campaign and cross-channel price audit",
      "es": "Auditoría de campañas y precios entre canales"
    },
    "text": {
      "en": "Despegar campaigns, cross-channel prices and content score.",
      "es": "Campañas en Despegar, precios entre canales y puntaje de contenido."
    }
  },
  {
    "capability": "platforms",
    "name": "stays-ops-manager",
    "role": {
      "en": "Channel manager health check",
      "es": "Revisión de salud del channel manager"
    },
    "text": {
      "en": "Channel manager and booking system health, markups and overbookings.",
      "es": "Salud del channel manager y del sistema de reservas, markups y sobreventas."
    }
  },
  {
    "capability": "platforms",
    "name": "channels-growth-manager",
    "role": {
      "en": "New channel setup",
      "es": "Apertura de canales nuevos"
    },
    "text": {
      "en": "Opens new channels: Expedia, Vrbo, Google.",
      "es": "Abre canales nuevos: Expedia, Vrbo, Google."
    }
  },
  {
    "capability": "pricing",
    "name": "revenue-manager",
    "role": {
      "en": "Revenue management",
      "es": "Gestión de ingresos"
    },
    "text": {
      "en": "Pricing across units and channels.",
      "es": "Precios entre unidades y canales."
    }
  },
  {
    "capability": "pricing",
    "name": "guest-price-tester",
    "role": {
      "en": "Customer-side price check",
      "es": "Revisión de precios desde el lado del cliente"
    },
    "text": {
      "en": "Mystery customer that records the prices shown. [[Never books.]]",
      "es": "Cliente incógnito que registra los precios que ve. [[Nunca reserva.]]"
    }
  },
  {
    "capability": "comms",
    "name": "guest-experience-manager",
    "role": {
      "en": "Review reading and reply drafts",
      "es": "Lectura de reseñas y borradores de respuesta"
    },
    "text": {
      "en": "Reads reviews and drafts replies. [[Never sends.]]",
      "es": "Lee reseñas y redacta respuestas. [[Nunca envía.]]"
    }
  },
  {
    "capability": "ops",
    "name": "ops-project-manager",
    "role": {
      "en": "Shared tracker and follow-up",
      "es": "Tablero único y seguimiento"
    },
    "text": {
      "en": "Keeps one shared tracker and chases open items.",
      "es": "Lleva un tablero único y persigue pendientes."
    }
  },
  {
    "capability": "comms",
    "name": "social-media-manager",
    "role": {
      "en": "Content planning and post staging",
      "es": "Planeación de contenido y posts para aprobación"
    },
    "text": {
      "en": "Plans content and [[stages posts for approval.]]",
      "es": "Planea contenido y [[deja los posts listos para aprobación.]]"
    }
  },
  {
    "capability": "content",
    "name": "airbnb-seo-optimizer",
    "role": {
      "en": "Listing optimizer engine",
      "es": "Motor del optimizador de anuncios"
    },
    "text": {
      "en": "Engine behind the free listing optimizer on 77rentals.com.",
      "es": "Motor del optimizador gratuito de anuncios en 77rentals.com."
    }
  },
  {
    "capability": "content",
    "name": "travel-blog-copywriter",
    "role": {
      "en": "Bilingual blog writing",
      "es": "Redacción bilingüe de blog"
    },
    "text": {
      "en": "Bilingual travel posts from a research brief.",
      "es": "Posts de viaje bilingües a partir de un brief."
    }
  },
  {
    "capability": "content",
    "name": "ai-consulting-writer",
    "role": {
      "en": "Bilingual consulting blog writing",
      "es": "Redacción bilingüe del blog de consultoría"
    },
    "text": {
      "en": "Bilingual posts for the AI consulting blog.",
      "es": "Posts bilingües para el blog de consultoría en IA."
    }
  },
  {
    "capability": "ops",
    "name": "automation-watchdog",
    "role": {
      "en": "Automation monitoring",
      "es": "Monitoreo de automatizaciones"
    },
    "text": {
      "en": "Checks every scheduled job, deploy and price feed is really running.",
      "es": "Comprueba que cada tarea programada, despliegue y feed de precios realmente se está ejecutando."
    }
  },
  {
    "capability": "media",
    "name": "fruts-story-editor",
    "role": {
      "en": "Script writing",
      "es": "Escritura de guion"
    },
    "text": {
      "en": "Writes the script so it hooks in 3 seconds and pays off at the end.",
      "es": "Escribe el guion para que enganche en 3 segundos y cierre la promesa al final."
    }
  },
  {
    "capability": "media",
    "name": "fruts-hook-tester",
    "role": {
      "en": "Hook testing",
      "es": "Prueba de ganchos"
    },
    "text": {
      "en": "Scores 5 hook options and marks where a viewer would swipe away.",
      "es": "Califica 5 ganchos y marca dónde un espectador deslizaría."
    }
  },
  {
    "capability": "media",
    "name": "fruts-voice-director",
    "role": {
      "en": "Narration casting and QA",
      "es": "Elección y revisión de la narración"
    },
    "text": {
      "en": "Casts and directs the ElevenLabs narrator, then QAs the take.",
      "es": "Elige y dirige al narrador de ElevenLabs y revisa la toma."
    }
  },
  {
    "capability": "media",
    "name": "fruts-frame-checker",
    "role": {
      "en": "Frame-by-frame QA",
      "es": "QA frame por frame"
    },
    "text": {
      "en": "Checks every frame and returns PASS/FAIL with fixes for the animators.",
      "es": "Revisa cada frame y devuelve PASS/FAIL con correcciones para los animadores."
    }
  },
  {
    "capability": "media",
    "name": "fruts-runner",
    "role": {
      "en": "Render and upload",
      "es": "Render y subida"
    },
    "text": {
      "en": "Renders and uploads on the Pi, [[one job at a time.]]",
      "es": "Renderiza y sube en la Pi, [[un trabajo a la vez.]]"
    }
  },
  {
    "capability": "media",
    "name": "fruts-watch-checker",
    "role": {
      "en": "Final watch-through QA",
      "es": "QA del video terminado"
    },
    "text": {
      "en": "Watches the finished render and flags blank frames, dead air and story jumps.",
      "es": "Mira el video terminado y marca frames vacíos, silencios y saltos de historia."
    }
  },
  {
    "capability": "infra",
    "name": "fruts-pi-health",
    "role": {
      "en": "Device health check",
      "es": "Revisión de salud del equipo"
    },
    "text": {
      "en": "[[Read-only]] check of the Pi: CPU, temperature and disk.",
      "es": "Revisión de [[solo lectura]] de la Pi: CPU, temperatura y disco."
    }
  },
  {
    "capability": "infra",
    "name": "fruts-pi-fix",
    "role": {
      "en": "Stuck job cleanup",
      "es": "Limpieza de trabajos trabados"
    },
    "text": {
      "en": "Clears stuck jobs from a [[fixed list of allowed actions, test run first.]]",
      "es": "Limpia trabajos trabados desde una [[lista fija de acciones permitidas, primero en modo de prueba.]]"
    }
  },
  {
    "capability": "infra",
    "name": "fruts-analytics",
    "role": {
      "en": "Weekly analytics report",
      "es": "Reporte semanal de analítica"
    },
    "text": {
      "en": "Weekly [[read-only]] TikTok Studio report with suggested rule changes.",
      "es": "Reporte semanal de [[solo lectura]] de TikTok Studio con ajustes sugeridos."
    }
  },
  {
    "capability": "sales",
    "name": "thankz-outreach-writer",
    "role": {
      "en": "Lead research and outreach drafts",
      "es": "Investigación de leads y borradores de prospección"
    },
    "text": {
      "en": "Researches a hiring lead, verifies the email in Apollo and drafts outreach in the house voice. [[A person reviews and sends.]]",
      "es": "Investiga un lead, verifica el correo en Apollo y redacta el mensaje con la voz de la casa. [[Una persona revisa y envía.]]"
    }
  },
  {
    "capability": "skills",
    "name": "estilo-cuento",
    "role": {
      "en": "Storybook video style",
      "es": "Estilo de video tipo cuento"
    },
    "text": {
      "en": "Illustrated-storybook vertical videos with Remotion.",
      "es": "Videos verticales estilo cuento ilustrado con Remotion."
    }
  },
  {
    "capability": "skills",
    "name": "mi-estilo",
    "role": {
      "en": "Guided video style setup",
      "es": "Creación guiada de un estilo de video"
    },
    "text": {
      "en": "Walks a non-technical teammate through creating her own video style.",
      "es": "Guía a una compañera no técnica para crear su propio estilo de video."
    }
  },
  {
    "capability": "skills",
    "name": "voz-cuentacuentos",
    "role": {
      "en": "Narrator voice",
      "es": "Voz de narrador"
    },
    "text": {
      "en": "Adds an ElevenLabs narrator voice.",
      "es": "Agrega voz de narrador con ElevenLabs."
    }
  }
]
