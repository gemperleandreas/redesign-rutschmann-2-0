# Rutschmann.swiss Redesign Demo

**Prototype / Demo** – Astro + TypeScript Gerüst für das Redesign von [rutschmann.swiss](https://rutschmann.swiss/).

Technische Basis: abgeleitet vom Neher-Schweiz Astro-Projekt (Layout, Komponenten, Assets). Inhaltliche Zielmarke: Rutschmann.

## Status

- Startseite + Startseite 2 + BaseLayout (Header/Footer)
- **Theme-Switcher** (Neher / Rutschmann / Internorm) mit `localStorage`
- Style-Guides unter [`docs/style-guides/`](docs/style-guides/)
- Theme-Doku: [`docs/themes.md`](docs/themes.md)
- Kein Produktions-Deploy – nur Demo/Prototyp

## Entwicklung

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Themes

Unten rechts im Browser: Buttons **Neher**, **Rutschmann**, **Internorm**.

- Steuerung: `html[data-theme="…"]`
- Tokens: `src/styles/themes.css`
- Persistenz: `localStorage` Key `rs-design-theme`

Mehr Details: [`docs/themes.md`](docs/themes.md).

## Struktur

```
redesign-rutschmann-2-0/
├── docs/
│   ├── style-guides/      # Neher, Rutschmann, Internorm
│   ├── themes.md          # Theme-Nutzung
│   └── neher-reference/   # Ursprüngliche Neher-Doku
├── public/                # Assets (aus Neher nutzbar)
└── src/
    ├── components/        # inkl. ThemeSwitcher
    ├── layouts/
    ├── pages/             # index, startseite-2, 404
    ├── data/
    ├── lib/
    └── styles/            # tokens, themes, global
```

## Hinweise

- Neher-Assets dürfen für den Prototyp genutzt werden.
- Keine Secrets committen.
