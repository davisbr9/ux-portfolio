export default {
  slug: 'design-platforms',
  title: 'Design Platforms',
  tagline: 'Interviewing student designers about the tools they use',
  summary:
    'How do student designers actually use tools like Figma, and where do they get stuck? We interviewed them, sorted through what they said, and built a persona from it.',
  cover: 'affinity-map.jpg',
  coverAlt: 'Whiteboard affinity map with pink and orange sticky notes grouped around the words Design Platforms',
  methods: ['In-depth interviews', 'Coding', 'Affinity mapping', 'Card sorting', 'Persona', 'Journey map'],
  goal: [
    'Figma is a big deal in the design world, but most students bounce between Figma, Canva, and Google Slides. We wanted to understand how student designers really work, what slows them down, and what keeps them coming back to a tool.',
  ],
  userGoals: [],
  role:
    'Same setup as IKEA, a group of six. I wrote my own interview guide, ran an interview, coded the data with the group, and helped build the persona and journey map.',
  steps: [
    {
      id: 'questions',
      title: 'Asking the right questions',
      method: 'Research questions',
      blocks: [
        {
          type: 'p',
          text: 'My first research question was "What features in Figma do users care about the most?" The problem is that it\'s a question about the product, not the people. Our readings kept saying to focus on people\'s goals, habits, and frustrations.',
        },
        {
          type: 'compare',
          before: 'What features in Figma do users care about the most, and why?',
          after: 'What frustrations come up when students try to organize their thinking visually or share it with others?',
        },
      ],
    },
    {
      id: 'guide',
      title: 'Writing the interview guide',
      method: 'Interview guide',
      blocks: [
        {
          type: 'p',
          text: 'I wrote six main questions that start easy and get deeper as they go. The first ones are simple, like "walk me through the last time you had to organize a bunch of ideas." The last ones ask what they would change.',
        },
        {
          type: 'p',
          text: 'I stayed away from leading questions like "what\'s most frustrating," because "tell me about a time" gets real stories instead of opinions. I also kept Figma\'s name out of the questions so nobody felt like they were being quizzed on a tool.',
        },
        {
          type: 'image',
          src: 'interview-guide.jpg',
          alt: 'First page of the in-depth interview guide with two research questions and six interview questions',
          caption: 'My interview guide.',
          narrow: true,
        },
      ],
    },
    {
      id: 'practice',
      title: 'Practicing on Taylor Swift',
      method: 'Coding practice',
      blocks: [
        {
          type: 'p',
          text: 'Before coding our own interviews, we practiced on a Taylor Swift interview. Coding just means tagging what someone said with short labels so you can find patterns later.',
        },
        {
          type: 'p',
          text: 'This is where the difference between two kinds of codes finally clicked for me. Descriptive codes say what someone did. Interpretive codes say why they did it. You need both, or you end up with a list of facts and no insight.',
        },
        {
          type: 'codeExample',
          quote: 'I check my bank app every morning before I get out of bed.',
          descriptive: 'Checks bank app daily',
          interpretive: 'Wants reassurance about money',
        },
      ],
    },
    {
      id: 'coding',
      title: 'Coding our interviews',
      method: 'Thematic coding',
      blocks: [
        {
          type: 'p',
          text: 'Then we coded our own transcripts the same way. A few codes kept showing up across different people:',
        },
        {
          type: 'codes',
          items: [
            'Too many tools overwhelm users',
            'Experience enables advanced tools',
            'Users prefer quick answers',
            'AI supports troubleshooting',
            'Lack of instruction creates frustration',
            'Easy sharing supports collaboration',
            'File transfers slow workflows',
          ],
        },
      ],
    },
    {
      id: 'affinity',
      title: 'Affinity mapping',
      method: 'Affinity diagram',
      blocks: [
        {
          type: 'p',
          text: 'We wrote every code on a sticky note and grouped them on a whiteboard around one idea: design platforms. Groups formed around simplicity, usability, tutorials, AI, sharing, and one big group we called barrier of entry.',
        },
        {
          type: 'image',
          src: 'affinity-map.jpg',
          alt: 'Affinity map on a whiteboard with clusters labeled Simplicity, UX/UI, Tools, Sharability, Tutorials, Usability, AI, Use cases, Barrier of Entry, Assets, and Frustration',
          caption: 'Our affinity map. Each sticky note is one code from an interview.',
        },
        {
          type: 'p',
          text: 'When we drew arrows between the groups, a lot of them led back to that barrier. That told us most of the frustration starts before people even get good at the tool.',
        },
      ],
    },
    {
      id: 'themes',
      title: 'Three big themes',
      method: 'Findings',
      blocks: [
        {
          type: 'themes',
          items: [
            {
              title: 'Tools should grow with you',
              body: 'Beginners want simple tools. Experienced designers want more control without extra steps.',
              quote: "When I was a freshman, I preferred the simpler platforms because I didn't really know what I was doing yet.",
              who: 'Senior, ETBD major',
            },
            {
              title: 'People want quick help',
              body: 'When they get stuck, people leave the app for Google, AI, or YouTube. They just want a fast answer.',
              quote: 'I just want the quick answer so I can get back and finish my assignment.',
              who: 'Interview participant',
            },
            {
              title: 'Sharing has to be easy',
              body: 'If sharing takes extra steps, people switch to a tool where it doesn\'t.',
              quote: "That's honestly why we all go to Canva, because you just hit share, copy the link, drop it in the group text.",
              who: 'Interview participant',
            },
          ],
        },
      ],
    },
    {
      id: 'cardsort',
      title: 'Card sorting',
      method: 'Card sort',
      blocks: [
        {
          type: 'p',
          text: 'We also did a card sort, where you group a stack of cards into categories that make sense. We organized ours by timeline and by how related the cards were to each other.',
        },
        {
          type: 'p',
          text: "We tried to keep each group to 6 or 7 cards at most. Once a category gets bigger than that, it stops being useful, because people can't scan it quickly.",
        },
        {
          type: 'image',
          src: 'card-sort.jpg',
          alt: 'Our card sort with cards grouped into categories',
          caption: 'Our card sort.',
        },
      ],
    },
    {
      id: 'persona',
      title: 'Building Katie',
      method: 'Persona',
      blocks: [
        {
          type: 'p',
          text: 'We turned everything into a persona, which is a made-up person based on real research. It gives the team someone specific to design for. Ours is Katie Rittinger, a 24-year-old junior UX/UI designer in Charlotte who juggles 3 to 4 client projects in Figma.',
        },
        {
          type: 'p',
          text: 'Another group in class reviewed our first version and helped us make her more realistic. "Bachelor\'s degree" became a B.A. in Marketing and Graphic Design. "A mid-sized marketing agency" got an actual name. Her quote changed from wanting her workflow "as intuitive" as her designs to "as effective," because her real problems are time and staying organized, not ease of use.',
        },
        {
          type: 'pair',
          items: [
            { src: 'persona-before.jpg', alt: 'First version of the Katie Rittinger persona before peer feedback', label: 'Before feedback' },
            { src: 'persona-after.jpg', alt: 'Final version of the Katie Rittinger persona after peer feedback', label: 'After feedback' },
          ],
          caption: 'Click either one to see it full size.',
        },
      ],
    },
    {
      id: 'journey',
      title: 'Mapping her journey',
      method: 'Journey map',
      blocks: [
        {
          type: 'p',
          text: "Last, we mapped Katie's journey from wondering if there's a better tool to using advanced features every day. The low point wasn't at the start. It was onboarding, when she has to learn a lot under tight deadlines.",
        },
        {
          type: 'image',
          src: 'journey-map.jpg',
          alt: "Customer journey map for Katie across awareness, consideration, purchase, onboarding, and loyalty, with a sentiment line that dips at onboarding",
          caption: 'Her mood drops hardest at onboarding, right after she commits.',
        },
        {
          type: 'p',
          text: 'That dip is where a design tool has the best shot at helping her, with short lessons and templates right inside the app. It lined up with our second theme about people wanting quick help.',
        },
      ],
    },
  ],
  reflection: [
    {
      label: 'What worked',
      text: 'The affinity map. Seeing everything on one wall made the themes obvious in a way a spreadsheet never did.',
    },
    {
      label: 'What was hard',
      text: "Starting with a research question about the product. If I hadn't caught it, every interview would have turned into a Figma feature review.",
    },
    {
      label: "What I'd change",
      text: "Talk to a wider range of people. Most of ours were seniors, so we didn't hear much from true beginners.",
    },
    {
      label: "What I'm keeping",
      text: 'Getting outside feedback early. The other group caught details we were too close to notice.',
    },
  ],
}
