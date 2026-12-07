# CLAUDE.md

Context for Claude Code. Read this before making any change.

## What this is

Brendan Davis's UX research portfolio for IMS 413 (User Experience Research) at Miami University. It's a graded class project. The site has a home page and two project pages:

- **IKEA.com**: heuristic evaluation, Forrester expert review, competitive analysis (Walmart), think-aloud usability testing with 6 participants
- **Design Platforms (Figma)**: in-depth interviews, coding, affinity mapping, persona (Katie Rittinger), journey map, card sort, content strategy (UCLA content audit), design persona (Figma Fred)

Live site: https://davisbr9.github.io/ux-portfolio/

## Stack and commands

- Vue 3 + Vite + vue-router (hash history, so refreshes never 404 on GitHub Pages)
- `npm run dev` for a local preview, `npm run build` for a production build
- Pushing to `main` deploys through `.github/workflows/deploy.yml`. Don't add other Pages workflows.
- Vite `base` is `'./'`. Always build image paths with `img('name.jpg')` from `src/img.js`. Never hardcode `/images/...`.

## Where things live

| What | File |
| --- | --- |
| IKEA copy, heuristics, Forrester scores, reflection notes | `src/data/ikea.js` |
| Design Platforms copy and reflection notes | `src/data/figma.js` |
| Home page | `src/views/Home.vue` |
| Project page layout (title, goal, step rail, steps, notes, next project) | `src/views/CaseStudy.vue` |
| Renders step content blocks | `src/components/StepBlocks.vue` |
| Clickable image + lightbox | `src/components/Shot.vue`, `src/components/Lightbox.vue` |
| Heuristic click-through | `src/components/HeuristicExplorer.vue` |
| Forrester score table | `src/components/ForresterTable.vue` |
| Reflection sticky notes | `src/components/StickyNotes.vue` |
| Header and global layout | `src/App.vue` |
| Colors, fonts, global styles | `src/assets/base.css` |
| Image dimensions (stops layout jump while images load) | `src/data/image-sizes.json` |

## How project content works

Each step in the data files has `id`, `title`, `method`, and a `blocks` array. Block types handled in `StepBlocks.vue`:

`p`, `image`, `pair`, `slides`, `heuristics`, `forrester`, `findings`, `compare`, `codes`, `themes`, `stats`, `sensors`, `codeExample`, `recs`, `copy`

To add a new kind of content, add a block type to `StepBlocks.vue` and style it there. Don't hardcode copy into components.

## Images

- All images are JPG in `public/images/`.
- When you add or replace an image, update its `[width, height]` in `src/data/image-sizes.json`.
- Never publish anything that shows a classmate's or participant's name or face. The tally sheet and competitor sheet already have names removed. Keep it that way.
- Every image needs real alt text that describes what's in it.

## Design rules

Keep the current look. Don't redesign.

- Colors come from Brendan's logo: navy `--ink #1b2a4a`, slate `--slate #5b7089`, paper `--paper #f6f7f8`, mist `--mist #e3e9ef`. The accents are the sticky note colors from his affinity map (pink, orange, yellow, blue). Don't add new colors.
- Fonts: Bricolage Grotesque for headings, Atkinson Hyperlegible for body text. Don't add fonts.
- The sticky note reflection board is the signature element. Keep it.
- One motion moment per page (the hero load and the notes sticking on). Don't add fade-ins to every section.
- No all-caps labels, no `→` arrows on links, no `A · B · C` meta strings.
- Must work at 390px wide (phone) and 1440px (desktop). Respect `prefers-reduced-motion`. Keep visible keyboard focus.

## Writing rules (very important)

Everything is written as Brendan, a college finance student reflecting on his own work.

- Plain English. Casual but polished. Write like a decent student explaining his project to a friend, not like a press release.
- **No em dashes (—) or en dashes (–) anywhere.** Use periods, commas, or colons.
- **Never use the word "genuinely."**
- No corporate jargon ("leverage," "synergy," "stakeholders," "actionable insights," "seamless").
- No dramatic one-liners or punchy closers ("And that changed everything.").
- No non-defining clauses tacked onto the end of a sentence, like ", which I wasn't expecting." Say the thing plainly.
- First person. Be clear about what Brendan did himself vs. what the group of six did.
- Explain why a decision was made, what was hard, what he learned, and what he'd do differently.
- Design recommendations are proposals. Never say a change was made, built, or tested unless it was.

## Accuracy rules (graded project)

- Never invent findings, quotes, statistics, participants, assignments, or personal experiences.
- Never change a participant quote's wording.
- Credit quotes to "Senior, ETBD major" or "Interview participant." Never use a real name.
- If something needs info only Brendan has, don't guess. Leave the current text, and list what you need in your final summary.
- Brendan's final assignments: Norman analysis, heuristic evaluation, think-aloud protocol, usability scenarios, competitive analysis prep and expert review, session video, human behavior research approach (biosensors), interview guide, Taylor Swift coding practice, IDI transcript coding, persona backgrounds, card sort screenshot, IDI presentation, content strategy (UCLA content audit), design persona. There was **no** empathy map, tree test, or first-click test. Don't add sections for those.

## Before you say you're done

1. `npm run build` passes with no errors.
2. Search `src/` for `—`, `–`, and `genuinely`. There should be zero results.
3. Check the home page and both project pages at 390px and 1440px. Check that every image loads, the lightbox opens and closes, the heuristic tabs work (click and arrow keys), the step rail highlights the right step, and the "Next project" link works.
4. Give Brendan a short summary of what changed and anything you need from him.
