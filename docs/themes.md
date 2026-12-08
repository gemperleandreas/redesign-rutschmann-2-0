# Design-Themes nutzen

Die Demo kennt drei Themes aus den Style-Guides unter `docs/style-guides/`:

| `data-theme`   | Quelle                                      | Markenfarbe   |
|----------------|---------------------------------------------|---------------|
| `neher`        | `neher-schweiz-style-guide.md`              | `#78be20`     |
| `rutschmann`   | `rutschmann-swiss-style-guide.md`           | `#ee2329`     |
| `internorm`    | `internorm-style-guide.md`                  | `#cc0000`     |

## Umschalten in der UI

Unten rechts (mobil unten, sticky) liegt der **Theme**-Switcher. Die Auswahl wird in `localStorage` unter dem Key `rs-design-theme` gespeichert und beim nächsten Besuch wiederhergestellt (inkl. frühem Inline-Script gegen FOUC).

## Technisch

1. Attribut am Root: `html[data-theme="neher|rutschmann|internorm"]`
2. Token-Datei: `src/styles/themes.css` (Farben, Fonts, Button-Tokens)
3. Komponente: `src/components/ThemeSwitcher.astro` (in `BaseLayout`)
4. Reagierende Flächen: Startseite (`/`), Startseite 2 (`/startseite-2/`), Header-Logo/Akzente, Links, Primary-Buttons

Kern-CSS-Variablen (Auszug):

- `--color-primary`, `--color-primary-dark`, `--color-theme-mark`
- `--font-primary`, `--font-headings`
- `--btn-primary-*`, `--btn-filled-*`, `--btn-radius`, `--btn-border-width`

## Programmatisch setzen

```js
document.documentElement.setAttribute('data-theme', 'rutschmann');
localStorage.setItem('rs-design-theme', 'rutschmann');
```

Default ohne gespeicherte Wahl: `neher`.
