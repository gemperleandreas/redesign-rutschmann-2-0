# SCHRITT 2: DESIGN-SYSTEM-EXTRAKTION

## Farbpalette (Hex-Werte)

### Primärfarben
```css
--color-primary: #78BE20;           /* Neher Grün (Logo, CTAs, Akzente) */
--color-primary-dark: #5A9015;      /* Dunkleres Grün (Hover-States) */
--color-primary-light: #A3D45C;     /* Helleres Grün (Backgrounds, Highlights) */
```

### Sekundärfarben
```css
--color-secondary: #1A1A1A;         /* Dunkelgrau fast Schwarz (Text) */
--color-secondary-light: #4A4A4A;   /* Mittelgrau (Sekundärtext) */
```

### Neutrale Farben
```css
--color-white: #FFFFFF;
--color-gray-50: #F9FAFB;           /* Sehr helles Grau (Backgrounds) */
--color-gray-100: #F3F4F6;          /* Helles Grau (Card Backgrounds) */
--color-gray-200: #E5E7EB;          /* Grau (Borders) */
--color-gray-300: #D1D5DB;          /* Mittelgrau (Disabled States) */
--color-gray-400: #9CA3AF;          /* Grau (Placeholder Text) */
--color-gray-500: #6B7280;          /* Dunkleres Grau (Secondary Text) */
--color-gray-600: #4B5563;          /* Sehr dunkelgrau (Headings) */
--color-gray-700: #374151;
--color-gray-800: #1F2937;
--color-gray-900: #111827;          /* Fast schwarz */
--color-black: #000000;
```

### Funktionale Farben
```css
--color-success: #10B981;
--color-warning: #F59E0B;
--color-error: #EF4444;
--color-info: #3B82F6;
```

---

## Typografie

### Schriftarten
```css
--font-primary: 'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
--font-secondary: 'Roboto', sans-serif;
--font-headings: 'Roboto', sans-serif;
```

**Hinweis:** Neher.de verwendet wahrscheinlich **Roboto** oder eine ähnliche moderne Sans-Serif-Schrift. Für exakte Font-Identifikation müsste CSS analysiert werden.

### Font-Größen (Desktop)
```css
--font-size-xs: 0.75rem;      /* 12px */
--font-size-sm: 0.875rem;     /* 14px */
--font-size-base: 1rem;       /* 16px - Body Text */
--font-size-lg: 1.125rem;     /* 18px */
--font-size-xl: 1.25rem;      /* 20px */
--font-size-2xl: 1.5rem;      /* 24px - H4 */
--font-size-3xl: 1.875rem;    /* 30px - H3 */
--font-size-4xl: 2.25rem;     /* 36px - H2 */
--font-size-5xl: 3rem;        /* 48px - H1 */
--font-size-6xl: 3.75rem;     /* 60px - Hero Headlines */
```

### Font-Weights
```css
--font-weight-light: 300;
--font-weight-normal: 400;
--font-weight-medium: 500;
--font-weight-semibold: 600;
--font-weight-bold: 700;
--font-weight-black: 900;
```

### Line-Heights
```css
--line-height-tight: 1.2;     /* Headlines */
--line-height-snug: 1.375;
--line-height-normal: 1.5;    /* Body Text */
--line-height-relaxed: 1.625;
--line-height-loose: 2;
```

### Letter-Spacing
```css
--letter-spacing-tight: -0.025em;
--letter-spacing-normal: 0;
--letter-spacing-wide: 0.025em;
--letter-spacing-wider: 0.05em;
```

---

## Spacing-System (8px-Grid)

```css
--spacing-0: 0;
--spacing-1: 0.25rem;   /* 4px */
--spacing-2: 0.5rem;    /* 8px */
--spacing-3: 0.75rem;   /* 12px */
--spacing-4: 1rem;      /* 16px */
--spacing-5: 1.25rem;   /* 20px */
--spacing-6: 1.5rem;    /* 24px */
--spacing-8: 2rem;      /* 32px */
--spacing-10: 2.5rem;   /* 40px */
--spacing-12: 3rem;     /* 48px */
--spacing-16: 4rem;     /* 64px */
--spacing-20: 5rem;     /* 80px */
--spacing-24: 6rem;     /* 96px */
--spacing-32: 8rem;     /* 128px */
```

### Section-Spacing
```css
--section-padding-y: 5rem;      /* 80px - Desktop */
--section-padding-y-mobile: 3rem; /* 48px - Mobile */
--section-padding-x: 2rem;      /* 32px */
```

### Container-Widths
```css
--container-xs: 640px;
--container-sm: 768px;
--container-md: 1024px;
--container-lg: 1280px;
--container-xl: 1440px;
--container-max: 1600px;        /* Max-Width für Content */
```

---

## Responsive Breakpoints

```css
--breakpoint-sm: 640px;    /* Mobile Landscape */
--breakpoint-md: 768px;    /* Tablet Portrait */
--breakpoint-lg: 1024px;   /* Tablet Landscape / Small Desktop */
--breakpoint-xl: 1280px;   /* Desktop */
--breakpoint-2xl: 1536px;  /* Large Desktop */
```

**Media Queries:**
```css
/* Mobile First */
@media (min-width: 640px) { /* sm */ }
@media (min-width: 768px) { /* md */ }
@media (min-width: 1024px) { /* lg */ }
@media (min-width: 1280px) { /* xl */ }
@media (min-width: 1536px) { /* 2xl */ }
```

---

## Schatten (Box-Shadow)

```css
--shadow-xs: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
--shadow-sm: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
--shadow-2xl: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
```

**Cards verwenden:** `--shadow-md`  
**Hover-States:** `--shadow-lg`  
**Modals/Popups:** `--shadow-xl`

---

## Border-Radius

```css
--radius-none: 0;
--radius-sm: 0.125rem;   /* 2px */
--radius-md: 0.375rem;   /* 6px */
--radius-lg: 0.5rem;     /* 8px */
--radius-xl: 0.75rem;    /* 12px */
--radius-2xl: 1rem;      /* 16px */
--radius-full: 9999px;   /* Kreise */
```

**Buttons:** `--radius-md` (6px)  
**Cards:** `--radius-lg` (8px)  
**Images:** `--radius-xl` (12px)

---

## Transitions

```css
--transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);
--transition-base: 200ms cubic-bezier(0.4, 0, 0.2, 1);
--transition-slow: 300ms cubic-bezier(0.4, 0, 0.2, 1);
--transition-all: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
```

**Hover-Effekte:** `--transition-base`  
**Page-Transitions:** `--transition-slow`

---

## Button-Varianten

### Primary Button (Grün)
```css
.btn-primary {
  background-color: var(--color-primary);
  color: var(--color-white);
  padding: 0.75rem 1.5rem;
  border-radius: var(--radius-md);
  font-weight: var(--font-weight-semibold);
  transition: var(--transition-base);
}

.btn-primary:hover {
  background-color: var(--color-primary-dark);
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}
```

### Secondary Button (Outline)
```css
.btn-secondary {
  background-color: transparent;
  color: var(--color-primary);
  border: 2px solid var(--color-primary);
  padding: 0.75rem 1.5rem;
  border-radius: var(--radius-md);
  font-weight: var(--font-weight-semibold);
  transition: var(--transition-base);
}

.btn-secondary:hover {
  background-color: var(--color-primary);
  color: var(--color-white);
}
```

### Text Button
```css
.btn-text {
  background-color: transparent;
  color: var(--color-primary);
  padding: 0.5rem 1rem;
  font-weight: var(--font-weight-medium);
  text-decoration: underline;
  transition: var(--transition-base);
}

.btn-text:hover {
  color: var(--color-primary-dark);
}
```

---

## Icon-Größen

```css
--icon-xs: 1rem;      /* 16px */
--icon-sm: 1.5rem;    /* 24px */
--icon-md: 2rem;      /* 32px */
--icon-lg: 3rem;      /* 48px */
--icon-xl: 4rem;      /* 64px */
--icon-2xl: 6rem;     /* 96px - Hero-Icons */
```

**Produkt-Icons (Grid):** `--icon-2xl` (96px)  
**Navigation-Icons:** `--icon-sm` (24px)

---

## Z-Index-Layering

```css
--z-base: 0;
--z-dropdown: 10;
--z-sticky: 100;
--z-fixed: 200;
--z-modal-backdrop: 300;
--z-modal: 400;
--z-popover: 500;
--z-tooltip: 600;
```

---

## Weitere Design-Tokens

### Form-Elemente
```css
--input-padding-y: 0.75rem;
--input-padding-x: 1rem;
--input-border-color: var(--color-gray-300);
--input-focus-border-color: var(--color-primary);
--input-border-radius: var(--radius-md);
```

### Grid-Gaps
```css
--grid-gap-sm: 1rem;    /* 16px */
--grid-gap-md: 1.5rem;  /* 24px */
--grid-gap-lg: 2rem;    /* 32px */
--grid-gap-xl: 3rem;    /* 48px */
```

---

## Typografie-Hierarchie (Komponenten)

### H1 (Hero)
```css
h1 {
  font-size: var(--font-size-5xl);    /* 48px */
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-tight);
  letter-spacing: var(--letter-spacing-tight);
  color: var(--color-gray-900);
}

@media (min-width: 768px) {
  h1 {
    font-size: var(--font-size-6xl);  /* 60px */
  }
}
```

### H2 (Section Headlines)
```css
h2 {
  font-size: var(--font-size-3xl);    /* 30px */
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-tight);
  color: var(--color-gray-800);
}

@media (min-width: 768px) {
  h2 {
    font-size: var(--font-size-4xl);  /* 36px */
  }
}
```

### H3 (Subsections)
```css
h3 {
  font-size: var(--font-size-2xl);    /* 24px */
  font-weight: var(--font-weight-semibold);
  line-height: var(--line-height-snug);
  color: var(--color-gray-800);
}

@media (min-width: 768px) {
  h3 {
    font-size: var(--font-size-3xl);  /* 30px */
  }
}
```

### H4 (Card-Titles)
```css
h4 {
  font-size: var(--font-size-xl);     /* 20px */
  font-weight: var(--font-weight-semibold);
  line-height: var(--line-height-snug);
  color: var(--color-gray-700);
}

@media (min-width: 768px) {
  h4 {
    font-size: var(--font-size-2xl);  /* 24px */
  }
}
```

### Body Text
```css
p {
  font-size: var(--font-size-base);   /* 16px */
  font-weight: var(--font-weight-normal);
  line-height: var(--line-height-normal);
  color: var(--color-gray-600);
}

@media (min-width: 768px) {
  p {
    font-size: var(--font-size-lg);   /* 18px */
  }
}
```

### Small Text (Captions)
```css
.text-sm {
  font-size: var(--font-size-sm);     /* 14px */
  line-height: var(--line-height-normal);
  color: var(--color-gray-500);
}
```

---

## Nächste Schritte

Nach dieser Design-System-Extraktion folgt:

**SCHRITT 3: UI-MODULE-KATALOG**
- Detaillierte HTML-Struktur für jedes Modul
- CSS-Klassen und Styling-Patterns
- JavaScript-Anforderungen (minimal)
- Accessibility-Richtlinien (ARIA, Focus Management)

Danach: **SCHRITT 4 - TypeScript Projektarchitektur**
