/**
 * Navigation-Datenstruktur – Rutschmann Redesign Demo (Astro-Gerüst)
 * Stark reduziert: Unterseiten folgen in späteren Schritten.
 */

import type { NavigationData, NavItem, FooterNavigation } from '../lib/types';

export const mainNavigation: NavItem[] = [
  {
    label: 'Startseite',
    href: '/',
    ariaLabel: 'Zur Startseite'
  },
  {
    label: 'Startseite 2',
    href: '/startseite-2/',
    ariaLabel: 'Zur Startseite 2'
  }
];

export const footerNavigation: FooterNavigation = {
  schnellzugriff: {
    title: 'Schnellzugriff',
    links: [
      { label: 'Startseite', href: '/' },
      { label: 'Startseite 2', href: '/startseite-2/' }
    ]
  },
  produktseiten: {
    title: 'Bereiche (Demo)',
    links: [
      { label: 'Platzhalter – folgt', href: '/' }
    ]
  },
  awards: {
    title: 'Awards',
    images: [
      {
        src: '/img/awards/plus-x-award-2025.svg',
        alt: 'Plus X Award - Bestes Produkt 2025',
        width: 150,
        height: 120
      },
      {
        src: '/awards/if-design-award.webp',
        alt: 'iF Product Design Award 2012',
        width: 150,
        height: 120
      },
      {
        src: '/awards/red-dot-award.webp',
        alt: 'Red Dot Design Award 2011',
        width: 150,
        height: 120
      },
      {
        src: '/awards/innovationspreis.webp',
        alt: 'R+T Innovationspreis 2021',
        width: 150,
        height: 120
      }
    ],
    moreLink: {
      label: 'Mehr (Demo)',
      href: '/'
    }
  },
  livShop: {
    title: 'Weitere Infos',
    description: 'Prototype/Demo – Inhalte werden auf Rutschmann.swiss ausgerichtet.',
    link: {
      label: 'rutschmann.swiss',
      href: 'https://rutschmann.swiss/'
    }
  },
  legal: [
    { label: 'Impressum (folgt)', href: '/' },
    { label: 'Datenschutz (folgt)', href: '/' }
  ],
  copyright: '© 2026 Rutschmann AG – Redesign Demo'
};

export const navigationData: NavigationData = {
  mainNavigation,
  footerNavigation
};
