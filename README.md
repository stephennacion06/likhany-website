# Likhany website

The website and brochure for Likhany: 3D printing, engraving and electronics prototypes.

## Change something

| To change | Edit |
|---|---|
| Email, Messenger, phone, location, delivery | `src/config.mjs` |
| Products, prices and electronics projects | `src/projects.mjs`, with pictures in `src/img` |
| Words on the page | `src/index.html` |
| Colors and layout | `src/style.css` |
| Brochure | `brochure/make.py` |

Run `node build.mjs`, then open `dist/index.html`. It needs Node 18 or newer and no packages.

To remake the brochure: `pip install playwright qrcode pypdf pymupdf`, `playwright install chromium`, then `python3 brochure/make.py`. Its prices are written separately, so change them in both places.

## Put it online

Netlify builds the site from the `main` branch. Every change saved there updates the live site. The settings are in `netlify.toml`.

## Request form

Netlify Forms receives the `price-request` form and emails each request. Files arrive through Netlify, 8 MB at most per request. Requests are also listed in Netlify under Forms. Change who gets the emails there, under Submission notifications.

## Dates and settings

- Remove the Valentine's Day notice in `src/config.mjs` after February 5, 2027.
- Set `searchable` to `true` there when Google should list the site.
- When a real piece is finished, add its photo and set `made: true` in `src/projects.mjs`.

## Logo

Final version 4, in `src/logo`. Green `#083F33`, pink `#E83E74` on white and `#FF7FA3` on green. No pink on pet memorials. The font is Hanken Grotesk, under the SIL Open Font License in `src/fonts/OFL.txt`.
