# Ship It! The Full-Stack Sprint

**Live site:** [tech460shipit.org](https://tech460shipit.org/)

[![Ship It! The Full-Stack Sprint homepage preview](docs/images/shipit-preview.png)](https://tech460shipit.org/)

An interactive, retro pixel-art game **by Dr. Vicki Bealman** that turns the
eight modules of **TECH460 Senior Project** into a playable full-stack campaign.

You are a solo TECH460 senior building **BookNook**, an ecommerce bookstore, as
your individual capstone project. Each module, choose to do the work **by hand**
(slower, builds control) or **with AI** (faster, but its draft hides a flaw).
Missed flaws become technical debt that resurfaces in the Module 8 capstone
review.

The site is a static React single-page game. It has no backend, user accounts,
or external database; progress and preferences are stored locally in the
browser.

## Highlights

- **Eight-module TECH460 campaign** — Move through web foundations, JavaScript, React, Node/Express, MongoDB, auth, careers, and the capstone review.
- **Full course map** — Review all 106 assignment items, 91 practices, seven graded discussions, five Course Project milestones, due dates, readings, and the 1,000-point grade scale.
- **Manual-versus-AI decisions** — Choose the slower hand-built path or the faster AI path, then catch the flaw hidden in the AI draft.
- **Hands-on challenges** — Place BookNook components into the UI, API, and database layers, or work through module knowledge checks.
- **Capstone review** — Handle the final report, full-stack integration, and technical-debt scenarios before earning an ending.
- **Retro presentation** — Pixel-art visuals, synthesized sound effects, responsive layouts, keyboard-accessible controls, and reduced-motion support.
- **Local-first progress** — Personal best and sound preference survive page reloads through browser local storage.

## Full course map

The **Course Map** button on the title screen and in the HUD opens the complete
TECH460 assignment map. It lists every graded discussion, all 91 practice titles,
the five Course Project milestones, the Career Explorer Activity, the capstone
report and presentation, due dates, readings, course objectives and the full
1,000-point grade scale. Each module intro also shows that module's assignment
chips before you choose manual or AI mode.

| Module | Due (2026) | Readings | Discussion(s) | Practices | Project / activity | Points shown |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Sun Nov 1, 11:59 pm | Lessons 1–5 | Course Objectives Discussion (orientation) + Module 1 Discussion | 20 | — | 25 discussion |
| 2 | Sun Nov 8, 11:59 pm | Lessons 1–5 | Module 2 Discussion | 20 | Course Project | 75 (25 + 50) |
| 3 | Sun Nov 15, 11:59 pm | Lessons 1–5 | Module 3 Discussion | 25 | Course Project | 75 (25 + 50) |
| 4 | Sun Nov 22, 11:59 pm | Lessons 1–4 | Module 4 Discussion | 20 | Course Project | 75 (25 + 50) |
| 5 | Sun Nov 29, 11:59 pm | Lessons 1–4 | Module 5 Discussion | 6 | Course Project | 75 (25 + 50) |
| 6 | Sun Dec 6, 11:59 pm | Lessons 1–4 | Module 6 Discussion | 0 | Course Project | 75 (25 + 50) |
| 7 | Sun Dec 13, 11:59 pm | No assigned readings | Module 7 Discussion | 0 | Career Explorer Activity | 100 (25 + 75) |
| 8 | Capstone review date set by instructor | No assigned readings | — | 0 | Capstone report + presentation | Required |

The 500 practice points are a category total for Modules 1–6; the syllabus does
not assign individual practice points, so the game shows "Practice" for each
exercise and keeps the category total separate. Course totals are 175 discussion
points, 500 practice points, 250 Course Project points and 75 Career Explorer
points.

| Grade | Points | Percentage |
| --- | --- | --- |
| A | 900–1,000 | 90%–100% |
| B | 800–899 | 80%–89.9% |
| C | 700–799 | 70%–79.9% |
| D | 600–699 | 60%–69.9% |
| F | 599 and below | Below 60% |

## The eight modules

| Module | TECH460 topic | In-game challenge | AI review flaw |
| --- | --- | --- | --- |
| 1 | Structure of Web Applications | Place six BookNook storefront components into the UI, API or database layer | A MongoDB call inside browser code |
| 2 | Fundamentals of JavaScript | Three-question language check and cart debug | A function that never returns its result |
| 3 | Client-side Web Development with React.js | Three-question cart components/props/state check | Direct cart state mutation |
| 4 | Server-side Web Development with Node.js and Express.js | Three-question customer routes/middleware/secrets check | A customer sign-up route that silently grants admin |
| 5 | Introduction to MongoDB | Three-question catalog documents/queries/safety check | A customer login query that trusts raw user input |
| 6 | Introduction to Authentication and Authorization | Three-question hashing/JWT/access check | JWT middleware that decodes without verifying |
| 7 | Careers in Full Stack Development | Three-question ecommerce portfolio/interview check | Career advice that skips evidence and junior roles |
| 8 | Senior Project Capstone | Three capstone-review scenarios | Technical debt, AI transparency or hand-built justification branch |

Modules 1–7 are playable sprints. Module 8 is the final review, where an
individual report situation, a full-stack integration question and a branch on
your technical debt and manual/AI mix determine your ending.

## Course alignment

The content follows the attached TECH460 syllabus: CO1 web-application
structure, CO2 JavaScript, CO3 client-side React, CO4 Node/Express, CO5 MongoDB,
CO6 authentication and authorization, CO7 full-stack careers, and the Module 8
senior project. Module readings and the course-project sequence (Modules 2–6,
50 points each) are summarized in [`COURSE-PROJECT.md`](./COURSE-PROJECT.md).

## Game flow

| Screen | Purpose |
| --- | --- |
| Title | Start the campaign, open the course map, and see the personal best. |
| Course Map | Review all eight modules, assignment chips, due dates, readings, and grading weights. |
| Module Intro | Read the module topic and milestones, then choose manual or AI mode. |
| Sprint | Complete the architecture challenge or knowledge check, or audit the AI draft for a hidden flaw. |
| Module Complete | Review quality, trust, skill, and project-day changes before advancing. |
| Capstone Review | Work through the final report, integration, and technical-debt scenarios. |
| Ending | See the final score, rank, badges, skill bars, and replay option. |

## Tech stack

- React 18
- TypeScript 5 (strict)
- Vite 6
- Plain CSS with responsive layouts and reduced-motion support
- Google Fonts: Press Start 2P, JetBrains Mono, Inter
- Generated pixel-art assets in `public/assets`

## Getting started

### Prerequisites

- Node.js 20 or newer
- npm 10 or newer

### Install and run

```bash
npm ci
npm run dev
```

The development server runs at [http://localhost:3000](http://localhost:3000).

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server on port 3000 |
| `npm run build` | Type-check with TypeScript and build the production site to `dist/` |
| `npm run preview` | Preview the production build |

## Project structure

```text
.
├── public/
│   ├── assets/                 # Hero, demo-day, and logo artwork
│   └── manus-routes.json       # Route manifest for the hosting platform
├── src/
│   ├── components/             # HUD, sprint map, mode picker, and shared UI
│   │   └── screens/            # Title, course map, module intro, games, ending
│   ├── game/
│   │   ├── assets.ts           # Public artwork paths
│   │   ├── audio.ts            # Synthesized sound effects
│   │   ├── data.ts             # Module content, challenges, and AI reviews
│   │   ├── scoring.ts          # Game state, scoring, ranks, and endings
│   │   ├── storage.ts          # Local progress and sound preferences
│   │   ├── syllabus.ts         # Full TECH460 course map data
│   │   └── types.ts            # Shared TypeScript types
│   ├── App.tsx                 # Screen state and game flow
│   ├── main.tsx                # React entry point
│   └── styles.css              # Theme, layout, and responsive styles
├── docs/
│   └── images/                 # README preview image
├── app.config.ts               # Platform metadata and logo URL
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Customizing course content

Most content is data-driven and can be updated without changing the screen
components:

- `src/game/data.ts` — module titles, topics, manual challenges, quizzes, AI reviews, and capstone scenarios.
- `src/game/syllabus.ts` — course modules, readings, assignments, due dates, grade weights, and the grade scale.
- `src/game/scoring.ts` — initial game state, sprint outcomes, final score, ranks, and badges.
- `src/game/storage.ts` — local-storage keys for personal best and sound preference.
- `src/styles.css` — visual theme, layout, responsive behavior, and animation.

## Build and deployment

```bash
npm run build
```

The production output is written to `dist/`. The live course companion is
available at [tech460shipit.org](https://tech460shipit.org/).

## Scoring

- Start with 40 project days, quality 0 and mentor trust 60.
- Manual work costs 5 days; AI work costs 2 days.
- Manual quality: `6 + round(6 × performance)`; manual skill:
  `60 + 40 × performance`; trust +4.
- A caught AI flaw: quality +7, skill 55, trust +2. A missed flaw: quality +4,
  skill 20, trust −3 and one technical-debt item.
- The capstone review costs 3 days, adds up to 12 quality, awards the
  **Project Delivery** skill and applies live mentor-trust changes.
- Final score combines quality, remaining days and mentor trust, plus a 100-point
  bonus for a hybrid run with zero technical debt.
- Ranks at 1300 / 1150 / 950: Full-Stack Capstone Lead, Production-Ready
  Developer, Full-Stack Apprentice, Junior Builder.
- Badges include Capstone Complete, Zero Tech Debt, Hybrid Engineer,
  Eagle-Eyed Reviewer, Craftsperson and Mentor's Choice.

## Skills tracked

`HTML & CSS`, `JavaScript`, `React`, `Node & Express`, `MongoDB`,
`Auth & Security`, `Career Readiness`, `Project Delivery`.

## Privacy

Ship It! does not require an account and does not transmit saved progress to a
server. Personal best and sound preference remain in the browser's local
storage on the device where they were set.

## Credits

Course content and concept: **Dr. Vicki Bealman**. Game implementation and pixel
art: Manus. BookNook and the student developer are fictional course scenarios.
Designed as a companion for the ShipIt course on MySkillSphere.
