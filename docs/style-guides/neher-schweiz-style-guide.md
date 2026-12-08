# Style-Guide — Neher Schweiz (`neher-schweiz.ch`)

Stand der Erfassung: 8. Dezember 2026 (America/Asuncion).  
Quelle: Live-Site und ausgelieferte CSS-Bundles (`/_astro/*.css`), keine WordPress-Theme-Dateien geändert.

Technischer Kontext: Statische Astro-Site mit Design-Tokens in `:root`, Schrift über Google Fonts (Roboto). Werte stammen aus CSS-Custom-Properties und Komponentenregeln; wo sinnvoll sind auch px-Äquivalente bei Basis `1rem = 16px` angegeben.

---

## 1. Marken- / visuelle Richtung

- **Marke:** Neher Insektenschutz Schweiz — klare, produktnahe B2C-/Fachhandels-Kommunikation («Einfach besser leben», Nr. 1 im Insektenschutz).
- **Look & Feel:** Hell, luftig, corporate-clean. Weiss und helles Grau als Flächen; **Neher-Grün** als Markenfarbe und CTA-Signal; dunkles Charcoal für Text und Footer.
- **Komposition:** Sticky-Header mit Logo + Mega-Menü; Startseite mit full-bleed Hero (Foto + dunkler Verlauf + grosse Uppercase-Headline); darunter zweispaltige Content-Blöcke, Produktkarten und CTA-Streifen.
- **Ton in UI:** Direkte Produktnamen, kurze Nutzen-Texte, grüne Häkchen-Listen, dezente Hover-Bewegung (Lift/Shadow) statt spektakulärer Effekte.
- **Logo (Live):** Inline-SVG-Wortmarke «NEHER» in Primärgrün `#78BE20`, ca. 120×40 px. Meta verweist zusätzlich auf `/img/logo.svg` (zum Erfassungszeitpunkt 404).

---

## 2. Farben

### Primär (Marke / CTA)

| Token | Hex | RGB | Verwendung |
|---|---|---|---|
| `--color-primary` | `#78be20` | `rgb(120, 190, 32)` | Primärbuttons, Links-Hover, Fokusring, Akzentlinie Hero, Checkmarks |
| `--color-primary-dark` | `#5a9015` | `rgb(90, 144, 21)` | Button-Hover / dunklere Betonung |
| `--color-primary-light` | `#a3d45c` | `rgb(163, 212, 92)` | Hellere Grünstufe |
| `--color-primary-green` | `#7fb539` | `rgb(127, 181, 57)` | Alternative Grün-Token (Legacy-`.btn`) |
| `--color-primary-green-dark` | `#6a9b2f` | `rgb(106, 155, 47)` | Hover Legacy-`.btn` |
| `--color-primary-green-light` | `#9fcd5d` | `rgb(159, 205, 93)` | Hellvariante |

### Sekundär / Info (Blau)

| Token | Hex | RGB | Verwendung |
|---|---|---|---|
| `--color-secondary-blue` / `--color-info` | `#004c93` | `rgb(0, 76, 147)` | Sekundär-CTA (blau), Info |
| `--color-secondary-blue-dark` | `#003870` | `rgb(0, 56, 112)` | Blau-Hover |
| `--color-secondary-blue-light` | `#06c` / `#0066cc` | `rgb(0, 102, 204)` | Hellblau |

### Neutral / Text / Flächen

| Token | Hex | RGB | Verwendung |
|---|---|---|---|
| `--color-secondary` | `#1a1a1a` | `rgb(26, 26, 26)` | Dunkle UI (z. B. Outline-Button) |
| `--color-black` / `--color-bg-dark` / `--color-text-primary` | `#212121` | `rgb(33, 33, 33)` | Primärtext / dunkle Fläche |
| `--color-text-secondary` / `--color-gray-dark` | `#616161` | `rgb(97, 97, 97)` | Sekundärtext |
| `--color-text-light` / `--color-gray` | `#9e9e9e` | `rgb(158, 158, 158)` | Gedämpfter Text |
| `--color-gray-700` (Body-Default) | `#374151` | `rgb(55, 65, 81)` | Fliesstext in Layout-Shell |
| `--color-gray-600` | `#4b5563` | `rgb(75, 85, 99)` | Absätze in Content-Blöcken |
| `--color-gray-800` | `#1f2937` | `rgb(31, 41, 55)` | Zwischenüberschriften |
| `--color-gray-900` | `#111827` | `rgb(17, 24, 39)` | Footer-BG, starke Headings |
| `--color-white` / `--color-bg-primary` / `--color-text-inverse` | `#ffffff` | `rgb(255, 255, 255)` | Flächen / inverser Text |
| `--color-bg-secondary` / `--color-gray-lightest` | `#f5f5f5` | `rgb(245, 245, 245)` | Sekundärfläche |
| `--color-gray-50` | `#f9fafb` | `rgb(249, 250, 251)` | Kontaktseite-BG, Hover-Nav |
| `--color-border` / `--color-divider` / `--color-gray-light` | `#e0e0e0` | `rgb(224, 224, 224)` | Trenner |
| `--color-gray-200` | `#e5e7eb` | `rgb(229, 231, 235)` | Header-Border |
| `--color-gray-300` | `#d1d5db` | `rgb(209, 213, 219)` | Input-Border |

Zusätzliche Flächen aus Komponenten (nicht als `:root`-Token, aber sichtbar):

- Hero-Overlay-Gradient: `#081218` mit Alpha (`#081218e0` → transparent)
- Produktkarten-Content-Gradienten: Grün `#e8f5dd`→`#d4edcd`, Mint `#d4ede8`→`#c0e4dd`, Blau `#e8f0f5`→`#d4e4ed`, Slate `#d4dde8`→`#c0cedd`
- Unterseiten-Hero-Textfläche: `#e8f5d8`
- Benefits/Features-BG: `#f8f8f8`
- FAQ-Kontaktbanner: `#c0cedd`

### Akzent / Status

| Token | Hex | RGB | Verwendung |
|---|---|---|---|
| `--color-accent-orange` / `--color-warning` | `#ff9800` | `rgb(255, 152, 0)` | Warnung / Akzent |
| `--color-accent-yellow` | `#ffd54f` | `rgb(255, 213, 79)` | Gelb-Akzent |
| `--color-error` | `#d32f2f` | `rgb(211, 47, 47)` | Fehler |
| Form-Error (Kontakt) | `#a02334` | `rgb(160, 35, 52)` | Fehlerstatus-Box |
| Form-Success-BG | `#78be201a` | Primär mit ~10 % Alpha | Erfolgsstatus |
| Fokusring Inputs | `0 0 0 3px #78be201a` | — | Focus-State |

### Hover / States (erkennbar)

- **Primary Button:** BG/Border → `--color-primary-dark`, `box-shadow: var(--shadow-lg)`, `translateY(-2px)`
- **Secondary Outline (grün):** Hover füllt Primärgrün, Text weiss
- **Product Outline (schwarz):** Hover füllt `#1a1a1a`, Text weiss, leichter Lift
- **Nav-/Footer-Links:** Hover → Primärgrün (Footer-Kontakt-Links → Weiss)
- **Dropdown-Item:** Hover BG `--color-gray-50`, Text Primärgrün
- **Product Card:** Hover `shadow-xl` + `translateY(-4px)`
- **Logo:** Hover `opacity: .8`

---

## 3. Typografie

### Font-Familien

| Token | Stack |
|---|---|
| `--font-primary` | `"Roboto", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` |
| `--font-headings` / `--font-secondary` | `"Roboto", sans-serif` |
| Einbindung | Google Fonts: `Roboto` Gewichte **300, 400, 500, 600, 700, 900** |

Hinweis: `body` setzt zusätzlich einen System-Stack (inkl. Roboto); `html` nutzt `--font-primary`. Headings/Hero referenzieren explizit die Roboto-Tokens. Logo-SVG nutzt `Arial, sans-serif` nur für die Wortmarke.

### Gewichte

| Token | Wert |
|---|---|
| `--font-weight-light` | 300 |
| `--font-weight-normal` | 400 |
| `--font-weight-medium` | 500 |
| `--font-weight-semibold` | 600 |
| `--font-weight-bold` | 700 |
| `--font-weight-black` | 900 |

### Grössenskala

| Token | rem | ≈ px (16) | Typische Rolle |
|---|---|---|---|
| `--font-size-xs` | 0.75rem | 12 | Kleine Hinweise / Checkbox mobil |
| `--font-size-sm` | 0.875rem | 14 | Labels, Footer-Legal, Kartentext |
| `--font-size-base` | 1rem | 16 | Body, Nav, Buttons |
| `--font-size-lg` | 1.125rem | 18 | Lead-Absätze, Mobile-Nav |
| `--font-size-xl` | 1.25rem | 20 | Karten-Titel, H3 in Benefits |
| `--font-size-2xl` | 1.5rem | 24 | Content-Untertitel, mobile Section-Titles |
| `--font-size-3xl` | 1.875rem | 30 | Section H2 Desktop |
| `--font-size-4xl` | 2.25rem | 36 | Starke H2 (Content/Features) |
| `--font-size-5xl` | 3rem | 48 | Unterseiten-Hero-Titel |
| `--font-size-6xl` | 3.75rem | 60 | Token vorhanden (selten) |

### Hierarchie (beobachtet)

| Ebene | Stil |
|---|---|
| **Start-Hero H1** | `clamp(48px, 5vw, 72px)`, Bold 700, Uppercase, Letter-spacing `-0.02em`, Line-height `1.05`, Farbe Weiss |
| **Hero-Subline** | `clamp(0.95rem, 1.4vw, 1.125rem)`, Semibold, Uppercase, Letter-spacing `0.12em`, Primärgrün |
| **Hero-Description** | `clamp(1.125rem, 1.5vw, 1.5rem)`, Regular, Line-height relaxed, Weiss |
| **Section H2** | oft `3xl`→ mobil `2xl`, Bold, `--color-gray-900` oder Primärgrün in Content-Sections |
| **H3** | `lg`–`xl`, Bold/Semibold, dunkel |
| **H4** | z. B. Customization: `lg` Semibold in Primärgrün |
| **Body** | Base/`lg`, Farbe Gray-600/700, Line-height `1.6` (Body) bzw. `--line-height-relaxed` (1.625) in Content |
| **Unterseiten-Hero** | Titel `5xl` (mobil `3xl`), Subtitle `4xl`, rechtsbündig auf hellgrüner Fläche |

### Line-height / Letter-spacing

- `--line-height-tight` 1.2 · `--line-height-snug` 1.375 · `--line-height-normal` 1.5 · `--line-height-relaxed` 1.625 · `--line-height-loose` 2
- Body zusätzlich `line-height: 1.6`
- Letter-spacing: `tight -0.025em`, `normal 0`, `wide 0.025em`, `wider 0.05em` (Hero-Subline eigener Wert `0.12em`)

---

## 4. Spacing / Grid / Layout / Breakpoints

### Spacing-Skala

| Token | Wert | ≈ px |
|---|---|---|
| `--spacing-0` … `--spacing-1` | 0 / 0.25rem | 0 / 4 |
| `--spacing-2` / `3` / `4` | 0.5 / 0.75 / 1rem | 8 / 12 / 16 |
| `--spacing-5` / `6` / `8` | 1.25 / 1.5 / 2rem | 20 / 24 / 32 |
| `--spacing-10` / `12` / `16` | 2.5 / 3 / 4rem | 40 / 48 / 64 |
| `--spacing-20` / `24` / `32` | 5 / 6 / 8rem | 80 / 96 / 128 |

### Section- / Grid-Abstände

- Section padding Y: `--section-padding-y: 5rem` (Desktop), mobil oft `--spacing-12` (3rem); Token `--section-padding-y-mobile: 3rem`
- Section padding X-Token: `--section-padding-x: 2rem`
- Container-Innenabstand üblich: `padding: 0 var(--spacing-6)` (24px)
- Grid-Gaps: `--grid-gap-sm 1rem` · `md 1.5rem` · `lg 2rem` · `xl 3rem`

### Layout-Breiten

| Token / Muster | Wert |
|---|---|
| Content-Container (häufig) | `max-width: 1400px` |
| `--container-max` (Header u. a.) | `1600px` |
| `--container-xl` / `lg` / `md` / `sm` / `xs` | 1440 / 1280 / 1024 / 768 / 640 |
| Hero-Text-Innenbreite (Start) | `max-width: 640px` |
| FAQ-Banner innen | `max-width: 800px` |
| Form-/Lesespalten | u. a. 816px / 900px in Tokens/Regeln |

### Breakpoints (Tokens + genutzte Media Queries)

| Token | Wert |
|---|---|
| `--breakpoint-sm` | 640px |
| `--breakpoint-md` | 768px |
| `--breakpoint-lg` | 1024px |
| `--breakpoint-xl` | 1280px |
| `--breakpoint-2xl` | 1536px |

In CSS aktiv beobachtet: `width>=640px`, `>=768px`, `>=1024px` sowie `width<=767/768px`, `<=1024px`.

**Verhalten:** Desktop-Nav ab **1024px**; darunter Mobile-Menü. Footer-Grid: 1 → 2 (≥640) → 4 Spalten (≥1024). Content-Grids und Produktkarten stapeln unter ~768px.

### Radii / Shadows / Z-Index

- Radii: `sm 0.125rem` · `md 0.375rem` · `lg 0.5rem` · `xl 0.75rem` · `2xl 1rem` · `full 9999px`
- Shadows: `xs`–`2xl` (Tailwind-ähnlich, schwarze Alpha-Schatten)
- Z: sticky 100 · dropdown 10 · fixed 200 · modal-backdrop 300 · modal 400 · popover 500 · tooltip 600

---

## 5. Komponenten

### Buttons

Hauptvarianten:

1. **`.btn--primary`** — BG/Border Primärgrün, Text weiss; Padding `--spacing-3` × `--spacing-6`; Semibold; Radius `md`; Hover: dunkleres Grün + Shadow + Lift `-2px`.
2. **`.btn--secondary`** — Outline Primärgrün, transparent; Hover: gefüllt Primärgrün / weisser Text.
3. **`.btn--product-outline`** — Outline `#1a1a1a`; Hover: gefüllt schwarz, Text weiss, Lift.
4. **Legacy `.btn` / `.btn-secondary`** — Grün bzw. Blau (`#004c93`), Padding `1rem 2rem`, Radius `4px`.

Transition: `--transition-base` (`.2s cubic-bezier(.4,0,.2,1)`).

### Links

- Standard-Hover: `a:hover` → `--color-primary-dark`
- Nav-Links: Gray-700, Medium; Hover Primärgrün; keine Unterstreichung
- Footer-Links: Gray-300 → Primärgrün; Legal: Gray-500 → Primärgrün
- Inline in Checkbox/Datenschutz: Primärgrün + Underline

### Formulare (Kontaktseite)

- Fläche: weisse Card, Radius `lg`, Shadow `md`, Padding ~`--spacing-10` (mobil weniger)
- Label: `sm` Semibold, Gray-700
- Controls: Padding `--spacing-3`, Border **2px** Gray-300, Radius `md`
- Focus: Border Primärgrün + Ring `0 0 0 3px #78be201a`
- Textarea: min-height 120px, vertical resize
- Checkbox: 18×18 px, Text `sm` Gray-600
- Status: Success (grün getönt) / Error (`#a02334`)
- Submit: `.btn.btn--primary`
- Layout: Desktop 2-Spalten-Grid Form+Info (`2fr 1fr`), mobil gestapelt; Form-Rows 2-spaltig → 1-spaltig

### Navigation

- **Header:** sticky, weiss, Shadow `sm`, Border-bottom Gray-200
- **Desktop (≥1024):** Hauptnav mit Dropdown und full-width **Megamenu** (fixed, Shadow, Border-top); Megamenu-Container 1400px; Spalten mit Icon + Heading + Liste
- **Dropdown:** min-width 250px, Radius `lg`, Fade/Slide (`opacity` + `translateY(-10px)` → 0)
- **Mobile:** Toggle-Buttons, Accordion-Nav, Links `lg` Medium, Hover Gray-50 + Primärgrün; Chevron rotiert 180° bei Expanded

### Cards / Teaser

- **Product Card:** weiss, Radius `lg`, Shadow `md`→`xl` on hover, Lift `-4px`; Bild 300–400px hoch, `object-fit: cover`; Titel-Overlay mit schrägem `clip-path` und weisser Fläche; Content-Bereich mit pastelligen Verlauf-Hintergründen
- **Category / Image Cards:** ähnliche Overlay-Labels (rechtsbündig, oft `clip-path: polygon(8% 0, 100% 0, 100% 100%, 0 100%)`)
- **Info Card (Kontakt):** weiss, Shadow, Radius `lg`
- **Benefit-Rows:** Icon/Arrow 32×32 + Text; 2-Spalten `column-count` Desktop

### Footer

- BG `--color-gray-900`, Text Gray-300
- Padding oben Section-Y; Grid 1/2/4 Spalten
- Spalten-Titel: weiss, `lg` Semibold
- Social Icons: 40×40 px, Opacity 0.9→1
- Bottom-Bar: Border Gray-800, Copyright/Legal `sm` Gray-500
- CTA-Link-Variante: Primärgrün, Medium

### Page-Hero-Muster

- **Startseite:** Full-bleed Foto, dunkler Links-Verlauf, grosse Uppercase-Headline, grüne Akzentlinie (80×4 px), Primärgrün-Subline
- **Produkt-/Kategorieseiten:** Split-Hero (Textfläche hellgrün rechtsbündig + Bild), max-height ~300–350 px

---

## 6. Bild- / Icon-Stil und Motion

### Bilder

- Format überwiegend **WebP** unter `/img/…` (Produkte, Beratung, Hero)
- Stil: reale Produkt-/Wohnsituationen, helle Interieurs, klarer Produktfokus; `object-fit: cover`
- Hero Start: `object-position` ca. `70% 42%` (Desktop), angepasst auf Tablet
- Kartenbilder oft grossflächig mit weissem Titel-Overlay unten rechts
- OG-Image: `https://neher-schweiz.ch/img/og-image.jpg`

### Icons

- Kategorie-SVG unter `/img/icons/` (u. a. `fenster.svg`, `dachfenster.svg`, `tueren.svg`, `lichtschaechte.svg`, `arrow-forward.svg`)
- Megamenu/Listen: kleine Forward-Arrows (20×20)
- Social: runde PNG-Icons (FB / Instagram / LinkedIn) im Footer
- Checkmarks in Listen: CSS `content: "✓"` in Primärgrün
- Icon-Grössen-Tokens: `xs 1rem` … `2xl 6rem`

### Motion

- Global: `scroll-behavior: smooth` auf `html`
- Transitions: `--transition-fast .15s` · `--transition-base/.all .2s` · `--transition-slow .3s` mit `cubic-bezier(.4, 0, .2, 1)`
- Interaktionen: Button/Card Lift, Shadow-Aufbau, Nav-Chevron-Rotation, Dropdown/Megamenu Fade+Slide
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` setzt Transition/Animation praktisch auf `.01ms`, scroll auto
- Keine auffälligen Keyframe-Animationen in den geprüften Bundles; Motion bleibt UI-mikro

---

## 7. Do / Don’t — Nutzungsregeln für den Nachbau

### Do

- Primärgrün `#78BE20` als Marken- und CTA-Farbe konsequent einsetzen (Buttons, Fokus, Hover, Akzente).
- Roboto mit den geladenen Gewichten nutzen; Headlines eher Bold/Semibold, Body Regular.
- Container bei ~1400px (Content) bzw. bis 1600px (Header-Shell) halten; horizontales Padding 24px.
- Sticky weisser Header, dunkler Footer, helles Page-BG beibehalten.
- Karten und Buttons mit kurzen Transitions und leichtem Lift; States klar (Hover/Focus/Error/Success).
- Produktkommunikation mit grossen Fotos + knappen Nutzen-Texten; Check-Listen in Grün.
- Breakpoint-Verhalten spiegeln: Mega-Nav ab 1024px, Grids stapeln unter 768px.
- `prefers-reduced-motion` respektieren.

### Don’t

- Kein zweites Marken-Primär (z. B. Lila/Indigo-Themen oder warmes Cream/Terracotta) einführen.
- Keine schweren Multi-Layer-Glow-Effekte oder überladenen Pill-Cluster.
- Hero der Startseite nicht als kleine Inset-Card bauen — full-bleed Bildfläche beibehalten.
- Outline- und Primary-Buttons nicht farblich vertauschen; Blau nur für klar sekundäre Aktionen.
- Textkontrast nicht mit hellgrau auf hellgrau schwächen; Primärtext dunkel halten.
- Keine Secrets, Form-Endpoints oder Tracking-IDs in den Style-Guide übernehmen (nur visuelle Specs).
- Logo nicht in Fremdfarben färben; Wortmarke bleibt Neher-Grün auf hellen Flächen (auf dunklem Footer separat prüfen/invertieren falls nötig).

---

## 8. Quellenhinweis

### Geprüfte Seiten

| URL | Rolle |
|---|---|
| https://neher-schweiz.ch/ | Startseite, Hero, Content-Sections, Product-Teaser |
| https://neher-schweiz.ch/produkte/ | Produktübersicht |
| https://neher-schweiz.ch/produkte/fenster/ | Kategorie Fenster |
| https://neher-schweiz.ch/produkte/fenster/spannrahmen/ | Produktdetail |
| https://neher-schweiz.ch/produkte/tueren/ | Kategorie Türen |
| https://neher-schweiz.ch/produkte/lichtschacht/ | Kategorie Lichtschacht |
| https://neher-schweiz.ch/produkte/gewebe/transpatec/ | Transpatec-Detail |
| https://neher-schweiz.ch/faq/ | FAQ + Kontaktbanner |
| https://neher-schweiz.ch/kontakt/ | Formular, Info-Cards |
| https://neher-schweiz.ch/impressum/ | Legal / Basis-Layout |
| https://neher-schweiz.ch/datenschutzerklaerung/ | Legal / Shared CSS |

### Geprüfte Assets / CSS

- Shared Tokens/Komponenten: `/_astro/datenschutzerklaerung.BuIW5pwe.css` (u. a. `:root`, Header, Footer)
- Page-CSS: `index.-laJavJ9.css`, `index.L70jiZcB.css`, `index.BHIRS1Vx.css`, `index.B0HXCGft.css`, `index.CKD2WFj0.css`, `spannrahmen.B5Q6VMjq.css`, `transpatec.Bm_E0eN8.css`, `kontakt.INxu-53q.css`, `datenschutzerklaerung.BOhMMqAC.css`
- Inline `<style>`-Blöcke der Startseite (Hero, Content-Section)
- Fonts: `fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;600;700;900`
- Icons/Bilder: `/img/icons/*.svg|png`, `/img/*.webp`, `/favicon.svg`, OG-Image
- Logo: Inline-SVG im Header (Referenz `/img/logo.svg` zum Zeitpunkt der Prüfung nicht erreichbar)

### Methode

HTML und CSS der Live-Site per HTTP abgerufen und Tokens/Selektoren ausgewertet. Keine Browser-DevTools-Computed-Pixelmessung am gerenderten Viewport; px-Angaben bei rem basieren auf Standard-Root 16px. Keine Repository-/WordPress-Dateien verändert.
