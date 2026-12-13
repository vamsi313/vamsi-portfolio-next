# Vamsi — Welcome to my world

Vamsi Krishna Gajjela’s React portfolio: full-stack development, AI exploration and visual storytelling. This redesigned version is maintained independently from the original portfolio.

Live website: https://vamsi-portfolio-next.vercel.app/

Repository: https://github.com/vamsi313/vamsi-portfolio-next

## Run locally

```sh
npm install
npm run dev
```

Open http://127.0.0.1:5174/?intro=1 for the 4.4-second welcome sequence. Subsequent visits skip it within the session. Replay it from the navigation or footer. Escape and Skip intro dismiss it immediately.

```sh
npm run build
npm run preview
```

Production preview: http://127.0.0.1:4174/. Both local servers bind to localhost. The project has its own dependencies, configuration and output. Vercel builds the repository root using the included vercel.json; no environment variables are required.

## Included

- Consistently dark visual system and the original portrait inside a cursor-responsive orbital frame.
- GSAP introduction, scroll choreography, reading progress and four interactive skill worlds: Backend server stack, Frontend layered browser UI, AI neural mesh, and Foundations wireframe cube. Each has animated signals, orbital particles, pointer depth and selectable tools.
- Five personal highlights include Content Creator with the owner-provided 5K+ Instagram following.
- Seven projects with working React demonstrations, keyboard-navigable tabs, category filters and detailed case-study dialogs.
- Japa Track university/period filters; YatraGuard destination/route layers; IQ++ logic challenge; CampusFind search/filters; Career Gateway learning directions; QuickLink local sample paths; ReviewShield workflow exploration.
- Who am I biography with a switchable developer/creator identity card and animated Instagram logo link; Education retains the original portrait. Experience, certifications, coding profiles, resume view/download and a validated email-draft form are preserved.
- Creative section for video editing, 2D and 3D animation, and @stories_by_bobby with 5K+ followers (provided by the owner).
- Motion toggle, OS reduced-motion support, focus management, skip link and native modal dialogs. Hero and creative motion use CSS, without a WebGL dependency.

The contact form prepares a draft in the visitor's mail application for them to review and send. It does not submit to a backend. QuickLink's embedded preview sends and stores nothing.

## Editing

| File                                   | Purpose                                      |
| -------------------------------------- | -------------------------------------------- |
| `src/cinematic/CosmicPortfolio.jsx`    | Composition, hero, story and preferences     |
| `src/cinematic/WelcomeIntro.jsx`       | Skippable 4.4-second introduction            |
| `src/cinematic/HeroVisual.jsx`         | Original hero portrait and pointer response  |
| `src/cinematic/CreativeStudio.jsx`     | Video editing, 2D/3D animation and Instagram |
| `src/cinematic/ProjectExplorer.jsx`    | Navigation, filtering and case studies       |
| `src/cinematic/ProductPreviews.jsx`    | Interactive React/CSS/SVG interfaces         |
| `src/cinematic/SkillConstellation.jsx` | Interactive toolkit                          |
| `src/cinematic/DetailsAndContact.jsx` | Education, certifications and contact action cards |
| `src/cinematic/AboutSection.jsx` | Developer/creator identity and Instagram invitation |
| `src/cinematic/PortfolioFooter.jsx` | Full-name signature, large brand links and controls |
| `src/cinematic/cosmic.css`             | Visual system and responsive layouts         |
| `src/projects.js`                      | Context, architecture and project links      |
| `src/data.js`                          | Profile, resume and credentials              |
| `docs/ASSETS.md`                       | Visual provenance and factual sources        |

## Content boundaries

The previews are custom interface studies, not screenshots of deployed applications. Maps and values are illustrative, with no actual participant, pilgrim or lost-property records. Japa Track's 100-crore figure is a campaign goal, not an achieved count. YatraGuard is a prototype with simulated telemetry, not a validated safety or stampede-prediction system. ReviewShield is in development. Private source links are not exposed.

The original portrait, Stories by Bobby profile image and original IQ++ branding are the active image assets. The older developer illustration is retained as an unused asset. No AI-generated project covers are used. Retired design files and covers are archived in ignored `.versions/`, outside the production output.

Locally bundled Manrope and Space Grotesk use SIL OFL; Font Awesome Free licensing is included with its distribution. Runtime libraries are React and GSAP (its distributed standard license).

## Publishing

This repository is connected to the separate vamsi-portfolio-next Vercel project. Pushing to the production branch codex/portfolio-next automatically deploys it. The Vite build uses Node.js 22, npm ci, npm run build and dist output. Keep the original vamsi-portfolio repository and Vercel project independent. Local archives, research, dependencies and environment files are excluded from version control.
