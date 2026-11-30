export const heuristics = [
  {
    name: 'Visibility of system status',
    goal: 'Deals',
    issue:
      "There's no clear sign that you're signed in as an IKEA Family member, so you can't tell if the lower price is the price you'll actually pay.",
    fix: 'Show a clear "signed in as IKEA Family" message right next to the price, not just at checkout.',
  },
  {
    name: 'Match between system and the real world',
    goal: 'Buying',
    issue:
      "Some product names are Swedish words like BILLY, KALLAX, and POÄNG that don't tell you what the item is. Most of them do have an English description, though.",
    fix: 'Keep pairing Swedish names with plain English everywhere, especially in search results and the cart.',
  },
  {
    name: 'User control and freedom',
    goal: 'Deals and buying',
    issue:
      'The blue "IKEA Family" text looks like a link but does nothing when you click it. Once you get further into checkout, there\'s also no easy way back to edit your cart.',
    fix: 'Make "IKEA Family" a real link or plain text, and keep an "edit cart" option visible at every step.',
  },
  {
    name: 'Consistency and standards',
    goal: 'Buying',
    issue: '"Storage boxes & organization bins" shows up under three different main categories.',
    fix: 'Cut down on duplicate subcategories, or link to one page instead of copying the listing everywhere.',
  },
  {
    name: 'Error prevention',
    goal: 'Buying',
    issue:
      "Customer reports say some delivery limits (items that can't ship together or aren't available in every zip code) don't show up until late in checkout.",
    fix: 'Show shipping and delivery limits on the product page, before the item goes in the cart.',
  },
  {
    name: 'Recognition rather than recall',
    goal: 'Buying',
    issue:
      "Once something is in the cart, some dimensions and materials aren't shown again. I've bought the wrong item before because of this exact thing.",
    fix: 'Show size, color, and material right in the cart and checkout summary.',
  },
  {
    name: 'Flexibility and efficiency of use',
    goal: 'Inspiration and buying',
    issue: 'The "Recommended for you" section feels like generic ads, not anything based on what you looked at.',
    fix: 'Base recommendations on browsing and purchase history, and add a quick reorder option.',
  },
  {
    name: 'Aesthetic and minimalist design',
    goal: 'Buying',
    issue:
      'Product pages bury the basics (price, size, stock) under "shop the look" and related item carousels.',
    fix: 'Keep price, dimensions, and stock above any upsell sections.',
  },
  {
    name: 'Help users recognize, diagnose, and recover from errors',
    goal: 'Buying',
    issue: "Checkout errors don't always say what went wrong or what to do next.",
    fix: 'Use plain error messages with a clear next step, like "try again" or "contact support."',
  },
  {
    name: 'Help and documentation',
    goal: 'Buying',
    issue:
      'Customer service and FAQ links only live in the footer, so they\'re hard to find mid-checkout. There is a helpful chatbot in the bottom corner, though.',
    fix: 'Put a help link right next to the checkout and payment steps.',
  },
]

// Forrester scorecard: [inspiration, deals, buying], each scored -2 to +2
export const forrester = [
  { q: 'Is the content people need there when they need it?', s: [2, 1, 2] },
  { q: 'Do the features people need work where they need them?', s: [2, 1, 2] },
  { q: 'Are menu names clear and not overlapping?', s: [1, 1, -1] },
  { q: 'Is the language easy to understand?', s: [2, -1, 1] },
  { q: 'Are icons and images easy to understand?', s: [2, 2, 1] },
  { q: 'Is the text easy to read?', s: [2, 2, -1] },
  { q: 'Is it obvious what you can click?', s: [1, -1, 1] },
  { q: 'Does the site run well?', s: [1, 2, 1] },
]

export default {
  slug: 'ikea',
  title: 'IKEA.com',
  tagline: 'Usability testing one of the biggest furniture sites out there',
  summary:
    'Can people actually find what they need on IKEA\'s website? I reviewed it myself, compared it to Walmart, and then watched real people try to use it.',
  cover: 'ikea-homepage.jpg',
  coverAlt: 'Annotated screenshot of the IKEA homepage showing its two navigation bars and large rotating banner',
  methods: ['Heuristic evaluation', 'Expert review', 'Competitive analysis', 'Think-aloud usability testing'],
  goal: [
    "IKEA's website does a lot. It has room ideas, deals, a 3D room planner, and thousands of products. Our group wanted to find out where people get stuck when they try to use it.",
  ],
  userGoals: [
    'Find design and style ideas for a home project',
    'Find deals and low prices',
    'Buy furniture and home appliances',
  ],
  role:
    'We were a group of six. I did my own expert reviews first, then helped write the test script and ran one of the six sessions. I also tried to keep the group moving and get people started on each piece.',
  steps: [
    {
      id: 'heuristics',
      title: 'Checking it against the rules',
      method: 'Heuristic evaluation',
      blocks: [
        {
          type: 'p',
          text: "First I went through the site on my own using Nielsen's 10 usability heuristics. These are basic rules that good websites follow, like showing people what's going on and not making them remember stuff. For each one, I wrote down a problem I found and how I'd fix it. Click through them below.",
        },
        { type: 'heuristics' },
        {
          type: 'p',
          text: 'The hardest part was that one problem could fit under a few different rules. I learned to put each issue where it fit best instead of counting the same thing three times.',
        },
      ],
    },
    {
      id: 'scorecard',
      title: 'Scoring the site',
      method: 'Forrester expert review',
      blocks: [
        {
          type: 'p',
          text: "Next I used Forrester's scorecard. It asks 8 questions, and each one gets a score from -2 to +2. I scored every question for all three user goals so I could see which goal had the most trouble.",
        },
        { type: 'forrester' },
        {
          type: 'p',
          text: 'Buying furniture came out the weakest. The subcategories overlap a lot. Storage bins show up in three places, and smart lighting shows up in three more. In my notes I wrote that I would probably just use the search bar. That ended up mattering later.',
        },
      ],
    },
    {
      id: 'competitors',
      title: 'Looking at the competition',
      method: 'Competitive analysis',
      blocks: [
        {
          type: 'p',
          text: "To see if IKEA's problems were normal, each of us reviewed a different competitor using the same questions. I took Walmart's home and furniture section because it goes after the same budget shopper in a totally different way. Walmart's site is plain and all about price, but finding things was easy. I gave its navigation a 10 out of 10. That gave me a good comparison for what easy actually looks like.",
        },
        {
          type: 'image',
          src: 'competitive-review.jpg',
          alt: 'Group competitive review spreadsheet rating Wayfair, Ashley Furniture, Target, and Walmart on home page, look, features, information, and navigation',
          caption: 'Our group review. Each of us rated a different competitor on the same five areas.',
        },
      ],
    },
    {
      id: 'script',
      title: 'Writing the test',
      method: 'Think-aloud script and scenarios',
      blocks: [
        {
          type: 'p',
          text: "We wrote a script for a think-aloud test, where people say what they're thinking out loud while they click around. The intro was meant to take the pressure off. We told people we were testing the site, not them.",
        },
        {
          type: 'p',
          text: "The biggest choice we made was giving every task a real limit. Spend $1,000 on a studio apartment. Find a black couch that's on sale and fits a 96-inch space. Get a 24-inch dishwasher delivered in five days. Limits like that make people use filters and search the way they would in real life. We also never told anyone which menu or feature to use, so we could see where they'd go on their own.",
        },
        {
          type: 'image',
          src: 'ikea-script.jpg',
          alt: 'First page of the IKEA user script with the introduction, first impression questions, and four scenarios',
          caption: 'The first page of our script.',
          narrow: true,
        },
      ],
    },
    {
      id: 'sessions',
      title: 'Running the sessions',
      method: 'Moderating',
      blocks: [
        {
          type: 'p',
          text: "Each of us ran one session. I practiced the think-aloud demo first, because talking through your own clicking feels weird until you've done it a few times. I also had to stop myself from helping. When someone pauses, you want to jump in, but the pause is the data.",
        },
        {
          type: 'p',
          text: 'My participant found the 3D room planner in about 15 to 20 seconds with zero wrong turns, one of the fastest in the group.',
        },
        {
          type: 'stats',
          items: [
            { value: '15-20s', label: 'to find the 3D planner' },
            { value: '0', label: 'wrong turns' },
            { value: '0', label: 'hints needed' },
          ],
        },
      ],
    },
    {
      id: 'findings',
      title: 'Making sense of it',
      method: 'Tally sheet and findings',
      blocks: [
        {
          type: 'p',
          text: 'We tracked every task on a shared tally sheet: wrong turns, how many hints people needed, and anything they said. Then we looked for patterns across all six people and wrote each finding as "users feel X about Y because Z." That kept us focused on what people did, not just what they said.',
        },
        {
          type: 'image',
          src: 'ikea-tally.jpg',
          alt: 'Tally spreadsheet for the 3D planner task showing wrong turns, prompts, and comments for each participant',
          caption: 'Tally sheet for the 3D planner task. Participant names removed.',
        },
        {
          type: 'findings',
          items: [
            {
              stat: '3 of 6',
              title: 'The menus felt like too much',
              body: 'Half our participants wanted to start with search right away. The couch task, where we nudged people toward the menu, had 5 wrong turns.',
              quote: "I'm literally just gonna search couch cause this is all super overwhelming.",
            },
            {
              stat: '4 ways',
              title: 'Too many paths to the same place',
              body: 'People found the couch four different ways because the same categories show up all over the menus. This is the same overlap I flagged in my expert review.',
            },
            {
              stat: '5 of 6',
              title: "People loved the 3D planner but wouldn't find it alone",
              body: "Once they knew it existed, most people found it fast and liked it. But it isn't on the homepage or in the main menu, so a normal shopper would probably miss it.",
              quote: 'The 3D planning tool was really cool, it was definitely one of the highlights of my experience.',
            },
          ],
        },
        {
          type: 'pair',
          items: [
            { src: 'ikea-two-navbars.jpg', alt: 'Slide showing the two separate navigation bars on the IKEA homepage', label: 'Two menus on one homepage' },
            { src: 'ikea-3d-planner.jpg', alt: 'Slide showing the clicks needed to reach the 3D planner from the homepage', label: 'The path to the 3D planner' },
          ],
          caption: 'Slides from our findings presentation.',
        },
      ],
    },
    {
      id: 'next',
      title: "What I'd add next",
      method: 'Human behavior research',
      blocks: [
        {
          type: 'p',
          text: "For my human behavior research piece, I looked at tools that measure what people don't say out loud.",
        },
        {
          type: 'sensors',
          items: [
            { icon: 'eye', name: 'Eye tracking', what: 'Shows where people look', use: 'Would show which of the 34 menu buttons people actually notice.' },
            { icon: 'pulse', name: 'GSR', what: 'A skin sensor that picks up stress', use: 'Would show the moment the homepage starts feeling like too much.' },
            { icon: 'face', name: 'Facial expressions', what: 'Catches confusion or frustration', use: "Would catch the frown people don't say out loud." },
          ],
        },
        {
          type: 'p',
          text: 'Hearing someone say "this is overwhelming" is useful. A heat map showing exactly where their eyes got lost on the homepage would be even better, and it would back up our first finding with hard numbers.',
        },
      ],
    },
  ],
  reflection: [
    {
      label: 'What worked',
      text: 'Doing the expert reviews before the test. They gave us a list of things to watch for, and the users ran into most of them.',
    },
    {
      label: 'What was hard',
      text: "Our deals findings were weak. Hardly anyone struggled there, so we didn't have proof. We cut them instead of forcing them in.",
    },
    {
      label: "What I'd change",
      text: 'Mix up the order of the tasks for each person. One participant found the 3D planner during the first task, so the planner task was easy for them later.',
    },
    {
      label: "What I'm keeping",
      text: 'Tasks with a real limit, like a budget or a size. They show way more than telling someone to just look around.',
    },
  ],
}
