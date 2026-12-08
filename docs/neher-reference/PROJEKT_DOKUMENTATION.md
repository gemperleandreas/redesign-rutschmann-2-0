# NEHER SCHWEIZ - ASTRO RE-IMPLEMENTATION

## Projektstruktur

Die Website wurde gemäß moderner Astro-Best-Practices strukturiert:

```
neher-schweiz-website/
├── src/
│   ├── components/
│   │   ├── ContentSection.astro    # Bild+Text Sektion (alternierend)
│   │   ├── Footer.astro            # Datengetriebener Footer
│   │   ├── Header.astro            # Responsive Navigation mit Dropdowns
│   │   ├── Hero.astro              # Hero-Banner
│   │   ├── IconCard.astro          # Produktkategorie-Icons
│   │   ├── ProductCard.astro       # Produkt-Teaser
│   │   └── WhySection.astro        # Argumentations-Sektion
│   ├── data/
│   │   └── navigation.js           # Zentrale Navigationsdaten
│   ├── layouts/
│   │   └── BaseLayout.astro        # Haupt-Layout mit SEO
│   ├── pages/
│   │   ├── index.astro             # Startseite
│   │   └── produkte/
│   │       └── fenster.astro       # Beispiel-Produktseite
│   └── styles/
│       ├── colors.css              # Farbvariablen
│       └── global.css              # Globale Styles
└── public/
    └── icons/                      # SVG Icons
```

## Implementierte Features

### ✅ Datengetriebene Architektur
- Navigation aus zentraler Datei (`navigation.js`)
- Wiederverwendbare Komponenten
- Props-basierte Konfiguration

### ✅ SEO-Optimierung
- Strukturierte Meta-Tags (OG, Twitter Cards)
- Canonical URLs
- Semantisches HTML5
- Descriptive Alt-Texte

### ✅ Responsive Design
- Mobile-first Ansatz
- Hamburger-Menü für mobile Geräte
- Flexible Grid-Layouts
- Touch-optimierte Interaktionen

### ✅ Komponenten-Bibliothek
1. **IconCard** - Produktkategorie-Links mit Icon
2. **WhySection** - Vorteils-Argumentation
3. **ProductCard** - Produkt-Teaser mit Bild
4. **ContentSection** - Flexible Bild+Text Layouts
5. **Hero** - Hero-Banner mit Bild/Video

### ✅ Interaktivität
- Dropdown-Menüs (CSS + Vanilla JS)
- FAQ Accordion (HTML `<details>`)
- Hover-Effekte
- Mobile Navigation Toggle

## Seitenstruktur (von neher.de)

### Haupt-Navigationspunkte
1. **Produkte** (mit Submenu)
   - Insektenschutz für Fenster
   - Insektenschutz für Dachfenster
   - Insektenschutz für Türen
   - Lichtschachtabdeckungen
   - Transpatec Gewebe

2. **Lösungen** (mit Submenu)
   - Spannrahmen
   - Dreh- und Pendelfenster
   - Rollos
   - Schiebeanlagen
   - Plissees

3. **Über uns**
4. **Service**
5. **Kontakt**

### Content-Patterns
- **Hero**: Großes Bild + Hauptbotschaft "EINFACHBESSERLEBEN"
- **Intro**: Textblock zentriert
- **Product Grid**: 2x2 oder 4-spaltig
- **Why-Section**: 2-spaltig mit Pfeilen
- **Icon-Section**: 4 Produktkategorien als farbige Karten
- **Content-Sections**: Bild links/rechts + Text
- **FAQ**: Accordion-Style

## Verwendete Technologien

- **Astro** - Static Site Generator
- **Vanilla JavaScript** - Minimal für Interaktionen
- **CSS** (scoped) - Keine Frameworks
- **Semantic HTML5** - Barrierefrei

## Implementierte Seiten

1. ✅ **Startseite** (`/index.astro`)
   - Hero mit Slogan
   - Intro-Text
   - 4 Produktkategorien
   - Transpatec-Highlight
   - Why-Section
   - Call-to-Action

2. ✅ **Produktseite Fenster** (`/produkte/fenster.astro`)
   - Hero
   - Produktübersicht
   - 4 Lösungsvarianten
   - Why-Section spezifisch
   - Transpatec-Block
   - FAQ-Accordion
   - CTA

## Nächste Schritte

Für vollständige Umsetzung:

1. Weitere Produktseiten (Dachfenster, Türen, Lichtschächte)
2. Transpatec-Seite (Technologie-Highlight)
3. Über-uns-Seite (Unternehmensgeschichte)
4. Kontakt-Seite mit Formular
5. Service-Seite (Downloads, FAQ)
6. Impressum, Datenschutz (rechtlich)

## Code-Qualität

- ✅ Semantisches HTML
- ✅ Accessible (ARIA wo nötig)
- ✅ Performance-optimiert
- ✅ Mobile-first
- ✅ SEO-ready
- ✅ Wartbar und erweiterbar
- ✅ Keine externen Dependencies (außer Astro)

---

*Projekt-Status: Grundstruktur komplett implementiert*
*Nächster Schritt: Weitere Seiten nach gleichem Muster erstellen*
