// All site copy, English.
// Sources: RenderTree Company Profile (edition 01) and Brand Guidelines v1.1.
// Voice: say what was built and what it changed. Numbers before adjectives.
// One idea per sentence. Claim nothing we cannot show.

export const site = {
  name: 'RenderTree',
  descriptor: 'A Technology & Growth Company',
  description: 'We build the technology and drive the growth behind ambitious businesses.',

  nav: [
    { label: 'Services', href: '/services' },
    { label: 'Company', href: '/company' },
    { label: 'Contact', href: '/contact' },
  ],

  phones: [
    { place: 'Egypt', display: '+20 101 130 9693', href: 'tel:+201011309693' },
    { place: 'T\u00fcrkiye', display: '+90 539 608 22 60', href: 'tel:+905396082260' },
  ],

  tour: {
    rail: ['Start', 'Technology', 'Growth', 'One result', 'Method', 'Contact'],
    boot: {
      steps: ['Parse', 'Style', 'Render tree', 'Layout', 'Paint'],
      line: 'A render tree is where code becomes what you see.',
    },
    hero: {
      label: 'A Technology & Growth Company',
      lines: ['Build the unseen.', 'Grow the seen.'],
      body: 'We build the technology and drive the growth behind ambitious businesses.',
      lists: [
        { name: 'Technology', items: 'Software. Business systems. AI and automation.' },
        { name: 'Growth', items: 'Brand. Content. Campaigns.' },
      ],
      nodes: ['RenderTree', 'block', 'arc', 'slant'],
      scan: ['Unseen: what we build', 'Seen: what we grow'],
      hint: 'Scroll to render it',
    },
    mark: {
      label: 'The mark',
      lines: ['Two letters', 'in one mark.'],
      body: 'Three solid shapes build the R. The space between them draws the T.',
      notes: ['Block: technology, what everything stands on', 'Arc: growth, what people see first', 'Slant: movement, the result going forward'],
    },
    technology: {
      label: '01 / Technology',
      lines: ['The systems', 'the business', 'runs on.'],
      tags: [
        { name: 'Software', items: 'Custom software. Websites and web platforms. Mobile applications.' },
        { name: 'Business systems', items: 'ERP systems. Systems integration.' },
        { name: 'AI and automation', items: 'AI applications. Process automation.' },
      ],
      link: { label: 'See Technology', href: '/services#technology' },
    },
    growth: {
      label: '02 / Growth',
      lines: ['How the business', 'reaches customers', 'and grows its sales.'],
      tags: [
        { name: 'Strategy and brand', items: 'Growth strategy. Brand building.' },
        { name: 'Creative and production', items: 'Creative direction. Production.' },
        { name: 'Marketing', items: 'Digital marketing. Performance campaigns.' },
      ],
      link: { label: 'See Growth', href: '/services#growth' },
    },
    gap: {
      label: 'The gap',
      lines: ['Technology and', 'marketing are', 'bought separately.'],
      rest: 'Nobody can say what either one returned.',
      sides: ['The software vendor delivers a system.', 'The agency delivers a campaign.', 'The result is owned by nobody.'],
    },
    impact: {
      label: 'One result',
      loop: ['Build', 'Launch', 'Measure', 'Improve'],
      lines: ['Every campaign lands', 'on a system we built.'],
      rest: 'Every system reports what the campaign returned.',
      promises: ['One partner', 'One measure', 'One report'],
      pieces: ['Technology: the system', 'Growth: the campaign', 'The result: one report'],
    },
    method: {
      label: 'How an engagement runs',
      leave: 'You leave with',
      steps: [
        { numeral: 'I', title: 'Understand', body: 'The business, its numbers and the systems it already runs.', leave: 'A written picture of where the business stands.' },
        { numeral: 'II', title: 'Define', body: 'One result both sides agree to be measured on.', leave: 'One target, in writing, with a date.' },
        { numeral: 'III', title: 'Build', body: 'The systems and the material that result depends on.', leave: 'Working systems and finished material.' },
        { numeral: 'IV', title: 'Grow', body: 'Campaigns and content that send the right customers in.', leave: 'Campaigns live, with every result tracked.' },
        { numeral: 'V', title: 'Report', body: 'What was spent, what came back, and what changes next.', leave: 'One report: spent, returned, next.' },
      ],
    },
    finale: {
      label: 'Next step',
      lines: ['Tell us what', 'needs to grow.'],
      cta: { label: 'Start the conversation', href: '/contact' },
    },
  },

  sides: {
    band: [
      ['Software', 'Business systems', 'AI and automation'],
      ['Strategy and brand', 'Creative and production', 'Marketing'],
    ],
    label: 'Two sides',
    title: 'Technology builds it. Growth brings the customers to it.',
    columns: [
      {
        number: '01',
        name: 'Technology',
        body: 'The systems the business runs on.',
        rows: [
          { drawing: 'software', name: 'Software', items: 'Custom software. Websites and web platforms. Mobile applications.' },
          { drawing: 'systems', name: 'Business systems', items: 'ERP systems. Systems integration.' },
          { drawing: 'automation', name: 'AI and automation', items: 'AI applications. Process automation.' },
        ],
        link: { label: 'See Technology', href: '/services#technology' },
      },
      {
        number: '02',
        name: 'Growth',
        body: 'How the business reaches customers and grows its sales.',
        rows: [
          { drawing: 'brand', name: 'Strategy and brand', items: 'Growth strategy. Brand building.' },
          { drawing: 'content', name: 'Creative and production', items: 'Creative direction. Production.' },
          { drawing: 'campaigns', name: 'Marketing', items: 'Digital marketing. Performance campaigns.' },
        ],
        link: { label: 'See Growth', href: '/services#growth' },
      },
    ],
  },

  after: {
    label: 'The company',
    title: 'One team for the system and for the sales it should bring.',
    links: [
      { index: '01', title: 'Services', body: 'Technology and Growth, in detail. What each one covers and how they meet.', href: '/services' },
      { index: '02', title: 'Company', body: 'The gap we close, who we work with, and the two founders.', href: '/company' },
      { index: '03', title: 'Contact', body: 'Two phone lines. Tell us what needs to grow.', href: '/contact' },
    ],
  },

  services: {
    hero: {
      label: 'Services',
      lines: ['One result.', 'Two sides.'],
      body: 'RenderTree is a technology and growth company. We build the systems a business runs on, and we run how it reaches customers and grows its sales.',
    },
    lines: [
      {
        id: 'technology',
        number: '01',
        title: 'Technology',
        body: 'The systems the business runs on.',
        piece: 'block',
        groups: [
          {
            index: '01.1',
            drawing: 'software',
            title: 'Software',
            body: 'Products shaped around how the business actually works.',
            items: [
              { name: 'Custom software', note: '' },
              { name: 'Websites and web platforms', note: '' },
              { name: 'Mobile applications', note: '' },
            ],
          },
          {
            index: '01.2',
            drawing: 'systems',
            title: 'Business systems',
            body: 'The systems that run operations, connected so the numbers agree.',
            items: [
              { name: 'ERP systems', note: '' },
              { name: 'Systems integration', note: '' },
            ],
          },
          {
            index: '01.3',
            drawing: 'automation',
            title: 'AI and automation',
            body: 'Repeated work handed to software, with a person still in charge.',
            items: [
              { name: 'AI applications', note: '' },
              { name: 'Process automation', note: '' },
            ],
          },
        ],
      },
      {
        id: 'growth',
        number: '02',
        title: 'Growth',
        body: 'How the business reaches customers and grows its sales.',
        piece: 'arc',
        groups: [
          {
            index: '02.1',
            drawing: 'brand',
            title: 'Strategy and brand',
            body: 'Where the growth will come from, and what the company stands for.',
            items: [
              { name: 'Growth strategy', note: 'A growth plan for a brand already running.' },
              { name: 'Brand building', note: 'Name, identity and voice for a new brand.' },
            ],
          },
          {
            index: '02.2',
            drawing: 'content',
            title: 'Creative and production',
            body: 'The ideas and the material that carry the brand.',
            items: [
              { name: 'Creative direction', note: 'The idea, the look and the script.' },
              { name: 'Production', note: 'Filming, editing, photography, design.' },
            ],
          },
          {
            index: '02.3',
            drawing: 'campaigns',
            title: 'Marketing',
            body: 'Campaigns judged by the sales they bring.',
            items: [
              { name: 'Digital marketing', note: 'Social media, content, search.' },
              { name: 'Performance campaigns', note: 'Paid ads on Meta and Google.' },
            ],
          },
        ],
      },
    ],
    loop: {
      label: 'How the two connect',
      lead: 'Every campaign lands on a system we built.',
      rest: 'Every system reports what the campaign returned.',
      steps: [
        { index: '01', title: 'Build', body: 'Technology builds the path a customer takes: the site, the form, the system behind it.' },
        { index: '02', title: 'Launch', body: 'Growth brings the right people to that path.' },
        { index: '03', title: 'Measure', body: 'Both teams read the same data: which enquiry became a quote, which quote became a sale.' },
        { index: '04', title: 'Improve', body: 'The next build and the next campaign start from what the numbers showed.' },
      ],
    },
    practice: {
      label: 'In practice',
      title: 'A manufacturer needs more quote requests from the right distributors.',
      note: 'A worked example of the method. It is not a client case and implies no figures.',
      rows: [
        { index: '01', side: 'Growth', body: 'Content and a campaign aimed at those distributors.' },
        { index: '02', side: 'Technology', body: 'A request path built for them, connected to the sales system.' },
        { index: '03', side: 'Together', body: 'Back to the data: which request reached a quote, and which quote became a contract.' },
      ],
    },
    method: {
      label: 'How we work',
      title: 'How an engagement runs',
      body: 'The same five steps, whatever the size of the work.',
      close: 'One team from the first meeting to the report.',
    },
  },

  company: {
    hero: {
      label: 'Company',
      lines: ['Shared roots.', 'Different perspectives.', 'One vision.'],
      body: 'The render tree is where code becomes something you can see. Rendering is also the last step of film production. And a tree is a family: the founders are uncle and nephew.',
    },
    idea: {
      label: 'The idea',
      title: 'In a browser, the render tree is the step where code becomes something you can see. We do the same for a business.',
      sides: [
        { kicker: 'Underneath', title: 'Build the unseen.', items: ['Software', 'Business systems', 'Integrations', 'Automation'] },
        { kicker: 'On top', title: 'Grow the seen.', items: ['Brand', 'Content', 'Campaigns', 'Sales'] },
      ],
    },
    gap: {
      label: 'The gap',
      lead: 'Technology and marketing are bought separately.',
      rest: 'Nobody can say what either one returned.',
      sides: [
        { title: 'The software vendor', body: 'Delivers a system. Sales are someone else\u2019s problem.' },
        { title: 'The agency', body: 'Delivers a campaign. What happens after the click is someone else\u2019s problem.' },
        { title: 'The result', body: 'Owned by nobody.' },
      ],
      question: 'Can we tie what we spend on technology and marketing to a result we understand and can measure?',
      questionLabel: 'A question management asks',
    },
    clients: {
      label: 'Who we work with',
      title: 'For the person who decides, in a manufacturer or a large organisation.',
      body: 'We start with industry and enterprise. The method carries to other sectors.',
      promises: [
        { title: 'One partner', body: 'Accountable for the system and for the sales it should bring.' },
        { title: 'One measure', body: 'Agreed before the work starts.' },
        { title: 'One report', body: 'Technology and marketing on the same page.' },
      ],
    },
    founders: {
      label: 'Founders',
      title: 'The two founders',
      body: 'Work done before RenderTree, in earlier roles.',
      people: [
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
  },

  contact: {
    hero: {
      label: 'Contact',
      lines: ['Tell us what', 'needs to grow.'],
      body: 'For the person who decides, in a manufacturer or a large organisation.',
    },
    form: {
      steps: ['What you need', 'Where you are', 'Where we reply'],
      side: {
        question: 'What do you need?',
        options: [
          { value: 'Technology', name: 'Technology', line: 'Software, business systems, AI and automation.' },
          { value: 'Growth', name: 'Growth', line: 'Brand, content and campaigns.' },
          { value: 'Both', name: 'Both', line: 'One partner for the system and the sales.' },
        ],
      },
      services: {
        question: 'Anything in particular? Pick as many as apply.',
        technology: ['Software', 'Business systems', 'AI and automation'],
        growth: ['Strategy and brand', 'Creative and production', 'Marketing'],
      },
      stage: {
        question: 'Where are you now?',
        options: ['Starting something new', 'Already running, and it needs to grow', 'Replacing something that does not work'],
      },
      timing: { question: 'When do you want to start?', options: ['This month', 'This quarter', 'Later this year', 'Not sure yet'] },
      message: 'Anything we should know',
      name: 'Your name',
      company: 'Company',
      email: 'Email',
      phone: 'Phone',
      optional: '(optional)',
      office: 'Which office should get it?',
      next: 'Next',
      back: 'Back',
      send: 'Send',
      sendDirect: 'Send on WhatsApp',
      sending: 'Sending',
      sent: 'Sent.',
      sentBody: 'Your answers are with us. We will reply by email.',
      opened: 'Your message is ready.',
      openedBody: 'WhatsApp has opened with your answers written out. Press send there and it reaches us.',
      failed: 'The message was not sent. Please call instead:',
      orCall: 'Prefer to talk? Call',
    },
    start: {
      label: 'What happens next',
      title: 'The first conversation is step one of the method.',
      rows: [
        { index: 'I', title: 'Understand', body: 'We ask about the business, its numbers and the systems it already runs.' },
        { index: 'II', title: 'Define', body: 'We agree one result both sides will be measured on, before any work starts.' },
      ],
    },
  },

  cta: {
    label: 'Next step',
    lines: ['Tell us what', 'needs to grow.'],
    button: { label: 'Start the conversation', href: '/contact' },
  },
} as const;
