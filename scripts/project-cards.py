"""Generate project sharing images and video posters from the portfolio artwork."""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ASSETS = Path("public/assets")
FONTS = Path("C:/Windows/Fonts")
PAPER = "#f8f7ef"
PROJECTS = [
    ("ai-gtm-engine", "RESEARCH & QUALIFICATION", ("AI GTM", "Engine"), "Evidence before export",
     (("36", "Accounts examined"), ("30", "Leads exported"), ("10", "Outreach packages"))),
    ("ai-powered-outbound", "OUTBOUND SYSTEMS", ("AI-Powered", "Outbound System"), "From account list to verified drafts",
     (("46", "Target companies"), ("34", "Valid emails"), ("32", "Drafts synced"))),
    ("speed-to-lead", "INBOUND OPERATIONS", ("Speed-to-Lead",), "From form submission to Slack review",
     (("1", "Form submission"), ("2", "Score and route"), ("3", "Review in Slack"))),
    ("reverse-icp", "TARGETING STRATEGY", ("Reverse ICP",), "From deal history to targeting plays",
     (("3", "Case investigations"), ("11", "Accounts compared"), ("2", "Reonic targeting plays"))),
    ("buying-signal-engine", "BUYING-SIGNAL MONITORING", ("Buying Signal", "Intelligence Engine"), "Find signals and follow the evidence",
     (("30", "Organizations reviewed"), ("11", "Worth approaching"), ("8", "Under investigation"))),
]


def font(name, size):
    return ImageFont.truetype(str(FONTS / name), size)


engraving = Image.open(ASSETS / "ultramarine-engraving-1440.webp").convert("RGB")
engraving = engraving.resize((1260, 630), Image.Resampling.LANCZOS).crop((60, 0, 1260, 630))
base = Image.blend(Image.new("RGB", engraving.size, "#181ab1"), engraving, .30)

for slug, category, title_lines, subtitle, facts in PROJECTS:
    image = base.copy()
    draw = ImageDraw.Draw(image)
    draw.text((74, 70), category, fill="#e2ddff", font=font("arial.ttf", 22))
    for index, line in enumerate(title_lines):
        draw.text((69, 188 + 80 * index), line, fill=PAPER, font=font("georgia.ttf", 67))
    draw.text((74, 401), subtitle, fill=PAPER, font=font("arial.ttf", 27))
    draw.line((74, 512, 1126, 512), fill="#9a9ae7", width=1)
    draw.text((74, 548), "Chiranjeev Kumar Sahu", fill=PAPER, font=font("arial.ttf", 24))
    draw.text((1126, 548), "chiranjeev.me", anchor="ra", fill=PAPER, font=font("arial.ttf", 22))

    draw.rounded_rectangle((725, 122, 1126, 470), radius=22, fill=PAPER, outline="#dcd9ff", width=2)
    for index, (value, label) in enumerate(facts):
        top = 144 + index * 104
        draw.text((755, top), value, fill="#1b24c4", font=font("georgia.ttf", 48))
        draw.text((854, top + 21), label, fill="#202039", font=font("arial.ttf", 23))
        if index < len(facts) - 1:
            draw.line((755, top + 78, 1096, top + 78), fill="#d9d9ec", width=1)
    image.save(ASSETS / f"share-{slug}.jpg", quality=88, optimize=True)
