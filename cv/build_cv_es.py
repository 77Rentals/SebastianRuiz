from reportlab.lib.pagesizes import letter
from reportlab.lib.units import inch
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_LEFT
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable, CondPageBreak
from reportlab.lib import colors

NAVY = colors.HexColor('#0a1830')
GOLD = colors.HexColor('#a5822f')
GREY = colors.HexColor('#5a6270')
BODY = colors.HexColor('#222222')
BULLET = colors.HexColor('#2a2a2a')

styles = getSampleStyleSheet()

styles.add(ParagraphStyle('CVName', fontName='Helvetica-Bold', fontSize=22, leading=26,
                           textColor=NAVY, spaceAfter=2))
styles.add(ParagraphStyle('Headline', fontName='Helvetica-Oblique', fontSize=10, leading=13,
                           textColor=GOLD, spaceAfter=4))
styles.add(ParagraphStyle('Contact', fontName='Helvetica', fontSize=9.5, leading=12,
                           textColor=GREY, spaceAfter=8))
styles.add(ParagraphStyle('SectionHead', fontName='Helvetica-Bold', fontSize=11.5, leading=14,
                           textColor=NAVY, spaceBefore=7, spaceAfter=4, keepWithNext=1))
styles.add(ParagraphStyle('CVBody', fontName='Helvetica', fontSize=9.7, leading=13.1,
                           textColor=BODY, spaceAfter=6, alignment=TA_LEFT))
styles.add(ParagraphStyle('Competencies', fontName='Helvetica', fontSize=9, leading=12.5,
                           textColor=GREY, spaceAfter=4))
styles.add(ParagraphStyle('JobTitle', fontName='Helvetica-Bold', fontSize=10.5, leading=13,
                           textColor=NAVY, spaceBefore=6, spaceAfter=1, keepWithNext=1))
styles.add(ParagraphStyle('JobMeta', fontName='Helvetica-Oblique', fontSize=9, leading=11.5,
                           textColor=GOLD, spaceAfter=3, keepWithNext=1))
styles.add(ParagraphStyle('CVBullet', fontName='Helvetica', fontSize=9.3, leading=12.4,
                           textColor=BULLET, leftIndent=12, bulletIndent=0, spaceAfter=2))
styles.add(ParagraphStyle('SkillLine', fontName='Helvetica', fontSize=9.3, leading=13,
                           textColor=BULLET, spaceAfter=4))

doc = SimpleDocTemplate('Sebastian_Ruiz_CV_ES.pdf', pagesize=letter,
                         topMargin=0.45 * inch, bottomMargin=0.45 * inch,
                         leftMargin=0.5 * inch, rightMargin=0.5 * inch)

story = []

styles.add(ParagraphStyle('SystemItem', fontName='Helvetica', fontSize=9.3, leading=12.6,
                           textColor=BULLET, spaceAfter=4))

HEADLINE = ('L&iacute;der de Implementaci&oacute;n y Automatizaci&oacute;n con IA | Construyo agentes de IA en '
            'producci&oacute;n con Claude Code y la API de Claude | Biling&uuml;e EN/ES | LATAM')

L_SUMMARY, L_SYSTEMS, L_EXPERIENCE = 'RESUMEN', 'SISTEMAS DE IA SELECCIONADOS', 'EXPERIENCIA'
L_EARLIER, L_EDUCATION, L_SKILLS = 'Experiencia anterior', 'EDUCACI&Oacute;N', 'HABILIDADES'

SUMMARY = (
    "Construyo agentes de IA y los pongo a trabajar dentro de la operaci&oacute;n real de un negocio: un agente "
    "de WhatsApp que les responde a los socios de una empresa de rentas cortas con datos de reservas en "
    "vivo, 19 subagentes propios de Claude Code que revisan canales, precios, operaci&oacute;n y producci&oacute;n de video, y pipelines "
    "aut&oacute;nomos en una VM en la nube y en una Raspberry Pi. Todo lo que puede cambiar datos o gastar plata "
    "sale con aprobaci&oacute;n humana, topes de gasto o modo de prueba. Detr&aacute;s hay m&aacute;s de 8 a&ntilde;os de "
    "experiencia comercial y con clientes en EE. UU. y LATAM: como Head of Sales en Thankz Global Staffing "
    "gener&eacute; entre $760K y $950K+ en ingresos por colocaci&oacute;n, crec&iacute; la base de clientes 200% y us&eacute; "
    "flujos de IA ag&eacute;ntica para pasar de una operaci&oacute;n de 8 SDRs a un equipo de 2 personas con 75% "
    "m&aacute;s de eficiencia. Biling&uuml;e (EN/ES), con experiencia frente a clientes C-level y logrando que "
    "equipos no t&eacute;cnicos adopten herramientas nuevas.")

SYSTEMS = [
    ("Agente de operaciones por WhatsApp de 77Rentals (en producci&oacute;n).",
     "Responde en el grupo de socios consultas sobre reservas, disponibilidad, precios y saldos con datos "
     "en vivo del PMS Stays, lee im&aacute;genes y PDF, y prepara borradores de cambios de reservas y pagos; "
     "nada se escribe hasta que un socio confirma. TypeScript, Node.js, API de Claude (tool use, "
     "visi&oacute;n), Baileys, SQLite. Corre como servicio de systemd en una VM e2-micro de GCP y se actualiza "
     "solo desde GitHub."),
    ("Equipo de agentes de Claude Code para la operaci&oacute;n de 77Rentals.",
     "13 subagentes escritos por m&iacute;: gestores de canal para Airbnb, Booking.com, Despegar y Stays, un "
     "revenue manager, un probador de precios desde el lado del hu&eacute;sped, experiencia del hu&eacute;sped, un "
     "project manager de operaciones que lleva un tablero &uacute;nico, y redactores de contenido. Auditan "
     "anuncios, precios y sincronizaci&oacute;n desde el navegador y por API, y entregan hallazgos ordenados por "
     "impacto en reservas. Adem&aacute;s, 3 skills propias con las que una persona no t&eacute;cnica del equipo "
     "produce videos narrados (Remotion, ElevenLabs)."),
    ("fruts, pipeline aut&oacute;nomo de clips en una Raspberry Pi.",
     "Encuentra los mejores momentos en videos de creadores y corta clips verticales con subt&iacute;tulos; una "
     "segunda l&iacute;nea investiga, escribe el guion y narra videos cortos con voz de IA. Python, API de "
     "Claude, Deepgram, ElevenLabs, ffmpeg, timers de systemd. Tope de 6 clips y unos $13 de gasto en APIs "
     "al d&iacute;a, manda un resumen diario y no publica nada por su cuenta."),
    ("FRUTSclips, estudio multiagente de videos animados explicativos.",
     "Un equipo de agentes de Claude Code produce videos animados cortos para TikTok: agentes de guion, "
     "direcci&oacute;n y animaci&oacute;n arman cada escena, un agente de QA revisa cada frame contra una lista "
     "(texto, zonas seguras, voz alineada con la imagen), y un agente runner renderiza y sube en la Raspberry Pi un trabajo a la vez. Un agente "
     "vigila la salud de la Pi, otro limpia trabajos trabados desde una lista cerrada (primero en modo de "
     "prueba) y un agente de anal&iacute;tica lee TikTok Studio cada semana y propone ajustes. Yo reviso y "
     "publico cada video."),
    ("StarbridgeCO, prototipo de inteligencia de contrataci&oacute;n p&uacute;blica.",
     "Ingiere datos en vivo de SECOP II y ofrece b&uacute;squeda de oportunidades, res&uacute;menes de IA para "
     "decidir si licitar, historial de adjudicaciones por entidad y "
     "contactos. Python, FastAPI, API de Claude."),
    ("Retrato M&aacute;gico, agente de voz en un retrato parlante para Raspberry Pi 4.",
     "El hu&eacute;sped oprime un bot&oacute;n, pregunta en voz alta y un personaje hecho con Claude le responde con "
     "su propia voz, en espa&ntilde;ol o ingl&eacute;s: speech-to-text, Claude con herramienta de b&uacute;squeda web, voz "
     "de ElevenLabs, servicio de systemd y kiosko en Chromium. El audio "
     "del hu&eacute;sped nunca se guarda."),
    ("Automatizaci&oacute;n de comercio exterior (l&iacute;der del proyecto).",
     "Lidero el reemplazo de un modelo en Excel/VBA por Python para los tr&aacute;mites de una empresa "
     "manufacturera exportadora en el programa de reposici&oacute;n de materias primas del Plan Vallejo "
     "(MinCIT/VUCE). Yo defino los requerimientos y los prompts, una desarrolladora escribe el c&oacute;digo y "
     "cada c&aacute;lculo se verifica contra el modelo anterior antes de reemplazarlo."),
]

RUNNING = ("<b>Corriendo sin supervisi&oacute;n:</b> el agente de WhatsApp (VM de GCP, systemd, se actualiza solo "
           "desde GitHub) y los pipelines fruts y FRUTSclips (Raspberry Pi, timers de systemd, topes diarios).")

JOBS = [
    ("Head of Sales", "Thankz Global Staffing, Los &Aacute;ngeles (Remoto desde LATAM)", "Mar 2021 - Presente", [
        "Introduje flujos de IA ag&eacute;ntica en la operaci&oacute;n de SDRs y capacit&eacute; al equipo para usarlos: 75% m&aacute;s de eficiencia operativa, con un equipo de 2 personas manejando la producci&oacute;n de un equipo tradicional de 8 SDRs.",
        "Constru&iacute; un subagente de Claude Code que investiga cada lead, verifica el correo en Apollo y redacta el mensaje de prospecci&oacute;n con la voz de la empresa. Una persona revisa y env&iacute;a cada mensaje.",
        "Gener&eacute; entre $760K y $950K+ en ingresos por colocaci&oacute;n y crec&iacute; la base de clientes 200% con m&aacute;s de 30 colocaciones especializadas de talento en IA y finanzas; lider&eacute; la expansi&oacute;n a 14 pa&iacute;ses.",
        "Implement&eacute; el stack comercial (Jasper, Apollo, Reply.io, HubSpot, Tracker RMS, ZoomInfo, Waalaxy) y convert&iacute; a LinkedIn en el canal n&uacute;mero 1 de nuevos negocios de la empresa.",
    ]),
    ("Fundador &amp; AI Builder (Medio Tiempo)", "77Rentals, Colombia", "2022 - Presente", [
        "Opero un negocio de rentas cortas en Cartagena, Santa Marta y Bogot&aacute; con agentes de IA: el agente de WhatsApp en producci&oacute;n y 13 subagentes de Claude Code para canales, precios, experiencia del hu&eacute;sped y seguimiento de la operaci&oacute;n.",
        "Constru&iacute; 77rentals.com (React, TypeScript, Tailwind, Supabase): disponibilidad y precios en vivo desde la API de Stays, contratos de arrendamiento con firma electr&oacute;nica, un curso y un blog de IA biling&uuml;es, y un motor de precios que fija las tarifas por noche con GitHub Actions programado y modo de prueba.",
        "Miembro de Claude Startups, el programa de Anthropic para fundadores en etapa temprana ($45K al a&ntilde;o en beneficios).",
        "Ofrezco consultor&iacute;a de IA para pymes colombianas (sprints de diagn&oacute;stico, agentes de WhatsApp en 30 d&iacute;as, bootcamps de Claude Code) y asesoro a anfitriones de Airbnb con un curso y el producto de gu&iacute;as para hu&eacute;spedes GuestPass.",
    ]),
    ("Consultor de Comercio Global", "SM Consulting, Bogot&aacute;, Colombia", "Abr 2020 - Dic 2023", [
        "Gestion&eacute; y facilit&eacute; m&aacute;s de $70.6M en ventas de insumos m&eacute;dicos (tapabocas 3M, guantes quir&uacute;rgicos) durante la escasez global de EPP, conectando fabricantes chinos y coreanos con compradores en Colombia, EE. UU. y Catar.",
        "Asesor&eacute; a startups en desarrollo de negocios, adquisici&oacute;n de clientes y entrada al mercado de EE. UU.",
    ]),
]

EARLIER = [
    "<b>Gerente de Ventas</b>, Virtual Emily, Miami, FL (Oct 2020 - Mar 2021): ventas en 5 l&iacute;neas de negocio en EE. UU.; pipeline en HubSpot con prospecci&oacute;n multicanal.",
    "<b>Gerente de Operaciones</b>, Hunter Logistix, Miami, FL (Ene 2019 - May 2020): operaciones de despacho en varios estados de EE. UU.; reportes de ROI y an&aacute;lisis de rutas.",
    "<b>Gerente de Log&iacute;stica</b>, Xtrategy Logistics, Tampa, FL (Ene 2019 - Nov 2019): organic&eacute; una misi&oacute;n a Silicon Valley con la C&aacute;mara de Comercio de Medell&iacute;n para 65 ejecutivos (Google, Meta, Amazon, LinkedIn).",
    "<b>Desarrollo de Negocios</b>, Vitae Spiritz, Shangh&aacute;i, China (May 2018 - Sep 2018): represent&eacute; marcas colombianas en eventos comerciales; constru&iacute; su presencia en Taobao y WeChat.",
]

EDUCATION = [
    '<b>MBA (En Pausa)</b>, Indiana Tech, Fort Wayne, Indiana, prevista para 2028',
    "<b>Bachelor of Science in Entrepreneurship &amp; International Business</b>, Minor en Criminolog&iacute;a, "
    'The University of Tampa, 2019, Graduado con Honores',
]

SKILLS = [
    ("IA ag&eacute;ntica", "Claude Code (subagentes y skills propios), API de Claude (tool use, entrada de im&aacute;genes y PDF, b&uacute;squeda web), tool use con aprobaci&oacute;n humana, agentes de navegador con Claude in Chrome, agentes de voz"),
    ("Ingenier&iacute;a e infraestructura", "TypeScript, Node.js, Python, FastAPI, React, Supabase, SQLite, Linux y systemd, VMs en GCP, Raspberry Pi, GitHub Actions, pruebas automatizadas (Vitest, pytest)"),
    ("Automatizaci&oacute;n, GTM y ventas", "n8n, Make, Zapier, Jasper, HubSpot, Apollo, ZoomInfo, Reply.io, Waalaxy, Tracker RMS, social selling en LinkedIn, gesti&oacute;n de pipeline, liderazgo de equipos (8 SDRs), negociaci&oacute;n y cierre"),
    ("Idiomas", "Espa&ntilde;ol (Nativo), Ingl&eacute;s (Fluido, profesional)"),
]

RULE = colors.HexColor('#d5d5d5')


def section(title):
    story.append(CondPageBreak(0.9 * inch))
    story.append(Paragraph(title, styles['SectionHead']))
    story.append(HRFlowable(width='100%', thickness=0.5, color=RULE, spaceAfter=5))


story.append(Paragraph('Sebastian Ruiz', styles['CVName']))
story.append(Paragraph(HEADLINE, styles['Headline']))
story.append(Paragraph(
    '<link href="https://sebastianruiz.online/" color="#a5822f">https://sebastianruiz.online/</link> &nbsp;|&nbsp; '
    'sebastianrmconsulting@gmail.com &nbsp;|&nbsp; +57 350 205 3147 &nbsp;|&nbsp; '
    'linkedin.com/in/juansruiz11 &nbsp;|&nbsp; Colombia (Remote)', styles['Contact']))
story.append(HRFlowable(width='100%', thickness=1.2, color=GOLD, spaceAfter=4))

section(L_SUMMARY)
story.append(Paragraph(SUMMARY, styles['CVBody']))

section(L_SYSTEMS)
for name, text in SYSTEMS:
    story.append(Paragraph(f'<b>{name}</b> {text}', styles['SystemItem']))
story.append(Paragraph(RUNNING, styles['SystemItem']))

section(L_EXPERIENCE)
for title, org, dates, bullets in JOBS:
    story.append(Paragraph(f'{title} &nbsp;|&nbsp; {org}', styles['JobTitle']))
    story.append(Paragraph(dates, styles['JobMeta']))
    for b in bullets:
        story.append(Paragraph(f'- {b}', styles['CVBullet']))

story.append(Paragraph(L_EARLIER, styles['JobTitle']))
for line in EARLIER:
    story.append(Paragraph(f'- {line}', styles['CVBullet']))

section(L_EDUCATION)
for e in EDUCATION:
    story.append(Paragraph(e, styles['CVBody']))

section(L_SKILLS)
for label, val in SKILLS:
    story.append(Paragraph(f'<b>{label}:</b> {val}', styles['SkillLine']))

doc.build(story)
print('done')
