# DESIGN.md — Rutschmann AG (aktuelle Website)

Stand: 8. Dezember 2026. Quelle: `Rutschmann_Startseite_aktuell.zip`, gespeicherte Startseite mit Original-HTML und CSS. Dokumentiert den Ist-Zustand, nicht einen Redesign-Vorschlag.

## 1. Designrichtung und Technologie

Schweizer Familienunternehmen für Insektenschutz und Lichtschachtabdeckungen. Sachliche, produktorientierte Gestaltung mit roten Akzenten, neutralen Flächen, grossen Produktfotos, eckigen Komponenten und direkter Angebotskommunikation.

- WordPress, The7 14.5.2, The7 Core 2.7.13, The7 Child Theme (HTML body classes und `style(4).css`).
- WPBakery 9.2 (`js-comp-ver-9.2`), 12-Spalten-Layout.
- Slider Revolution 7 (SR7-Markup und Stylesheets), Max Mega Menu, Contact Form 7, DataTables; weitere Plugins im Export vorhanden.
- Export wurde im eingeloggten Zustand erstellt. Admin-Bar, Editor-CSS und Drittanbieter-Widgets sind keine Corporate-Design-Vorgaben.

## 2. Farben

### Globale Theme-Farben (Originalwerte aus `css-vars.css`, `:root`)

| Rolle | HEX | RGB | CSS-Variable |
|---|---|---|---|
| Primär / Akzent / Links | #EE2329 | 238, 35, 41 | `--the7-accent-color`, `--the7-accent-bg-color`, `--the7-links-color` |
| Body / Überschriften | #444444 | 68, 68, 68 | `--the7-base-color`, `--the7-title-color` |
| Navigation | #333333 | 51, 51, 51 | `--the7-menu-color` |
| Header / Sticky | #FAFAFA | 250, 250, 250 | `--the7-header-bg-color`, `--the7-float-menu-bg` |
| Seitenhintergrund | #FFFFFF | 255, 255, 255 | `--the7-body-bg-color`, `--the7-page-bg-color` |
| Standardbutton | #444444 | 68, 68, 68 | `--the7-btn-bg-color`, `--the7-btn-border-color` |
| Footer | #444444 | 68, 68, 68 | `--the7-footer-bg-color` |
| Footer-Text | #CCCCCC | 204, 204, 204 | `--the7-widget-footer-color` |
| Bottom bar | #222222 | 34, 34, 34 | `--the7-bottom-bg-color` |
| Input Border | #CCCCCC | 204, 204, 204 | `--the7-input-border-color` |

**Wichtig:** Das aktuelle globale Website-Rot ist `#EE2329`, nicht `#E30613`. Letzteres ist hier nicht als globaler Akzent nachgewiesen. Ein zukünftiges Redesign kann davon bewusst abweichen.

### Komponentenfarben

| Farbe | Verwendung | Quelle |
|---|---|---|
| #F50010 | Hover innerhalb `.nolink p > a` | `the7-custom-inline-css` |
| #0066B2 | Reparatur-/Schadenformular, Upload-Button | `custom.css` |
| #F1F1F1 | Mega-Menü-Hintergrund | `style(2).css` |
| #DDDDDD | Mega-Menü-Unterpunkte Hover | `style(2).css` |
| #FFF6AA | Winteraktion (Row mit Klasse `hidden`) | `.vc_custom_1697118146963` |
| #F9CFC5 | Lokale WPBakery-Akzentfläche | `.vc_custom_1611657795298` |
| #383F4B | Produktgalerie | `.vc_custom_1675777466448` |
| #6E6E6E | Architektur-Element `.heightArchitectCustom` | `style(4).css` |
| rgba(68,68,68,.75) | Architektur-Titeloverlay | `style(4).css` |
| rgba(238,35,41,.85) | Projekt-Rollover-Token | `css-vars.css` |

Nicht jede Theme-Farbvariable ist aktiv sichtbar; generische Theme-Defaults (z. B. Breadcrumb-Farbe) sind nicht automatisch Markenfarben.

## 3. Typografie

Originale Theme-Stacks: `"Open Sans", Helvetica, Arial, Verdana, sans-serif`; für H5/H6 und weitere UI-Elemente `"Roboto", Helvetica, Arial, Verdana, sans-serif`. Beide Familien sind im Font-CSS `css` enthalten.

| Rolle | Familie | Grösse | Gewicht | Zeilenhöhe |
|---|---|---:|---:|---|
| Body | Open Sans | 15px | nicht im Basistoken definiert | 1.5em (22.5px) |
| H1 | Open Sans | 28px | 700 | 1.2em |
| H2 | Open Sans | 38px | normal | 1.4em |
| H3 | Open Sans | 22px | 400 | 1.4em |
| H4 | Open Sans | 18px | 700 | 1.4em |
| H5 | Roboto | 13px | 700 | 26px |
| H6 | Roboto | 14px | 700 | 24px |
| Widget-Titel | Open Sans | 22px | 600 | 1.8em |
| Widget-Text | Open Sans | 14px | normal | 1.8em |
| Theme-Menü (Token) | Open Sans | 18px | 900 | nicht festgelegt |
| Aktives Mega-Menü (CSS-Regel) | inherit | 18px | bold | 110px, sticky 74px |

Quelle: `css-vars.css`, `style(2).css`, `style(4).css`. Überschriften ohne erzwungene Grossschreibung. Child Theme: H2–H4 jeweils 16px Margin oben/unten; Absätze 16px Margin unten. Bei max. 1024px: `.wpb_wrapper h3` 1.2em.

### Lokale Überschriften / Slider

- Angebots- und Winteraktions-H2: Open Sans 28px, 400, linksbündig (Inline-Style).
- Haupt-H1 Unternehmensvorstellung: 28px, linksbündig; Margin oben 0, unten 16px.
- «Wir freuen uns auf Sie.»: Dancing Script 700, #EE2329 (lokaler Inline-Style; keine globale Überschriftenschrift).
- Hero-Titel: Open Sans 40px / 45px, 700, schwarz, Padding 29px.
- Hero-Begleittext: Open Sans 28px / 32px, 400, schwarz, Padding 20px.
- Hero-Werte sind gespeicherte SR7-Layer-Eigenschaften eines Desktop-Zustands, keine universellen responsiven Werte.

## 4. Layout, Grid und Spacing

| Eigenschaft | Originalwert | Quelle |
|---|---|---|
| Content width | 1160px | `--the7-content-width` |
| Box width (Theme-Option) | 1280px | `--the7-box-width` |
| Page margin Y | 80px | `--the7-page-top-margin`, `--the7-page-bottom-margin` |
| Page margin X | 0px | `--the7-page-left-margin`, `--the7-page-right-margin` |
| Mobile page margin X | 20px | `--the7-mobile-page-left-margin`, `--the7-mobile-page-right-margin` |
| Mobile page margin Y | 80px | `--the7-mobile-page-top-margin`, `--the7-mobile-page-bottom-margin` |
| General radius | 0px | `--the7-general-border-radius` |
| Grid | 12 Spalten | WPBakery `vc_col-*` |

Die gespeicherten Full-width-Rows weisen 2012px Breite und 411px seitliches Padding auf. Das ist eine momentane Browserberechnung, kein fixes Design-Token. Full-width-Bänder und begrenzte innere Inhalte unterscheiden.

### Breakpoints

- The7 first switch: 992px; second switch: 778px.
- Header padding switch: 1024px; Title responsiveness: 767px.
- Max Mega Menu CSS: Desktop ab 769px, mobil bis 768px (separat vom Theme-Header).
- WPBakery: relevante Grenzen u. a. 768, 1024, 1200px.
- Child Theme: max. 1024px (mobile Headerfläche, H3, Row-Padding); 1000–1280px (Produkttext-Mindesthöhe); 768–991px (Produktbutton-Abstand); max. 430px (mobile Wrapper-Abstände).
- Footer-Spaltenwechsel 992px, Footer-Switch 768px.

## 5. Header und Navigation

- Header links Logo, rechts horizontale Navigation; Sticky Header aktiv (`phantom-sticky`, `fixed-masthead`).
- Header 110px, Sticky 74px, beide mobile Theme-Header-Stufen 60px (`css-vars.css`).
- Logo CSS-Breite 274px, Mindesthöhe 48px (`style(4).css`, auch mobile Branding-Selektoren).
- Mega-Menü Hauptlinks: 18px bold, #333, Padding 0 10px, transparent, Radius 0; Hover/aktiv unterstrichen, #333. Sticky Linkhöhe 74px per Child Theme.
- Mega-Menü: volle Breite, #F1F1F1, Radius 0; zweite Ebene 16px bold uppercase #555; dritte Ebene 14px normal #666; Hover #DDD. Flyout 250px.
- Mobile Mega-Menü-Link 14px, 40px Höhe. Theme-Overlay-Breite 330px als separat konfigurierter Token.
- First switch Header-Padding links/rechts 50px; second switch 15px.

## 6. Buttons und Links

Globale The7-Button-Tokens (`css-vars.css`): Hintergrund und Rahmen #444444; Text weiss. Hover: weisser Hintergrund, Text #444444, Rahmen #444444.

| Eigenschaft | Small | Medium | Large |
|---|---|---|---|
| Font | Open Sans | Open Sans | Open Sans |
| Font size | 19px | 19px | 19px |
| Line-height | 21px | 21px | 21px |
| Padding | 12px 22px | 12px 22px | 12px 22px |
| Border | 4px solid | 4px solid | 4px solid |
| Radius | 5px | 0px | 5px |
| Gewicht (Token) | 700 | nicht definiert | normal |

Kein sichtbarer Standard-Button-Schatten (transparente Shadow-Color). Lokale WPBakery-Shortcodes können eigene Farben/Grössen setzen; die Tabelle ist kein Nachweis für jeden einzelnen Button.

- Produkt-CTA: `.dt-btn-m.full-width-btn`, teilweise `.product-btn`, links ausgerichtet; Angebot-CTA ebenfalls full width.
- Hero-CTA in gespeicherten weiteren Slides: weiss, schwarzer Text, Open Sans 15px/17px, 600, Padding 12px 35px, Radius 0, Border 0.
- H3/H4-Links: #444, Unterstreichung rot; Hover #EE2329 mit grauer Unterstreichung, Transition .3s.
- `.nolink p > a`: #444, ohne Unterstreichung; Hover #F50010, unterstrichen.

## 7. Startseiten-Komponenten

| Bereich | Tatsächliche Regeln / Struktur |
|---|---|
| Hero | Slider Revolution, gespeicherte Modulhöhe 800px; grosse Bildfläche, schwarze Texte, teilweise weisses Overlay mit Alpha .65 |
| Hagelschaden-Hinweis | Margin Y 45px; lokale H4-Grösse 20px |
| Angebotsbereich | #FAFAFA, Padding Y 50px, Margin unten 30px; 9/3- und 6/3/3-Spalten |
| Winteraktion | #FFF6AA; Row im Export mit Klasse `hidden`; tatsächliche Sichtbarkeit nicht geprüft |
| Unternehmensvorstellung | #FFFFFF, Margin oben 30px, 6/6 Bild/Text |
| Servicevorteile | Zwei Hauptspalten; Icon-/Text-Unterteilung 3/9, Service-Icon-Spalte zusätzlich 5.5rem CSS-Breite |
| Produkte | #FAFAFA, Margin Y 80px, inneres Padding Y 50px |
| Produktreihen | 9 Produktteaser, drei Reihen; Abstände zwischen späteren Reihen 50px; erste Reihe Margin oben -35px |
| Blog | Separate Full-width-Row; H2 zentriert |
| Kundenmeinungen | #FAFAFA, Slider-Revolution-Modul im Snapshot 450px |
| Galerie | #383F4B, zentrierter Titel |
| Nachhaltigkeit | Parallax-Fotohintergrund, Padding Y 150px, 9/3 Text/CTA |

### Produktteaser

Spannrahmen, Rollo, Schiebeanlage, Plissee, Pendeltür, Drehrahmentür, Lichtschacht, Pendelfenster, Elektrorollo. Bild, verlinkter H3-Titel, H4-Nutzenzeile, beschreibender Absatz, CTA in voller Spaltenbreite. Keine frei erfundenen Card-Schatten oder Radien ergänzen.

- Desktop `vc_col-md-4` / `vc_col-lg-4`, erste Reihe auch `vc_col-sm-4`; weitere Reihen `vc_col-sm-6`. Verhalten ist nicht für alle Reihen identisch.
- `.home_height` / `.window_insekt`: min-height 32rem, bei 1000–1280px 39rem.
- `.product-btn`: Margin unten 50px bei 768–991px.
- Bei max. 430px: `.wpb_wrapper` Padding unten 25px; `.withspace` 50px, `.nospace` 0px (jeweils important).

## 8. Formulare, Footer und Motion

- Input-Tokens: #FAFAFA, #CCCCCC Border, #444444 Text, Höhe 34px, Radius 2px.
- Schaden-/Reparaturformular-CSS: Info-Rahmen 3px #0066B2 bzw. #EE2329; Upload-CTA #0066B2, weisser Text, 18px, Padding 10px 25px, Border 4px. Form-Detailseite nicht im Export enthalten; Regeln allein sind kein visueller Nachweis.
- Footer #444444, Text #CCCCCC, Titel weiss, Padding Y 80px / X 15px; Bottom Bar #222222, Height-Token 80px, Padding Y 30px.
- Footer-Links mit dezenter weisser Unterstreichung, Hover rote Unterstreichung; Bottom-Bar-Links weiss, Hover #EE2329.
- Globale Link-Transition .3s im Child Theme. Slider/Parallax separat gesteuert; genaue Timings nicht vollständig ausgewertet.

## 9. Regeln für einen originalgetreuen Nachbau

- Aktuelles Website-Rot #EE2329, Open Sans als Hauptschrift und 1160px Contentbreite übernehmen, sofern der Auftrag den Ist-Zustand reproduzieren soll.
- Header- und Button-Regeln des aktiven Plugins von generischen The7-Tokens unterscheiden.
- Full-width-Flächen mit begrenztem Inhalt, produktnahe Fotografie und überwiegend eckige UI verwenden.
- Lokale Überschriften und CTA-Varianten nicht als globale Regeln verallgemeinern.
- Keine KELLER- oder NEHER-Farbwerte als Rutschmann-Originalwerte ausgeben.
- Admin-Bar und eingeloggte Editor-Oberflächen nicht nachbauen.

## 10. Quellen und Verifizierungsgrenzen

Analysierte Originaldateien: `Rutschmann_Startseite_aktuell.html` (HTML, Body-Klassen, Inline-Styles, WPBakery-Struktur und SR7-Layer), `css-vars.css` (globale Theme-Tokens), `style(4).css` (Child Theme), `style(2).css` (Mega Menu), `custom.css` (Formularanpassungen), `custom(1).css` (generierte Theme-Regeln), `media.css`, `js_composer_optimized.min.css`, `css` (Font-Deklarationen).

Werte wurden aus dem lokalen ZIP extrahiert. Keine Live-Prüfung, keine Browser-Computed-Styles und keine vollständige CSS-Kaskadenauflösung. Nur die Startseite liegt vor. Andere Seitentypen, tatsächliche mobile Darstellung, Logo-Dateifarben, sämtliche komponentenspezifischen Button-Overrides und vollständige Animationseinstellungen sind nicht abschliessend verifiziert. Dokumentiert werden nachgewiesene Deklarationen bzw. gespeicherte HTML-Zustände; keine geschätzten Farb- oder Schriftwerte.
