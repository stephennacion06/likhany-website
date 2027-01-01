// Builds the site into dist/. No packages needed: node build.mjs
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { config as c } from './src/config.mjs';
import { products, groups, electronics, alsoBuilt } from './src/projects.mjs';
const e = (s) => String(s).replace(/[&<>"]/g, (k) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[k]));
const out = 'dist';
rmSync(out, { recursive: true, force: true }); mkdirSync(out);
for (const d of ['img', 'fonts', 'logo']) cpSync(`src/${d}`, `${out}/${d}`, { recursive: true });
cpSync('src/style.css', `${out}/style.css`); cpSync('src/app.js', `${out}/app.js`);
const hasBrochure = existsSync('brochure/likhany-brochure.pdf');
if (hasBrochure) cpSync('brochure/likhany-brochure.pdf', `${out}/likhany-brochure.pdf`);
const brochure = process.env.BROCHURE_URL || (hasBrochure ? 'likhany-brochure.pdf' : null);

const shown = products.filter((p) => p.show !== false && p.img.length);
const product = (p) => `
<li class="item${p.wide ? ' wide' : ''}" data-group="${p.group}">
  <div class="pic ${p.photo ? 'photo' : p.tone || 'tint'}" role="img" aria-label="${e(p.alt)}">${p.img.map((i) => `<img src="img/${i}" alt="" loading="lazy">`).join('')}</div>
  <h3>${e(p.name)}</h3>
  <p>${e(p.text)}</p>
  <p class="meta"><span class="${p.made ? 'made' : 'design'}">${p.made ? 'Photo of a finished piece' : 'Design preview'}</span>${c.showPrices && p.price ? `<b>${e(p.price)}</b>` : ''}</p>
</li>`;
const device = (p) => `
<li><div class="pic ${p.photo ? 'photo' : 'dark'}"><img src="img/${p.img}" alt="${e(p.alt)}" loading="lazy"></div><h3>${e(p.name)}</h3><p>${e(p.text)}${p.kind ? ` <i>${p.kind}.</i>` : ''}</p></li>`;
const contacts = [
  c.phone && ['Call or text', `tel:${c.phone.replace(/[^+\d]/g, '')}`, c.phone], c.messenger && ['Messenger', c.messenger, 'Send us a message'],
  c.email && ['Email', `mailto:${c.email}`, c.email], c.facebook && ['Facebook', c.facebook, 'Likhany'],
  c.instagram && ['Instagram', c.instagram, c.instagramName],
  c.tiktok && ['TikTok', c.tiktok, c.tiktokName]].filter(Boolean);
const slots = {
  robots: c.searchable ? '' : '<meta name="robots" content="noindex">',
  canonical: c.url ? `<link rel="canonical" href="${c.url}/"><meta property="og:url" content="${c.url}/"><meta property="og:image" content="${c.url}/img/share.jpg"><meta name="twitter:card" content="summary_large_image">` : '',
  logo: readFileSync('src/logo/likhany-logo.svg', 'utf8'), logoDark: readFileSync('src/logo/likhany-logo-on-dark.svg', 'utf8'),
  filters: groups.map(([id, n], i) => `<button type="button" data-filter="${id}" aria-pressed="${i === 0}">${n}</button>`).join(''),
  products: shown.map(product).join(''), electronics: electronics.map(device).join(''), alsoBuilt,
  options: shown.map((p) => `<option>${e(p.name)}</option>`).join(''),
  brochureNav: brochure ? `<a href="${brochure}">Brochure</a>` : '', brochureLink: brochure ? `<a class="btn line" href="${brochure}">Get the brochure</a>` : '',
  notice: c.notice ? `<p class="notice">${e(c.notice)}</p>` : '', delivery: c.delivery ? `<div><h3>Delivery</h3><p>${e(c.delivery)}</p></div>` : '',
  location: e(c.location), contacts: contacts.map(([k, u, t]) => `<li>${k}: <a href="${u}">${e(t)}</a></li>`).join(''),
  send: (c.messenger ? `<a class="btn line" href="${c.messenger}">Open Messenger</a>` : '') + (c.email ? `<a class="btn line" id="send" data-email="${c.email}" href="mailto:${c.email}">Open in email</a>` : ''),
  where: ['Messenger', c.phone && `a text to ${c.phone}`, 'an email'].filter(Boolean).join(', ').replace(/, ([^,]*)$/, ' or $1'),
  year: new Date().getFullYear() < 2027 ? 2027 : new Date().getFullYear(),
};
let html = readFileSync('src/index.html', 'utf8').replace(/\{\{(\w+)\}\}/g, (_, k) => { if (!(k in slots)) throw new Error(`Unknown slot ${k}`); return slots[k]; });
writeFileSync(`${out}/index.html`, html);
if (!c.searchable) writeFileSync(`${out}/robots.txt`, 'User-agent: *\nDisallow: /\n');
if (!c.email && !c.messenger) console.warn('Before launch: add an email or Messenger link in src/config.mjs.');
console.log(`Built ${shown.length} products and ${electronics.length} devices into dist/`);
