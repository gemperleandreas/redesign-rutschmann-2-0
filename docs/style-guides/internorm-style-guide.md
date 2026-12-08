# Style-Guide — Internorm (`internorm.com`)

Stand der Erfassung: 8. Dezember 2026 (America/Asuncion).  
Quelle: Saved-Page-ZIPs (Startseite, Partner-Suche, I-blog, History) plus Live-Site `https://www.internorm.com/` und DE-Unterseiten. Keine WordPress-Theme-/Plugin-Dateien geändert.

Technischer Kontext: Multi-Market-Site (SvelteKit) mit **Stencil/Web-Component-Library** (`internorm-*`), Tokens auf `html` / `:root`, Schrift lokal als WOFF2 (`/fonts/Roboto-*.woff2`) bzw. Component-Library-Pfad `/assets/fonts/…`. Markenrot als CSS-Kurzform `#c00` (= `#cc0000`).

---

## 1. Marken- / visuelle Richtung

- **Marke:** Internorm — Europas Fenstermarke Nr. 1; Fenster, Haustüren, Sonnenschutz; Claim «100 % Made in Austria», Premium-B2C mit Fachhandelspartnern («1st window partner»).
- **Look & Feel:** Hell, architektonisch, reduziert. Weiss und helles Warmgrau (`#ececed`) als Flächen; **Internorm-Rot** `#cc0000` / `#c00` als Marken-, Link- und CTA-Signal; Schwarz und Anthrazit für Text und Outline-UI.
- **Komposition:** Sticky/Overlay-Header mit Logo, Suche, Language-Switch und (ab Desktop) Horizontal-Nav; Full-bleed Hero-Stage (Foto + dunkler Multiplikations-Gradient + weisse Headline); darunter 12-Spalten-Grid-Sections, Produkt-/Benefit-Blöcke, Teaser-Walls, Partner-Suche/Karte, dunkler Footer.
- **Ton in UI:** Selbstbewusst und produktnah («Europas Fenstermarke Nr. 1»), viele Uppercase-Headlines (Thin/Light), klare CTAs (Türendesigner, Fensterberater, Partner finden). Motion: kurze Ease-Übergänge, Icon-Slide auf Hover — keine spektakulären Effekte.
- **Designstile (Produktwelt, Content):** `studio`, `home pure`, `home soft`, `ambiente`.
- **Logo / Favicons (Live):** Favicon-Set unter `https://www.internorm.com/favicon.ico`, `favicon-32x32.png`, `favicon-16x16.png`. Wortmarke als Header-Slot (SVG/Asset der Component Library); Primärfarbe Rot `#c00`.

---

## 2. Farben

Werte aus `html { --color-… }` und wiederkehrenden Komponentenregeln. Kurzformen sind auf 6 Stellen expandiert.

### Primär (Marke / Interactive / CTA)

| Token | Hex | RGB | Verwendung |
|---|---|---|---|
| `--color-interactive--primary-idle` / `--primary-hover` / `--active` / `--focus` | `#cc0000` (`#c00`) | `rgb(204, 0, 0)` | Links-Hover, Fokus, Active, Nav-Underline |
| `--color-button--primary` / `--color-button-text--primary` | `#cc0000` | `rgb(204, 0, 0)` | Primary-Button Border/Text (Outline-Stil idle) |
| `--color-button-text--primary-hover` | `#ffffff` | `rgb(255, 255, 255)` | Primary-Hover-Text (gefülltes Rot) |
| `--color-status--error` | `#cc0000` | `rgb(204, 0, 0)` | Fehler (= Markenrot) |
| Headline-Akzent `appearance=red` / Separator-Linie | `#cc0000` | — | Rote Headline / 4×140 px Underline |

### Sekundär / Interactive Grau

| Token | Hex | Verwendung |
|---|---|---|
| `--color-interactive--secondary-idle` / `--color-button--secondary` / `--color-text-grey` | `#626262` | Secondary-Button, grauer Text, inactive Map-Marker |
| `--color-interactive--secondary-hover` / Secondary-Hover-Text | `#ffffff` | Secondary gefüllt auf Hover |
| `--color-button--tag-white` / Tag-Text | `#626262` | Tag-/Filter-Chips |
| `--color-button--tag-white-text-hover` | `#cc0000` | Tag-Hover-Text (BG weiss bzw. Hover-Rot je State) |
| `--color-badge--secondary` / Nav-Search-Icon / Bullet | `#444444` (`#444`) | Badge, Such-Icon, Listen-Bullets |

### Neutral / Text / Flächen

| Token | Hex | Verwendung |
|---|---|---|
| `--color-text--primary` / `--color-overline` | `#000000` | Primärtext, Overlines |
| Nav-/UI-Text (explizit) | `#444444` | Navigation-Links, Language-Label |
| `--color-text--secondary` | `#c2bab5` | Sekundärtext (warmes Greige) |
| `--color-background--default` / `--color-interactive--disabled` | `#ececed` | Default-BG, Disabled, Nav-Trenner |
| `--color-border--default` / `--color-button-disabled` / `--color-text--footer` | `#c3c3c3` | Borders, Disabled-Button, Footer-Link idle |
| Flächen / Inverse | `#ffffff` | Cards, Header-BG, Tag-Hover-Fläche |
| Hero-Headline | `#ffffff` | Text auf Hero-Stage |

### Status

| Token | Hex | Verwendung |
|---|---|---|
| `--color-status--success` | `#00b458` | Success-Button / Erfolg |
| `--color-status--warning` | `#ffd60c` | Warning |
| `--color-status--error` | `#cc0000` | Error |

### Footer

| Token | Hex | Verwendung |
|---|---|---|
| `--color-background--footer` (Token) | `#ffffff` | Token-Default (Footer-Section-Headlines im Markup oft weiss auf dunkler Fläche) |
| Footer-Section-Headline (Appearance) | `#ffffff` | Uppercase Section-Titel |
| `--color-text--footer` | `#c3c3c3` | Footer-Links idle |
| Footer-Link Hover | `#ffffff` bzw. Primärrot | Service/Copyright → weiss; Section-Hover auch Primärrot |

### Hero / Overlay (nicht als `:root`-Token)

| Quelle | Wert | Verwendung |
|---|---|---|
| Hero-Stage-Gradient (`::before`) | `linear-gradient(0deg, rgba(217,217,217,0.1) 6.25%, rgba(68,68,68,0.35) 44.13%, rgba(68,68,68,0.9) 100%)` + `background-blend-mode: multiply` | Dunkler Verlauf über Hero-Bild |
| Sales-Partner-Marker | `#cc0000` aktiv / `#626262` inactive | Karten-Pins |

### Hover / States (erkennbar)

- **Primary Button:** Idle Outline Rot + roter Text → Hover füllt `#cc0000`, Text weiss; Icon rechts `translateX(0.5rem)`.
- **Secondary Button:** Outline `#626262` → Hover füllt Grau, Text weiss.
- **Tertiary:** Gefüllt Rot, Text weiss → Hover invertiert (weiss/Rot).
- **Tag-white:** Outline Grau, Uppercase Tracking → Hover Rot/Weiss.
- **Nav (Desktop ≥ 90rem):** 2 px Unterstrich + Textfarbe Primärrot.
- **Text-Links / Language:** Hover → `#cc0000`.
- **Blog-Teaser:** Content-Fläche weiss → Hover invertiert (Text weiss, dunkle Fläche via Token-Swap, 0.3 s).

---

## 3. Typografie

### Font-Familien

| Quelle | Stack / Dateien |
|---|---|
| Body / UI | `"Roboto", sans-serif` |
| `@font-face` (Component Library) | Roboto **100** Thin, **300** Light, **400** Regular, **600** Medium (WOFF2) |
| Preload Live | `/fonts/Roboto-Regular.woff2` (+ Google Fonts preconnect) |
| Basis | `html { font-size: 16px }` → `1rem = 16px` |

### Body

| Eigenschaft | Wert |
|---|---|
| Family | Roboto |
| Weight | 300 |
| Size (Default large-up) | `--body--font-size--large-up: 1.125rem` (18 px) |
| Line-height | `1.75rem` (28 px) |
| Color | `--color-text--primary` (`#000`) |
| Smoothing | `-webkit-font-smoothing: antialiased` |

### Body-Grössen-Tokens

| Token | rem | ≈ px | Rolle |
|---|---|---|---|
| `--body--font-size--large-up` | 1.125 | 18 | Fliesstext Default |
| `--body--font-size--medium-up` | 1 | 16 | Nav, Footer-Section, Buttons-Bezug |
| `--body--font-size--small-up` | 0.875 | 14 | Small Labels, Copyright, Language |
| `--body--font-size--xsmall-up` | 0.75 | 12 | Extra small |

### Button-Font

| Token | Wert |
|---|---|
| `--button--font-size--*` (xlarge/medium/small) | `1.125rem` (18 px) |
| Weight idle | 400 (nach 300 überschrieben) |
| Line-height | ~1.3125–1.4375 rem |

### Headline-Skala (`internorm-headline`)

Alle Headlines: Roboto; `strong` → weight **600**. Viele Levels: `text-transform: uppercase` (Ausnahme Level 4 ohne Uppercase-Zwang; Hero-Stage-Box: `text-transform: initial`, weight 700, weiss).

| Level | Weight | Mobile | ≥ 48rem | ≥ 90rem | Line-height | Besonderheit |
|---|---|---|---|---|---|---|
| H1 / visual-1 | 100 | 2.5 rem (40) | 3 rem (48) | 3.75 rem (60) | 115 % | Uppercase |
| H2 / visual-2 | 100 | 1.875 rem (30) | 2.5 rem (40) | 2.75 rem (44) | 115 % | Uppercase |
| H3 / visual-3 | 300 | 1.75 rem (28) | 1.875 rem (30) | 2 rem (32) | 120 % | Uppercase |
| H4 / visual-4 | 300 | 1.5 rem (24) | 2 rem (32) | 2 rem | 120 % | — |
| H5 / visual-5 | 400 | 1.25 rem (20) | 1.25 rem | 1.25 rem | 130 % | Uppercase |
| H6 / visual-6 / Overline | 400 | 0.875 rem (14) | — | — | — | Uppercase, `letter-spacing: 0.1875rem` (3 px) |
| Separator-Appearance | 300 | 1.25 rem | — | — | 1.875 rem | Center; After: 140×4 px Balken `#c00`, Margin 24/10 |
| Footer-Section | 400 / medium-up | — | — | — | 1.375 rem | Uppercase, Farbe weiss |
| Hero-Stage-Box | 700 | — | — | — | — | Weiss, kein Uppercase-Zwang |

Appearances: `separator`, `footer-section`, `heavy` (700), `red`, `grey`, `white`; Alignment `left|center|right` (right ab Tablet).

### Listen (Richtext)

- Unordered: Custom-Bullet `#444`, 3×3 px Kreis, Abstand links.
- Ordered: Dezimal mit `counter`.
- Absatz-Abstand: ~2 rem mobil / 1.75 rem ab 48 rem.

---

## 4. Spacing / Grid / Breakpoints

### Breakpoints (Media Queries in Library + Komponenten)

| Query | ≈ px (16) | Rolle |
|---|---|---|
| `min-width: 48rem` | 768 | Tablet / 2-Spalten, Button-Reihen horizontal |
| `min-width: 64rem` | 1024 | Footer-Section-Margins, Blog-Wall 3 Spalten, Side-by-side |
| `min-width: 90rem` | 1440 | Desktop-Nav horizontal, Nav max-width 1440 px |
| `min-width: 97rem` | 1552 | Nav max-width 1552 px |
| `min-width: 1920px` | 1920 | Hero max-width `120rem` (1920 px) |
| Zusätzlich in App-CSS | `768px` | Kleines App-Bundle `index.D-_D350w.css` |

### Content-Breiten

| Kontext | Wert |
|---|---|
| Navigation (Desktop) | `max-width: 1440px` (≥ 90 rem), `1552px` (≥ 97 rem); sonst `calc(100% - 32px)` |
| Hero-Stage | Viewport-breit; ab 1920 px `max-width: 120rem` |
| Header-Options | `max-width: calc(100% - 32px)` |
| Seiten-Gutter | typisch 16 px / 32 px (`100% - 32px`) |

### Grid-System

- Web Component `internorm-grid` mit `layout`-Attributen, u. a. beobachtet: **`12`**, **`6-6`**, **`5-1-6`**, **`6-1-5`**, **`4-4-4`**.
- Innen: `internorm-container` + `internorm-columns` (Bulma-ähnliche Utility-Klassen `is-centered`, `is-variable`, `is-0-mobile`, `is-3-tablet` …).
- Optionen: `no-padding`, `no-padding-top`, `no-slant-top`, `grid-separator-spacing`.
- Section-Slants / Highlight-Blöcke: schräge Weissflächen (`skewY(178deg/182deg)`), architektonisches Markenzeichen.
- Abstände zwischen Komponenten (Library): z. B. Headline+Sibling `1.25rem`; Button+Button mobil `1rem` vertikal, ab 48 rem `1rem` horizontal + `2rem` top; Image-Margin `2rem`; Partner-Items `2rem`.

### Spacing-Muster (häufig)

| Mass | Verwendung |
|---|---|
| 0.5 / 0.75 rem | Overline → Headline |
| 1 / 1.25 / 1.5 rem | UI-Gaps, Card-Padding, Teaser |
| 2 / 2.5 / 3.5 rem | Section-/Varianten-Abstände |
| 1rem 1.5rem | Button-Padding Default |
| 0.5rem 1.5rem | Button small |
| Gap Side-by-side | 24 px / 1.5 rem / 2.5 rem |

---

## 5. Komponenten

### Buttons (`internorm-button`)

Basis: `border-radius: 4px`, `padding: 1rem 1.5rem`, `width: 100%` (mobil), ab Tablet `min-width: 6rem`, Transition **0.22 s** ease-in auf `background, box-shadow, color`.

| Appearance | Idle | Hover / Active |
|---|---|---|
| **primary** | Transparent, Border+Text `#cc0000` | BG `#cc0000`, Text `#fff` |
| **secondary** | Transparent, Border+Text `#626262` | BG `#626262`, Text `#fff` |
| **tertiary** | BG `#cc0000`, Text weiss | Invertiert (weiss/Rot) |
| **tag-white** | Outline `#626262`, Radius `0.625rem`, Uppercase, Tracking `0.1875rem`, Font 0.875 rem | Hover Rot gefüllt / Text weiss |
| **pill** | `border-radius: 1.25rem` | — |
| **success / error** | Gefüllt Statusfarbe, Text weiss, non-interactive | — |
| **small** | `padding: 0.5rem 1.5rem` | — |
| **disabled** | Border/Text `#c3c3c3`, `pointer-events: none` | — |
| **loading** | Spinner, Text/Icon opacity 0 | — |

Icon rechts: Hover `transform: translateX(0.5rem)` (0.2 s). Gap Text/Icon `0.5rem`.

### Navigation / Header (`internorm-header`, `internorm-navigation*`)

- Header: Logo-Slot, Search, Language-Switch, Navigation; Options rechts.
- Primary-Items: Uppercase, medium-up, weight 400; Padding ~`1.25rem 0 1.125rem`.
- Desktop (≥ 90 rem): Horizontal; Active/Hover **2 px** Unterstrich Primärrot.
- Mobile: Full-width Items, Border-bottom `#ececed`, Burger-Icon; bei Hero-Stage Burger/Search-Icons weiss (mobil), ab 48 rem wieder schwarz/`#444`.
- Mega/Dropdown: Grid-Template-Rows Accordion (`0fr` → `1fr`, 0.3 s).
- Language-Switch: Small-up, Hover Rot; Panel weiss.
- Search-Link: Icon + Text, Hover Primärrot.

### Forms (`internorm-form`, `internorm-input`, `internorm-select`)

Aus Partner-ZIP (Shadow-Markup) und Tokens — Constructable Stylesheets der Inputs waren in den Saves nicht vollständig serialisiert; Ableitung:

- Form POSTet typisch an `/api/v1/forms`; Recaptcha-Slot; Primary-Submit.
- `internorm-input`: Container `element-container`, Varianten u. a. `appearance-search-partners`; linkes Icon (z. B. `search`, Höhe 1.5 rem).
- `internorm-select`: Label + Required-Stern `*`; Klassen `input--single` / `input--multiple`.
- Farben: Border/Disabled `#c3c3c3` / `#ececed`; Fehler `#cc0000`; Erfolg `#00b458`; Label-Text schwarz/`#444`.
- Partner-Suche: Adress-Autocomplete (Google `.pac-*`), Map-Marker Rot/Grau.

### Cards / Teaser

- **Blog-Article-Teaser:** Weisse Content-Fläche, Padding `1.5rem 1rem`, Textgrau `#626262`; Hover invertiert (0.3 s), Tag-Buttons in Categories-Row (Gap 1 rem).
- **Blog-Teaser-Wall:** CSS Grid — 1 Spalte → 2 ab 48 rem → 3 ab 64 rem, Gap 1.5 rem.
- **Product-Teaser / Highlight:** Bild+Text, teils mit schrägen Weiss-Slants; Highlight-Content ab Tablet absolute, ~50 % Breite, Padding-left ~8.3 %.
- **Hero-Stage-Box / Blog / Product-Detail / Stage-Box-Slider:** Full-bleed Bild, Overlay-Gradient, weisse Hero-Headline; Header überlappt negativ (`-3.125rem` / `-4rem`).

### Footer (`internorm-footer`)

- Appearance `default`; innen Grid + Container.
- Section-Headlines: Uppercase, weiss, medium-up.
- Links: `footer-section` (medium, weight 300, Farbe `#c3c3c3`, Hover weiss/Rot), `footer-service` (small, Uppercase, Padding 2.5 rem), `footer-copyright` (small).
- Social: `appearance=social-media`, Icon-Fill Hover Primärrot bzw. weiss je Kontext.
- Token `--color-background--footer: #fff` — visuelle Footer-Fläche auf Live oft dunkel mit weissen Titeln (Appearance steuert Textfarben).

### Sonstige UI

- **Badge:** Secondary `#444`.
- **Back-to-top:** Hover Icon-Fill weiss, BG-Transition 0.3 s.
- **Breadcrumbs:** Icon-Margins 0.5 rem, Hover Rot.
- **Accordion / Tabs / Table / Modal / Tooltip / Slider / Comparison-Slider / Hotspot / Video / Door-Designer / Window-Consultant:** als Library-Komponenten vorhanden (Stencil-Tagliste in HTML).

---

## 6. Bild / Icon / Motion

### Bild

- Hero und Editorial: grossformatige Architektur-/Wohnfotos, oft Full-bleed.
- `internorm-image` / Gallery; Product- und Campaign-Heroes.
- Overlay eher dunkel-multiplikativ als harte Textbox.
- Partner: eingebettete Map (Google), WebGL-Hilfsskripte in ZIP-Nebenassets.

### Icons

- `internorm-icon` + SVG-Sprites (u. a. `search`); Default-Höhe oft `1.5rem`.
- Fill folgt Text-/Button-Farbe (`currentColor` / Token); Social und Buttons animieren Fill.
- Listen-Bullets als CSS-Kreise `#444`, nicht als Icon-Font.

### Motion

| Effekt | Dauer / Easing | Wo |
|---|---|---|
| Button BG/Color | 0.22 s ease-in | Buttons |
| Icon-Slide rechts | 0.2 s ease, +0.5 rem X | Buttons, Text-Links |
| Nav-Farbe | 100 ms ease-in | Nav-Items |
| Accordion open | 0.3 s ease-in-out (`grid-template-rows`) | Nav, Language |
| Teaser BG | 0.3 s | Blog-Teaser |
| Opacity / Top | 0.3 s ease-in-out | Overlays, Sticky-Hilfen |
| General | `all 0.5 s ease` | vereinzelt |
| Hydration | Opacity 0 → sichtbar | Grid/Header/Footer vor `.hydrated` |

Kein aggressives Parallax als Default; Highlight-Slants sind statische Transforms.

---

## 7. Do / Don’t

### Do

- Internorm-Rot `#cc0000` sparsam als **einzigen** starken Akzent (CTA, Active, Fehler).
- Headlines Uppercase mit Thin/Light (100/300); Betonung über `<strong>` (600), nicht über weitere Farben.
- Buttons primär als **Outline-Rot**, die sich auf Hover füllen — wiedererkennbares Pattern.
- Grosszügige Architekturfotos, dunkler Hero-Gradient, weisse Hero-Typo.
- 12er-Grid und schräge Section-Übergänge (Slants) beibehalten.
- Roboto lokal/self-hosted; Antialiasing an.
- DE-CH: Schweizer Rechtschreibung in Texten (ss); Markets über Language-/Country-Switch.

### Don’t

- Kein zweites grelles Akzent-Spektrum (kein Lila, kein Neon); Warning-Gelb und Success-Grün nur für Status.
- Keine schweren Serifen-Displayfonts oder System-UI als Primary.
- Keine dicken Multi-Shadow-Cards; Teaser leben von Fläche/Hover-Invert, nicht von Elevation-Stacks.
- Primary-Buttons nicht dauerhaft als volle Rotfläche idle (idle = Outline) — Tertiary/Active sind die Ausnahme.
- Hero nicht mit schwebenden Badge-Stickern überladen; Overlay ist Verlauf, nicht Chip-Cluster.
- Breakpoints nicht auf beliebige px brechen — an 48 / 64 / 90 / 97 rem und 1920 px andocken.

---

## 8. Geprüfte Quellen

### ZIP-Seiten (Project Store `uploads/`)

| ZIP | Entpackte HTML-Seite | Canonical / og:url in Save |
|---|---|---|
| `internorm_startseite.zip` | `internorm_startseite.html` | `https://www.internorm.com/en-ie` |
| `internorm_partner.zip` | `internorm_partner.html` | `https://www.internorm.com/en-ie/search-for-distribution-partner` |
| `internorm_I-blog.zip` | `Expert Tips on Windows & Front Doors _ I-blog IE.html` | `https://www.internorm.com/en-ie/blog` |
| `internorm_history.zip` | `History _ Internorm.html` | `https://www.internorm.com/en-ie/company/history` |

Ausgewertet u. a.: `internorm-component-library.css`, inlinierte/Stencil-Styles in HTML, Shadow-DOM-Markup (Form/Header/Footer/Grid), App-CSS `index.D-_D350w.css`, Font-Faces, Appearance-/Layout-Attribute.

### Live-URLs

| URL | Rolle |
|---|---|
| `https://www.internorm.com/` | Root / Market-Entry |
| `https://www.internorm.com/de-ch/` | DE-CH Startseite |
| `https://www.internorm.com/de-de/` | DE-DE Startseite |
| `https://www.internorm.com/de-at/` | DE-AT Startseite |
| `https://www.internorm.com/de-ch/unternehmen/geschichte` | DE-CH History |
| `https://www.internorm.com/en-ie/search-for-distribution-partner` | Partner-Suche (Live-Abgleich ZIP) |
| `https://component-library-internorm.netlify.app/build/internorm-component-library.css` | Token-/Base-CSS der Component Library |

Hinweis: ZIP-Saves stammen vom Market **en-ie**; visuelle Tokens und Component Library sind market-übergreifend identisch. Content/Kampagnen unterscheiden sich je Land (DE-CH/DE-DE/DE-AT).

---

## 9. Kurzfassung für Umsetzung

1. **Akzent:** `#cc0000` — Outline-CTAs, Links, Active-Nav, Fehler.  
2. **Neutral:** Text `#000` / `#444` / `#626262`, Flächen `#fff` / `#ececed`, Border `#c3c3c3`.  
3. **Typo:** Roboto 100–600; Body 18/300; Hero/H1 Uppercase Thin gross.  
4. **Layout:** 12-Spalten-Web-Components, Breakpoints 48/64/90/97 rem, Hero bis 1920 px.  
5. **Motion:** 0.22 s Buttons, 0.2 s Icon-Slide, 0.3 s Panels/Teaser.
