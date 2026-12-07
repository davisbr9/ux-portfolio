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
  cover: 'ikea.jpg',
  coverAlt: 'The blue and yellow IKEA logo over a bright living room with a light blue sectional, white shelves, and a rattan chair',
  methods: ['Heuristic evaluation', 'Expert review', 'Competitive analysis', 'Think-aloud usability testing'],
  goal: [
    "The goal of this project was to design a usability study for a digital media redesign and to practice the most important UX research methods used in most interaction design projects. Our group was assigned IKEA's website.",
  ],
  userGoalsIntro:
    "Defining user goals was our first step. It helped us understand what someone would actually want to accomplish on IKEA's site, and every method after this was built around these three goals.",
  userGoals: [
    'Find design and style ideas for a home project',
    'Find deals and low prices',
    'Buy furniture and home appliances',
  ],
  role:
    "I worked in a group of six and completed my own Nielsen and Forrester evaluations of IKEA's website. I also evaluated Walmart's website for our competitive analysis, helped develop our usability testing script, and moderated one of our six sessions. Throughout the project, I helped organize the group's work and get each assignment started.",
  steps: [
    {
      id: 'heuristics',
      title: 'Heuristic evaluation',
      method: "Nielsen's 10 heuristics",
      blocks: [
        {
          type: 'p',
          text: "I started by reviewing IKEA's website on my own using Nielsen's 10 usability heuristics. These gave me a set of guidelines to evaluate how easy the site was to navigate and use. I looked for problems that could get in the way of the three user goals we had identified and came up with potential solutions for each one.",
        },
        { type: 'heuristics' },
        {
          type: 'p',
          text: 'One thing I struggled with was figuring out which heuristic a problem belonged under. Some issues, like having the same product category in multiple menus, could relate to more than one guideline. I tried to focus on the main issue rather than count it multiple times.',
        },
      ],
      bridge: 'The heuristics showed me what was wrong. Next I wanted a score to see which user goal had the most problems.',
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
          text: 'Buying furniture received my lowest score, largely because of how the menus were organized. There were several categories that appeared in multiple places, which made it difficult to know where to start. I noted that I would probably rely on the search bar instead. It was interesting to see some of our participants do the same thing later in testing.',
        },
      ],
      bridge: 'Scoring IKEA by itself only told me so much, so I compared it to a competitor.',
    },
    {
      id: 'competitors',
      title: 'Competitive analysis',
      method: 'Comparing IKEA to Walmart',
      blocks: [
        {
          type: 'p',
          text: "Each group member evaluated a different competitor using the same criteria so we could compare IKEA with other furniture retailers. I evaluated Walmart because it also serves customers looking for affordable furniture. I found Walmart's navigation much easier to use and gave it a 10 out of 10 in that category. Comparing the two websites helped me see how much the organization of a menu can affect the shopping experience.",
        },
        {
          type: 'image',
          src: 'competitive-review.jpg',
          alt: 'Group competitive review spreadsheet rating Wayfair, Ashley Furniture, Target, and Walmart on home page, look, features, information, and navigation',
          caption: 'Our group review. Each of us rated a different competitor on the same five areas.',
        },
      ],
      bridge: 'After reviewing the sites ourselves, we needed to see how real people would use IKEA.',
    },
    {
      id: 'script',
      title: 'Writing the script',
      method: 'Think-aloud script and scenarios',
      blocks: [
        {
          type: 'p',
          text: "We wrote a script for a think-aloud test, where people say what they're thinking out loud while they click around.",
        },
        {
          type: 'p',
          text: 'We wanted our tasks to be similar to situations someone might actually encounter when shopping for furniture. For example, we asked people to find a black couch on sale that fits a 96-inch space and a 24-inch dishwasher that could be delivered within five days. These requirements gave people a reason to use the different features on the site and helped us see where they ran into problems.',
        },
        {
          type: 'p',
          text: "We wrote our scenarios so they didn't give away the end goal or name a specific menu or feature. We wanted to see where people went on their own, so we could go back and compare what each person did. We also never told participants whether they could or couldn't use the search bar, because we wanted to see which way was easiest for them. After practicing the script in class, we got feedback from another group and changed the wording to make some of the tasks clearer for our real sessions.",
        },
        {
          type: 'image',
          src: 'ikea-script.jpg',
          alt: 'First page of the IKEA user script with the introduction, first impression questions, and the first two scenarios',
          caption: 'The first page of our script.',
          narrow: true,
        },
      ],
      bridge: 'With the script ready, each of us ran a session.',
    },
    {
      id: 'sessions',
      title: 'Moderating the sessions',
      method: 'Think-aloud sessions',
      blocks: [
        {
          type: 'p',
          text: 'We practiced moderating in class before running our real sessions. I practiced the think-aloud process so I felt more comfortable explaining it to my participant, and practicing made the conversation sound more natural instead of like I was reading straight from the script.',
        },
        {
          type: 'p',
          text: "Each group member then moderated one real session. Mine took about 15 minutes. One of the harder parts was knowing when to step in. I wanted to help when my participant got stuck, but I also wanted to see how they would work through the problem on their own. It showed me what it's like to take something we practiced in a classroom and do it with a real person.",
        },
      ],
      bridge: 'Once all six sessions were done, we put everything in one place to look for patterns.',
    },
    {
      id: 'findings',
      title: 'Making sense of it',
      method: 'Tally sheet and findings',
      blocks: [
        {
          type: 'p',
          text: "After our sessions, we put everyone's results into a shared tally sheet so we could compare the number of wrong turns, prompts, and comments across participants. We looked for issues that came up in multiple sessions and used our observations and participant comments to explain each finding.",
        },
        {
          type: 'image',
          src: 'ikea-tally.jpg',
          alt: 'Tally spreadsheet for the 3D planner task showing wrong turns, prompts, and comments for each participant',
          caption: 'Tally sheet for the 3D planner task. Participant names removed.',
        },
        {
          type: 'p',
          text: 'My participant found the empty room in the 3D planner within 15 to 20 seconds with zero wrong turns.',
        },
        {
          type: 'stats',
          items: [
            { value: '15-20s', label: 'to find an empty room in the 3D planner' },
            { value: '0', label: 'wrong turns' },
            { value: '0', label: 'prompts needed' },
          ],
        },
        {
          type: 'findings',
          items: [
            {
              stat: '3 of 6',
              title: 'The menus felt like too much',
              body: "Half our participants wanted to start with search right away. In the couch task, there were 5 wrong turns. The wording in our findings presentation may have been misleading, but we never told participants whether they could or couldn't use the search bar.",
              quote: "I'm literally just gonna search couch cause this is all super overwhelming.",
            },
            {
              stat: '4 starting points',
              title: 'Too many paths to the same place',
              body: 'People found the couch four different ways because the same categories show up all over the menus. This is the same overlap I flagged in my expert review.',
            },
            {
              stat: '5 of 6',
              title: 'The 3D planner was useful but hard to discover',
              body: "Five of our six participants were able to find the planner once they knew it existed, and they responded positively to it. Since it wasn't easy to spot from the homepage or main navigation, I think it would be worth testing whether shoppers can discover it without being told about it.",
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
      bridge: 'Our think-aloud data only showed what people said and did, which got me thinking about what we were missing.',
    },
    {
      id: 'next',
      title: 'Human behavior research',
      method: 'Biosensors',
      blocks: [
        {
          type: 'p',
          text: "For my human behavior research assignment, I looked at how biosensors could help us understand why people did what they did during our IKEA test, not just what they did. A think-aloud only tells us what someone says and does on the screen. People don't always say when they're confused, they often can't remember where they looked, and talking out loud can change how they act.",
        },
        {
          type: 'sensors',
          items: [
            {
              icon: 'eye',
              name: 'Eye tracking',
              what: 'Shows where someone looks, for how long, and in what order.',
              use: "On the homepage, I'd want to know if people's eyes went to the search bar and menu first or got pulled toward the banners. In the couch task, it would show if people looked at the filter panel and missed it, or never looked there at all.",
            },
            {
              icon: 'pulse',
              name: 'GSR',
              what: 'Measures small changes in sweat that show stress or excitement.',
              use: "It can tell us when someone reacted, but not what they felt. I'd focus on the homepage first impression, since people described it as too much.",
            },
            {
              icon: 'face',
              name: 'Facial expressions',
              what: 'Reads expressions to help explain a reaction.',
              use: 'Paired with GSR, it could help explain why someone reacted the way they did.',
            },
          ],
        },
        {
          type: 'p',
          text: "The tool I'd most want to try is eye tracking. Three of our six participants said the homepage felt overwhelming, and our team felt the ads and pop-ups were distracting. Eye tracking would show whether people were looking at what we wanted them to look at. We could even write new scenarios around where we want people to look and score how often they get distracted.",
        },
        {
          type: 'image',
          src: 'ikea-homepage.jpg',
          alt: 'Findings slide about initial impressions showing the IKEA homepage with notes on its 10 top buttons, a second navigation bar with 24 buttons, and large moving images, and saying 3 users found it overwhelming',
          caption: 'Our initial impressions slide. Three participants felt the homepage was overwhelming.',
        },
      ],
      bridge: "Putting it all together, here's what I'd suggest to IKEA.",
    },
    {
      id: 'recommend',
      title: "What I'd recommend",
      method: 'Recommendations',
      blocks: [
        {
          type: 'p',
          text: "These are my suggestions based on our testing. We didn't build or test any of them.",
        },
        {
          type: 'recs',
          items: [
            { title: 'Simplify the product categories', body: 'Cut down on categories that appear in multiple menus so people know where to start.', ties: 'Ties to findings 1 and 2' },
            { title: 'Make the 3D planner easier to find', body: 'Put a link to it on the homepage or in the main menu.', ties: 'Ties to finding 3' },
            { title: 'Test it again', body: 'Try a revised menu with new participants and compare wrong turns and prompts to our first round. This time, see if people can find the planner without being told it exists.' },
          ],
        },
      ],
    },
  ],
  reflection: [
    {
      label: 'What worked',
      text: 'I liked doing the expert reviews before we started testing. Going through the site myself gave me a better idea of what to look for when I was watching someone else use it. The issues we found with the menus ended up being useful during our testing.',
    },
    {
      label: 'What was hard',
      text: "It was harder to come up with findings for the deals section because we didn't see many people struggle with it. We decided to leave out those findings rather than make a recommendation we couldn't really support.",
    },
    {
      label: "What I'd change",
      text: "If I were to do this again, I'd change the order of the tasks for different participants. One person had already found the 3D planner during an earlier task, so it was much easier for them to find it later. I would want to see how easily someone could find it without having seen it before.",
    },
    {
      label: "What I'm keeping",
      text: 'I would keep using scenarios with specific budgets, dimensions, or delivery requirements. Giving people an actual goal made the tasks more realistic and gave us a better idea of how they would shop on their own.',
    },
  ],
}
