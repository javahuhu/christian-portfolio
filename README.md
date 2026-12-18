# CG. — Christian Paul Gelera

React 19, Vite and Three.js. Scroll to assemble the character, or open Recruiter Mode for the same work, experience, skills, education and contact details without loading WebGL.

## Local review

Use an active Node release supported by the locked Vite and ESLint versions. The recorded run used Node 26.7 and local Google Chrome.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. The story links are `#home`, `#core`, `#intelligence`, `#creation`, `#engineering`, `#foundation`, `#infrastructure`, `#learning` and `#activation`. During assembly, each step shows the same details as selecting that part on the finished character. On small screens, tap the category button to open them. Recruiter Mode is `#recruiter`. Direct links include `#about`, `#projects`, `#stack`, `#experience`, `#education` and `#contact`. The header motion control switches between continuous animation and static chapter poses. Select a body part or its label to explore it. Use the arrow keys on the tabs. Escape or Back closes the current detail.

## Verify a release

```sh
npm run lint
npm test
npm run build
npm run preview -- --host 127.0.0.1 --port 4173
```

In another terminal, with Chrome installed, run the two browser checks.

```sh
node scripts/interactions.mjs
npm run review
```

Set `PORTFOLIO_URL` to check a different local server. The first command tests the interaction paths, failure states and animation callback cadence. The second writes browser captures under [artifacts/built](artifacts/built), checks for overlap and overflow, and refreshes the social preview at `public/built.png`. Run the build again after updating public assets. Open the [comparison](artifacts/built/comparison.png) to see the original storyboard beside the rendered states.

For a later owner-approved release, use the existing Vercel project with build command `npm run build` and output directory `dist`. All navigation is hash-based. No additional service or environment variables are needed.

## Editing the portfolio

- [Profile and projects](src/data/portfolioData.js) holds the public contact record, image descriptions, repository links and skills. [Project stories](src/data/projectStories.js) and [source notes](docs/project-content-sources.md) document the four public walkthroughs. The internal Businessware case study uses only the existing employment record.
- [Experience](src/data/experience.js) holds the jobs and education. [Story](src/data/story.js) maps each assembly step to a selectable body part through its `joint` ID. Edit the part in `modules` once to update both panels. The first project supplies its floating preview and case study link.
- [App](src/App.jsx) owns navigation, motion preference and browser history. [Story](src/components/Story.jsx) owns the sticky stage and reads native scroll. [Work](src/components/Work.jsx) shares case studies and professional content between modes.
- [Assembly](src/scene/assembly.js) owns poses and attachment intervals. [Scene](src/scene/portfolio.js) loads the GLB, projects labels, handles picking, and runs one animation loop. [Magnet](src/scene/magnet.js) updates ribbon buffers and joint pulses. [Studio](src/scene/studio.js) owns lights and background fragments.
- [Asset manifest](docs/asset-manifest.md) covers model generation, pivots, attribution and disclosure. [Verification](docs/verification.md) records the local checks.
