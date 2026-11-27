from reportlab.lib.pagesizes import letter
from reportlab.lib.units import inch
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_LEFT
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable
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
                           textColor=NAVY, spaceBefore=9, spaceAfter=4, keepWithNext=1))
styles.add(ParagraphStyle('CVBody', fontName='Helvetica', fontSize=9.7, leading=13.5,
                           textColor=BODY, spaceAfter=6, alignment=TA_LEFT))
styles.add(ParagraphStyle('Competencies', fontName='Helvetica', fontSize=9, leading=12.5,
                           textColor=GREY, spaceAfter=4))
styles.add(ParagraphStyle('JobTitle', fontName='Helvetica-Bold', fontSize=10.5, leading=13,
                           textColor=NAVY, spaceBefore=6, spaceAfter=1, keepWithNext=1))
styles.add(ParagraphStyle('JobMeta', fontName='Helvetica-Oblique', fontSize=9, leading=11.5,
                           textColor=GOLD, spaceAfter=3, keepWithNext=1))
styles.add(ParagraphStyle('CVBullet', fontName='Helvetica', fontSize=9.3, leading=12.8,
                           textColor=BULLET, leftIndent=12, bulletIndent=0, spaceAfter=2))
styles.add(ParagraphStyle('SkillLine', fontName='Helvetica', fontSize=9.3, leading=13,
                           textColor=BULLET, spaceAfter=4))

doc = SimpleDocTemplate('Sebastian_Ruiz_CV.pdf', pagesize=letter,
                         topMargin=0.5 * inch, bottomMargin=0.5 * inch,
                         leftMargin=0.5 * inch, rightMargin=0.5 * inch)

story = []

styles.add(ParagraphStyle('SystemItem', fontName='Helvetica', fontSize=9.3, leading=12.6,
                           textColor=BULLET, spaceAfter=4))

HEADLINE = ('AI Implementation &amp; Automation Lead | Builds Production AI Agents with Claude Code '
            '&amp; the Claude API | Bilingual EN/ES | LATAM')

L_SUMMARY, L_SYSTEMS, L_EXPERIENCE = 'SUMMARY', 'SELECTED AI SYSTEMS', 'EXPERIENCE'
L_EARLIER, L_EDUCATION, L_SKILLS = 'Earlier experience', 'EDUCATION', 'SKILLS'

SUMMARY = (
    "I build AI agents and put them to work inside real business operations: a WhatsApp agent that answers "
    "a rental business's partners from live booking data, 14 custom Claude Code subagents that review "
    "channels, pricing and operations, and autonomous pipelines on a cloud VM and a Raspberry Pi. Anything "
    "that can change data or spend money ships with human approval, spend caps or a dry-run mode. Behind "
    "that are 8+ years of business and client work across the US and LATAM: as Head of Sales at Thankz "
    "Global Staffing I generated $760K-$950K+ in placement revenue, grew the customer base 200% and used "
    "agentic AI workflows to turn an 8-person SDR operation into a 2-person team running at 75% higher "
    "efficiency. Bilingual (EN/ES), used to C-level clients and to getting non-technical teams to adopt "
    "new tools.")

SYSTEMS = [
    ("77Rentals WhatsApp operations agent (in production).",
     "Answers the partners' WhatsApp group about bookings, availability, prices and balances from live "
     "Stays PMS data, reads images and PDFs, and drafts reservation and payment changes; nothing is "
     "written until a partner confirms. TypeScript, Node.js, Claude API (tool use, vision), Baileys, "
     "SQLite. Runs as a systemd service on a GCP e2-micro VM and updates itself from GitHub."),
    ("Claude Code agent team for 77Rentals operations.",
     "13 custom subagents I wrote: channel managers for Airbnb, Booking.com, Despegar and Stays, a revenue "
     "manager, a guest-side price tester, guest experience, an ops project manager that keeps one shared "
     "tracker, and content writers. They audit listings, prices and sync through the browser and APIs and "
     "return findings ranked by booking impact. Plus 3 custom skills that let a non-technical teammate "
     "produce narrated videos (Remotion, ElevenLabs)."),
    ("fruts, autonomous clip pipeline on a Raspberry Pi.",
     "Finds the best moments in creator videos and cuts vertical clips with captions; a second lane "
     "researches, scripts and narrates short videos with an AI voice. Python, Claude API, Deepgram, "
     "ElevenLabs, ffmpeg, systemd timers. Capped at 6 clips and about $13 of API spend per day, sends a "
     "daily digest and posts nothing on its own."),
    ("StarbridgeCO, procurement intelligence prototype.",
     "Ingests live SECOP II public-contracting data (Colombia) and serves opportunity search, AI "
     "bid/no-bid briefs, award-history analysis per entity and a contact directory. Python, FastAPI, "
     "Claude API."),
    ("Retrato M&aacute;gico, talking-portrait voice agent for a Raspberry Pi 4.",
     "A guest presses a button, asks a question out loud and a Claude character answers in its own voice "
     "in English or Spanish: speech-to-text, Claude with a web-search tool, ElevenLabs voice, "
     "motion-sensor greetings, systemd service and Chromium kiosk. Guest audio is never stored. An "
     "earlier build added a wake word and SQLite conversation memory."),
    ("Trade-compliance automation (project lead).",
     "Leading the replacement of an Excel/VBA model with Python for a manufacturing exporter's filings "
     "under Colombia's Plan Vallejo raw-material replenishment program (MinCIT/VUCE). I define the "
     "requirements and prompts, a developer writes the code, and every calculation is checked against "
     "the old model before it replaces it."),
]

RUNNING = ("<b>Running unattended:</b> the WhatsApp agent (GCP VM, systemd, auto-update from GitHub) and "
           "fruts (Raspberry Pi, systemd timers, daily caps).")

JOBS = [
    ("Head of Sales", "Thankz Global Staffing, Los Angeles (Remote from LATAM)", "Mar 2021 - Present", [
        "Introduced agentic AI workflows into SDR operations and trained the team on them: a 75% increase in operational efficiency, with a 2-person team handling the output of a traditional 8-person SDR org.",
        "Built a Claude Code subagent that researches each hiring lead, verifies the email in Apollo and drafts outreach in the house voice. A person reviews and sends every message.",
        "Generated $760K-$950K+ in placement revenue and grew the customer base 200% through 30+ specialized AI and finance talent placements; led expansion into 14 countries.",
        "Deployed the sales stack (Jasper, Apollo, Reply.io, HubSpot, Tracker RMS, ZoomInfo, Waalaxy) and built LinkedIn into the company's #1 new-business channel.",
    ]),
    ("Founder &amp; AI Builder (Part-Time)", "77Rentals, Colombia", "2022 - Present", [
        "Run a short-term rental business in Cartagena, Santa Marta and Bogot&aacute; with AI agents: the WhatsApp agent in production and 13 Claude Code subagents for channels, pricing, guest experience and ops tracking.",
        "Built 77rentals.com (React, TypeScript, Tailwind, Supabase): live availability and prices from the Stays API, lease contracts with e-signature, a bilingual AI course and blog, and a pricing engine that sets nightly rates on a GitHub Actions schedule with a dry-run mode.",
        "Member of Claude Startups, Anthropic's program for early-stage founders ($45K/yr in benefits).",
        "Offer AI consulting to Colombian SMBs (diagnostic sprints, WhatsApp agents in 30 days, Claude Code bootcamps) and coach Airbnb hosts through a course and the GuestPass guest-guide product.",
    ]),
    ("Global Trade Consultant", "SM Consulting, Bogot&aacute;, Colombia", "Apr 2020 - Dec 2023", [
        "Brokered and facilitated $70.6M+ in medical supply sales (3M masks, surgical gloves) during the global PPE shortage, connecting Chinese and Korean manufacturers with buyers in Colombia, the US and Qatar.",
        "Advised startups on business development, client acquisition, Colombian government contracting and US market entry.",
    ]),
]

EARLIER = [
    "<b>Sales Manager</b>, Virtual Emily, Miami, FL (Oct 2020 - Mar 2021): sales across 5 business lines in the US; pipeline built in HubSpot through multi-channel outbound.",
    "<b>Operations Manager</b>, Hunter Logistix, Miami, FL (Jan 2019 - May 2020): dispatch operations across multiple US states; ROI reports and route analytics.",
    "<b>Logistics Manager</b>, Xtrategy Logistics, Tampa, FL (Jan 2019 - Nov 2019): ran a Silicon Valley mission with the Medell&iacute;n Chamber of Commerce for 65 executives (Google, Meta, Amazon, LinkedIn).",
    "<b>Business Development</b>, Vitae Spiritz, Shanghai, China (May 2018 - Sep 2018): represented Colombian brands at trade events; built their presence on Taobao and WeChat.",
]

EDUCATION = [
    '<b>MBA (On Pause)</b>, Indiana Tech, Fort Wayne, Indiana, expected 2028',
    "<b>Bachelor of Science in Entrepreneurship &amp; International Business</b>, Minor in Criminology, "
    'The University of Tampa, 2019, Honors Graduate',
]

SKILLS = [
    ("Agentic AI", "Claude Code (custom subagents and skills), Claude API (tool use, vision and PDF input, web search), tool use with human approval, prompt engineering, browser agents with Claude in Chrome, voice agents (speech-to-text, ElevenLabs)"),
    ("Engineering &amp; Infra (built with Claude Code)", "TypeScript, Node.js, Python, FastAPI, React, Supabase, SQLite, Linux and systemd, GCP VMs, Raspberry Pi, GitHub Actions, automated tests (Vitest, pytest)"),
    ("Automation", "n8n, Make, Zapier, AI-driven sales workflows (Claude, Jasper)"),
    ("GTM &amp; Sales", "HubSpot, Apollo, ZoomInfo, Reply.io, Waalaxy, Tracker RMS, LinkedIn social selling, pipeline management and forecasting, team leadership (8 SDRs), negotiation and closing, Colombian government contracting"),
    ("Languages", "Spanish (Native), English (Fluent, professional)"),
]

RULE = colors.HexColor('#d5d5d5')


def section(title):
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
