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

export const siteConfig = {
  name: 'Will Ju',
  tagline: 'Building AI agents for Growth',
  description: 'Will Ju — Building AI agents for Growth.',
  url: 'https://wju99.github.io',
  email: 'hello@example.com',

  location: {
    line1: 'Lincoln Memorial Circle',
    line2: 'Washington, D.C.',
  },

  nav: [
    { label: 'About', href: '#about' },
    { label: 'Blog', href: '#blog' },
    { label: 'Contact', href: '#contact' },
  ] as NavItem[],

  about: {
    heading: 'About',
    paragraphs: [
      "In 2025 I joined Clio on the Content Engineering team. It was an exciting opportunity to work in one of the hottest fields (Legal AI) and solve one of its most challenging problems: understanding how one caselaw relates to another. As Clio was expanding it's flagship product Clio Work to Canada, I was tasked to lead the development of an AI legal citator.",
      'It quickly became apparent that the biggest challenge for building an AI legal citator was evaluation. LLMs are inherently non-deterministic, and so are legal treatments - show the same 2 caselaws to different lawyers and you might get different opinions on their relationship. I started off with a combined approach of contracting Canadian legal experts to help us label a gold set, and then using that gold set to refine the initial prototype. I also built an LLM judge using a more intelligent model to review small output samples periodically and grade them.',
      'However, this approach hit a ceiling pretty quick, with human review and the size of our gold set as the primary bottleneck. We needed other ways to determine correctness besides a human expert labeling them. The answer to this bottleneck was leveraging real production traces. For example, if our AI recommended using Caselaw A to strengthen an argument, and the customer rejected that suggestion or expressed strong frustration in the chat session, then it could be assumed that our treatment label of Caselaw A was incorrect.',
      'From this experience, I came to the realization that the key to successfully leveraging AI is 1) data and 2) how you are able to understand that data. At Omni we call the latter the semantic layer, and recently it\'s come up a lot as a buzzword "ontology" in the data community. Regardless of what you want to call it, your differentiator in an AI world is a combination of the data you have and how effectively you are able to use it.',
    ],
  },

  blog: [
    { id: 'post-1', title: 'Blog post title 01', meta: 'Date' },
    { id: 'post-2', title: 'Blog post title 02', meta: 'Date' },
  ] as ScaffoldRow[],

  links: [
    { label: 'GitHub', href: '#' },
    { label: 'LinkedIn', href: '#' },
    { label: 'X', href: '#' },
  ] as NavItem[],
};
