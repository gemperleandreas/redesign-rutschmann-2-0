# Rutschmann.swiss Redesign Demo

**Prototype / Demo** – Astro + TypeScript Gerüst für das Redesign von [rutschmann.swiss](https://rutschmann.swiss/).

Technische Basis: abgeleitet vom Neher-Schweiz Astro-Projekt (Layout, Komponenten, Assets). Inhaltliche Zielmarke: Rutschmann. Theme-Switcher und vollständiger Content-Umbau folgen in späteren Schritten.

## Status

- Startseite + BaseLayout (Header/Footer) aus Neher-Gerüst
- Unterseiten stark reduziert (nur `index` + `404`)
- Style-Guides unter [`docs/style-guides/`](docs/style-guides/)
- Kein Produktions-Deploy – nur Demo/Prototyp

## Entwicklung

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Struktur

```
redesign-rutschmann-2-0/
├── docs/
│   ├── style-guides/      # Neher, Rutschmann, Internorm
│   └── neher-reference/   # Ursprüngliche Neher-Doku
├── public/                # Assets (aus Neher nutzbar)
└── src/
    ├── components/
    ├── layouts/
    ├── pages/             # index + 404
    ├── data/
    ├── lib/
    └── styles/
```

## Hinweise

- Neher-Assets dürfen für den Prototyp genutzt werden.
- Keine Secrets committen.
- Theme-Switcher ist bewusst noch nicht Teil dieses Schritts.
