// The detail behind each group of services. One page per group, one section per service.
// Rules for this file, from the brand voice: say what is built and what the client holds at the end.
// "example" lines are illustrations, not client work, and are labelled that way on the page.
// "proof" stays empty until there is a real, named, permitted case or quote. Nothing is shown while it is empty.

export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export type ServiceStep = { title: string; body: string };

export type ServiceItem = {
  name: string;
  summary: string;
  get: string[];
  steps: ServiceStep[];
  example: string;
  meets: string;
};

export type Proof = { quote: string; name: string; role: string };

export type ServiceGroup = {
  line: 'technology' | 'growth';
  lineName: string;
  other: string;
  index: string;
  drawing: string;
  title: string;
  body: string;
  items: ServiceItem[];
  proof: Proof[];
};

export const GROUPS: ServiceGroup[] = [
  {
    line: 'technology',
    lineName: 'Technology',
    other: 'Growth',
    index: '01.1',
    drawing: 'software',
    title: 'Software',
    body: 'Products shaped around how the business actually works.',
    proof: [],
    items: [
      {
        name: 'Custom software',
        summary: 'Software written for one business, around the way its people already work.',
        get: ['A working product, released in stages', 'The source code and its documentation, in your name', 'A handover, so your own team can run it'],
        steps: [
          { title: 'Map', body: 'We sit with the people who do the work and write down every step they take.' },
          { title: 'Design', body: 'Screens and data are drawn and agreed before any code is written.' },
          { title: 'Build', body: 'Released in stages. You use each stage before the next one starts.' },
          { title: 'Run', body: 'Hosting, monitoring and changes after launch.' },
        ],
        example: 'A quoting tool that prices an order from the stock and cost data the company already holds.',
        meets: 'Every form it takes and every sale it records is a number a campaign can be judged by.',
      },
      {
        name: 'Websites and web platforms',
        summary: 'The public face of the company, and the portals its customers and partners log in to.',
        get: ['A site built to be found, read and acted on', 'A content system your team edits without us', 'Enquiry paths connected to your sales system'],
        steps: [
          { title: 'Structure', body: 'What each page must make a visitor do, decided before design.' },
          { title: 'Design', body: 'The brand, applied to every screen size.' },
          { title: 'Build', body: 'Fast pages, clean code, content your team controls.' },
          { title: 'Measure', body: 'Every enquiry traced to the page and the source it came from.' },
        ],
        example: 'A distributor portal where partners see their prices, place orders and follow them.',
        meets: 'This is where a campaign lands. The page and the advert are planned together.',
      },
      {
        name: 'Mobile applications',
        summary: 'iOS and Android applications, for customers or for staff.',
        get: ['One codebase for both platforms where it fits, native where it does not', 'Publication on the App Store and Google Play', 'A back office to manage what the application shows'],
        steps: [
          { title: 'Scope', body: 'The three things the application must do well. Everything else waits.' },
          { title: 'Prototype', body: 'A version you can tap through, tried by real users.' },
          { title: 'Build', body: 'The application and the system behind it, built together.' },
          { title: 'Release', body: 'Store review, launch, then updates on a schedule.' },
        ],
        example: 'An ordering application for a restaurant group that writes each order straight into the kitchen system.',
        meets: 'Installs and orders are traced back to the campaign that brought them.',
      },
    ],
  },
  {
    line: 'technology',
    lineName: 'Technology',
    other: 'Growth',
    index: '01.2',
    drawing: 'systems',
    title: 'Business systems',
    body: 'The systems that run operations, connected so the numbers agree.',
    proof: [],
    items: [
      {
        name: 'ERP systems',
        summary: 'One system for stock, purchasing, sales, accounts and people, so every department reads the same numbers.',
        get: ['An ERP set up around your processes', 'Your existing data moved across and checked', 'Training for the people who use it every day'],
        steps: [
          { title: 'Audit', body: 'How the work runs today, and where the numbers disagree.' },
          { title: 'Configure', body: 'The system is set up to match the business, not the other way round.' },
          { title: 'Migrate', body: 'Old data is cleaned, moved and checked line by line.' },
          { title: 'Go live', body: 'Old and new run side by side until the figures match.' },
        ],
        example: 'A manufacturer whose stock, purchase orders and invoices live in three spreadsheets moves to one system.',
        meets: 'Sales data from the ERP shows which products and regions a campaign should push.',
      },
      {
        name: 'Systems integration',
        summary: 'The systems a company already has, connected so data is entered once.',
        get: ['A map of every system and what passes between them', 'Connections that run without anyone exporting a file', 'An alert when a connection fails'],
        steps: [
          { title: 'Map', body: 'Every system, every spreadsheet, and who retypes what.' },
          { title: 'Connect', body: 'Each link is built and documented.' },
          { title: 'Test', body: 'Real records are followed from one end to the other.' },
          { title: 'Monitor', body: 'Failures are caught before a customer notices.' },
        ],
        example: 'An online order creates the invoice, reserves the stock and books the delivery, with no retyping.',
        meets: 'A lead from a campaign arrives in the sales system with its source attached.',
      },
    ],
  },
  {
    line: 'technology',
    lineName: 'Technology',
    other: 'Growth',
    index: '01.3',
    drawing: 'automation',
    title: 'AI and automation',
    body: 'Repeated work handed to software, with a person still in charge.',
    proof: [],
    items: [
      {
        name: 'AI applications',
        summary: 'AI put to work on one specific job inside the business, with a person still in charge.',
        get: ['An assistant or tool that works from your own documents and data', 'Written limits on what it may do alone', 'A record of what it did and why'],
        steps: [
          { title: 'Choose', body: 'One job where the time saved can be counted.' },
          { title: 'Prepare', body: 'The data the job needs, gathered and cleaned.' },
          { title: 'Build', body: 'The tool, with its limits written down.' },
          { title: 'Supervise', body: 'Its work is checked against the person who did the job before.' },
        ],
        example: 'An assistant that answers customer questions from the product catalogue, and hands over to staff when it is not sure.',
        meets: 'The same assistant can sort the enquiries a campaign brings in.',
      },
      {
        name: 'Process automation',
        summary: 'Repeated steps handed to software: approvals, reports, reminders, data entry.',
        get: ['A list of the tasks worth automating, ranked by hours saved', 'Automations that run on a schedule or on a trigger', 'A count of the hours they give back'],
        steps: [
          { title: 'Count', body: 'How often each task is done, and how long it takes.' },
          { title: 'Rank', body: 'The tasks that cost the most hours come first.' },
          { title: 'Automate', body: 'One task at a time, each tested on real work.' },
          { title: 'Check', body: 'Hours saved are counted, not estimated.' },
        ],
        example: 'The Monday sales report builds itself and arrives before the meeting.',
        meets: 'Campaign reports are among the first things we automate.',
      },
    ],
  },
  {
    line: 'growth',
    lineName: 'Growth',
    other: 'Technology',
    index: '02.1',
    drawing: 'brand',
    title: 'Strategy and brand',
    body: 'Where the growth will come from, and what the company stands for.',
    proof: [],
    items: [
      {
        name: 'Growth strategy',
        summary: 'A plan for where the next sales will come from, for a business that is already running.',
        get: ['A reading of your sales, your market and your competitors', 'A plan by channel, with a budget and a target for each', 'One number both sides agree to be measured on'],
        steps: [
          { title: 'Read', body: 'Your own numbers first. Then the market.' },
          { title: 'Choose', body: 'Which customers and which markets, and which ones to leave.' },
          { title: 'Plan', body: 'Channels, budget and targets, month by month.' },
          { title: 'Review', body: 'Every month, against the number we agreed.' },
        ],
        example: 'A food brand with three branches decides whether a fourth branch or delivery will grow sales faster.',
        meets: 'The plan names the systems that have to exist before the campaigns start.',
      },
      {
        name: 'Brand building',
        summary: 'Name, identity and voice for a new brand, or a clear one for a brand that has outgrown its first.',
        get: ['A name and a position', 'A visual identity: mark, colour, type, and the rules for using them', 'A written voice, with examples'],
        steps: [
          { title: 'Position', body: 'Who it is for, and what it is not.' },
          { title: 'Name', body: 'A name that can be said, spelled and registered.' },
          { title: 'Design', body: 'The identity, drawn and tested where it will actually be used.' },
          { title: 'Document', body: 'Guidelines that someone else can follow.' },
        ],
        example: 'A new product line gets its name, its packaging and its launch material from one team.',
        meets: 'The identity is built into the website and the applications from the first screen.',
      },
    ],
  },
  {
    line: 'growth',
    lineName: 'Growth',
    other: 'Technology',
    index: '02.2',
    drawing: 'content',
    title: 'Creative and production',
    body: 'The ideas and the material that carry the brand.',
    proof: [],
    items: [
      {
        name: 'Creative direction',
        summary: 'The idea, the look and the script behind a campaign.',
        get: ['One idea a whole campaign can stand on', 'Scripts and storyboards', 'A look that holds across film, photography and design'],
        steps: [
          { title: 'Brief', body: 'What the work has to change, in one sentence.' },
          { title: 'Idea', body: 'Several are written. One is chosen.' },
          { title: 'Script', body: 'Every shot and every line, on paper before the shoot.' },
          { title: 'Direct', body: 'The same person on set and in the edit.' },
        ],
        example: 'A launch film, its shorter cuts for social media and its stills, all from one idea and one shoot.',
        meets: 'Each new idea starts from what the last campaign\u2019s data showed.',
      },
      {
        name: 'Production',
        summary: 'Filming, editing, photography and design.',
        get: ['Films and photographs, shot and finished', 'Designs in every format the campaign needs', 'Source files, organised and handed over'],
        steps: [
          { title: 'Plan', body: 'Shot list, schedule, locations and people.' },
          { title: 'Shoot', body: 'Everything the plan needs, in as few days as possible.' },
          { title: 'Edit', body: 'Cut, colour, sound and graphics.' },
          { title: 'Deliver', body: 'Every format, named and filed.' },
        ],
        example: 'One shoot day planned to give a month of content.',
        meets: 'Every piece carries a tag, so the report shows which film sold.',
      },
    ],
  },
  {
    line: 'growth',
    lineName: 'Growth',
    other: 'Technology',
    index: '02.3',
    drawing: 'campaigns',
    title: 'Marketing',
    body: 'Campaigns judged by the sales they bring.',
    proof: [],
    items: [
      {
        name: 'Digital marketing',
        summary: 'Social media, content and search, run month after month.',
        get: ['A content calendar for each month', 'Accounts managed and answered', 'A monthly report in plain numbers'],
        steps: [
          { title: 'Plan', body: 'The month ahead, agreed before it starts.' },
          { title: 'Make', body: 'Posts, films and articles, produced in batches.' },
          { title: 'Publish', body: 'On schedule, with comments and messages answered.' },
          { title: 'Report', body: 'What grew, what sold, what changes next month.' },
        ],
        example: 'A restaurant\u2019s pages, posts and replies are handled daily, and bookings are counted at the end of the month.',
        meets: 'Followers are sent to pages and applications we built, where a visit can be counted as a sale.',
      },
      {
        name: 'Performance campaigns',
        summary: 'Paid advertising on Meta and Google, judged by the sales it brings.',
        get: ['Campaigns set up, tested and adjusted every week', 'Tracking that follows a click through to a sale', 'A report of spend against return'],
        steps: [
          { title: 'Track', body: 'Measurement is set up before any money is spent.' },
          { title: 'Test', body: 'Small budgets across several audiences and adverts.' },
          { title: 'Scale', body: 'Budget moves to what is selling.' },
          { title: 'Report', body: 'Spent, returned, and what changes next.' },
        ],
        example: 'An advertising budget is moved week by week towards the products the sales system shows are selling.',
        meets: 'The sales figures come from the system, not from the advertising platform.',
      },
    ],
  },
];

export const groupSlug = (group: ServiceGroup) => slugify(group.title);
export const findGroup = (slug: string) => GROUPS.find((group) => groupSlug(group) === slug);

export const itemSlug = (item: ServiceItem) => slugify(item.name);
export const itemHref = (group: ServiceGroup, item: ServiceItem) => `/services/${groupSlug(group)}/${itemSlug(item)}`;

export const servicePage = {
  tour: 'How it runs',
  hint: 'Scroll to go inside',
  take: 'Take the tour',
  arrive: 'Where the route ends',
  back: (title: string) => `All of ${title}`,
  get: 'What you get',
  runs: 'How it runs',
  example: 'For example',
  exampleNote: 'An illustration of the work, not a client case.',
  meets: (other: string) => `Where it meets ${other}`,
  proof: 'From the people we worked with',
  next: 'Next',
  all: 'All services',
  inside: 'On this page',
};
