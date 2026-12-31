# Portfolio

The source of my personal site: **https://abdelrahman-fawzy.vercel.app**

One page, hand-written HTML, CSS and a little JavaScript. No framework, no build step, no template.

## What's inside

- `index.html` — the page: hero, about, skills, work, credentials, contact
- `styles.css` — layout, type and motion. One paper colour, one ink colour, one rust accent
- `main.js` — local clock, scroll reveals, reading progress, mobile index, screenshot fallback
- `assets/projects/` — project screenshots (see the README inside that folder)

## Run it locally

Open `index.html` directly, or serve the folder:

```
python3 -m http.server 8000
```

then visit http://localhost:8000

## Adding a project screenshot

Drop a 16:10 image into `assets/projects/`, named after the project:
`pharmacy.png`, `restaurant.png`, `supermarket.png`, `cashier.png`.
The card picks it up and hides its placeholder automatically. Nothing else to change.

## Deployment

The site is hosted on Vercel (project `abdelrahman-portfolio`), production domain
https://abdelrahman-fawzy.vercel.app

## Type

Inter Tight, Instrument Serif and JetBrains Mono, loaded from Google Fonts.
