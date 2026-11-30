# UX Research Portfolio

Brendan Davis, IMS 413 (User Experience Research), Miami University.

Built with Vue 3 + Vite. It deploys to GitHub Pages automatically through GitHub Actions.

## Run it locally

```bash
npm install
npm run dev
```

## Deploy to GitHub Pages

1. Create a new repo on GitHub and push this folder to the `main` branch.
2. In the repo, go to **Settings > Pages** and set **Source** to **GitHub Actions**.
3. Every push to `main` builds and deploys the site. The link shows up under **Settings > Pages** and in the Actions tab.

The site uses hash routing (`#/work/ikea`), so refreshing a case study page never 404s on GitHub Pages.

## Where things live

| What | Where |
| --- | --- |
| All case study copy | `src/data/ikea.js`, `src/data/figma.js` |
| Images (all JPG) | `public/images/` |
| Home page | `src/views/Home.vue` |
| Case study layout | `src/views/CaseStudy.vue` |
| Heuristic explorer | `src/components/HeuristicExplorer.vue` |
| Forrester scorecard | `src/components/ForresterTable.vue` |
| Reflection sticky notes | `src/components/StickyNotes.vue` |
| Colors and fonts | `src/assets/base.css` |

## Swapping an image

Drop a new JPG into `public/images/` with the same file name. For example, replace `card-sort.jpg` with the real card sort photo.
