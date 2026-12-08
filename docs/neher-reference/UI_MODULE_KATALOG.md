# SCHRITT 3: UI-MODULE-KATALOG

## Übersicht aller wiederkehrenden UI-Module

Dieser Katalog dokumentiert die semantische HTML-Struktur, CSS-Klassen und JavaScript-Anforderungen für jedes wiederverwendbare UI-Modul.

---

## 1. Navigation & Header

### 1.1 Hauptnavigation (Desktop)

**HTML-Struktur:**

```html
<header class="site-header" role="banner">
  <div class="container">
    <a href="/" class="logo" aria-label="Neher Insektenschutz Homepage">
      <img src="/logo.svg" alt="Neher" width="120" height="40" />
    </a>

    <nav class="main-nav" role="navigation" aria-label="Hauptnavigation">
      <ul class="nav-list">
        <li class="nav-item has-dropdown">
          <button class="nav-link" aria-expanded="false" aria-haspopup="true">
            Produkte
            <svg class="nav-icon" aria-hidden="true"><!-- chevron down --></svg>
          </button>
          <ul class="dropdown-menu" role="menu">
            <li role="none">
              <a
                href="/fliegengitter-fenster/"
                class="dropdown-item"
                role="menuitem"
              >
                Fenster
              </a>
            </li>
            <!-- weitere Items -->
          </ul>
        </li>
        <!-- weitere Nav-Items -->
      </ul>
    </nav>

    <button
      class="mobile-menu-toggle"
      aria-label="Menü öffnen"
      aria-expanded="false"
    >
      <span class="hamburger-icon"></span>
    </button>
  </div>
</header>
```

**CSS-Klassen:**

- `.site-header` - Container, sticky optional
- `.main-nav` - Desktop-Navigation
- `.nav-list` - Flex-Container
- `.nav-item` - Einzelnes Nav-Element
- `.has-dropdown` - Kennzeichnung für Dropdown
- `.dropdown-menu` - Submenu (absolute positioned)
- `.dropdown-item` - Links im Submenu

**JavaScript:**

- Dropdown-Toggle bei Hover/Click
- Mobile-Menu-Toggle
- ESC-Key zum Schließen
- Keyboard-Navigation (Tab, Arrow Keys)
- Focus-Trapping im Mobile-Menu

**Accessibility:**

- `aria-expanded` für Dropdown-State
- `aria-haspopup="true"` für Dropdown-Trigger
- `role="menu"` und `role="menuitem"` für Submenus
- Keyboard-Navigation (Enter, Space, ESC, Arrow Keys)

---

### 1.2 Mobile Navigation

**HTML-Struktur:**

```html
<div class="mobile-menu" aria-hidden="true" role="dialog" aria-modal="true">
  <div class="mobile-menu-backdrop" aria-hidden="true"></div>
  <div class="mobile-menu-panel">
    <button class="mobile-menu-close" aria-label="Menü schließen">
      <svg aria-hidden="true"><!-- X icon --></svg>
    </button>

    <nav class="mobile-nav" role="navigation">
      <ul class="mobile-nav-list">
        <!-- Nav-Items mit Accordion-Pattern für Submenus -->
      </ul>
    </nav>
  </div>
</div>
```

**JavaScript:**

- Scroll-Lock bei offenem Menu
- ESC-Key zum Schließen
- Focus-Management (Auto-Focus auf erstes Element)
- Backdrop-Click zum Schließen

---

## 2. Hero-Module

### 2.1 Hero Full-Width

**HTML-Struktur:**

```html
<section class="hero hero--full" role="banner">
  <picture class="hero__bg">
    <source media="(min-width: 768px)" srcset="/hero-desktop.webp" />
    <img
      src="/hero-mobile.webp"
      alt=""
      loading="eager"
      width="1920"
      height="1080"
    />
  </picture>

  <div class="hero__content">
    <div class="container">
      <h1 class="hero__title">EINFACH BESSER LEBEN.</h1>
      <p class="hero__subtitle">Mit der Nr. 1 im Insektenschutz.</p>
      <a href="/kontakt/" class="btn btn--primary">Jetzt kontaktieren</a>
    </div>
  </div>
</section>
```

**CSS-Klassen:**

- `.hero` - Basis Hero-Container
- `.hero--full` - Full-Width-Variante
- `.hero__bg` - Hintergrundbild (object-fit: cover)
- `.hero__content` - Overlay mit Text
- `.hero__title` - H1 mit großer Schrift
- `.hero__subtitle` - Subheadline

**Performance:**

- `loading="eager"` für Above-the-Fold-Bilder
- Responsive Images mit `<picture>` und `srcset`
- WebP-Format mit Fallback

---

### 2.2 Hero Split (Bild + Text)

**HTML-Struktur:**

```html
<section class="hero hero--split">
  <div class="container">
    <div class="hero__grid">
      <div class="hero__text">
        <h1 class="hero__title">Titel</h1>
        <p class="hero__description">Text</p>
        <a href="#" class="btn btn--primary">CTA</a>
      </div>
      <div class="hero__image">
        <img
          src="/image.webp"
          alt="Beschreibung"
          loading="eager"
          width="800"
          height="600"
        />
      </div>
    </div>
  </div>
</section>
```

**CSS-Grid:**

```css
.hero__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--grid-gap-lg);
}

@media (min-width: 768px) {
  .hero__grid {
    grid-template-columns: 1fr 1fr;
    align-items: center;
  }
}
```

---

## 3. Content-Module

### 3.1 Produktteaser-Grid (4 Karten)

**HTML-Struktur:**

```html
<section class="product-teaser" aria-labelledby="teaser-heading">
  <div class="container">
    <h2 id="teaser-heading" class="section-title">EINFACH BESSER LEBEN.</h2>

    <div class="product-grid">
      <article class="product-card">
        <a href="/fliegengitter-fenster/" class="product-card__link">
          <div class="product-card__icon">
            <img
              src="/icons/fenster.svg"
              alt=""
              width="96"
              height="96"
              aria-hidden="true"
            />
          </div>
          <h3 class="product-card__title">Insektenschutz für Fenster.</h3>
          <p class="product-card__description">
            Jede Einbausituation ist anders...
          </p>
          <span class="product-card__cta">Zu den Lösungen für Fenster</span>
        </a>
      </article>
      <!-- 3 weitere Cards -->
    </div>
  </div>
</section>
```

**CSS-Grid:**

```css
.product-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--grid-gap-lg);
}

@media (min-width: 640px) {
  .product-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .product-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}
```

**Hover-Effekt:**

```css
.product-card {
  transition: var(--transition-base);
  box-shadow: var(--shadow-md);
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}
```

---

### 3.2 Icon-Feature-Grid (4-6 Icons)

**HTML-Struktur:**

```html
<section class="feature-section" aria-labelledby="feature-heading">
  <div class="container">
    <h2 id="feature-heading" class="section-title">Warum Neher?</h2>

    <div class="feature-grid">
      <div class="feature-item">
        <div class="feature-item__icon">
          <svg aria-hidden="true"><!-- Icon --></svg>
        </div>
        <h3 class="feature-item__title">Maßgeschneiderte Lösungen</h3>
        <p class="feature-item__description">Text...</p>
      </div>
      <!-- 3-5 weitere Items -->
    </div>
  </div>
</section>
```

**CSS-Grid (Flexibel für 4, 5 oder 6 Items):**

```css
.feature-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--grid-gap-lg);
}

@media (min-width: 640px) {
  .feature-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .feature-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

---

### 3.3 Nummerierte Grid-Argumente (1-10)

**HTML-Struktur:**

```html
<section class="numbered-grid" aria-labelledby="numbered-heading">
  <div class="container">
    <h2 id="numbered-heading" class="section-title">10 Gründe für Neher</h2>

    <div class="numbered-grid__items">
      <div class="numbered-item">
        <span class="numbered-item__number" aria-hidden="true">1</span>
        <h3 class="numbered-item__title">Mehr Wohnqualität</h3>
        <p class="numbered-item__description">Text...</p>
      </div>
      <!-- 9 weitere Items -->
    </div>
  </div>
</section>
```

**CSS:**

```css
.numbered-item__number {
  display: block;
  font-size: var(--font-size-4xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
  line-height: 1;
}
```

---

### 3.4 Feature-2-Spalten (Bild + Text)

**HTML-Struktur:**

```html
<section class="feature-split">
  <div class="container">
    <div class="feature-split__grid">
      <div class="feature-split__image">
        <img
          src="/image.webp"
          alt="Beschreibung"
          loading="lazy"
          width="800"
          height="600"
        />
      </div>
      <div class="feature-split__content">
        <h3 class="feature-split__title">Montage</h3>
        <h4 class="feature-split__subtitle">von Fliegengitter für Fenster.</h4>
        <h5 class="feature-split__sub">Einfacher Ein- und Ausbau.</h5>
        <p class="feature-split__description">Text...</p>
      </div>
    </div>
  </div>
</section>
```

**CSS-Grid:**

```css
.feature-split__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--grid-gap-lg);
  align-items: center;
}

@media (min-width: 768px) {
  .feature-split__grid {
    grid-template-columns: 1fr 1fr;
  }

  /* Alternierende Reihenfolge */
  .feature-split:nth-child(even) .feature-split__image {
    order: 2;
  }
}
```

---

## 4. Spezial-Module

### 4.1 Transpatec-Feature-Block

**HTML-Struktur:**

```html
<section class="transpatec-feature" aria-labelledby="transpatec-heading">
  <div class="container">
    <div class="transpatec-feature__grid">
      <div class="transpatec-feature__content">
        <h2 id="transpatec-heading" class="transpatec-feature__title">
          Transpatec.
        </h2>
        <p class="transpatec-feature__subtitle">
          Der fast unsichtbare Insektenschutz.
        </p>

        <ul class="transpatec-feature__list">
          <li>Brillante Durchsicht</li>
          <li>140 % mehr Luftdurchlass</li>
          <li>Witterungsbeständig, langlebig und reißfest</li>
          <li>Umweltfreundlich und sauber</li>
        </ul>

        <a href="/transpatec/" class="btn btn--primary"
          >Jetzt Transpatec kennenlernen</a
        >
      </div>

      <div class="transpatec-feature__image">
        <img
          src="/transpatec.webp"
          alt="Transpatec Gewebe Nahaufnahme"
          loading="lazy"
          width="800"
          height="800"
        />
      </div>
    </div>
  </div>
</section>
```

**Styling:**

- Grüner Akzent für Listenpunkte (::before mit color: var(--color-primary))
- Große Bilddarstellung mit Shadow

---

### 4.2 FAQ-Accordion

**HTML-Struktur:**

```html
<section class="faq-section" aria-labelledby="faq-heading">
  <div class="container">
    <h2 id="faq-heading" class="section-title">Häufig gestellte Fragen:</h2>

    <div class="faq-accordion">
      <div class="faq-item">
        <h3 class="faq-question">
          <button
            class="faq-toggle"
            aria-expanded="false"
            aria-controls="faq-answer-1"
          >
            <span class="faq-toggle__text"
              >Wie funktioniert ein Fliegengitter?</span
            >
            <svg class="faq-toggle__icon" aria-hidden="true">
              <!-- + oder - -->
            </svg>
          </button>
        </h3>
        <div id="faq-answer-1" class="faq-answer" aria-hidden="true">
          <div class="faq-answer__content">
            <p>Antworttext...</p>
          </div>
        </div>
      </div>
      <!-- weitere FAQ-Items -->
    </div>
  </div>
</section>
```

**JavaScript:**

- Toggle bei Click
- Icon-Rotation (+ → -)
- Smooth-Expand-Animation (max-height oder CSS transition)
- Nur 1 FAQ gleichzeitig offen (optional)

**Accessibility:**

- `aria-expanded` für Toggle-State
- `aria-controls` verknüpft Button mit Antwort
- `aria-hidden` für geschlossene Antworten
- Keyboard-Navigation (Enter, Space)

**CSS-Animation:**

```css
.faq-answer {
  max-height: 0;
  overflow: hidden;
  transition: max-height var(--transition-slow);
}

.faq-answer[aria-hidden="false"] {
  max-height: 500px; /* ausreichend groß */
}
```

---

### 4.3 Cross-Sell-Icons (4x)

**HTML-Struktur:**

```html
<section class="cross-sell" aria-label="Weitere Produktkategorien">
  <div class="container">
    <div class="cross-sell-grid">
      <a href="/fliegengitter-fenster/" class="cross-sell-item">
        <img
          src="/icons/fenster.svg"
          alt=""
          width="64"
          height="64"
          aria-hidden="true"
        />
        <span class="cross-sell-item__label">Insektenschutz für Fenster.</span>
      </a>
      <!-- 3 weitere Icons -->
    </div>
  </div>
</section>
```

**CSS-Grid:**

```css
.cross-sell-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--grid-gap-md);
}

@media (min-width: 768px) {
  .cross-sell-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}
```

---

### 4.4 Awards-Grid

**HTML-Struktur:**

```html
<section class="awards-section" aria-labelledby="awards-heading">
  <div class="container">
    <h2 id="awards-heading" class="section-title">Auszeichnungen</h2>

    <div class="awards-grid">
      <figure class="award-item">
        <img
          src="/img/awards/plus-x-award-2025.svg"
          alt="Plus X Award - Bestes Produkt 2020"
          width="200"
          height="150"
          loading="lazy"
        />
        <figcaption class="sr-only">
          Plus X Award - Bestes Produkt 2020
        </figcaption>
      </figure>
      <!-- 3 weitere Awards -->
    </div>
  </div>
</section>
```

---

## 5. Buttons

### 5.1 Primary Button

**HTML:**

```html
<a href="/kontakt/" class="btn btn--primary">Jetzt kontaktieren</a>
```

**CSS:**

```css
.btn {
  display: inline-block;
  padding: var(--spacing-3) var(--spacing-6);
  font-weight: var(--font-weight-semibold);
  text-align: center;
  text-decoration: none;
  border-radius: var(--radius-md);
  transition: var(--transition-base);
  cursor: pointer;
  border: 2px solid transparent;
}

.btn--primary {
  background-color: var(--color-primary);
  color: var(--color-white);
}

.btn--primary:hover {
  background-color: var(--color-primary-dark);
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}
```

---

### 5.2 Secondary Button (Outline)

**HTML:**

```html
<a href="#" class="btn btn--secondary">Mehr erfahren</a>
```

**CSS:**

```css
.btn--secondary {
  background-color: transparent;
  color: var(--color-primary);
  border-color: var(--color-primary);
}

.btn--secondary:hover {
  background-color: var(--color-primary);
  color: var(--color-white);
}
```

---

## 6. Footer

### 6.1 Footer 4-Spalten

**HTML-Struktur:**

```html
<footer class="site-footer" role="contentinfo">
  <div class="container">
    <div class="footer-grid">
      <!-- Spalte 1: Schnellzugriff -->
      <div class="footer-column">
        <h3 class="footer-column__title">Schnellzugriff</h3>
        <ul class="footer-nav">
          <li><a href="/ueber-neher/">Neher Werte</a></li>
          <li><a href="/service/downloads/">Downloads</a></li>
          <li><a href="/karriere-bei-neher/">Karriere</a></li>
          <li><a href="/kontakt/">Kontakt</a></li>
        </ul>
      </div>

      <!-- Spalte 2: Produktseiten -->
      <div class="footer-column">
        <h3 class="footer-column__title">Produktseiten</h3>
        <ul class="footer-nav">
          <li>
            <a href="/fliegengitter-fenster/">Insektenschutz für Fenster</a>
          </li>
          <!-- weitere Links -->
        </ul>
      </div>

      <!-- Spalte 3: Awards -->
      <div class="footer-column">
        <h3 class="footer-column__title">Awards</h3>
        <div class="footer-awards">
          <!-- Award-Bilder -->
        </div>
        <a href="/ueber-neher/" class="footer-link">Mehr zur Neher Qualität</a>
      </div>

      <!-- Spalte 4: LIV-Shop -->
      <div class="footer-column">
        <h3 class="footer-column__title">Weitere Produkte für Ihr Zuhause</h3>
        <p>Vom Insektenfänger bis zu Duftkerze...</p>
        <a href="https://livbyneher.de/shop/" class="btn btn--secondary"
          >Zum LIV-Onlineshop</a
        >
      </div>
    </div>
  </div>

  <!-- Footer Bottom -->
  <div class="footer-bottom">
    <div class="container">
      <p class="footer-copyright">© Neher Systeme GmbH & Co. KG</p>
      <ul class="footer-legal">
        <li><a href="/impressum/">Impressum</a></li>
        <li><a href="/datenschutzerklaerung/">Datenschutz</a></li>
        <li><a href="/barrierefreiheit/">Barrierefreiheit</a></li>
      </ul>
    </div>
  </div>
</footer>
```

**CSS-Grid:**

```css
.footer-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--grid-gap-xl);
}

@media (min-width: 640px) {
  .footer-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .footer-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}
```

---

## 7. Formulare

### 7.1 Kontaktformular

**HTML-Struktur:**

```html
<form class="contact-form" action="/api/contact" method="post">
  <div class="form-group">
    <label for="name" class="form-label"
      >Name <span class="required">*</span></label
    >
    <input
      type="text"
      id="name"
      name="name"
      class="form-input"
      required
      aria-required="true"
    />
  </div>

  <div class="form-group">
    <label for="email" class="form-label"
      >E-Mail <span class="required">*</span></label
    >
    <input
      type="email"
      id="email"
      name="email"
      class="form-input"
      required
      aria-required="true"
      aria-describedby="email-help"
    />
    <span id="email-help" class="form-help"
      >Wir antworten innerhalb von 24 Stunden</span
    >
  </div>

  <div class="form-group">
    <label for="message" class="form-label"
      >Nachricht <span class="required">*</span></label
    >
    <textarea
      id="message"
      name="message"
      class="form-textarea"
      rows="5"
      required
      aria-required="true"
    ></textarea>
  </div>

  <button type="submit" class="btn btn--primary">Absenden</button>
</form>
```

**CSS:**

```css
.form-input,
.form-textarea {
  width: 100%;
  padding: var(--input-padding-y) var(--input-padding-x);
  border: 2px solid var(--input-border-color);
  border-radius: var(--input-border-radius);
  font-size: var(--font-size-base);
  transition: var(--transition-base);
}

.form-input:focus,
.form-textarea:focus {
  outline: none;
  border-color: var(--input-focus-border-color);
  box-shadow: 0 0 0 3px rgba(120, 190, 32, 0.1);
}

.form-input:invalid:focus,
.form-textarea:invalid:focus {
  border-color: var(--color-error);
}
```

**Accessibility:**

- Labels mit `for` attribut
- `aria-required="true"` für Pflichtfelder
- `aria-describedby` für Hilfstexte
- `aria-invalid="true"` bei Fehler
- Focus-Styles deutlich sichtbar

---

## 8. Performance-Optimierungen

### 8.1 Lazy Loading für Bilder

```html
<img
  src="/image.webp"
  alt="Beschreibung"
  loading="lazy"
  width="800"
  height="600"
  decoding="async"
/>
```

**Above-the-Fold:**

```html
<img
  src="/hero.webp"
  alt=""
  loading="eager"
  fetchpriority="high"
  width="1920"
  height="1080"
/>
```

---

### 8.2 Responsive Images

```html
<picture>
  <source
    media="(min-width: 1024px)"
    srcset="/image-large.webp 1x, /image-large-2x.webp 2x"
    type="image/webp"
  />
  <source
    media="(min-width: 768px)"
    srcset="/image-medium.webp 1x, /image-medium-2x.webp 2x"
    type="image/webp"
  />
  <img
    src="/image-small.webp"
    alt="Beschreibung"
    loading="lazy"
    width="800"
    height="600"
  />
</picture>
```

---

## 9. JavaScript-Anforderungen (Minimal)

### Erforderliche Funktionalitäten:

1. **Mobile Menu Toggle**
   - Öffnen/Schließen
   - Scroll-Lock
   - ESC-Key
   - Focus-Trapping

2. **Dropdown-Navigation**
   - Hover/Click-Toggle
   - Keyboard-Navigation
   - Focus-Management

3. **FAQ-Accordion**
   - Toggle bei Click
   - Icon-Animation
   - Smooth-Expand

4. **Lazy Loading (Optional - Native bevorzugt)**
   - Falls Browser `loading="lazy"` nicht unterstützt

**Progressive Enhancement:**

- Alle Funktionen funktionieren ohne JavaScript (Formulare, Links, Navigation)
- JavaScript nur für UX-Verbesserungen
- Keine Frameworks erforderlich (Vanilla JS)

---

## Nächste Schritte

**SCHRITT 4: TypeScript Projektarchitektur**

- `/src/lib/types.ts` für Interfaces
- `/src/data/navigation.ts` mit TypeScript
- Strenger TypeScript-Modus
- Projektstruktur-Dokumentation
