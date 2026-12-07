export default {
  slug: 'design-platforms',
  title: 'Design Platforms',
  tagline: 'Interviewing students about design tools to understand how they work and where they get stuck',
  summary:
    'How do students use design tools like Figma, and where do they get stuck? We interviewed them, coded what they said, and pulled out three main themes.',
  cover: 'figma.jpg',
  coverAlt: 'The Figma logo, five colorful rounded shapes stacked into an F, next to the word Figma on a light gray background',
  methods: ['In-depth interviews', 'Coding', 'Affinity mapping', 'Persona', 'Journey map', 'Card sorting', 'Content strategy', 'Design persona'],
  goal: [
    'Our group was assigned Figma. We wanted to understand how students use it, what they struggle with, and how their level of experience affects the way they work. We also asked about their experiences with other design tools so we could relate what they said back to Figma. A lot of people brought up tools like Canva on their own.',
  ],
  userGoals: [],
  role:
    'I worked in a group of six and helped develop our research questions and interview guides. I moderated an interview, coded the responses, and worked with the group to identify common themes. I also helped develop our persona and customer journey map.',
  steps: [
    {
      id: 'questions',
      title: 'Research questions',
      method: 'Figuring out what to ask',
      blocks: [
        {
          type: 'p',
          text: 'When I first started developing research questions, I was thinking mainly about which features people liked in Figma. As we worked through the assignment, I realized that asking broader questions about how people work would help us understand why they use certain features and what problems they are trying to solve.',
        },
        {
          type: 'compare',
          beforeLabel: 'Where I started',
          afterLabel: 'Where I ended up',
          before: 'What features in Figma do users care about the most, and why?',
          after: 'What frustrations or unmet needs come up when students try to organize their thinking visually or share it with others?',
        },
      ],
      bridge: 'Once we had our research questions, we could start writing the actual interview questions.',
    },
    {
      id: 'guide',
      title: 'Writing the interview guide',
      method: 'Interview guide',
      blocks: [
        {
          type: 'p',
          text: 'As a group, we wrote our research questions together. Then we used them to come up with a few interview questions as a group. I came up with most of the follow-up questions on my own, so I could practice digging deeper with the person I interviewed.',
        },
        {
          type: 'p',
          text: 'I organized my interview guide so that the easier questions came first. I wanted participants to feel comfortable talking about their experiences before asking them to go into more detail about their challenges with design platforms.',
        },
        {
          type: 'p',
          text: 'I also tried to ask questions about specific experiences rather than suggest an answer. Asking someone to walk me through a recent project gave them more room to explain what worked well, what went wrong, and how they worked through it.',
        },
        {
          type: 'image',
          src: 'interview-guide.jpg',
          alt: 'First page of the in-depth interview guide with two research questions and the first five interview questions',
          caption: 'My interview guide.',
          narrow: true,
        },
        {
          type: 'p',
          text: 'I interviewed a senior ETBD student for around 30 minutes and used an AI recording tool to make a transcript I could code afterward. Some of the most useful information came from asking follow-up questions and giving the participant time to expand on their answers. It helped me realize that a good interview means being an active listener and knowing when to ask more, instead of strictly following a script.',
        },
      ],
    },
    {
      id: 'practice',
      title: 'Coding Taylor Swift',
      method: 'Coding practice',
      blocks: [
        {
          type: 'p',
          text: 'We practiced coding on a Taylor Swift interview before doing our own. Coding just means tagging what someone said with short labels so you can find patterns later.',
        },
        {
          type: 'p',
          text: 'This exercise helped me understand the difference between descriptive and interpretive codes. A descriptive code summarizes what someone said or did. An interpretive code goes a step further and tries to explain what that might mean. I learned that the second type takes more judgment and needs to be supported by what the participant actually said.',
        },
        {
          type: 'codeExample',
          label: 'From my coding assignment',
          quote: 'I used to be like a golden retriever, just walking up to everybody, like, wagging my tail. ... Now, I guess, I have to be a little bit more like a fox.',
          descriptive: 'Used to share everything, now more guarded',
          interpretive: 'Boundaries as protection',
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
          text: 'Next, we coded our own interview transcripts. A few codes kept showing up across different people:',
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
        {
          type: 'p',
          text: 'Coding the interviews helped us compare responses without having to reread every transcript. We could start to see where different participants had similar experiences, even if they described them differently.',
        },
      ],
      bridge: 'Once we had our codes, we moved them onto sticky notes to look for bigger patterns.',
    },
    {
      id: 'affinity',
      title: 'Affinity mapping',
      method: 'Affinity diagram',
      blocks: [
        {
          type: 'p',
          text: 'As a group, we went through all of the codes each of us had made on our own. We put them on sticky notes, grouped them on the whiteboard, and went through a few rounds of reorganizing until the categories made more sense. Groups formed around simplicity, usability, tutorials, AI, sharing, and one big group we called barrier of entry.',
        },
        {
          type: 'image',
          src: 'affinity-map.jpg',
          alt: 'Affinity map on a whiteboard with clusters labeled Simplicity, UX/UI, Tools, Sharability, Tutorials, Usability, AI, Use cases, Barrier of Entry, Assets, and Frustration',
          caption: 'Our affinity map. Each sticky note is one code from an interview.',
        },
        {
          type: 'p',
          text: "Once we started connecting the different groups, we noticed that a lot of them came back to how hard it can be to learn a new design platform. Issues with tutorials, tools, and usability were all connected. That helped us focus on the problems people run into while they're still learning the platform.",
        },
      ],
      bridge: 'The clusters on the wall came down to three main themes.',
    },
    {
      id: 'themes',
      title: 'Findings',
      method: 'Our three themes',
      blocks: [
        {
          type: 'themes',
          items: [
            {
              title: 'Design Tools Should Adapt to User Experience',
              body: 'Designers expect different things depending on their experience and how complex their project is. Beginners like simple interfaces, while experienced users want advanced features without extra steps or confusing navigation.',
              quote: "When I was a freshman, I preferred the simpler platforms because I didn't really know what I was doing yet.",
              who: 'Senior, ETBD major',
            },
            {
              title: 'Guidance Helps Users Overcome Design Challenges',
              body: 'When people run into an unfamiliar tool or a technical problem, they usually leave the platform and turn to Google, AI, tutorials, or old examples. They want quick help with their specific problem so they can keep working.',
              quote: 'I just want the quick answer so I can get back and finish my assignment.',
              who: 'Interview participant',
            },
            {
              title: 'Seamless Collaboration & Sharing is the Key to Success',
              body: "People like platforms that make it easy to share work and collaborate. Moving files between programs, keeping track of who's doing what, and getting designs ready for development all add extra steps that slow teams down.",
              quote: "That's honestly why we all go to Canva, because you just hit share, copy the link, drop it in the group text.",
              who: 'Interview participant',
            },
          ],
        },
      ],
      bridge: 'We used these three themes to build a persona.',
    },
    {
      id: 'persona',
      title: 'Persona',
      method: 'Katie Rittinger',
      blocks: [
        {
          type: 'p',
          text: 'We developed a persona to help us apply our research to a specific type of user. Katie Rittinger is a made-up early-career UX/UI designer who juggles several projects and has to manage her time well. We used the challenges from our interviews to help shape her goals and frustrations.',
        },
        {
          type: 'p',
          text: 'Everyone we interviewed was college-aged, so we wanted our persona to be between 20 and 25. We made Katie a young professional who had recently graduated and entered the design industry, because that felt like a realistic person who would use Figma regularly. Her background and lifestyle are details we made up so she would feel like a real person.',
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
        {
          type: 'p',
          text: 'This exercise helped me understand that a persona needs to have enough detail to guide design decisions. The most useful changes were the ones that helped us better explain what Katie struggles with and what she needs from a design platform.',
        },
      ],
      bridge: 'With Katie defined, we mapped out her experience from start to finish.',
    },
    {
      id: 'journey',
      title: 'Journey map',
      method: "Mapping Katie's journey",
      blocks: [
        {
          type: 'p',
          text: "Next, we mapped Katie's journey from wondering if there's a better tool to using advanced features every day. The map follows her through five stages: awareness, consideration, purchase, onboarding, and loyalty.",
        },
        {
          type: 'image',
          src: 'journey-map.jpg',
          alt: "Customer journey map for Katie across awareness, consideration, purchase, onboarding, and loyalty, with a sentiment line that dips at onboarding",
        },
        {
          type: 'p',
          text: 'Looking at the journey map, I think the onboarding stage is one area where a design platform could make the biggest difference. A new user may have to learn the platform while also working on a project. Short tutorials or examples inside the app could make that easier. That also lines up with what our participants said about wanting quick answers.',
        },
      ],
    },
    {
      id: 'recommend',
      title: "What I'd recommend",
      method: 'Recommendations',
      blocks: [
        {
          type: 'p',
          text: "These are suggestions based on our interviews, and our group presented them together in our final presentation. We didn't build or test any of them.",
        },
        {
          type: 'recs',
          items: [
            { title: 'Help new users learn as they go', body: 'Short tool demos, searchable instructions, and AI help inside the workspace, especially during onboarding, so people can solve problems without leaving their project.', ties: 'Ties to theme 2 and the journey map' },
            { title: 'Grow with the user', body: 'Keep the basics simple for beginners and make advanced tools easy to find for experienced designers.', ties: 'Ties to theme 1' },
            { title: 'Make teamwork and handoffs easier', body: "Show project status and who's responsible for what, make it easier to hand designs off to developers, and connect better with project management tools so teams don't keep switching platforms.", ties: 'Ties to theme 3' },
            { title: 'Test it', body: 'See whether quicker tutorials and simpler sharing actually help people finish their work faster.' },
          ],
        },
        {
          type: 'slides',
          items: [
            { src: 'theme1.jpg', label: 'Theme 1', alt: 'Evidence slide for theme 1, Design Tools Should Adapt to User Experience, with a summary, four codes, three participant quotes, and its relevance to the redesign' },
            { src: 'theme2.jpg', label: 'Theme 2', alt: 'Evidence slide for theme 2, Guidance Helps Users Overcome Design Challenges, with a summary, five codes, two participant quotes, and its relevance to the redesign' },
            { src: 'theme3.jpg', label: 'Theme 3', alt: 'Evidence slide for theme 3, Seamless Collaboration and Sharing is the Key to Success, with a summary, four codes, two participant quotes, and its relevance to the redesign' },
          ],
          caption: 'The evidence slides for our three themes, from the final presentation we gave as a group.',
        },
      ],
      bridge: 'After our final presentation, we did a card sort in class.',
    },
    {
      id: 'cardsort',
      title: 'Card sorting',
      method: 'Card sort',
      blocks: [
        {
          type: 'p',
          text: "The card sort was a separate class exercise and wasn't part of our Figma project. First we moderated and watched another group sort cards about train travel. Then we did one ourselves with cards about childcare. The goal was to organize the cards into categories that made sense.",
        },
        {
          type: 'p',
          text: "Moderating taught me that there's no one right answer in a card sort. It was cool to step back and just listen to how other people talked it through. You can learn a lot from being on the outside and hearing someone's thought process.",
        },
        {
          type: 'p',
          text: 'For our own sort, we chose to organize the cards by timeline and by how related they were to each other. We also tried to keep each group to 6 or 7 cards.',
        },
        {
          type: 'pair',
          items: [
            {
              src: 'card-sort-3.jpg',
              alt: 'Train travel cards on a table in three columns under yellow sticky notes labeled Info, Route Planning, and Storage, with cards like Strike notices, Route maps, and Luggage lockers',
              label: 'Info, Route Planning, Storage',
            },
            {
              src: 'card-sort-2.jpg',
              alt: 'Train travel cards in two columns under yellow sticky notes labeled Customer Support and Booking, with cards like Loyalty program points, Reserve a seat, and Night trains and sleeper',
              label: 'Customer Support, Booking',
            },
            {
              src: 'card-sort-4.jpg',
              alt: 'Train travel cards on the dark edge of a table under a yellow sticky note labeled Pricing, including Cheapest-fare calendar and Group and family fares, with the Customer Support column beside it',
              label: 'Pricing',
            },
            {
              src: 'card-sort-1.jpg',
              alt: 'Five train travel cards under a yellow sticky note labeled Perks: Traveling with pets, Food and bar-car options, Wheelchair and mobility assistance, Onboard Wi-Fi and power outlets, and Connections to airports',
              label: 'Perks',
            },
          ],
          caption: 'The train travel card sort I moderated. Another group sorted these cards.',
        },
      ],
      bridge: 'Next, we moved on to content strategy.',
    },
    {
      id: 'content',
      title: 'Content strategy',
      method: 'Content audit',
      blocks: [
        {
          type: 'p',
          text: 'After the card sort, we moved on to content strategy. We went over some of the main strategies and concepts behind it, then practiced a content audit. We used a content quality checklist to go through a college campus life page.',
        },
        {
          type: 'p',
          text: "Our group did UCLA's. We looked for things that could easily be copied onto any other college's site, and for language that made it feel like UCLA. The pictures of UCLA's buildings and students made it feel like that specific school. In class, we compared it to Alabama's page, where the writing was a basic sentence any university could have used. Alabama's first picture was just a group of students, and nothing in it told you it was Alabama.",
        },
      ],
      bridge: 'After that, we went back to Figma for our last activity, a design persona.',
    },
    {
      id: 'voice',
      title: 'Design persona',
      method: "Figma's voice and tone",
      blocks: [
        {
          type: 'p',
          text: "A design persona is the personality and voice a brand uses when it talks to people. We built one for Figma. For mine, I imagined Figma as a person named Figma Fred: a slightly nerdy computer science major who knows what he's doing, welcomes everyone's ideas, and makes complicated tasks feel more manageable. He's funny, but he knows when to be serious.",
        },
        {
          type: 'p',
          text: "Next, we picked adjectives for what the brand is trying to be. I gave each of mine a limit so the personality wouldn't go too far:",
        },
        {
          type: 'codes',
          items: [
            "Smart but doesn't rub it in",
            'Helpful but not overexplaining',
            'Funny but not trying to make jokes like a dad does',
            'Powerful but not intimidating',
            'Creative but not controlling',
          ],
        },
        {
          type: 'p',
          text: "Figma's voice should sound like a friendly coworker who knows a lot about design. The tone changes with the situation. It can show some personality when someone finishes a task, but it should drop the humor and get to the point when something goes wrong. Then we wrote example copy for specific situations:",
        },
        {
          type: 'copy',
          label: 'Copy I wrote for Figma',
          items: [
            { situation: 'Making a design file', text: "Every great design starts somewhere. Add a frame, grab a shape, or explore the canvas. It's yours to figure out." },
            { situation: 'Applying Auto Layout for the first time', text: 'Look at you, getting everything lined up. Your elements will now adjust as you add or resize content.' },
            { situation: 'Completing a collaborative design review', text: "All caught up! You've resolved every comment on this file. Looks like the team is on the same page." },
            { situation: 'Losing internet connection', text: "You're offline. You can continue editing this open design file, but your changes won't sync until your connection is restored." },
          ],
        },
        {
          type: 'p',
          text: "To finish, we swapped design personas with the Kroger group. They reviewed our Figma persona and we reviewed theirs, giving feedback on whether the voice would make sense in real situations. Then we shared that feedback with each other. We took their feedback into consideration and talked as a group about how we could change our persona to better fit the tone and sound more professional. That's how we finished out the semester.",
        },
      ],
    },
  ],
  reflection: [
    {
      label: 'What worked',
      text: 'I really enjoyed the affinity mapping process. Once we put all of our codes on the wall, it was much easier to see how different interviews related to each other and narrow everything down into a few main themes.',
    },
    {
      label: 'What was hard',
      text: 'One of the more challenging parts was coming up with good research questions. My first instinct was to ask about specific features in Figma. I had to think more about what people were trying to accomplish and what was getting in their way.',
    },
    {
      label: "What I'd change",
      text: "I would recruit participants based on their experience with design platforms. Ours were mostly sophomores, juniors, and seniors, but being further along in school doesn't necessarily mean having more design experience. Talking to complete beginners and more advanced users would help us understand how their needs change as they get more comfortable with the software.",
    },
    {
      label: "What I'm keeping",
      text: "I would continue getting feedback from other people before finalizing our work. When another group looked over our persona, they pointed out things that we hadn't considered. It was helpful to have someone look at it who hadn't been working on the project the whole time.",
    },
  ],
}
