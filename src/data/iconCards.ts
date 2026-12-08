/**
 * Zentrale Icon-Karten Daten für die IconCardGrid-Komponente
 */

export interface IconCardData {
  icon: string;
  iconAlt: string;
  title: string;
  backgroundColor: string;
  href?: string;
}

/**
 * Hauptkategorien Icon-Karten (für Homepage "Einfach besser leben")
 */
export const mainCategoryCards: IconCardData[] = [
  {
    icon: '/img/icons/fenster.svg',
    iconAlt: 'Fenster Icon',
    title: 'Insektenschutz für Fenster.',
    backgroundColor: 'linear-gradient(135deg, #e8f5dd 0%, #d4edcd 100%)',
    href: '/produkte/fenster/'
  },
  {
    icon: '/img/icons/dachfenster.svg',
    iconAlt: 'Dachfenster Icon',
    title: 'Insektenschutz für Dachfenster.',
    backgroundColor: 'linear-gradient(135deg, #d4ede8 0%, #c0e4dd 100%)',
    href: '/produkte/fenster/dachfenster-rollo/'
  },
  {
    icon: '/img/icons/tueren.svg',
    iconAlt: 'Türen Icon',
    title: 'Insektenschutz für Türen.',
    backgroundColor: 'linear-gradient(135deg, #e8f0f5 0%, #d4e4ed 100%)',
    href: '/produkte/tueren/'
  },
  {
    icon: '/img/icons/lichtschaechte.svg',
    iconAlt: 'Lichtschächte Icon',
    title: 'Insektenschutz für Lichtschächte.',
    backgroundColor: 'linear-gradient(135deg, #d4dde8 0%, #c0cedd 100%)',
    href: '/produkte/lichtschacht/'
  }
];

/**
 * Icon-Links für Footer/Navigation Bereiche
 */
export const iconNavigationCards: IconCardData[] = mainCategoryCards;
