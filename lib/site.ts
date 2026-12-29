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
    intro:
      "Hi, my name is Will, and I've got a pretty strange story. From leaving business school in my junior year to study CS, to quitting my first job to try to build a better Airbnb, to working as a startup consultant, and now building AI agents - my path here has been a nontraditional one. Taking the unconventional route has been the story of most of my life. Keep scrolling to see how I got into building AI agents and why I joined Omni.",
    storyHeading: 'Story',
    lead: 'In 2025, I joined the Content Engineering team at Clio. It was an exciting opportunity to work in Legal AI and solve one of its most challenging problems: understanding how one case relates to another. As Clio expanded its flagship product, Clio Work, to Canada, I was tasked with leading the development of an AI legal citator.',
    challengeIntro:
      'It quickly became apparent that the biggest challenge was evaluation. LLMs are inherently non-deterministic, and so are legal treatments - show the same two cases to different lawyers, and you might get different opinions on their relationship.',
    approachesIntro: 'I started with a combined approach:',
    approaches: [
      {
        label: 'Human review',
        detail:
          'Worked with Canadian legal experts to label an initial gold set and review weekly samples.',
      },
      {
        label: 'LLM judge',
        detail:
          'LLM as a judge using a more intelligent model to review sample sets.',
      },
    ] as AboutApproach[],
    bottleneck:
      'This approach hit a ceiling quickly, with human review as the bottleneck. We needed ways to determine correctness beyond having human experts label each output. The answer was leveraging real production traces.',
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
          'At Omni, we call this the semantic layer - and recently it\'s come up a lot as "ontology" in the data community.',
      },
    ] as AboutPillar[],
    closing:
      'Regardless of what you want to call it, your differentiator in an AI world is a combination of the data you have and how effectively you are able to use it.',
    currentRole:
      "This is why I joined Omni. We're solving how teams make sense of their own data, and how to enable AI agents to understand it and work within a company's context.",
    whatsNext:
      "I've decided to document more of what I'm working on in 2027 - stay tuned to see what kinds of cool stuff I'm building at Omni as well as my personal takes on different topics of interest.",
  },

  blog: [
    {
      id: 'how-to-build-an-ai-agent-for-your-business',
      title: 'How to build an AI agent for your business',
      meta: 'Dec 2026',
      href: '/blog/how-to-build-an-ai-agent-for-your-business',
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
