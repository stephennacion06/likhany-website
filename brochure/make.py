"""Makes the brochure: four A4 pages. python3 brochure/make.py  (needs playwright and qrcode)
Prices and words are here, so change them here and in src/projects.mjs."""
import json,os,sys,pathlib,qrcode
R=pathlib.Path(__file__).resolve().parent.parent
MAP=json.loads(os.environ.get('ASSETS','{}')); OUT=pathlib.Path(os.environ.get('OUT',R/'brochure'/'pages')); OUT.mkdir(parents=True,exist_ok=True)
CONTACT='https://likhany.netlify.app'; HANDLE='likhany.netlify.app'
def img(n): return MAP.get(n) or f'{"../../src/logo" if n.endswith("svg") else "../../src/img"}/{n}'
G,P,PD,T,B,I,Q='#083F33','#E83E74','#C9235A','#E4EFEA','#FCE4EC','#0B2B23','#48635B'
FONT="font-family: 'Hanken Grotesk', sans-serif"
def page(name,title,body,bg='#FFFFFF',color=I):
  h=f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;600;700&display=swap">
<style>
body{{margin:0}}
a{{color:inherit}}a:hover{{color:inherit}}
</style>
</helmet>
<div style="position: relative; width: 794px; height: 1123px; box-sizing: border-box; overflow: hidden; background: {bg}; color: {color}; {FONT}; font-size: 16px; line-height: 1.45">
{body}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":794,"height":1123}}}}'>
class Component extends DCLogic {{
renderVals() {{
return {{}};
}}
}}
</script>
</body>
</html>
'''
  (OUT/f'{name}.dc.html').write_text(h)
def pic(src,alt,bg,h,photo=False,pos='center',pad=18):
  srcs=src if isinstance(src,list) else [src]
  if photo: return f'<div style="height: {h}px; border-radius: 16px; overflow: hidden"><img src="{img(srcs[0])}" alt="{alt}" style="display: block; width: 100%; height: 100%; object-fit: cover; object-position: {pos}"></div>'
  each=''.join(f'<img src="{img(s)}" alt="{alt if i==0 else ""}" style="display: block; width: {(100-2*(len(srcs)-1))/len(srcs):.1f}%; height: 100%; object-fit: contain">' for i,s in enumerate(srcs))
  return f'<div style="height: {h}px; box-sizing: border-box; border-radius: 16px; background: {bg}; padding: {pad}px; display: flex; justify-content: space-between; align-items: center">{each}</div>'
def item(p,name,text,price=None,span=1):
  pr=f'<p style="margin: 0; font-weight: 700; font-size: 18px; white-space: nowrap">{price}</p>' if price else ''
  return f'<div style="grid-column: span {span}; display: flex; flex-direction: column; gap: 8px">{p}<div style="display: flex; justify-content: space-between; align-items: baseline; gap: 12px"><h2 style="margin: 0; font-size: 19px; line-height: 1.2; font-weight: 700; letter-spacing: -0.01em">{name}</h2>{pr}</div><p style="margin: 0; color: {Q}">{text}</p></div>'
def h1(t,c=G): return f'<h1 style="margin: 0; font-size: 46px; line-height: 1.04; letter-spacing: -0.03em; font-weight: 700; color: {c}">{t}</h1>'

page('Main','Likhany brochure, cover',f'''<img src="{img('made-church-magnet.jpg')}" alt="A hand holding a church-shaped wedding magnet with a couple’s names and date" style="display: block; width: 794px; height: 630px; object-fit: cover; object-position: 50% 72%">
<div style="padding: 48px 56px 0; display: flex; flex-direction: column; gap: 26px">
<h1 style="margin: 0; font-size: 66px; line-height: 1; letter-spacing: -0.035em; font-weight: 700">Bring us an idea. Take home the real thing.</h1>
<p style="margin: 0; font-size: 21px; line-height: 1.4; max-width: 600px">3D printing, engraving and electronics prototypes, made in the Philippines by Stephen and Chelsea.</p>
</div>
<img src="{img('likhany-logo-on-dark.svg')}" alt="Likhany" style="position: absolute; left: 56px; bottom: 50px; width: 230px; height: 72px">''',G,'#FFFFFF')

grid='display: grid; grid-template-columns: 1fr 1fr; gap: 24px'
page('Gifts','Likhany brochure, gifts and home',f'''<div style="padding: 50px 56px 0; display: flex; flex-direction: column; gap: 24px">
<div style="display: flex; flex-direction: column; gap: 10px">{h1('Gifts, weddings and home')}
<p style="margin: 0; font-size: 18px">Products created by Chelsea, each one made to order.</p></div>
<div style="{grid}">
{item(pic('magnet-flat.webp','Church magnet of Manila Cathedral with sample names',B,226),'Wedding church magnet','Your church, names and date in four colors. Choose from 12 churches or send yours.','₱50 to ₱95')}
{item(pic('lamp.webp','Small lit lamp with two birds on a branch',G,226),'Small photo lamp','Your photo, raised in the panel and lit from behind. About 15 cm tall, USB powered.','₱699')}
{item(pic('made-phone-case.jpg','Phone case with a striped sun and mountains','',204,True,'50% 62%'),'Phone case','Up to four colors, printed into the case.')}
{item(pic('card.webp','Two card holders with a flower and a moon',T,204),'Card holder with a spinner','A flower or moon to spin on the front.')}
{item(pic(['perfume-crate.webp','perfume-basket.webp','perfume-cart.webp','perfume-trolley.webp'],'Four small perfume holders shaped like a crate, a basket and two carts',T,190,pad=14),'Perfume sample holders','A Japanese crate or cart, or a Filipino grocery basket or push cart.','',2)}
</div>
</div>''')

page('Pets','Likhany brochure, for pets',f'''<div style="padding: 50px 56px 0; display: flex; flex-direction: column; gap: 24px">
<div style="display: flex; flex-direction: column; gap: 12px">{h1('For the pets we love')}
<p style="margin: 0; font-size: 18px; max-width: 610px">Created by Chelsea and made with your pet’s own name and dates. We show you the design first, and there’s no rush to decide.</p></div>
<div style="{grid}">
{item(pic('lantern.webp','House-shaped lantern with a dog’s lit portrait',T,232),'Photo lantern','A lit portrait in a little house, with a message on the back.','₱1,199')}
{item(pic('photo-urn.webp','White arched urn with a softly lit picture of a dog',G,232),'Photo urn','A lit photo in front, and a separate closed space behind it for the ashes. Price is for medium.','₱1,799')}
{item(pic('urn.webp','Cream urn with a sleeping dog on top',T,232),'Sleeping aspin urn','Sized to your pet’s weight, with a sleeping dog, heart or cross on top.')}
{item(pic('plaque.webp','Wooden plaque engraved with a paw print and a name',T,232),'Engraved plaque','Name, dates and a short message, burned into wood by laser.','₱449')}
</div>
<div style="display: grid; grid-template-columns: 200px 1fr; gap: 24px; align-items: center">{pic('bowl.webp','Blue slow-feeder bowl with the name Lucky',T,142,pad=12)}<div><h2 style="margin: 0 0 6px; font-size: 19px; line-height: 1.2; font-weight: 700">Slow-feeder bowl</h2><p style="margin: 0; color: {Q}">For the ones who eat too fast: bone-shaped ridges around their name in puffy letters.</p></div></div>
</div>''')

q=qrcode.QRCode(border=0);q.add_data(CONTACT);q.make();m=q.get_matrix();n=len(m)
qr=f'<svg role="img" aria-label="QR code that opens {HANDLE}" viewBox="0 0 {n} {n}" style="display: block; width: 132px; height: 132px"><path fill="{G}" d="{"".join(f"M{x} {y}h1v1h-1z" for y in range(n) for x in range(n) if m[y][x])}"></path></svg>'
def dev(s,a,n_,t): return f'<div style="display: flex; flex-direction: column; gap: 6px">{pic(s,a,"#FFFFFF",174,pad=12)}<h2 style="margin: 4px 0 0; font-size: 17px; line-height: 1.2; font-weight: 700">{n_}</h2><p style="margin: 0; font-size: 16px; line-height: 1.35; color: #CFE0D9">{t}</p></div>'
def step(k,t,d): return f'<li style="display: grid; grid-template-columns: 44px 1fr; gap: 4px"><span style="font-size: 40px; line-height: 1; font-weight: 700; color: {P}">{k}</span><div><h2 style="margin: 0; font-size: 18px; line-height: 1.25; font-weight: 700">{t}</h2><p style="margin: 2px 0 0; color: {Q}">{d}</p></div></li>'
page('Order','Likhany brochure, electronics and ordering',f'''<div style="background: {G}; color: #FFFFFF; padding: 46px 56px 36px; display: flex; flex-direction: column; gap: 18px">
{h1('Electronics prototypes','#FFFFFF')}
<p style="margin: 0; font-size: 18px">Circuit, board, code and a printed case, so you can hold and test your idea. Stephen is an electronics engineer and built these before Likhany began.</p>
<div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px">
{dev('e-battery.webp','Green battery monitor taken apart','Battery monitor','Shows charge and health on a phone.')}
{dev('e-coconut.webp','Black handheld scanner on a coconut','Coconut classifier','Tells types apart by sound.')}
{dev('e-breaker.webp','Blue circuit breaker with a touch screen','WiFi breaker','Shows power use on its screen.')}
{dev('e-hog.webp','Metal hog feeder beside a yellow barrel','Hog feeder','Feeds pigs on its own.')}
</div>
</div>
<div style="padding: 44px 56px 0; display: flex; flex-direction: column; gap: 26px">
{h1('How to order')}
<ol style="margin: 0; padding: 0; list-style: none; display: grid; grid-template-columns: 1fr 1fr; gap: 20px 28px">
{step(1,'Tell us what you need','The idea, how many, and the date.')}
{step(2,'Approve the price','One clear price and a finish date.')}
{step(3,'Check the design','Ask for changes before we start.')}
{step(4,'We make it','And arrange how you’ll get it.')}
</ol>
<p style="margin: 0; color: {Q}">We’re only taking reservations for now, so please don’t send payment yet. Prices are per piece, and we confirm yours before we start. Pictures are design previews, except the magnet on the cover, the phone case and the devices, and the battery monitor is a 3D render. Lamps and lanterns use a USB light, never a candle.</p>
</div>
<div style="position: absolute; left: 56px; right: 56px; bottom: 40px; background: {T}; border-radius: 16px; padding: 22px 28px; display: flex; align-items: center; justify-content: space-between; gap: 24px">
<div style="display: flex; flex-direction: column; gap: 14px"><img src="{img('likhany-logo.svg')}" alt="Likhany" style="display: block; width: 210px; height: 66px"><p style="margin: 0; font-size: 17px; line-height: 1.45"><b>+63 919 356 7298</b><br>likhanyph@gmail.com<br>likhanyph on Instagram and TikTok</p></div>
<div style="display: flex; flex-direction: column; align-items: center; gap: 8px">{qr}<p style="margin: 0; font-size: 16px; font-weight: 600">{HANDLE}</p></div>
</div>''')

if not MAP:
  from playwright.sync_api import sync_playwright
  F=(R/'src'/'fonts').as_uri()
  css=''.join(f"@font-face{{font-family:'Hanken Grotesk';font-weight:{w};src:url({F}/hanken-grotesk-latin{x}-{w}-normal.woff2);{u}}}" for w in (400,600,700) for x,u in (('',''),('-ext','unicode-range:U+0100-02BA,U+1E00-1E9F,U+20A0-20C0')))
  from pypdf import PdfWriter
  w=PdfWriter()
  with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':794,'height':1123},device_scale_factor=1.5)
    for n in ('Main','Gifts','Pets','Order'):
      pg.goto((OUT/f'{n}.dc.html').as_uri(),wait_until='domcontentloaded');pg.add_style_tag(content=css+'@page{size:794px 1123px;margin:0}html{-webkit-print-color-adjust:exact}');pg.evaluate('document.fonts.ready');pg.wait_for_timeout(700)
      for r in pg.evaluate("[...document.querySelectorAll('x-dc>div *')].map(e=>[e.tagName,e.textContent.slice(0,30),e.getBoundingClientRect().bottom,e.scrollWidth-e.clientWidth]).filter(a=>a[2]>1123)"): print(n,'past page',r)
      print(n,'flow ends',pg.evaluate("Math.max(...[...document.querySelector('x-dc>div:last-of-type').children].filter(e=>getComputedStyle(e).position!='absolute').map(e=>e.getBoundingClientRect().bottom))"),'abs top',pg.evaluate("Math.min(...[...document.querySelector('x-dc>div:last-of-type').children].filter(e=>getComputedStyle(e).position=='absolute').map(e=>e.getBoundingClientRect().top))"))
      if len(sys.argv)>1: pg.screenshot(path=f'{sys.argv[1]}/bro-{n}.png')
      pg.pdf(path=f'/tmp/{n}.pdf',width='794px',height='1123px',print_background=True,page_ranges='1');w.append(f'/tmp/{n}.pdf')
  w.add_metadata({'/Title':'Likhany brochure'});w.write('/tmp/full.pdf')
  import pymupdf
  d=pymupdf.open('/tmp/full.pdf');d.rewrite_images(dpi_threshold=260,dpi_target=220,quality=88);d.save(str(R/'brochure'/'likhany-brochure.pdf'),garbage=4,deflate=True)
