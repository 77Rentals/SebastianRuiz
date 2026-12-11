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

HEADLINE = ('Implementaci&oacute;n y automatizaci&oacute;n con IA | Agentes de IA (Claude Code, API de Claude) | '
            'L&iacute;der comercial B2B | EN/ES')

L_SUMMARY, L_SYSTEMS, L_EXPERIENCE = 'PERFIL PROFESIONAL', 'SISTEMAS DE IA DESTACADOS', 'EXPERIENCIA'
L_EARLIER, L_EDUCATION, L_SKILLS = 'Experiencia anterior', 'EDUCACI&Oacute;N Y CERTIFICACIONES', 'HABILIDADES'

SUMMARY = (
    "En Thankz Global Staffing introduje flujos de IA ag&eacute;ntica y capacit&eacute; al equipo: "
    "2 personas manejan el volumen de 8 SDR. Dise&ntilde;o, construyo y opero agentes "
    "de IA en producci&oacute;n con Claude Code y la API de Claude, con aprobaci&oacute;n humana o topes de gasto "
    "en lo que cambie datos o gaste dinero. M&aacute;s de 8 a&ntilde;os en ventas B2B "
    "en EE.&nbsp;UU. y LATAM.")

SYSTEMS = [
    ("Agente de operaciones por WhatsApp (en producci&oacute;n).",
     "Responde con datos de reservas en tiempo real y prepara cambios que solo se guardan si una persona "
     "confirma (un audio nunca cuenta). Monitoreo cada 5 min, reinicio autom&aacute;tico y alertas."),
    ("Agente de investigaci&oacute;n y prospecci&oacute;n comercial (Thankz Global Staffing).",
     "Un agente de Claude Code investiga cada lead, verifica el correo en Apollo y redacta el mensaje con "
     "el tono de la empresa; una persona revisa y env&iacute;a cada uno."),
    ("Migraci&oacute;n de Excel/VBA a Python para tr&aacute;mites regulatorios (l&iacute;der de proyecto).",
     "Plan Vallejo de una exportadora industrial: defino requerimientos y prompts, una "
     "desarrolladora construye y cada c&aacute;lculo se concilia con el modelo anterior."),
    ("Prototipo de inteligencia de contrataci&oacute;n p&uacute;blica (StarbridgeCO).",
     "Datos abiertos de SECOP II en tiempo real: b&uacute;squeda de oportunidades, historial de "
     "adjudicaciones por entidad y an&aacute;lisis de Claude para decidir si licitar. Python, FastAPI."),
]

ALSO_BUILT = ("<b>Tambi&eacute;n constru&iacute;:</b> equipo de 14 agentes de operaciones; producci&oacute;n de "
              "video multiagente con QA automatizado; flujo de clips con tope de gasto (6 clips y unos US$13 "
              "de APIs al d&iacute;a); agente de investigaci&oacute;n programado; agente de voz biling&uuml;e.")

JOBS = [
    ("Head of Sales", "Thankz Global Staffing, Los &Aacute;ngeles (remoto desde Latinoam&eacute;rica)", "mar. 2021 - actualidad", [
        "Introduje flujos de IA ag&eacute;ntica en la operaci&oacute;n de SDR y capacit&eacute; al equipo para usarlos: 75% m&aacute;s de eficiencia operativa, con un equipo de 2 personas que maneja el volumen de un equipo tradicional de 8 SDR.",
        "Constru&iacute; el agente de investigaci&oacute;n y prospecci&oacute;n descrito arriba; una persona revisa y env&iacute;a cada mensaje.",
        "Gener&eacute; entre US$760K y US$950K+ en ingresos por colocaci&oacute;n y aument&eacute; la base de clientes en un 200% con m&aacute;s de 30 colocaciones especializadas de talento en IA y finanzas; lider&eacute; la expansi&oacute;n a 14 pa&iacute;ses.",
        "Convert&iacute; LinkedIn en el principal canal de nuevos negocios de la empresa con contenido org&aacute;nico y prospecci&oacute;n.",
    ]),
    ("Fundador y AI Builder (medio tiempo)", "77Rentals (rentas cortas en Cartagena, Santa Marta y Bogot&aacute;)", "2022 - actualidad", [
        "Dise&ntilde;&eacute;, constru&iacute; y opero los agentes de IA de la empresa: un agente de operaciones por WhatsApp en producci&oacute;n y 14 agentes especializados que auditan canales de venta y precios, redactan respuestas a hu&eacute;spedes y monitorean cada tarea programada.",
        "Constru&iacute; 77rentals.com (React, TypeScript, Tailwind, Supabase) con disponibilidad y precios en tiempo real desde la API de Stays, contratos de arrendamiento con firma electr&oacute;nica y un motor de precios con modo de prueba, adem&aacute;s de la app interna de operaciones de los socios: pagos por estad&iacute;a, calendario por unidad, coordinaci&oacute;n de aseo con recordatorios autom&aacute;ticos y chat con el agente de WhatsApp por texto o voz.",
        "Miembro de Claude Startups, el programa de Anthropic para fundadores en etapa temprana.",
        "Ofrezco consultor&iacute;a de IA para pymes colombianas (diagn&oacute;sticos, agentes de WhatsApp, bootcamps de Claude Code).",
    ]),
    ("Consultor de Comercio Internacional", "SM Consulting, Bogot&aacute;, Colombia", "abr. 2020 - dic. 2023 (independiente, en paralelo)", [
        "Gestion&eacute; y facilit&eacute; m&aacute;s de US$70,6 M en ventas de insumos m&eacute;dicos (tapabocas 3M, guantes quir&uacute;rgicos) durante la escasez global de EPP, conectando fabricantes chinos y coreanos con compradores en Colombia, EE.&nbsp;UU. y Catar.",
        "Asesor&eacute; a startups en desarrollo de negocios, adquisici&oacute;n de clientes, contrataci&oacute;n p&uacute;blica en Colombia y entrada al mercado de EE.&nbsp;UU.",
    ]),
]

EARLIER = [
    "<b>Gerente de Ventas</b>, Virtual Emily, Miami (oct. 2020 - mar. 2021): ventas en 5 l&iacute;neas de negocio en EE.&nbsp;UU.",
    "<b>Gerente de Operaciones</b>, Hunter Logistix, Miami (ene. 2019 - may. 2020, en paralelo): operaciones de despacho en varios estados de EE.&nbsp;UU.",
    "<b>Gerente de Log&iacute;stica</b>, Xtrategy Logistics, Tampa (ene. 2019 - nov. 2019): misi&oacute;n empresarial de 65 ejecutivos colombianos a Silicon Valley.",
    "<b>Desarrollo de Negocios</b>, Vitae Spiritz, Shangh&aacute;i (may. 2018 - sep. 2018): marcas colombianas en ferias, Taobao y WeChat.",
]

EDUCATION = [
    "<b>B.S. Entrepreneurship &amp; International Business</b> (Emprendimiento y Negocios Internacionales), "
    "The University of Tampa, 2019, con honores. <b>MBA</b> (en pausa), Indiana Tech.",
]

SKILLS = [
    ("Agentes de IA e integraci&oacute;n de LLM", "Claude Code (subagentes y skills propios), API de Claude (tool use, entrada de im&aacute;genes y PDF, b&uacute;squeda web), integraci&oacute;n de APIs, aprobaci&oacute;n humana (human-in-the-loop), ingenier&iacute;a de prompts, agentes de navegador con Claude in Chrome, agentes de voz (speech-to-text, ElevenLabs)"),
    ("Implementaci&oacute;n de IA", "levantamiento de requerimientos, dise&ntilde;o de soluciones, prototipos/POC, QA y evaluaci&oacute;n, monitoreo y alertas, control de costos, capacitaci&oacute;n y adopci&oacute;n de usuarios, gesti&oacute;n de stakeholders"),
    ("Ingenier&iacute;a e infraestructura (con Claude Code)", "TypeScript, Node.js, Python, FastAPI, React, Supabase, SQLite, Linux y systemd, VMs en GCP, Raspberry Pi, GitHub Actions, pruebas automatizadas (Vitest, pytest)"),
    ("Automatizaci&oacute;n de flujos de trabajo, GTM y ventas", "n8n, Make, Zapier, HubSpot, Apollo, ZoomInfo, Reply.io, Waalaxy, Tracker RMS, social selling en LinkedIn, gesti&oacute;n de pipeline, liderazgo de equipos (8 SDR), negociaci&oacute;n y cierre, contrataci&oacute;n p&uacute;blica en Colombia"),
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
    'linkedin.com/in/juansruiz11 &nbsp;|&nbsp; Colombia (remoto)', styles['Contact']))
story.append(HRFlowable(width='100%', thickness=1.2, color=GOLD, spaceAfter=4))

section(L_SUMMARY)
story.append(Paragraph(SUMMARY, styles['CVBody']))

section(L_SYSTEMS)
for name, text in SYSTEMS:
    story.append(Paragraph(f'<b>{name}</b> {text}', styles['SystemItem']))
story.append(Paragraph(ALSO_BUILT, styles['SystemItem']))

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
