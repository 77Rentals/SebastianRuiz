import type { Agent } from './types'

// [[double brackets]] mark the limit an agent works under; the roster renders them in red.
export const agents: Agent[] = [
  {
    "team": "rentals",
    "name": "airbnb-host-manager",
    "text": {
      "en": "Audits live Airbnb listings, sync and reviews.",
      "es": "Audita anuncios de Airbnb, sincronización y reseñas."
    }
  },
  {
    "team": "rentals",
    "name": "booking-extranet-manager",
    "text": {
      "en": "Rate plans, deals, Genius and policies on Booking.com.",
      "es": "Planes de tarifa, promociones, Genius y políticas en Booking.com."
    }
  },
  {
    "team": "rentals",
    "name": "despegar-extranet-manager",
    "text": {
      "en": "Despegar campaigns, cross-channel prices and content score.",
      "es": "Campañas en Despegar, precios entre canales y puntaje de contenido."
    }
  },
  {
    "team": "rentals",
    "name": "stays-ops-manager",
    "text": {
      "en": "Channel manager and PMS health, markups and overbookings.",
      "es": "Salud del channel manager y del PMS, markups y sobreventas."
    }
  },
  {
    "team": "rentals",
    "name": "channels-growth-manager",
    "text": {
      "en": "Opens new channels: Expedia, Vrbo, Google.",
      "es": "Abre canales nuevos: Expedia, Vrbo, Google."
    }
  },
  {
    "team": "rentals",
    "name": "revenue-manager",
    "text": {
      "en": "Pricing across units and channels.",
      "es": "Precios entre unidades y canales."
    }
  },
  {
    "team": "rentals",
    "name": "guest-price-tester",
    "text": {
      "en": "Mystery guest that records the prices shown. [[Never books.]]",
      "es": "Huésped incógnito que registra los precios que ve. [[Nunca reserva.]]"
    }
  },
  {
    "team": "rentals",
    "name": "guest-experience-manager",
    "text": {
      "en": "Reads reviews and drafts replies. [[Never sends.]]",
      "es": "Lee reseñas y redacta respuestas. [[Nunca envía.]]"
    }
  },
  {
    "team": "rentals",
    "name": "ops-project-manager",
    "text": {
      "en": "Keeps one shared tracker and chases open items.",
      "es": "Lleva un tablero único y persigue pendientes."
    }
  },
  {
    "team": "rentals",
    "name": "social-media-manager",
    "text": {
      "en": "Plans content and [[stages posts for approval.]]",
      "es": "Planea contenido y [[deja los posts listos para aprobación.]]"
    }
  },
  {
    "team": "rentals",
    "name": "airbnb-seo-optimizer",
    "text": {
      "en": "Engine behind the free listing optimizer on 77rentals.com.",
      "es": "Motor del optimizador gratuito de anuncios en 77rentals.com."
    }
  },
  {
    "team": "rentals",
    "name": "travel-blog-copywriter",
    "text": {
      "en": "Bilingual travel posts from a research brief.",
      "es": "Posts de viaje bilingües a partir de un brief."
    }
  },
  {
    "team": "rentals",
    "name": "ai-consulting-writer",
    "text": {
      "en": "Bilingual posts for the AI consulting blog.",
      "es": "Posts bilingües para el blog de consultoría en IA."
    }
  },
  {
    "team": "rentals",
    "name": "automation-watchdog",
    "text": {
      "en": "Checks every scheduled job, deploy and price feed is really running.",
      "es": "Comprueba que cada tarea programada, despliegue y feed de precios de verdad está corriendo."
    }
  },
  {
    "team": "clips",
    "name": "fruts-story-editor",
    "text": {
      "en": "Writes the script so it hooks in 3 seconds and pays off at the end.",
      "es": "Escribe el guion para que enganche en 3 segundos y cierre la promesa al final."
    }
  },
  {
    "team": "clips",
    "name": "fruts-hook-tester",
    "text": {
      "en": "Scores 5 hook options and marks where a viewer would swipe away.",
      "es": "Califica 5 ganchos y marca dónde un espectador deslizaría."
    }
  },
  {
    "team": "clips",
    "name": "fruts-voice-director",
    "text": {
      "en": "Casts and directs the ElevenLabs narrator, then QAs the take.",
      "es": "Elige y dirige al narrador de ElevenLabs y revisa la toma."
    }
  },
  {
    "team": "clips",
    "name": "fruts-frame-checker",
    "text": {
      "en": "Checks every frame and returns PASS/FAIL with fixes for the animators.",
      "es": "Revisa cada frame y devuelve PASS/FAIL con correcciones para los animadores."
    }
  },
  {
    "team": "clips",
    "name": "fruts-runner",
    "text": {
      "en": "Renders and uploads on the Pi, [[one job at a time.]]",
      "es": "Renderiza y sube en la Pi, [[un trabajo a la vez.]]"
    }
  },
  {
    "team": "clips",
    "name": "fruts-watch-checker",
    "text": {
      "en": "Watches the finished render and flags blank frames, dead air and story jumps.",
      "es": "Mira el video terminado y marca frames vacíos, silencios y saltos de historia."
    }
  },
  {
    "team": "clips",
    "name": "fruts-pi-health",
    "text": {
      "en": "[[Read-only]] check of the Pi: CPU, temperature and disk.",
      "es": "Revisión de [[solo lectura]] de la Pi: CPU, temperatura y disco."
    }
  },
  {
    "team": "clips",
    "name": "fruts-pi-fix",
    "text": {
      "en": "Clears stuck jobs from a [[fixed allowlist, dry run first.]]",
      "es": "Limpia trabajos trabados desde una [[lista cerrada, primero en modo de prueba.]]"
    }
  },
  {
    "team": "clips",
    "name": "fruts-analytics",
    "text": {
      "en": "Weekly [[read-only]] TikTok Studio report with suggested rule changes.",
      "es": "Reporte semanal de [[solo lectura]] de TikTok Studio con ajustes sugeridos."
    }
  },
  {
    "team": "sales",
    "name": "thankz-outreach-writer",
    "text": {
      "en": "Researches a hiring lead, verifies the email in Apollo and drafts outreach in the house voice. [[A person reviews and sends.]]",
      "es": "Investiga un lead, verifica el correo en Apollo y redacta el mensaje con la voz de la casa. [[Una persona revisa y envía.]]"
    }
  },
  {
    "team": "skills",
    "name": "estilo-cuento",
    "text": {
      "en": "Illustrated-storybook vertical videos with Remotion.",
      "es": "Videos verticales estilo cuento ilustrado con Remotion."
    }
  },
  {
    "team": "skills",
    "name": "mi-estilo",
    "text": {
      "en": "Walks a non-technical teammate through creating her own video style.",
      "es": "Guía a una compañera no técnica para crear su propio estilo de video."
    }
  },
  {
    "team": "skills",
    "name": "voz-cuentacuentos",
    "text": {
      "en": "Adds an ElevenLabs narrator voice.",
      "es": "Agrega voz de narrador con ElevenLabs."
    }
  }
]
