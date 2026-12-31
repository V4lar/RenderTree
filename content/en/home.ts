// Home page copy, English.
// Every line here comes from the RenderTree Company Profile (edition 01)
// or Brand Guidelines v1.1. Voice rules: say what was built and what it
// changed, numbers before adjectives, one idea per sentence, claim nothing
// we cannot show.

export const home = {
  meta: {
    title: 'RenderTree. A Technology & Growth Company',
    description:
      'We build the technology and drive the growth behind ambitious businesses.',
  },

  nav: [
    { label: 'Technology', href: '#technology' },
    { label: 'Growth', href: '#growth' },
    { label: 'Method', href: '#method' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ],

  hero: {
    label: 'A Technology & Growth Company',
    headline: ['Build the unseen.', 'Grow the seen.'],
    body: 'We build the technology and drive the growth behind ambitious businesses.',
    cta: { label: 'Tell us what needs to grow', href: '#contact' },
    note: 'In a browser, the render tree is the step where code becomes something you can see. We do the same for a business.',
  },

  technology: {
    number: '01',
    label: 'What we do',
    title: 'Technology',
    body: 'The systems the business runs on.',
    groups: [
      {
        index: '01.1',
        title: 'Software',
        body: 'Products shaped around how the business actually works.',
        items: ['Custom software', 'Websites and web platforms', 'Mobile applications'],
      },
      {
        index: '01.2',
        title: 'Business systems',
        body: 'The systems that run operations, connected so the numbers agree.',
        items: ['ERP systems', 'Systems integration'],
      },
      {
        index: '01.3',
        title: 'AI and automation',
        body: 'Repeated work handed to software, with a person still in charge.',
        items: ['AI applications', 'Process automation'],
      },
    ],
  },

  growth: {
    number: '02',
    label: 'What we do',
    title: 'Growth',
    body: 'How the business reaches customers and grows its sales.',
    groups: [
      {
        index: '02.1',
        title: 'Strategy and brand',
        body: 'Where the growth will come from, and what the company stands for.',
        items: ['Growth strategy', 'Brand building'],
      },
      {
        index: '02.2',
        title: 'Creative and production',
        body: 'The ideas and the material that carry the brand.',
        items: ['Creative direction', 'Production'],
      },
      {
        index: '02.3',
        title: 'Marketing',
        body: 'Campaigns judged by the sales they bring.',
        items: ['Digital marketing', 'Performance campaigns'],
      },
    ],
  },

  gap: {
    label: 'The gap',
    lead: 'Technology and marketing are bought separately.',
    rest: 'Nobody can say what either one returned.',
    sides: [
      { title: 'The software vendor', body: 'Delivers a system. Sales are someone else\u2019s problem.' },
      { title: 'The agency', body: 'Delivers a campaign. What happens after the click is someone else\u2019s problem.' },
      { title: 'The result', body: 'Owned by nobody.', signal: true },
    ],
  },

  impact: {
    label: 'How the two connect',
    lead: 'Every campaign lands on a system we built.',
    rest: 'Every system reports what the campaign returned.',
    loop: [
      { index: '01', title: 'Build', body: 'Technology builds the path a customer takes: the site, the form, the system behind it.' },
      { index: '02', title: 'Launch', body: 'Growth brings the right people to that path.' },
      { index: '03', title: 'Measure', body: 'Both teams read the same data: which enquiry became a quote, which quote became a sale.', signal: true },
      { index: '04', title: 'Improve', body: 'The next build and the next campaign start from what the numbers showed.' },
    ],
    promises: [
      { title: 'One partner', body: 'Accountable for the system and for the sales it should bring.' },
      { title: 'One measure', body: 'Agreed before the work starts.' },
      { title: 'One report', body: 'Technology and marketing on the same page.' },
    ],
  },

  method: {
    label: 'How we work',
    title: 'How an engagement runs',
    body: 'The same five steps, whatever the size of the work.',
    steps: [
      { numeral: 'I', title: 'Understand', body: 'The business, its numbers and the systems it already runs.' },
      { numeral: 'II', title: 'Define', body: 'One result both sides agree to be measured on.' },
      { numeral: 'III', title: 'Build', body: 'The systems and the material that result depends on.' },
      { numeral: 'IV', title: 'Grow', body: 'Campaigns and content that send the right customers in.' },
      { numeral: 'V', title: 'Report', body: 'What was spent, what came back, and what changes next.' },
    ],
    close: 'One team from the first meeting to the report.',
  },

  experience: {
    label: 'Founders\u2019 experience',
    title: 'Shared roots. Different perspectives. One vision.',
    body: 'Work done before RenderTree, in earlier roles.',
    founders: [
      {
        line: 'Technology',
        name: 'Yassin Hamada',
        background: 'Cybersecurity research and technical systems.',
        work: [
          'ERP systems for food and beverage, cosmetics and automotive companies',
          'Order tracking by text message for a client in Saudi Arabia',
          'Accounting and systems handled by one team',
        ],
      },
      {
        line: 'Growth and creative',
        name: 'Moazz Mohamed',
        background: 'Cinematography, advertising and creative marketing in T\u00fcrkiye.',
        work: [
          'Commercials, brand campaigns and documentaries',
          'Social media and paid campaigns for food and beverage brands',
        ],
      },
    ],
  },

  contact: {
    label: 'Next step',
    title: 'Tell us what needs to grow.',
    body: 'For the person who decides, in a manufacturer or a large organisation.',
    phones: [
      { place: 'Egypt', display: '+20 101 130 9693', href: 'tel:+201011309693' },
      { place: 'T\u00fcrkiye', display: '+90 539 608 22 60', href: 'tel:+905396082260' },
    ],
  },

  footer: {
    descriptor: 'A Technology & Growth Company',
  },
} as const;

export type HomeContent = typeof home;
