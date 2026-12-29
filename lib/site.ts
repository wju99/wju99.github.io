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

export interface AboutApproach {
  label: string;
  detail: string;
}

export interface AboutPillar {
  index: string;
  title: string;
  detail?: string;
}

export const siteConfig = {
  name: 'Will Ju',
  tagline: 'Building AI agents for Growth',
  description: 'Will Ju - Building AI agents for Growth.',
  url: 'https://wju99.github.io',
  email: 'willju88@gmail.com',

  location: {
    line1: 'Washington, D.C.',
    line2: 'United States',
  },

  nav: [
    { label: 'About', href: '#about' },
    { label: 'Blog', href: '#blog' },
    { label: 'Chat', href: '#chat' },
  ] as NavItem[],

  about: {
    heading: 'About',
    lead: 'In 2025, I joined the Content Engineering team at Clio. It was an exciting opportunity to work in Legal AI and solve one of its most challenging problems: understanding how one case relates to another. As Clio expanded its flagship product, Clio Work, to Canada, I was tasked with leading the development of an AI legal citator.',
    challengeIntro:
      'It quickly became apparent that the biggest challenge in building an AI legal citator was evaluation. LLMs are inherently non-deterministic, and so are legal treatments - show the same two cases to different lawyers, and you might get different opinions on their relationship.',
    approachesIntro: 'I started with a combined approach:',
    approaches: [
      {
        label: 'Human gold set',
        detail:
          'Contracted Canadian legal experts to label a gold set, then used it to refine the initial prototype.',
      },
      {
        label: 'LLM judge',
        detail:
          'Built an automated judge using a more intelligent model to periodically review and grade small output samples.',
      },
    ] as AboutApproach[],
    bottleneck:
      'This approach hit a ceiling pretty quickly, with human review and the size of our gold set as the primary bottlenecks. We needed ways to determine correctness beyond having human experts label each output. The answer was leveraging real production traces.',
    example: {
      label: 'Example · Production trace',
      body: 'If our AI recommended using Case A to strengthen an argument and the customer rejected that suggestion or expressed strong frustration in the chat session, we could infer that our treatment label for Case A was incorrect.',
    },
    takeawayIntro:
      'From this experience, I realized that the key to successfully leveraging AI comes down to two things:',
    pillars: [
      {
        index: '01',
        title: 'Data',
        detail:
          "A mix of proprietary data no one else has and third-party data from vendors - without the underlying data, there's nothing to work with.",
      },
      {
        index: '02',
        title: 'How you understand that data',
        detail:
          'At Omni, we call this the semantic layer - and recently it\'s come up a lot under the buzzword "ontology" in the data community.',
      },
    ] as AboutPillar[],
    closing:
      'Regardless of what you want to call it, your differentiator in an AI world is a combination of the data you have and how effectively you are able to use it.',
    currentRole:
      "This is why I joined Omni. We're solving how teams make sense of their own data, and how to enable AI agents to understand it and work within a company's context.",
  },

  blog: [
    {
      id: 'how-to-create-an-ai-agent-for-your-business',
      title: 'How to create an AI agent for your business',
      meta: 'Dec 2026',
      href: '/blog/how-to-create-an-ai-agent-for-your-business',
    },
    {
      id: 'building-an-aeo-optimization-agent-at-omni',
      title: 'Building an AEO optimization agent at Omni',
      meta: 'Coming Soon',
    },
  ] as ScaffoldRow[],

  chat: {
    note: 'hmu on linkedin or email for a quick coffee chat',
  },

  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/william-l-ju/' },
  ] as NavItem[],
};
