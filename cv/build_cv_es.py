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
L_EARLIER, L_EDUCATION, L_SKILLS = 'Experiencia anterior', 'EDUCACI&Oacute;N Y CERTIFICACIONES', 'HABILIDADES'

SUMMARY = (
    "Construyo agentes de IA y los pongo a trabajar dentro de la operaci&oacute;n real de un negocio: un agente "
    "de WhatsApp que les responde a los socios de una empresa de rentas cortas con datos de reservas en "
    "vivo, 24 subagentes propios de Claude Code que manejan canales, precios, monitoreo y producci&oacute;n de video, y pipelines "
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
     "nada se escribe hasta que un socio confirma. Responde con notas de voz si se lo piden (ElevenLabs) y "
     "transcribe los audios de las aseadoras, pero una nota de voz nunca cuenta como confirmaci&oacute;n. Un "
     "monitor revisa la conexi&oacute;n con WhatsApp cada 5 minutos, reinicia el bot y manda una alerta al "
     "celular con un diagn&oacute;stico escrito por Claude. TypeScript, Node.js, API de Claude (tool use, "
     "visi&oacute;n), Baileys, systemd en una VM de GCP."),
    ("Equipo de agentes de Claude Code para la operaci&oacute;n de 77Rentals.",
     "14 subagentes escritos por m&iacute;: gestores de canal para Airbnb, Booking.com, Despegar y Stays, un "
     "revenue manager, un probador de precios desde el lado del hu&eacute;sped, experiencia del hu&eacute;sped, un "
     "project manager de operaciones que lleva un tablero &uacute;nico, redactores de contenido y un vigilante "
     "de automatizaciones que comprueba que cada tarea programada, despliegue y feed de precios de verdad "
     "est&aacute; corriendo. Adem&aacute;s, 3 skills propias con las que una persona no t&eacute;cnica del equipo produce "
     "videos narrados (Remotion, ElevenLabs)."),
    ("FRUTSclips, estudio de 9 agentes para videos animados explicativos.",
     "Agentes de Claude Code producen videos animados cortos para TikTok: un editor de historia y un "
     "probador de ganchos pulen el guion, un director de voz elige y dirige al narrador de ElevenLabs, un "
     "revisor de frames hace QA de cada escena y otro revisa el video terminado como lo ver&iacute;a el "
     "p&uacute;blico. Un runner renderiza y sube en la Raspberry Pi un trabajo a la vez, agentes de salud y "
     "arreglos mantienen la Pi limpia (lista cerrada, primero en modo de prueba) y un agente de "
     "anal&iacute;tica lee TikTok Studio cada semana. Yo reviso y publico cada video."),
    ("fruts, pipeline aut&oacute;nomo de clips en una Raspberry Pi.",
     "Encuentra los mejores momentos en videos de creadores y corta clips verticales con subt&iacute;tulos; una "
     "segunda l&iacute;nea escribe y narra videos cortos. Python, API de Claude, Deepgram, ElevenLabs, ffmpeg, "
     "timers de systemd; tope de 6 clips y unos $13 de APIs al d&iacute;a, y no publica nada por su cuenta."),
    ("AI Scout, agente diario de oportunidades (desplegado en la Pi).",
     "Cada ma&ntilde;ana Claude Code, limitado a buscar y leer en la web, encuentra eventos y programas de IA "
     "que encajan con mi perfil, los ordena, descarta lo visto en 60 d&iacute;as y manda un resumen por "
     "WhatsApp. Nunca se inscribe ni env&iacute;a formularios. Python est&aacute;ndar, timer de systemd, pruebas."),
    ("Retrato M&aacute;gico, agente de voz en un retrato parlante (Raspberry Pi 4).",
     "El hu&eacute;sped pregunta en voz alta y un personaje hecho con Claude le responde con su propia voz, en "
     "espa&ntilde;ol o ingl&eacute;s: speech-to-text, Claude con b&uacute;squeda web, voz de ElevenLabs. "
     "El audio del hu&eacute;sped nunca se guarda."),
    ("StarbridgeCO, prototipo de inteligencia de contrataci&oacute;n p&uacute;blica.",
     "Datos en vivo de SECOP II con b&uacute;squeda de oportunidades, res&uacute;menes de IA para decidir si licitar "
     "e historial de adjudicaciones por entidad. Python, FastAPI, API de Claude."),
    ("Automatizaci&oacute;n de comercio exterior (l&iacute;der del proyecto).",
     "Lidero el reemplazo de un modelo en Excel/VBA por Python para los tr&aacute;mites de una empresa "
     "manufacturera exportadora en el Plan Vallejo (MinCIT/VUCE). Yo defino los requerimientos y los "
     "prompts, una desarrolladora escribe el c&oacute;digo y cada c&aacute;lculo se verifica contra el modelo anterior."),
]

RUNNING = ("<b>Corriendo sin supervisi&oacute;n:</b> el agente de WhatsApp y su monitor de salud (GCP) y "
           "los pipelines de la Raspberry Pi.")

JOBS = [
    ("Head of Sales", "Thankz Global Staffing, Los &Aacute;ngeles (Remoto desde LATAM)", "Mar 2021 - Presente", [
        "Introduje flujos de IA ag&eacute;ntica en la operaci&oacute;n de SDRs y capacit&eacute; al equipo para usarlos: 75% m&aacute;s de eficiencia operativa, con un equipo de 2 personas manejando la producci&oacute;n de un equipo tradicional de 8 SDRs.",
        "Constru&iacute; un subagente de Claude Code que investiga leads, verifica correos y redacta la prospecci&oacute;n; una persona la env&iacute;a.",
        "Gener&eacute; entre $760K y $950K+ en ingresos por colocaci&oacute;n y crec&iacute; la base de clientes 200% con m&aacute;s de 30 colocaciones especializadas de talento en IA y finanzas; lider&eacute; la expansi&oacute;n a 14 pa&iacute;ses.",
        "Convert&iacute; LinkedIn en el canal n&uacute;mero 1 de nuevos negocios con contenido org&aacute;nico y prospecci&oacute;n.",
    ]),
    ("Fundador &amp; AI Builder (Medio Tiempo)", "77Rentals, Colombia", "2022 - Presente", [
        "Opero un negocio de rentas cortas en Cartagena, Santa Marta y Bogot&aacute; con agentes de IA: el agente de WhatsApp en producci&oacute;n y 14 subagentes de Claude Code para canales, precios, experiencia del hu&eacute;sped, operaci&oacute;n y monitoreo.",
        "Constru&iacute; 77rentals.com (React, TypeScript, Tailwind, Supabase): disponibilidad y precios en vivo desde la API de Stays, contratos de arrendamiento con firma electr&oacute;nica, un curso y un blog de IA biling&uuml;es, y un motor de precios con modo de prueba. Tambi&eacute;n constru&iacute; la app interna de Ops de los socios: pagos por estad&iacute;a, calendario por unidad, coordinaci&oacute;n de aseo con recordatorios autom&aacute;ticos a la aseadora y un chat con el agente de WhatsApp por texto o voz.",
        "Miembro de Claude Startups, el programa de Anthropic para fundadores en etapa temprana ($45K al a&ntilde;o en beneficios).",
        "Ofrezco consultor&iacute;a de IA para pymes colombianas (diagn&oacute;sticos, agentes de WhatsApp, bootcamps de Claude Code).",
    ]),
    ("Consultor de Comercio Global", "SM Consulting, Bogot&aacute;, Colombia", "Abr 2020 - Dic 2023", [
        "Gestion&eacute; y facilit&eacute; m&aacute;s de $70.6M en ventas de insumos m&eacute;dicos (tapabocas 3M, guantes quir&uacute;rgicos) durante la escasez global de EPP, conectando fabricantes chinos y coreanos con compradores en Colombia, EE. UU. y Catar.",
        "Asesor&eacute; a startups en desarrollo de negocios, adquisici&oacute;n de clientes y entrada al mercado de EE. UU.",
    ]),
]

EARLIER = [
    "<b>Gerente de Ventas</b>, Virtual Emily, Miami (Oct 2020 - Mar 2021): ventas en 5 l&iacute;neas de negocio en EE. UU.",
    "<b>Gerente de Operaciones</b>, Hunter Logistix, Miami (Ene 2019 - May 2020): despacho en varios estados de EE. UU.",
    "<b>Gerente de Log&iacute;stica</b>, Xtrategy Logistics, Tampa (Ene 2019 - Nov 2019): misi&oacute;n de 65 ejecutivos a Silicon Valley.",
    "<b>Desarrollo de Negocios</b>, Vitae Spiritz, Shangh&aacute;i (May 2018 - Sep 2018): marcas colombianas en ferias, Taobao y WeChat.",
]

EDUCATION = [
    "<b>B.S. Entrepreneurship &amp; International Business</b>, The University of Tampa, 2019, honores. "
    "<b>MBA</b> (en pausa), Indiana Tech.",
]

SKILLS = [
    ("IA ag&eacute;ntica", "Claude Code (subagentes y skills propios), API de Claude (tool use, entrada de im&aacute;genes y PDF, b&uacute;squeda web), tool use con aprobaci&oacute;n humana, agentes de navegador con Claude in Chrome, agentes de voz"),
    ("Ingenier&iacute;a e infraestructura", "TypeScript, Node.js, Python, FastAPI, React, Supabase, SQLite, Linux y systemd, VMs en GCP, Raspberry Pi, GitHub Actions, pruebas automatizadas"),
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

CERTS = [
    "<b>Claude Certified Associate &ndash; Foundations</b>, Anthropic",
    "<b>Profesional en Soluciones IA/ML</b>, Oracle University, programa Experta Tech de la SDDE de Bogot&aacute;",
]

section(L_EDUCATION)
for e in EDUCATION:
    story.append(Paragraph(e, styles['CVBody']))
for c in CERTS:
    story.append(Paragraph(c, styles['SkillLine']))

section(L_SKILLS)
for label, val in SKILLS:
    story.append(Paragraph(f'<b>{label}:</b> {val}', styles['SkillLine']))

doc.build(story)
print('done')
