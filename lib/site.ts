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

export interface ProjectGroup {
  category: string;
  items: ScaffoldRow[];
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
    coordinates: '38.8895° N, 77.0353° W',
    line1: 'National Mall',
    line2: 'Washington, D.C.',
  },

  nav: [
    { label: 'Work', href: '/work' },
    { label: 'About', href: '#about' },
    { label: 'Writing', href: '#writing' },
    { label: 'Contact', href: '#contact' },
  ] satisfies NavItem[],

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

  selectedWork: [
    { id: 'project-1', title: 'Project title 01', meta: 'Role · Year', href: '/work' },
    { id: 'project-2', title: 'Project title 02', meta: 'Role · Year', href: '/work' },
    { id: 'project-3', title: 'Project title 03', meta: 'Role · Year', href: '/work' },
  ] as ScaffoldRow[],

  writing: [
    { id: 'note-1', title: 'Essay or note title 01', meta: 'Date' },
    { id: 'note-2', title: 'Essay or note title 02', meta: 'Date' },
  ] as ScaffoldRow[],

  workGroups: [
    {
      category: 'Selected Projects',
      items: [
        { id: 'work-1', title: 'Project title 01', meta: 'Category · Year' },
        { id: 'work-2', title: 'Project title 02', meta: 'Category · Year' },
        { id: 'work-3', title: 'Project title 03', meta: 'Category · Year' },
      ],
    },
    {
      category: 'Experience',
      items: [
        { id: 'exp-1', title: 'Role title 01', meta: 'Organization · Dates' },
        { id: 'exp-2', title: 'Role title 02', meta: 'Organization · Dates' },
      ],
    },
  ] as ProjectGroup[],

  links: [
    { label: 'GitHub', href: '#' },
    { label: 'LinkedIn', href: '#' },
    { label: 'X', href: '#' },
  ] as NavItem[],
};
