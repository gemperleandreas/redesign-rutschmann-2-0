/**
 * Zentrale Type-Definitionen für Neher Schweiz Website
 * Strikte TypeScript-Typen für alle Datenstrukturen
 */

// ============================================
// Navigation Types
// ============================================

export interface NavLink {
  label: string;
  href: string;
  ariaLabel?: string;
  icon?: string;
  /** Link in neuem Tab öffnen (z. B. PDF) */
  external?: boolean;
}

export interface NavItem extends NavLink {
  submenu?: NavItem[];
  megaMenu?: boolean;
}

export interface NavigationData {
  mainNavigation: NavItem[];
  footerNavigation: FooterNavigation;
}

// ============================================
// Footer Types
// ============================================

export interface FooterSection {
  title: string;
  links: NavLink[];
}

export interface FooterNavigation {
  schnellzugriff: FooterSection;
  produktseiten: FooterSection;
  awards: {
    title: string;
    images: AwardImage[];
    moreLink: NavLink;
  };
  livShop: {
    title: string;
    description: string;
    link: NavLink;
  };
  legal: NavLink[];
  copyright: string;
}

export interface AwardImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

// ============================================
// Content Module Types
// ============================================

export interface ProductCard {
  title: string;
  description: string;
  icon: string;
  iconAlt: string;
  href: string;
  ctaText: string;
}

export interface FeatureItem {
  title: string;
  description: string;
  icon?: string;
  iconAlt?: string;
  image?: ImageData;
}

export interface NumberedFeature {
  number: number;
  title: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

// ============================================
// Image Types
// ============================================

export interface ImageData {
  src: string;
  alt: string;
  width: number;
  height: number;
  loading?: 'eager' | 'lazy';
  fetchpriority?: 'high' | 'low' | 'auto';
}

export interface ResponsiveImage extends ImageData {
  sources?: {
    media: string;
    srcset: string;
    type?: string;
  }[];
}

// ============================================
// SEO Types
// ============================================

export interface SEOData {
  title: string;
  description: string;
  keywords?: string;
  canonical?: string;
  noindex?: boolean;
  nofollow?: boolean;
  openGraph?: {
    type: 'website' | 'article';
    title: string;
    description: string;
    image: string;
    imageAlt: string;
  };
}

export interface StructuredData {
  '@context': 'https://schema.org';
  '@type': string;
  [key: string]: unknown;
}

// ============================================
// Page Props Types
// ============================================

export interface BaseLayoutProps {
  seo: SEOData;
  structuredData?: StructuredData | StructuredData[];
  class?: string;
}

export interface HeroProps {
  title: string;
  subtitle?: string;
  backgroundImage?: ResponsiveImage;
  ctaButton?: {
    text: string;
    href: string;
  };
  variant?: 'full' | 'split';
}

export interface ProductGridProps {
  title?: string;
  products: ProductCard[];
}

export interface FeatureGridProps {
  title?: string;
  features: FeatureItem[];
  columns?: 2 | 3 | 4;
}

export interface FAQProps {
  title: string;
  items: FAQItem[];
}

// ============================================
// Form Types
// ============================================

export interface FormField {
  id: string;
  name: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'textarea' | 'select' | 'checkbox';
  required: boolean;
  placeholder?: string;
  helpText?: string;
  options?: { value: string; label: string }[];
}

export interface ContactFormData {
  customerType: 'privatkunde' | 'fachhaendler' | 'architekt';
  name: string;
  email: string;
  phone?: string;
  message: string;
  consent: boolean;
}

// ============================================
// API Response Types
// ============================================

export interface APIResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: {
    message: string;
    code: string;
  };
}

export interface ContactFormResponse {
  submitted: boolean;
  confirmationNumber?: string;
}
