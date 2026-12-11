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

doc = SimpleDocTemplate('Sebastian_Ruiz_CV.pdf', pagesize=letter,
                         topMargin=0.45 * inch, bottomMargin=0.45 * inch,
                         leftMargin=0.5 * inch, rightMargin=0.5 * inch)

story = []

styles.add(ParagraphStyle('SystemItem', fontName='Helvetica', fontSize=9.3, leading=12.6,
                           textColor=BULLET, spaceAfter=4))

HEADLINE = ('AI Implementation &amp; Automation | Production AI agents (Claude Code, Claude API) | '
            'B2B Sales Leader | EN/ES')

L_SUMMARY, L_SYSTEMS, L_EXPERIENCE = 'SUMMARY', 'SELECTED AI SYSTEMS', 'EXPERIENCE'
L_EARLIER, L_EDUCATION, L_SKILLS = 'Earlier experience', 'EDUCATION &amp; CERTIFICATIONS', 'SKILLS'

SUMMARY = (
    "At Thankz Global Staffing I introduced agentic AI workflows and trained the team on them: a team of 2 "
    "handles the output of an 8-person SDR org. I design, build and operate production AI agents "
    "with Claude Code and the Claude API, with human approval or spend caps on anything that changes data "
    "or spends money. 8+ years of US and LATAM B2B sales.")

SYSTEMS = [
    ("WhatsApp operations agent on a live business system (in production).",
     "Answers the team from live booking data and drafts changes written only after a person confirms "
     "(a voice note never counts). 5-minute health check, auto-restart and phone alerts."),
    ("Sales research and outreach agent (Thankz Global Staffing).",
     "A Claude Code agent researches each hiring lead, verifies the email in Apollo and drafts outreach in "
     "the house voice. A person reviews and sends every message."),
    ("Excel/VBA-to-Python migration for regulatory filings (project lead).",
     "Plan Vallejo filings (MinCIT/VUCE) for a manufacturing exporter: I own requirements and prompts, "
     "a developer builds, and every calculation is reconciled against the old model."),
    ("Public-procurement intelligence prototype (StarbridgeCO).",
     "Live SECOP II open contracting data (Colombia) with opportunity search, award history per entity and "
     "Claude-written bid/no-bid briefs. Python, FastAPI, Claude API."),
]

ALSO_BUILT = ("<b>Also built:</b> a 14-agent operations team; multi-agent video "
              "production with automated QA; a cost-capped media pipeline (6 clips and ~$13 of API spend a "
              "day); a scheduled research agent; a bilingual voice agent.")

JOBS = [
    ("Head of Sales", "Thankz Global Staffing, Los Angeles (Remote from LATAM)", "Mar 2021 - Present", [
        "Introduced agentic AI workflows into SDR operations and trained the team on them: a 75% increase in operational efficiency, with a 2-person team handling the output of a traditional 8-person SDR org.",
        "Built the sales research and outreach agent above; a person reviews and sends every message.",
        "Generated $760K-$950K+ in placement revenue and grew the customer base 200% through 30+ specialized AI and finance talent placements; led expansion into 14 countries.",
        "Built LinkedIn into the company's #1 new-business channel through organic content and outbound.",
    ]),
    ("Founder &amp; AI Builder (Part-Time)", "77Rentals (short-term rentals in Cartagena, Santa Marta and Bogot&aacute;)", "2022 - Present", [
        "Designed, built and operate the company's AI agents: a production WhatsApp operations agent and 14 specialist agents that audit sales channels and pricing, draft guest replies and monitor every scheduled job.",
        "Built 77rentals.com (React, TypeScript, Tailwind, Supabase) with live availability and prices from the Stays API, e-signed lease contracts and a pricing engine with a dry-run mode, plus the partners' internal Ops app: payments per stay, unit calendar, cleaning coordination with automatic reminders, and a text or voice chat with the WhatsApp agent.",
        "Member of Claude Startups, Anthropic's program for early-stage founders.",
        "Offer AI consulting to Colombian SMBs (diagnostic sprints, WhatsApp agents in 30 days, Claude Code bootcamps).",
    ]),
    ("Global Trade Consultant", "SM Consulting, Bogot&aacute;, Colombia", "Apr 2020 - Dec 2023 (freelance, concurrent)", [
        "Brokered and facilitated $70.6M+ in medical supply sales (3M masks, surgical gloves) during the global PPE shortage, connecting Chinese and Korean manufacturers with buyers in Colombia, the US and Qatar.",
        "Advised startups on business development, client acquisition, Colombian government contracting and US market entry.",
    ]),
]

EARLIER = [
    "<b>Sales Manager</b>, Virtual Emily, Miami (Oct 2020 - Mar 2021): sales across 5 business lines in the US.",
    "<b>Operations Manager</b>, Hunter Logistix, Miami (Jan 2019 - May 2020, concurrent): dispatch operations across several US states.",
    "<b>Logistics Manager</b>, Xtrategy Logistics, Tampa (Jan 2019 - Nov 2019): Silicon Valley mission for 65 Colombian executives.",
    "<b>Business Development</b>, Vitae Spiritz, Shanghai (May 2018 - Sep 2018): Colombian brands at trade fairs, Taobao and WeChat.",
]

EDUCATION = [
    "<b>B.S. Entrepreneurship &amp; International Business</b>, The University of Tampa, 2019, Honors. "
    "<b>MBA</b> (on pause), Indiana Tech.",
]

SKILLS = [
    ("AI agents &amp; LLM integration", "Claude Code (custom subagents and skills), Claude API (tool use, vision and PDF input, web search), API integration, human-in-the-loop approval, prompt engineering, browser agents with Claude in Chrome, voice agents (speech-to-text, ElevenLabs)"),
    ("AI implementation", "requirements gathering, solution design, prototype/POC, QA and evaluation, monitoring and alerting, cost controls, user training and adoption, stakeholder management"),
    ("Engineering &amp; Infra (built with Claude Code)", "TypeScript, Node.js, Python, FastAPI, React, Supabase, SQLite, Linux and systemd, GCP VMs, Raspberry Pi, GitHub Actions, automated tests (Vitest, pytest)"),
    ("Workflow automation, GTM &amp; Sales", "n8n, Make, Zapier, HubSpot, Apollo, ZoomInfo, Reply.io, Waalaxy, Tracker RMS, LinkedIn social selling, pipeline management, team leadership (8 SDRs), negotiation and closing, Colombian government contracting"),
    ("Languages", "Spanish (Native), English (Fluent, professional)"),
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
    "<b>Profesional en Soluciones IA/ML</b> (AI/ML Solutions), Oracle University, via Bogot&aacute;'s Experta Tech program (SDDE)",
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
