"""Regenerate the original c-dot identity and share image (Pillow required)."""
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
import math
assets=Path('public/assets');assets.mkdir(exist_ok=True)
blue='#173bf0';paper='#f8f7ef';icon_ink='#19191b'
svg='''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" rx="20" fill="#f8f7ef"/><path d="M65 28C48 15 25 28 25 48C25 68 46 80 65 67" fill="none" stroke="#19191b" stroke-width="9"/><path d="M65 20V36M65 59V75" stroke="#19191b" stroke-width="3"/><circle cx="77" cy="73" r="5" fill="#19191b"/></svg>'''
(assets/'favicon.svg').write_text(svg,encoding='utf-8')
def cubic(a,b,c,d,t):return ((1-t)**3*a[0]+3*(1-t)**2*t*b[0]+3*(1-t)*t*t*c[0]+t**3*d[0],(1-t)**3*a[1]+3*(1-t)**2*t*b[1]+3*(1-t)*t*t*c[1]+t**3*d[1])
scale=8;im=Image.new('RGB',(96*scale,96*scale),paper);draw=ImageDraw.Draw(im)
draw.arc((25*scale,21*scale,70*scale,75*scale),start=50,end=310,fill=icon_ink,width=9*scale)
for a,b in [((65,20),(65,36)),((65,59),(65,75))]:draw.line([(a[0]*scale,a[1]*scale),(b[0]*scale,b[1]*scale)],fill=icon_ink,width=3*scale)
draw.ellipse((72*scale,68*scale,82*scale,78*scale),fill=icon_ink)
im.resize((256,256),Image.Resampling.LANCZOS).save('public/favicon.ico',sizes=[(16,16),(32,32),(48,48),(64,64),(256,256)])
im.resize((180,180),Image.Resampling.LANCZOS).save(assets/'apple-touch-icon.png')
card=Image.new('RGB',(1200,630),'#1717bd');d=ImageDraw.Draw(card)
for i in range(42):
 pts=[(x,390+math.sin(x/350+i*.032)*165+i*7)for x in range(580,1240,8)];d.line(pts,fill='#3a3ad4',width=1)
serif=ImageFont.truetype('C:/Windows/Fonts/georgia.ttf',91);sans=ImageFont.truetype('C:/Windows/Fonts/arial.ttf',25);small=ImageFont.truetype('C:/Windows/Fonts/arial.ttf',19)
d.text((74,60),'INDEPENDENT GTM ENGINEER',font=small,fill=paper)
d.text((68,181),'Chiranjeev',font=serif,fill=paper);d.text((68,286),'Kumar Sahu.',font=serif,fill=paper)
d.text((74,451),'Custom GTM applications. Outbound systems. AI research.',font=sans,fill=paper)
d.line((74,530,1126,530),fill='#5656d5',width=1);d.text((74,556),'chiranjeev.me',font=small,fill=paper)
card.save(assets/'social-card.png',optimize=True)
print('Original favicon, Apple icon and 1200 × 630 social card generated.')
