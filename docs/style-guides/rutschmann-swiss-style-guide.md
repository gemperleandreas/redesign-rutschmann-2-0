# Style-Guide — Rutschmann AG (`rutschmann.swiss`)

Stand der Erfassung: 8. Dezember 2026 (America/Asuncion).  
Quelle: Live-Site und ausgelieferte CSS (`/wp-content/uploads/the7-css/*`, Child Theme, Max Mega Menu, CF7). Keine WordPress-Theme-/Plugin-Dateien geändert.

Technischer Kontext: WordPress mit Theme **The7** (`dt-the7` 14.5.2) + Child Theme `dt-the7-child`, Page Builder **WPBakery** (js_composer 9.2), **Max Mega Menu**, Slider **Slider Revolution** (sr7), Formulare **Contact Form 7**. Design-Tokens liegen in `:root` als `--the7-*` (Datei `css-vars.css`).

---

## 1. Marken- / visuelle Richtung

- **Marke:** Rutschmann AG — Schweizer Familienunternehmen für Insektenschutz und Lichtschachtabdeckungen («Schweizer Nr.1 – Seit 1993», eigene Produktion).
- **Look & Feel:** Hell, sachlich, flach (Body-Klasse `btn-flat`). Weiss / helles Off-White als Flächen; **Rutschmann-Rot** als Marken- und Link-Akzent; dunkles Grau (`#444`) für Text, Default-Buttons und Footer.
- **Komposition:** Sticky-Header mit Logo + Mega-Menü; Startseite mit Revolution-Slider-Hero; darunter Produkt-/Service-Teaser (WPBakery-Grids), CTA-Streifen, Blog-Teaser, Kundenmeinungen, Nachhaltigkeits-Parallax.
- **Ton in UI:** Produkt- und Nutzenorientiert, klare Schweizer Fachsprache, direkte CTAs («Blitzofferte», «Kontakt», «Schadenformular»). Hover oft Unterstreichung statt spektakulärer Effekte.
- **Logo (Live):** SVG `logo-rutschmann-dark.svg` — rotes Quadrat `#e62a2d`, Wortmarke `#1d1d1b`, Grau `#c6c6c6`, Gelb-Akzent `#ffed00`. Header-Darstellung ca. **274×48 px** (Child CSS). Favicon: `/wp-content/uploads/2017/05/favicon.ico`. Theme-Color / Browser-UI: `#ee2329`.

---

## 2. Farben

### Primär (Marke / Accent / Links)

| Token / Quelle | Hex | RGB | Verwendung |
|---|---|---|---|
| `--the7-accent-color` / `--the7-accent-bg-color` / WP `--wp--preset--color--accent` | `#ee2329` | `rgb(238, 35, 41)` | Accent, Links, Microwidget-Buttons, Menu-Decor, Project-Rollover, Theme-Color |
| Logo-Rot (SVG `.cls-1`) | `#e62a2d` | `rgb(230, 42, 45)` | Logo-Quadrat (nahe am Accent, leicht abweichend) |
| Slider-/Inline-Rotvarianten | `#ff3136`, `#d33321`, `#f50010` | — | Slider-/Promo-Inlines auf der Startseite (nicht Token) |

### Sekundär / Funktionsblau (Formulare / Info)

| Quelle | Hex | Verwendung |
|---|---|---|
| Child `custom.css` (Schaden-/Upload-UI) | `#0066b2` | Info-Boxen, Upload-Button, Reparatur-Hinweisrahmen |
| WhatsApp-Plugin (nicht Marke) | `#25d366` | Floating Chat-Button |

### Neutral / Text / Flächen

| Token | Hex | Verwendung |
|---|---|---|
| `--the7-base-color` / `--the7-title-color` / `--the7-page-title-color` | `#444444` | Body-Text, Titel, Default-Button-BG/Border |
| `--the7-menu-color` / Floating-Menu | `#333333` | Nav-Text, zusätzliche Menu-Elemente |
| `--the7-secondary-text-color` | `#adafb3` | Sekundärtext, Breadcrumbs |
| Top-Bar / Icons | `#b1b4b8`, `#aeb1b5`, `#888888`, `#666666`, `#aaaaaa` | Gedämpfte UI-Texte / Icons |
| `--the7-body-bg-color` / `--the7-page-bg-color` | `#ffffff` | Seitenfläche |
| `--the7-header-bg-color` / `--the7-float-menu-bg` / `--the7-input-bg-color` | `#fafafa` | Header, Sticky-Float, Inputs, Section-BG |
| Mega-Menü Panel | `#f1f1f1` | Megamenu-Hintergrund |
| Divider | `rgba(0,0,0,0.08)` / `rgba(51,51,51,0.11)` | Trenner / Header-Decoration |
| Content-Boxes | `rgba(0,0,0,0.04)` | Leichte Content-Flächen |

### Footer / Dark

| Token | Hex | Verwendung |
|---|---|---|
| `--the7-footer-bg-color` | `#444444` | Footer-Hintergrund |
| `--the7-bottom-bg-color` | `#222222` | Bottom-Bar |
| `--the7-bottom-color` / `--the7-widget-footer-color` | `#cccccc` | Footer-Fliesstext |
| `--the7-widget-footer-header-color` | `#ffffff` | Footer-Widget-Titel |
| Footer-Outline (selten sichtbar) | `rgba(129,215,66,0.96)` | Token vorhanden (grünlich) |

### Buttons (Default The7)

| Token | Hex | Verwendung |
|---|---|---|
| `--the7-btn-bg-color` / `--the7-btn-border-color` | `#444444` | Default filled Button |
| `--the7-btn-color` | `#ffffff` | Button-Text |
| `--the7-btn-hover-bg-color` | `#ffffff` | Hover-Fläche |
| `--the7-btn-hover-color` | `#444444` | Hover-Text |
| Microwidget-Buttons 1/2 | `#ee2329` BG/Border, Text `#ffffff` | Header-CTA-Buttons |

### Status / Formular (CF7 + Child)

| Zustand | Hex | Verwendung |
|---|---|---|
| CF7 Response Info | `#00a0d2` | Default Response-Border |
| Success | `#46b450` | Form sent |
| Failed / Invalid tip | `#dc3232` | Fehler |
| Spam | `#f56e28` | Spam |
| Invalid / unaccepted | `#ffb900` | Validierung |
| Schaden-Submit (`#schaden-button`) | `#EE2329` | Primary Submit Schadenformular |
| Section-Highlights Startseite | `#fff6aa`, `#f9cfc5`, `#383f4b` | Promo-/Accent-Streifen (WPBakery custom) |

### Hover / States (erkennbar)

- **Default Button:** BG `#444` → Hover weiss, Text `#444`, Border bleibt grau; Transition `all 0.3s ease-out`.
- **Accent / Microwidget-Button:** Rot `#ee2329`, Hover bleibt rot (gleiche Tokens).
- **Links:** Default `#ee2329`; Child überschreibt `a:hover` → `#444` + Underline.
- **Heading-Links (h3/h4 a):** Underline in Rot; Hover Text Rot, Underline `#444`.
- **Nav (Mega Menu Desktop):** Text `#333`, Hover/Active: bold + Underline (kein Rot-Fill).
- **Submenu (The7-Tokens):** Hover/Active BG `rgba(238,35,41,0.07)`, Text Accent.
- **Footer-Links:** Underline `rgba(255,255,255,.2)` → Hover Underline `rgba(238,35,41,.4)`; Bottom-Bar Hover Text Accent.
- **Project Rollover:** `rgba(238,35,41,0.85)`.

---

## 3. Typografie

### Font-Familien

| Rolle | Stack / Einbindung |
|---|---|
| Primär Body / Headings H1–H4 | `"Open Sans", Helvetica, Arial, Verdana, sans-serif` (`--the7-base-font-family`, `--the7-h1`…`h4`) |
| UI / H5–H6 / Filter / Submenu / Top-Bar / Search | `"Roboto", Helvetica, Arial, Verdana, sans-serif` |
| Akzent-Skript (Startseite) | `Dancing Script` Gewicht **700** (z. B. «Wir freuen uns auf Sie.» in Accent-Rot) |
| Caps / Close-Captions | `"Arial", Helvetica, Arial, Verdana, sans-serif` |
| Google Fonts (geladen) | Open Sans **300, 400, 600, 700** (+ Theme: 900); Roboto **100, 400, 500** (+ Theme: 600, 700); Dancing Script **700** |

### Basis / Gewichte (beobachtet)

| Token / Regel | Wert |
|---|---|
| `--the7-base-font-size` | 15px |
| `--the7-base-line-height` | 1.5em |
| Body / Absätze | `margin-bottom: 16px`, `text-rendering: optimizelegibility` |
| Menu Desktop | Open Sans, **18px**, `font-weight: 900` (Token) bzw. Mega Menu **bold** |
| Button Small (Default `.dt-btn`) | Open Sans, **19px / 21px**, Weight **700** (S), Padding `12px 22px`, Border **4px** |
| Microwidget-Button | Roboto **14px / 700** |

### Hierarchie (Tokens + Responsive)

| Ebene | Desktop | ≤992px | ≤778px | Stil |
|---|---|---|---|---|
| **Page Title** | 46px / weight 600 / LH 70px | — | responsive 27px / LH 45px | Open Sans, Farbe `#444` |
| **H1** | 28px / 700 / LH 1.2 | 34px | 34px | Open Sans |
| **H2** | 38px / normal / LH 1.4 | — | 27px / LH 1.7 | Open Sans |
| **H3** | 22px / 400 / LH 1.4 | 19px | 16px | Open Sans |
| **H4** | 18px / 700 / LH 1.4 | 14px | 14px | Open Sans |
| **H5** | 13px / 700 / LH 26px | — | — | Roboto |
| **H6** | 14px / 700 / LH 24px | — | — | Roboto |
| **Big / Small Text** | 16px / LH 1.6 · 14px / LH 1.4 | — | — | — |
| **Widget Title** | 22px / 600 / LH 1.8 | — | — | Open Sans |
| **Widget Content** | 14px / LH 1.8 | — | — | Open Sans |

### Beobachtete Content-Muster

- Start-H1 oft explizit `font-size: 28px` (WPBakery Custom Heading).
- CTA-Callout-H2 ebenfalls 28px / Open Sans 400.
- Script-H2: Dancing Script 700, Farbe `#ee2329`.
- Child: `h2,h3,h4 { margin-top/bottom: 16px }`; `h4.fontSizeH4 { font-size: 0.9em }`.

---

## 4. Spacing / Grid / Layout / Breakpoints

### Layout-Breiten

| Token / Muster | Wert |
|---|---|
| `--the7-content-width` | **1160px** (Header-Bar, Top-Bar, Content-Wrap) |
| `--the7-box-width` | **1280px** |
| Side Header / Slide-out | 300px / 400px |
| Mobile Menu Width | 330px |
| Submenu Width | 250px |
| Sidebar | 350px; Distance to content 50px |
| Search Microwidget | 200×34 px |

### Abstände (Tokens)

| Bereich | Werte |
|---|---|
| Page Margins | Top/Bottom **80px**, Left/Right **0** (Desktop); Mobile L/R **20px**, T/B **80px** |
| Page Title Padding | Top/Bottom **30px** |
| Footer Padding | Top/Bottom **80px**, L/R **15px** (auch Mobile) |
| Bottom Bar | Height 80px, Padding Top/Bottom 30px |
| Header Height | **110px**; Float/Sticky **74px** |
| Menu Item Margins | 18px Top/Bottom, 14px L/R; Padding 4px |
| Widget Gap | 16px; Footer Widget Padding 25px |
| Content Lists (`#content ul`) | `1.825em 0 1.825em 2.5em` |
| Häufige Section-Paddings (VC) | 50px / 80px / 150px Y; Margins 16–45px |

### Breakpoints (aktiv genutzt)

| Token / Query | Wert | Rolle |
|---|---|---|
| `--the7-first-switch` | **992px** | Header → Mobile-Header-Umschaltung |
| `--the7-second-switch` | **778px** | Zweite Header-/Typo-Stufe |
| Mega Menu Desktop | **≥769px** | Desktop-Nav / Megamenu |
| Mega Menu Mobile | **≤768px** | Accordion-/Mobile-Nav |
| `--the7-footer-switch` | 768px | Footer stapeln |
| `--the7-footer-switch-colums` | 992px | Footer-Spalten |
| `--the7-sidebar-responsiveness` | 992px | Sidebar |
| `--the7-header-switch-paddings` | 1024px | Header-Paddings |
| `--the7-switch-content-paddings` | 1196px | Content-Paddings |
| `--the7-general-title-responsiveness` | 767px | Title |
| Child Custom | 1024 / 1000–1280 / 768–991 / 769 / 430 | Produktkarten, Forms, Home Heights |

### Radii / Shadows / Decoration

- **Radii global:** `--the7-base-border-radius` / `--the7-general-border-radius` = **0px** (flaches UI). Buttons S/L Radius 5px, M **0px**; Inputs Radius **2px**; Social Icons **100px** (rund); Filter Pills **100px**.
- **Shadows:** Button-Shadow-Tokens oft Alpha 0 (kein Schatten); optional `.btn-shadow` `0 1px 6px rgba(0,0,0,.12)` → Hover stärker. Content-Decoration `0 6px 18px rgba(0,0,0,.1)`.
- **Z:** Megamenu Sub `z-index: 999`; Sticky Header / Overlays über The7-Standard.

---

## 5. Komponenten

### Buttons

Hauptvarianten (The7 `.dt-btn` + Body `btn-flat custom-btn-color custom-btn-hover-color`):

1. **Default filled (`.dt-btn` / `.dt-btn-m` / Submit)** — BG/Border `#444444`, Text weiss; Hover BG weiss / Text `#444`. Border-Width **4px**, Padding `12px 22px`, Font Open Sans ~19px. Transition `0.3s ease-out`.
2. **Accent / Microwidget (Header)** — BG/Border `#ee2329`, Text weiss, Radius 0, Padding ~10×20, Roboto 14/700.
3. **Small / Medium / Large** — `.dt-btn-s` (Default-Regel), `.dt-btn-m` (Forms/Buttons), `.dt-btn-l` (grosse CTAs); M-Radius 0, S/L-Radius 5px.
4. **Schadenformular `#schaden-button`** — volle Breite, BG/Border `#EE2329`; Hover: weiss + Border 4px + Text Rot.
5. **Upload `#mfcf7_zl_add_file`** — BG/Border `#0066B2`, Text weiss; Hover: weiss / Text Blau.
6. **WPBakery `vc_btn3`** — zusätzlich `vc_btn3-shape-square`, `vc_btn3-style-modern` (quadratisch/flach).

Klassen-Muster auf Startseite: `default-btn-shortcode dt-btn dt-btn-m … product-btn full-width-btn`, `red_btn`, `licht_button`.

### Links

- Global: `--the7-links-color: #ee2329`.
- Child: `a { transition: 0.3s }` · `a:hover { color:#444; text-decoration: underline }`.
- `h3 a, h4 a`: Underline Accent; Hover invertiert.
- Blog «Weiterlesen» `.post-details.details-type-link`: Accent + Underline → Hover `#444`.
- Footer/Bottom-Bar: weisse Textbasis mit dezenter Underline; Hover Accent.

### Formulare

**Kontakt (`/kontakt/`)** — CF7-Felder u. a. Vorname, Name, Strasse, Nr, PLZ, Ort, E-Mail, Telefonnummer, Nachricht; Submit als The7/CF7-Button.

**The7 Input-Tokens:**

- BG `#fafafa`, Text `#444`, Border `#cccccc`, Radius 2px, Height 34px
- Border-Width 1px; Padding L/R 11px, T/B 8px

**Schadenformular (Child `custom.css`):**

- Starke Rahmen 3–4px in Rot (`#EE2329`) oder Blau (`#0066B2`)
- Adresszeile: PLZ 12% / Ort 38% / Strasse 42% / Nr 8% → mobil 100%
- Textarea Höhe ~12vh; Info-Icons Font Awesome gross (30–70px)
- Breakpoints 769px / 430px für Stacking

**CF7 Status:** Border-Farben Success/Fail/Spam/Invalid wie oben; `.wpcf7-not-valid-tip` `#dc3232`.

### Navigation

- **Header:** BG `#fafafa`, Höhe 110px, Decoration sticky (`phantom-sticky`), Float-Höhe 74px, Decoration `rgba(51,51,51,0.11)`.
- **Logo:** links, SVG dark, ~274×48 px.
- **Desktop (≥769, Header-Switch ab 992):** Max Mega Menu Primary — Items 18px bold, Höhe 110px (sticky 74px), Farbe `#333`; Hover/Current: underline + bold.
- **Megamenu Panel:** BG `#f1f1f1`, full-width, Spalten (12er-Grid, typ. 3/12); Titel uppercase 16px `#555`; Links 14px `#666`.
- **Mobile (≤768 / Header ≤992):** Toggle `#666` auf `#fafafa`; Mobile Overlay weiss; Active/Hover Accent `#ee2329`; Item-Höhe 40px, Font 14px.
- **Hauptstruktur:** Produkte (Fenster/Türen/Gewebe/Lichtschacht/Reparatur), Partner, Über uns, Jobs, Blog, Shop (extern), Kontakt.

### Cards / Teaser

- Kein einheitliches Card-Design-System; Teaser über WPBakery-Spalten + Bilder.
- Produktblöcke: feste Mindesthöhen (Child) z. B. `.home_height`/`window_insekt` `min-height: 32rem` (Tablet 39rem); Bildflächen `.insektPicture` 305px; Textblöcke `.insektsavetext` 174px.
- Fachpartner-Tags: weisse Pills, `border-radius: 5px`, `width: fit-content`.
- Architekten-Heading-Bar: `rgba(68,68,68,0.75)`, Höhe 50px, Text `#fafafa`/`#ccc`.
- Blog: Entry-Titles H3; «Weiterlesen» als Accent-Link.
- Rollover-Projekte: Accent mit 85% Alpha.

### Footer

- `#footer`: BG `#444`, Text `#ccc`, Padding 80px Y / 15px X; Widget-Titel weiss 22px/600.
- Links mit weisser Underline-Alpha; Hover Accent-Alpha.
- `#bottom-bar`: BG `#222`, Höhe ~80px; Links weiss → Hover Accent; Scroll-Top Icon rechts, Hover-Fill Accent.
- Social Icons: rund 26px Container, Icon 16px, Gap 5px.

### Page-Hero-Muster

- **Startseite:** Slider Revolution (`sr7`) full-bleed Karussell/Hero über dem Content; darunter Intro-H1 + Produktgrids.
- **Unterseiten:** The7 Page Title (oft Höhe 0 / kompakt) + Content; teils Parallax-Sections (z. B. Nachhaltigkeit, dunkler Overlay `#383f4b`).

---

## 6. Bild- / Icon-Stil und Motion

### Bilder

- Medien unter `/wp-content/uploads/…` (JPG/PNG/SVG/WebP je nach Asset).
- Stil: reale Produkte, Montage-/Wohnsituationen, Schweizer Kontext; Lazyload (W3 Total Cache).
- Logo-Varianten: `logo-rutschmann-dark.svg`, `Logo-ohne-Rand-*.png`, Badge «Seit 1995».
- Parallax-Beispiel Nachhaltigkeit: grossflächiges Foto mit dunklem Overlay.

### Icons

- Font Awesome (The7 Bundle) + Icomoon The7.
- Mega Menu Indicators / Chevrons.
- Social Icons rund im Header/Footer.
- WhatsApp Floating Button (Plugin, grün — nicht Teil der Markenpalette).
- Formular-Hinweise: `fa-info-circle` in Blau `#0066B2`.

### Motion

- Link/Button Transitions: **0.3s** (`ease-out` / Child `0.3s`).
- Mobile Menu Icon: `0.2s linear`.
- Mega Menu Effects: `fade` / `fade_up` / `slide_up` (Plugin-Datenattribute).
- Slider Revolution: eigene Fade-/Parallax-Module (`sr7-fade-in`, `sr7-prl`).
- Sticky Header: Phantom-Sticky ohne starke Decoration (`phantom-disable-decoration`).
- Hover-Lift nur optional (`.btn-shadow`); Default-Buttons ohne Schatten (Alpha 0).
- Scroll-Top SVG-Pfeil, Hover fill Accent.

---

## 7. Do / Don’t — Nutzungsregeln für den Nachbau

### Do

- **Rutschmann-Rot `#ee2329`** als Accent/Link/CTA-Signal konsequent einsetzen; Logo-Rot `#e62a2d` nur im Logo belassen.
- Open Sans für Content/Headings, Roboto für kompakte UI; Dancing Script nur sparsam als emotionale Akzentzeile.
- Flaches UI beibehalten: wenig Radius (0–5px), `btn-flat`, keine Glow-Ästhetik.
- Content-Breite ~**1160px**, Header hell `#fafafa`, Footer `#444` + Bottom `#222`.
- Default-Buttons dunkelgrau mit Invert-Hover; Marken-CTAs in Rot (Microwidget / Schaden-Submit).
- Mega-Nav Desktop mit Underline-Hover (nicht Rot-Fill auf Top-Level); Submenu darf dezentes Rot-Tint nutzen.
- Formulare hellgrau (`#fafafa`) mit `#ccc`-Border; Schaden-/Reparatur-UI darf Rot/Blau-Rahmen zur Semantik nutzen.
- Breakpoints spiegeln: Header-Switch ~992, Mega Menu 768/769, Footer 768/992.

### Don’t

- Kein zweites Marken-Primär (Lila/Indigo, Cream/Terracotta, Neher-Grün) als Ersatz für Rutschmann-Rot.
- WhatsApp-Grün `#25d366` nicht als Markenfarbe übernehmen.
- Theme-Restfarben aus Tokens (`#8224e3`, `#1e73be`, `#eeee22`, `#594492`, `#dd9933`) nicht als neue Markenpalette ausbauen — Legacy/Unused-Optik.
- Hero nicht als kleine Inset-Card bauen — Slider/Hero bleibt flächig.
- Keine starken Multi-Layer-Glows oder überladenen Pill-Cluster im Kern-UI.
- Textkontrast nicht mit hellgrau auf hellgrau schwächen; Body bleibt `#444` auf Weiss/`#fafafa`.
- Keine Secrets, Form-Endpoints, reCAPTCHA-Keys oder Tracking-IDs in den Style-Guide übernehmen.

---

## 8. Quellenhinweis

### Geprüfte Seiten

| URL | Rolle |
|---|---|
| https://rutschmann.swiss/ | Startseite, Slider-Hero, Produkt-Teaser, Blog, CTAs |
| https://rutschmann.swiss/insektenschutz/ | Produktübersicht |
| https://rutschmann.swiss/insektenschutz/insektenschutz-fuer-fenster/ | Kategorie Fenster |
| https://rutschmann.swiss/insektenschutz/insektenschutz-fuer-fenster/insektenschutz-spannrahmen-fuer-fenster/ | Produktdetail Spannrahmen |
| https://rutschmann.swiss/insektenschutz/insektenschutz-fuer-tueren/ | Kategorie Türen |
| https://rutschmann.swiss/insektenschutz/insektenschutz-gewebearten/ | Gewebearten |
| https://rutschmann.swiss/lichtschachtabdeckungen/ | Lichtschacht-Übersicht |
| https://rutschmann.swiss/kontakt/ | Kontaktformular |
| https://rutschmann.swiss/schadenformular/ | Schaden-/Reparaturformular (Child-CSS) |
| https://rutschmann.swiss/blitzofferte/uebersicht/ | Offerten-Flow |
| https://rutschmann.swiss/ueber-uns/ | Marke / Unternehmen |
| https://rutschmann.swiss/team/ | Team |
| https://rutschmann.swiss/jobs/ | Jobs |
| https://rutschmann.swiss/fachpartner/ | Partner-Tags / Übersicht |
| https://rutschmann.swiss/architekten/ | Architekten-Infos |
| https://rutschmann.swiss/nachhaltigkeit/ | Parallax / Dark Section |
| https://rutschmann.swiss/standardfarben/ | Farbwelt Produkte |
| https://rutschmann.swiss/blog/ | Blog-Listing |
| https://rutschmann.swiss/impressum/ | Legal / Basis-Layout |
| https://rutschmann.swiss/datenschutz/ | Legal / Shared CSS |

### Geprüfte Assets / CSS

- Tokens: `/wp-content/uploads/the7-css/css-vars.css`
- Theme Dynamic: `/wp-content/uploads/the7-css/custom.css`, `media.css`
- Child: `/wp-content/themes/dt-the7-child/style.css`, `css/custom.css`
- Navigation: `/wp-content/uploads/maxmegamenu/style.css`
- Forms: `/wp-content/plugins/contact-form-7/includes/css/styles.css`
- Fonts: Google Fonts Open Sans / Roboto / Dancing Script
- Logo: `/wp-content/uploads/2017/05/logo-rutschmann-dark.svg`
- Favicon: `/wp-content/uploads/2017/05/favicon.ico`

### Methode

HTML und CSS der Live-Site per HTTP abgerufen; The7-`:root`-Tokens, Child-Overrides, Mega-Menu- und CF7-Regeln sowie WPBakery-Inline-`vc_custom_*`-Styles ausgewertet. Keine Browser-DevTools-Computed-Pixelmessung am gerenderten Viewport. Keine Repository-/WordPress-Dateien verändert (nur diese Markdown-Dokumentation).
