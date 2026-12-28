export interface NavItem {
  label: string;
  href: string;
}

export interface ScaffoldRow {
  id: string;
  title: string;
  meta: string;
  href?: string;
}

/**
 * Central scaffold configuration.
 * Replace placeholder strings below with your own personal content.
 */
export const siteConfig = {
  name: 'Your Name',
  tagline: 'One-line bio or positioning statement.',
  description: 'Personal portfolio scaffold.',
  url: 'https://wju99.github.io',
  email: 'hello@example.com',

  location: {
    timezone: 'America/New_York',
    coordinates: '38.8893° N, 77.0502° W',
    line1: 'Lincoln Memorial Circle',
    line2: 'Washington, D.C.',
  },

  nav: [
    { label: 'About', href: '#about' },
    { label: 'Writing', href: '#writing' },
    { label: 'Contact', href: '#contact' },
  ] as NavItem[],

  about: {
    heading: 'Heading placeholder',
    byline: 'Role · Location · Year',
    paragraphs: [
      'Opening paragraph slot — a short introduction covering what you build, study, or focus on.',
      'Second paragraph slot — context on your background, interests, or current direction.',
    ],
    sections: [
      {
        heading: 'Section heading',
        paragraphs: [
          'Body paragraph slot — expand on a core theme, philosophy, or area of work.',
        ],
      },
    ],
  },

  writing: [
    { id: 'note-1', title: 'Essay or note title 01', meta: 'Date' },
    { id: 'note-2', title: 'Essay or note title 02', meta: 'Date' },
  ] as ScaffoldRow[],

  links: [
    { label: 'GitHub', href: '#' },
    { label: 'LinkedIn', href: '#' },
    { label: 'X', href: '#' },
  ] as NavItem[],
};
