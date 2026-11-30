# Portfolio revisions for Claude Code

Read `CLAUDE.md` first. It has the file map, design rules, writing rules, and accuracy rules. Follow them throughout this task.

**How to work:**
1. Read every file in `src/`, plus `CLAUDE.md` and this file.
2. Read "Brendan's answers" below. Anything left blank means "don't know yet": skip changes that depend on it and list them in your final summary.
3. Write a short implementation plan (files you'll touch and what changes) and show it to me before editing.
4. Make the changes.
5. Test (see the end of this file), then summarize what changed and what you still need from me.

Copy in quote blocks (`>`) is approved text. Use it word for word unless it breaks a writing rule in `CLAUDE.md`.

---

## Brendan's answers (fill in before running)

1. **Card sort.** What were the cards, and what were we organizing? Was it for the Figma project or a separate class exercise? Did the group debate where cards went?
   - Answer: The card sort was a separate class exercise and was unrelated to our Figma project. We were first tasked with moderating and observing another group as they completed a card sort. We then completed one ourselves. The cards contained various items and topics related to childcare, and the goal was to organize them into categories that made sense. It was interesting to see how different people approached organizing the same information.
2. **Couch task.** The script doesn't name a menu, but our findings slide says people were "encouraged to use the nav bar" in the couch task. Did moderators nudge people toward the menu during the session?
   - Answer:We never told participants whether they could or couldn't use the search bar. We wanted to see how people naturally navigated the website and whether they preferred using the search bar or the navigation menu. The wording in our findings presentation may have been misleading, so the portfolio should clarify this
3. **My interview.** Who did I interview (no name, something like "a senior design student")? About how long did it run? Did I record it or take notes? Was there an answer that surprised me?
   - Answer: I interviewed a senior ETBD student for around 30 minutes. I used an AI recording tool to generate a transcript so I could go back through the conversation and code her responses afterward. It ended up being a great experience, and I learned more than I initially expected. Some of the most useful information came from asking follow-up questions and giving her the time to expand on her answers. It helped me realize that a good interview involves being an active listener and knowing when to ask additional questions rather than strictly following a script.

4. **Persona.** Our participants were students, but Katie is a 24-year-old working designer. Why did we pick an early-career professional?
   - Answer: Since everyone we interviewed was college-aged, we wanted our persona to represent someone between the ages of 20 and 25. We decided to make Katie a young professional who had recently graduated and entered the design industry. We wanted to create a realistic representation of someone within that age range who would regularly use a design platform like Figma. Her specific background and lifestyle were fictional details we developed to bring the persona to life.
5. **Practice run.** Did we change anything in the IKEA script after the test run?
   - Answer: After practicing our IKEA usability testing script, we changed some of the wording to make the tasks clearer and easier to understand. A large part of the exercise was simply getting comfortable moderating a session. Practicing beforehand helped the conversation sound more natural and made it easier to deliver instructions without sounding like we were reading directly from a script.
6. **Participants' experience.** Were most of our interview participants seniors? Did any of them have little design experience?
   - Answer: Our interview participants were primarily college sophomores, juniors, and seniors. They were at different stages of their education, but that doesn't necessarily mean they had the same amount of design experience. If we were to conduct this research again, I would try to recruit participants based on their experience with design platforms, including complete beginners and more advanced users. This would help us better understand how users' needs change as they become more comfortable with the software.
7. **Card sort photo.** Is the real photo saved as `public/images/card-sort.jpg` yet? (yes/no)
   - Answer: I have the original photo from the card sorting exercise and will upload it. Keep a placeholder for now, and I will provide the correct image file.

---

## 1. Home page (`src/views/Home.vue`, `src/App.vue`)

- **Replace the intro paragraph under the big name with this:**
  > Hi, my name is Brendan Davis. Welcome to my portfolio for IMS 413. Please click on either of the two links below to see some of the cool projects and assignments I worked on through the semester. Enjoy!
- **Delete the "About me" section** completely, along with its scroll-to-section code (the `?s=about` query logic).
- **Delete the "About" link** from the header nav.
- **Delete the whole footer** from `App.vue`, including its styles. No footer at all. Keep a little bottom padding so the last section doesn't touch the edge of the screen.
- **Project card button text:** change "Read the case study" to **"Walk through the project"**.
- **Back link** on project pages: change "All work" to **"All projects"**.
- **Logo (low priority, do this last):** move the logo out of the small spot above the name. Place it larger (about 180 to 220px) to the right of the big "Brendan Davis" heading on desktop, tilted a few degrees like a stamp or seal. On hover, let it rotate slowly; skip the rotation under `prefers-reduced-motion`. Under 760px, put it back above the name at about 88px. Keep the small logo in the header as is. Keep it in the existing palette and don't add effects beyond this.

## 2. Both project pages: structure

- **Process strip.** Right under the goal/"My part" section, add a simple horizontal row showing every step in order (step number and short title), connected by a thin line. On phones it can scroll sideways or wrap. Each item should jump to its step, the same way the side rail does. It's the visual overview of the research process the audit asked for. Build it as a new component that reads `study.steps`. Keep it quiet: slate text, navy for numbers, no new colors.
- **Transitions.** Add a `bridge` field to each step: one short sentence at the bottom of the step that says how it led to the next one. Render it as a small slate line. Use the bridges listed in sections 3 and 4.
- **Recommendations.** Add a "What I'd recommend" step before "Looking back" on each project (copy below). Style it like the other steps. It's a proposal, so it must read that way.
- Keep everything else (rail, sticky notes, heuristic explorer, Forrester table, lightbox, next project card) as is.

## 3. IKEA (`src/data/ikea.js`)

**My part (`role`):**
> I worked in a group of six and completed my own Nielsen and Forrester evaluations of IKEA's website. I also evaluated Walmart's website, helped develop our usability testing script, and moderated one of our six sessions. Throughout the project, I helped organize the group's work and get each assignment started.

**Step 1, heuristic evaluation.** Replace the opening paragraph:
> I started by reviewing IKEA's website on my own using Nielsen's 10 usability heuristics. These gave me a set of guidelines to evaluate how easy the site was to navigate and use. I looked for problems that could get in the way of the three user goals we had identified and came up with potential solutions for each one.

Replace the paragraph after the heuristic explorer:
> One thing I struggled with was figuring out which heuristic a problem belonged under. Some issues, like having the same product category in multiple menus, could relate to more than one guideline. I tried to focus on the main issue rather than count it multiple times.

Bridge: `The heuristics showed me what was wrong. Next I wanted a score to see which user goal had the most problems.`

**Step 2, Forrester.** Replace the paragraph after the scorecard:
> Buying furniture received my lowest score, largely because of how the menus were organized. There were several categories that appeared in multiple places, which made it difficult to know where to start. I noted that I would probably rely on the search bar instead. It was interesting to see some of our participants do the same thing later in testing.

Bridge: `Scoring IKEA by itself only told me so much, so I compared it to a competitor.`

**Step 3, competitive analysis.** Replace the opening paragraph:
> Each group member evaluated a different competitor using the same criteria so we could compare IKEA with other furniture retailers. I evaluated Walmart because it also serves customers looking for affordable furniture. I found Walmart's navigation much easier to use and gave it a 10 out of 10 in that category. Comparing the two websites helped me see how much the organization of a menu can affect the shopping experience.

Bridge: `After reviewing the sites ourselves, we needed to see how real people would use IKEA.`

**Step 4, writing the test.** Replace the paragraph about task limits:
> We wanted our tasks to be similar to situations someone might actually encounter when shopping for furniture. For example, we asked people to find a black couch on sale that fits a 96-inch space and a 24-inch dishwasher that could be delivered within five days. These requirements gave people a reason to use the different features on the site and helped us see where they ran into problems.

- Change any sentence saying we "never told anyone which menu or feature to use" to: **"The scenarios themselves didn't name a menu or feature, so we could see where people went on their own."** That's accurate to the script.
- If answer 2 says moderators nudged people toward the menu in the couch task, add one sentence explaining it, using only what the answer says. If blank, add nothing.
- If answer 5 describes a change after the practice run, add one sentence about it. If blank, add nothing.

Bridge: `With the script ready, each of us ran a session.`

**Step 5, running the sessions.** Replace the first paragraph:
> Each group member moderated one session. I practiced the think-aloud process beforehand so I felt more comfortable explaining it to my participant. One of the harder parts was knowing when to step in. I wanted to help when they got stuck, but I also wanted to see how they would work through the problem on their own.

Fix the stats so they match the tally sheet exactly:
- `15-20s` with label **"to find an empty room in the 3D planner"**
- `0` with label **"wrong turns"**
- `0` with label **"prompts needed"**

Bridge: `Once all six sessions were done, we put everything in one place to look for patterns.`

**Step 6, findings.** Replace the opening paragraph:
> After our sessions, we put everyone's results into a shared tally sheet so we could compare the number of wrong turns, prompts, and comments across participants. We looked for issues that came up in multiple sessions and used our observations and participant comments to explain each finding.

Findings fixes (don't change any quotes):
- Finding 1 stat stays `3 of 6`. Body: keep, but say "In the couch task, there were 5 wrong turns" without saying people were nudged, unless answer 2 confirms it.
- Finding 2: change the stat from `4 ways` to **`4 starting points`**. Our slide lists four (search, the sofas section, the living room section, the deals section). Keep the body.
- Finding 3: replace the title and body, and change the stat to **`5 of 6`** with the body making clear it means "found the planner quickly":
  > Title: The 3D planner was useful but hard to discover
  >
  > Body: Five of our six participants found the planner quickly once they knew it existed, and they responded positively to it. Since it wasn't easy to spot from the homepage or main navigation, I think it would be worth testing whether shoppers can discover it without being told about it.

Bridge: `Our think-aloud data only showed what people said and did, which got me thinking about what we were missing.`

**Step 7, human behavior research.** This was my "Human behavior research approach" assignment. Rewrite it from my real paper (summary below) and keep it short.

Opening paragraph:
> For my human behavior research assignment, I looked at how biosensors could help us understand why people did what they did during our IKEA test, not just what they did. A think-aloud only tells us what someone says and does on the screen. People don't always say when they're confused, they often can't remember where they looked, and talking out loud can change how they act.

Sensor cards (replace all three):
- **Eye tracking.** What: "Shows where someone looks, for how long, and in what order." Use: "On the homepage, I'd want to know if people's eyes went to the search bar and menu first or got pulled toward the banners. In the couch task, it would show if people looked at the filter panel and missed it, or never looked there at all."
- **GSR.** What: "Measures small changes in sweat that show stress or excitement." Use: "It can tell us when someone reacted, but not what they felt. I'd focus on the homepage first impression, since people described it as too much."
- **Facial expressions.** What: "Reads expressions to help explain a reaction." Use: "Paired with GSR, it could help explain why someone reacted the way they did."

Closing paragraph:
> The tool I'd most want to try is eye tracking. Three of our six participants said the homepage felt overwhelming, and our team felt the ads and pop-ups were distracting. Eye tracking would show whether people were looking at what we wanted them to look at. We could even write new scenarios around where we want people to look and score how often they get distracted.

Bridge: `Putting it all together, here's what I'd suggest to IKEA.`

**New step 8, "What I'd recommend"** (`method: 'Recommendations'`, id `recommend`):
> These are my suggestions based on our testing. We didn't build or test any of them.

Render these as a short list (new `recs` block type, or a `p` per item if simpler). Each one ties back to a finding:
- **Simplify the product categories.** Cut down on categories that appear in multiple menus so people know where to start. (Ties to findings 1 and 2.)
- **Make the 3D planner easier to find.** Put a link to it on the homepage or in the main menu. (Ties to finding 3.)
- **Test it again.** Try a revised menu with new participants and compare wrong turns and prompts to our first round. This time, see if people can find the planner without being told it exists.

**Reflection sticky notes (replace all four):**
- What worked: "I liked doing the expert reviews before we started testing. Going through the site myself gave me a better idea of what to look for when I was watching someone else use it. The issues we found with the menus ended up being useful during our testing."
- What was hard: "It was harder to come up with findings for the deals section because we didn't see many people struggle with it. We decided to leave out those findings rather than make a recommendation we couldn't really support."
- What I'd change: "If I were to do this again, I'd change the order of the tasks for different participants. One person had already found the 3D planner during an earlier task, so it was much easier for them to find it later. I would want to see how easily someone could find it without having seen it before."
- What I'm keeping: "I would keep using scenarios with specific budgets, dimensions, or delivery requirements. Giving people an actual goal made the tasks more realistic and gave us a better idea of how they would shop on their own."

The notes are getting longer, so check that the sticky note board still looks good at every width. Let the notes grow taller, and keep the text at least 15px.

## 4. Design Platforms (`src/data/figma.js`)

**Goal:**
> Our group wanted to understand how students use design platforms such as Figma and Canva. We were interested in why they choose one platform over another, what they struggle with, and how their level of experience affects the way they use these tools.

**My part (`role`):**
> I worked in a group of six and helped develop our research questions and interview guides. I moderated an interview, coded the responses, and worked with the group to identify common themes. I also helped develop our persona and customer journey map.

**Step 1, research questions.** My submitted guide kept both questions: question 1 was about Figma's features and question 2 was about people. So don't call it a "first draft" and a "rewrite." Replace the opening paragraph:
> When I first started developing research questions, I was thinking mainly about which features people liked in Figma. As we worked through the assignment, I realized that asking broader questions about how people work would help us understand why they use certain features and what problems they are trying to solve.

Change the `compare` block labels from "First draft / Rewritten" to **"Where I started" / "Where I ended up"**. The text stays the same (both are my real questions).

Bridge: `With better questions, I could write the interview guide.`

**Step 2, interview guide.** Replace both paragraphs:
> I organized my interview guide so that the easier questions came first. I wanted participants to feel comfortable talking about their experiences before asking them to go into more detail about their challenges with design platforms.
>
> I also tried to ask questions about specific experiences rather than suggest an answer. Asking someone to walk me through a recent project gave them more room to explain what worked well, what went wrong, and how they worked through it.

- If answer 3 is filled in, add a short paragraph (2 to 4 sentences) about running my interview, using only what the answer says. If blank, add nothing.

Bridge: `Before coding our own interviews, we practiced on someone else's.`

**Step 3, coding practice.** Replace the second paragraph:
> This exercise helped me understand the difference between descriptive and interpretive codes. A descriptive code summarizes what someone said or did. An interpretive code goes a step further and tries to explain what that might mean. I learned that the second type takes more judgment and needs to be supported by what the participant actually said.

Replace the made-up bank app example with this real excerpt from my coding assignment. Change the small label from "A quick example" to **"From my coding assignment"**:
- quote: `I used to be like a golden retriever, just walking up to everybody, like, wagging my tail. ... Now, I guess, I have to be a little bit more like a fox.`
- descriptive: `Used to share everything, now more guarded`
- interpretive: `Boundaries as protection`

Bridge: `Then we coded our own interviews the same way.`

**Step 4, coding our interviews.** Add after the code tags:
> Coding the interviews helped us compare responses without having to reread every transcript. We could start to see where different participants had similar experiences, even if they described them differently.

Bridge: `Once we had our codes, we moved them onto sticky notes to look for bigger patterns.`

**Step 5, affinity mapping.** Replace the last paragraph:
> Once we started connecting the different groups, we noticed that many of them related to how difficult it can be to learn a new design platform. Issues with tutorials, tools, and usability were connected, which helped us narrow our focus to the challenges people face as they become more comfortable with the platform.

Bridge: `The clusters on the wall came down to three main themes.`

**Step 6, themes.** Replace the titles and bodies. Keep the quotes and the "who" labels exactly as they are.
- Theme 1: **Different experience levels call for different tools.** "Beginners tended to value simplicity, while more experienced users wanted access to more advanced features. I think a platform could do a better job of introducing those features as users become more comfortable with it."
- Theme 2: **Users want help without interrupting their work.** "Participants described using Google, YouTube, or AI when they got stuck. Having short, relevant instructions inside the platform could make it easier for them to find an answer and get back to their project."
- Theme 3: **Sharing can influence which platform people choose.** "Some participants preferred tools that made it easy to share their work with others. Reducing the steps needed to share a file or collaborate could make it easier for groups to work together in the same platform."

Bridge: `We also tested how people would organize information with a card sort.` (If answer 1 says the card sort was a separate class exercise, change this bridge to fit.)

**Step 7, card sort.**
- If answer 1 is filled in, rewrite this step from it: what we sorted, why, and the result. Keep the line about organizing by timeline and relationships, and about keeping groups to 6 or 7 cards. Frame that as *our* choice, not a rule.
- If answer 1 says it was a separate class exercise, keep it here but say so plainly in the first sentence.
- Only keep a sentence about group debate if answer 1 confirms it.
- If answer 7 is "no," leave the placeholder image and flag it in your summary.

**Step 8, persona.** Replace the first paragraph:
> We developed a persona to help us apply our research to a specific type of user. Katie Rittinger represents an early-career UX/UI designer who needs to balance several projects and manage her time effectively. We used the challenges from our interviews to help shape her goals and frustrations.

- If answer 4 is filled in, add one or two sentences explaining why she's a working designer and not a student. If blank, flag it.
- Keep the paragraph about the other group's feedback and the before/after images. After the images, add:
  > This exercise helped me understand that a persona needs to have enough detail to guide design decisions. The most useful changes were the ones that helped us better explain what Katie struggles with and what she needs from a design platform.

Bridge: `With Katie defined, we mapped out her experience from start to finish.`

**Step 9, journey map.** Replace the final paragraph:
> Looking at the journey map, I think the onboarding stage is one area where a design platform could make the biggest difference. A new user may have to learn the platform while also working on a project. Short tutorials or examples within the app could make that process easier, which also relates to what our participants said about wanting quick answers.

Bridge: `Here's what I'd suggest based on all of this.`

**New step 10, "What I'd recommend"** (`method: 'Recommendations'`, id `recommend`):
> These are suggestions based on our interviews. We didn't build or test any of them.
- **Help new users learn as they go.** Short tips and examples inside the app, especially during onboarding. (Ties to theme 2 and the journey map.)
- **Grow with the user.** Keep the basics simple for beginners and make advanced tools easy to find for experienced designers. (Ties to theme 1.)
- **Make sharing take fewer steps.** (Ties to theme 3.)
- **Test it.** See whether quicker tutorials and simpler sharing actually help people finish their work faster.

**Reflection sticky notes (replace all four):**
- What worked: "I really enjoyed the affinity mapping process. Once we put all of our codes on the wall, it was much easier to see how different interviews related to each other and narrow everything down into a few main themes."
- What was hard: "One of the more challenging parts was coming up with good research questions. My first instinct was to ask about specific features in Figma. I had to think more about what people were trying to accomplish and what was getting in their way."
- What I'd change: "I would try to interview people with a wider range of experience. Most of our participants were seniors, so we didn't get as much insight into what it was like to learn a design platform for the first time. It would have been interesting to compare those experiences with what we heard from more experienced users."
  - If answer 6 says most participants were *not* seniors, or that seniors didn't mean more experience, rewrite this note to match the answer.
- What I'm keeping: "I would continue getting feedback from other people before finalizing our work. When another group looked over our persona, they pointed out things that we hadn't considered. It was helpful to have someone look at it who hadn't been working on the project the whole time."

## 5. Don't do these

- Don't add an empathy map, tree test, first-click test, content strategy evaluation, or a final reflection on the home page. None of those were part of my work, or I've chosen to leave them out.
- Don't add new colors, fonts, or libraries.
- Don't change any participant quote.
- Don't make the pages much longer than they need to be. If a new block feels like filler, leave it out.

## 6. Testing

1. `npm run build` passes.
2. Search `src/` for `—`, `–`, `genuinely`, "case study", and "All work". There should be no results, except "case study" in code comments.
3. Run `npm run dev` and check the home page and both project pages at 390px and 1440px wide:
   - No footer, no About section or link, new intro text, new button text
   - Logo placement looks good on desktop and phone (if you did it)
   - Process strip shows every step, and each item jumps to the right step
   - Side rail highlights the right step while scrolling, including the new recommendation steps
   - Every image loads and opens in the lightbox, and Escape closes it
   - Heuristic tabs work with clicks and arrow keys
   - Sticky notes don't overflow or overlap at any width
   - Nothing scrolls sideways on a phone except the process strip, if you made it scroll
4. If you can use a headless browser, take screenshots at both widths and look at them. If not, tell me which checks I should do by hand.
5. Final summary: what changed, which answers were missing and what you skipped because of them, and anything you weren't sure about.
