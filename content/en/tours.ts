import type { Block } from '@/components/service/blocks';

// What each service's tour shows. One entry per service, four screens per entry, in the same order as the
// service's steps in services.ts. The tour takes the visitor inside the thing being made: a phone for an app,
// a browser for a website, the system's own window for software, a board for work that has no screen.
// Every figure and name on these screens is a made-up illustration of an interface, not a client result.

export type TourScreen = {
  /** wire: drawn as structure only. solid: drawn, then filled in. */
  look: 'wire' | 'solid';
  /** One or more pages. With several, the device moves from one to the next as the step is scrolled. */
  pages: Block[][];
  /** A second window beside the device: the system, the team or the source the device is talking to. */
  side?: { title: string; blocks: Block[] };
};

export type TourPlan = { shell: 'phone' | 'browser' | 'window' | 'board'; name: string; screens: TourScreen[] };

const rows = (items: string[], tick?: boolean | number[], strike?: boolean): Block => ({ t: 'rows', items, tick, strike });
const note = (text: string): Block => ({ t: 'note', text });
const title = (text: string): Block => ({ t: 'title', text });
const bar = (text: string): Block => ({ t: 'bar', title: text });
const cards = (labels: string[], pick?: number | 'all'): Block => ({ t: 'cards', labels, pick });
const table = (head: string[], body: string[][]): Block => ({ t: 'table', head, rows: body });

export const TOURS: Record<string, TourPlan> = {
  'Custom software': {
    shell: 'window',
    name: 'Quotes',
    screens: [
      { look: 'wire', pages: [[title('How the work runs today'), rows(['Take the order', 'Check the stock by phone', 'Price it in a spreadsheet', 'Type the quote again'], true), note('Written down with the people who do it')]] },
      { look: 'wire', pages: [[bar('Quotes'), cards(['Orders', 'Stock', 'Quotes']), table(['Item', 'In stock', 'Price'], [['Item', 'Number', 'Number'], ['Item', 'Number', 'Number']]), { t: 'button', label: 'New quote' }]] },
      {
        look: 'solid',
        pages: [
          [bar('Stage 1: orders'), table(['Order', 'Customer', 'Status'], [['0142', 'Harbour Foods', 'New'], ['0141', 'North Mills', 'Priced'], ['0140', 'Delta Pack', 'Sent']]), note('In use before stage 2 starts')],
          [bar('Stage 2: quotes'), cards(['Stock checked', 'Price set', 'Quote sent'], 'all'), { t: 'button', label: 'New quote' }, note('One screen. No retyping.')],
        ],
      },
      { look: 'solid', pages: [[bar('Running'), rows(['Hosting', 'Monitoring', 'Changes on request'], true), { t: 'bars' }, { t: 'toast', text: 'Change released. Nothing went down.' }]] },
    ],
  },
  'Websites and web platforms': {
    shell: 'browser',
    name: 'yourcompany.com',
    screens: [
      { look: 'wire', pages: [[title('What each page must do'), { t: 'nodes', labels: ['Home', 'Product', 'Enquiry', 'Sale'], linked: false }, rows(['Home: say it in one line', 'Product: answer the first question', 'Enquiry: ask only what is needed'])]] },
      { look: 'wire', pages: [[bar('Home'), title('Your headline'), { t: 'hero', label: 'Picture' }, cards(['Product', 'Product', 'Product']), { t: 'button', label: 'Enquire' }]] },
      {
        look: 'solid',
        pages: [[bar('Home'), title('Your headline'), { t: 'hero', label: 'Picture' }, cards(['Product', 'Product', 'Product']), { t: 'button', label: 'Enquire' }]],
        side: { title: 'Content system', blocks: [rows(['Pages', 'Products', 'Articles'], true), note('Your team edits it. Not us.')] },
      },
      { look: 'solid', pages: [[bar('Enquiries'), title('Where each one came from'), { t: 'bars', labels: ['Search', 'Adverts', 'Social', 'Direct'] }, rows(['Source, page and time on every enquiry'], true)]] },
    ],
  },
  'Mobile applications': {
    shell: 'phone',
    name: 'Your app',
    screens: [
      { look: 'wire', pages: [[title('It must do three things well'), rows(['Order', 'Pay', 'Track'], true), rows(['Loyalty points', 'Reviews', 'Chat'], undefined, true), note('Everything else waits')]] },
      {
        look: 'wire',
        pages: [
          [bar('Menu'), { t: 'hero', label: 'Dish' }, cards(['Dish', 'Dish']), { t: 'tabs', labels: ['Menu', 'Order', 'Track'] }],
          [bar('Your order'), rows(['1 × Dish', '1 × Drink']), { t: 'button', label: 'Pay' }, { t: 'tabs', labels: ['Menu', 'Order', 'Track'] }],
          [bar('Track'), { t: 'hero', label: 'Map', tall: true }, rows(['Preparing', 'On the way'], [0]), { t: 'tabs', labels: ['Menu', 'Order', 'Track'] }],
        ],
      },
      {
        look: 'solid',
        pages: [[bar('Your order'), { t: 'hero', label: 'Dish' }, rows(['1 × Dish', '1 × Drink']), { t: 'button', label: 'Pay' }, { t: 'tabs', labels: ['Menu', 'Order', 'Track'] }]],
        side: { title: 'Kitchen system', blocks: [table(['Order', 'Status'], [['0142', 'New'], ['0141', 'Cooking'], ['0140', 'Ready']]), note('The order arrives here by itself')] },
      },
      { look: 'solid', pages: [[{ t: 'store', name: 'Your app' }, rows(['1.0 Launch', '1.1 Reorder in one tap', '1.2 Faster checkout'], [0]), { t: 'calendar' }, { t: 'toast', text: 'Version 1.1 is ready to install.' }]] },
    ],
  },
  'ERP systems': {
    shell: 'window',
    name: 'Company system',
    screens: [
      { look: 'wire', pages: [[title('Where the numbers disagree'), table(['Item', 'Stock sheet', 'Accounts'], [['Item A', '120', '118'], ['Item B', '64', '64'], ['Item C', '31', '40']]), note('Three files. Three answers.')]] },
      { look: 'wire', pages: [[bar('Setup'), { t: 'nodes', labels: ['Purchasing', 'Stock', 'Sales', 'Accounts'] }, cards(['Your approval steps', 'Your price lists', 'Your reports'])]] },
      {
        look: 'solid',
        pages: [[bar('Moving the data'), table(['Records', 'Moved', 'Checked'], [['Customers', 'Yes', 'Yes'], ['Items', 'Yes', 'Yes'], ['Open orders', 'Yes', 'Now']]), note('Line by line')]],
        side: { title: 'Old files', blocks: [rows(['stock.xlsx', 'orders.xlsx', 'invoices.xlsx'], undefined, true)] },
      },
      { look: 'solid', pages: [[bar('Live'), title('One set of numbers'), cards(['Stock', 'Sales', 'Accounts'], 'all'), { t: 'bars' }, { t: 'toast', text: 'Old and new agree. The old system is switched off.' }]] },
    ],
  },
  'Systems integration': {
    shell: 'board',
    name: 'Your systems',
    screens: [
      { look: 'wire', pages: [[title('Every system, and who retypes what'), { t: 'nodes', labels: ['Online shop', 'Accounts', 'Warehouse', 'Delivery'], linked: false }, rows(['Orders typed again into accounts', 'Stock checked by phone', 'Delivery booked by hand'])]] },
      { look: 'solid', pages: [[title('Entered once'), { t: 'nodes', labels: ['Online shop', 'Accounts', 'Warehouse', 'Delivery'] }, rows(['Order creates the invoice', 'Invoice reserves the stock', 'Stock books the delivery'], true)]] },
      { look: 'solid', pages: [[title('Real records, end to end'), table(['Order', 'Shop', 'Accounts', 'Warehouse'], [['0142', 'Yes', 'Yes', 'Yes'], ['0143', 'Yes', 'Yes', 'Yes'], ['0144', 'Yes', 'Yes', 'Now']])]] },
      { look: 'solid', pages: [[title('Watched'), rows(['Shop to accounts', 'Accounts to warehouse', 'Warehouse to delivery'], true), { t: 'bars' }, { t: 'toast', text: 'A connection failed at 03:10. Fixed before opening time.' }]] },
    ],
  },
  'AI applications': {
    shell: 'phone',
    name: 'Assistant',
    screens: [
      { look: 'wire', pages: [[title('One job'), rows(['Answer product questions', 'Sort enquiries', 'Draft quotes'], [0]), note('Where the time saved can be counted')]] },
      { look: 'solid', pages: [[title('What it works from'), table(['Source', 'Cleaned'], [['Catalogue', 'Yes'], ['Price list', 'Yes'], ['Past answers', 'Yes']]), note('Nothing it should not see')]] },
      {
        look: 'solid',
        pages: [[bar('Assistant'), { t: 'chat', msgs: [['them', 'Is the 40 mm valve in stock?'], ['us', 'Yes. It is in the main warehouse.'], ['them', 'Can I have a discount on 500?'], ['us', 'I am passing this to the sales team.']] }]],
        side: { title: 'Its limits', blocks: [rows(['Answers from the catalogue only', 'No prices outside the list', 'Hands over when not sure'], true)] },
      },
      { look: 'solid', pages: [[title('Checked by a person'), { t: 'bars', labels: ['Answered alone', 'Handed over'] }, rows(['Every answer logged', 'A sample read each week'], true)]] },
    ],
  },
  'Process automation': {
    shell: 'window',
    name: 'Tasks',
    screens: [
      { look: 'wire', pages: [[title('How often, how long'), table(['Task', 'Each week', 'Minutes'], [['Sales report', '1', '90'], ['Invoice reminders', '25', '4'], ['Stock check', '5', '20']])]] },
      { look: 'solid', pages: [[title('Most hours first'), { t: 'bars', mode: 'down', labels: ['Reminders', 'Stock check', 'Sales report'] }, note('The biggest cost is automated first')]] },
      { look: 'solid', pages: [[bar('Sales report'), { t: 'nodes', labels: ['Monday 07:00', 'Build report', 'Send'] }, rows(['Tested on last month’s real figures'], true), { t: 'toast', text: 'Sales report sent before the meeting.' }]] },
      { look: 'solid', pages: [[title('Hours given back'), { t: 'bars' }, rows(['Counted, not estimated'], true)]] },
    ],
  },
  'Growth strategy': {
    shell: 'window',
    name: 'Growth plan',
    screens: [
      { look: 'solid', pages: [[title('Your own numbers first'), { t: 'bars' }, cards(['Sales by product', 'Sales by channel', 'Repeat customers'])]] },
      { look: 'solid', pages: [[title('One is chosen. One is left.'), cards(['A fourth branch', 'Delivery'], 1), note('Which customers, which markets')]] },
      { look: 'solid', pages: [[bar('The plan'), { t: 'calendar' }, rows(['Channels', 'Budget', 'Target'], true)]] },
      { look: 'solid', pages: [[title('Against the number we agreed'), { t: 'bars', mode: 'target' }, rows(['Reviewed every month'], true)]] },
    ],
  },
  'Brand building': {
    shell: 'board',
    name: 'Brand',
    screens: [
      { look: 'wire', pages: [[title('Position'), cards(['Who it is for', 'What it is not'], 'all'), note('One page, agreed')]] },
      { look: 'wire', pages: [[title('A name has to pass'), rows(['Said out loud', 'Spelled after hearing it once', 'Registered'], true)]] },
      { look: 'solid', pages: [[title('The identity'), { t: 'brand' }, { t: 'hero', label: 'On the pack, the sign, the screen' }]] },
      { look: 'solid', pages: [[title('Guidelines'), rows(['Mark', 'Colour', 'Type', 'Voice'], true), { t: 'button', label: 'Guidelines.pdf' }, note('So someone else can follow them')]] },
    ],
  },
  'Creative direction': {
    shell: 'board',
    name: 'Campaign',
    screens: [
      { look: 'wire', pages: [[title('The brief'), rows(['Who it is for', 'What must change', 'How we will know'], true)]] },
      { look: 'solid', pages: [[title('Several written. One chosen.'), cards(['Idea one', 'Idea two', 'Idea three'], 1)]] },
      { look: 'wire', pages: [[title('Every shot, on paper'), { t: 'film' }, rows(['Shot 1: the problem', 'Shot 2: the product', 'Shot 3: the line'])]] },
      { look: 'solid', pages: [[title('On set and in the edit'), { t: 'film', edit: true }, note('The same person, start to finish')]] },
    ],
  },
  Production: {
    shell: 'board',
    name: 'Shoot',
    screens: [
      { look: 'wire', pages: [[title('The plan'), { t: 'calendar' }, rows(['Shot list', 'Locations', 'People'], true)]] },
      { look: 'solid', pages: [[title('The shoot'), { t: 'film' }, note('Everything the plan needs, in as few days as possible')]] },
      { look: 'solid', pages: [[title('The edit'), { t: 'film', edit: true }, rows(['Cut', 'Colour', 'Sound', 'Graphics'], true)]] },
      { look: 'solid', pages: [[title('Handed over'), rows(['Film, wide', 'Short cuts, vertical', 'Stills', 'Source files'], true), { t: 'button', label: 'All files, named' }]] },
    ],
  },
  'Digital marketing': {
    shell: 'phone',
    name: 'Your page',
    screens: [
      { look: 'wire', pages: [[title('The month ahead'), { t: 'calendar' }, note('Agreed before it starts')]] },
      { look: 'solid', pages: [[title('Made in batches'), cards(['Post', 'Film']), { t: 'film' }]] },
      { look: 'solid', pages: [[bar('Your page'), { t: 'hero', label: 'Today’s post' }, { t: 'chat', msgs: [['them', 'Are you open on Friday?'], ['us', 'Yes, until midnight.']] }, { t: 'toast', text: 'Posted on schedule.' }]] },
      { look: 'solid', pages: [[title('The month, in numbers'), { t: 'bars' }, rows(['What grew', 'What sold', 'What changes next'], true)]] },
    ],
  },
  'Performance campaigns': {
    shell: 'window',
    name: 'Campaigns',
    screens: [
      { look: 'wire', pages: [[title('Measure first'), { t: 'nodes', labels: ['Advert', 'Page', 'Order', 'Sale'] }, note('Before any money is spent')]] },
      { look: 'solid', pages: [[title('Small budgets first'), cards(['Audience A', 'Audience B', 'Audience C'], 2), note('Several adverts, several audiences')]] },
      {
        look: 'solid',
        pages: [[bar('Budget'), { t: 'bars' }, rows(['Budget moves to what is selling'], true)]],
        side: { title: 'Sales system', blocks: [table(['Product', 'This week'], [['Product A', 'Selling'], ['Product B', 'Slow']]), note('The truth comes from here')] },
      },
      { look: 'solid', pages: [[title('One report'), rows(['Spent', 'Returned', 'What changes next'], true), { t: 'bars', mode: 'target' }]] },
    ],
  },
};
