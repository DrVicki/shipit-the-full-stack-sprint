# Ship It! The Full-Stack Sprint — Course Project Edition

An interactive, retro pixel-art game **by Dr. Vicki Bealman** that turns the five
phases of the full-stack course project (Weeks 2–6) into a playable sprint.

You lead a student dev team building **PeerPal**, a campus tutoring app. Each
phase, choose to do the work **by hand** (slower, builds control) or **with AI**
(faster, but its draft hides a flaw). Missed flaws become technical debt that
resurfaces in the Week 6 final review.

## The five phases

| Week | Course phase | In-game challenge | Key milestones |
| --- | --- | --- | --- |
| 2 | Requirement Analysis and Design | Interview community lead Dana Reyes, then design Google and GitHub logins | Needs analysis; Google/GitHub login |
| 3 | Basic Full Stack Application Using Kiln | Architect six components across UI, API and MongoDB | Kiln app; multiple JSX pages; MongoDB data; running app |
| 4 | Create AI-Enhanced Full Stack Application | Order the prompt-to-publish pipeline | AI prompt; publish a web page |
| 5 | Edit a Full Stack Application | Classify tasks as manual coding, AI studio or both | Compare manual vs AI; improve the generated app |
| 6 | Final Project | Handle three final-review situations and present the report | Process report; demo and reflection |

The AI path in each phase includes a review question: catch the vague
requirement, the plaintext password, the browser-side MongoDB write, or the
removed ownership check. The final review adapts to your technical debt and your
manual/AI mix.

## Run locally

```bash
npm ci
npm run dev
```

Open the local URL Vite prints (the project is configured for port 3000).
Create a production build with:

```bash
npm run build
```

## Scoring

- Start with 26 project days, quality 0 and team trust 60.
- Manual work costs 5 days; AI work costs 2 days.
- Final score combines quality, remaining days and team trust, plus a 100-point
  bonus for a hybrid run with zero technical debt.
- Ranks: Full-Stack Capstone Lead, Production-Ready Developer, Full-Stack
  Apprentice, Junior Builder.
- Badges include Zero Tech Debt, Hybrid Engineer, Eagle-Eyed Reviewer,
  Craftsperson and Team Glue.

Progress, personal best and sound preference are stored in the browser.

## Stack

Vite 6, React 18, TypeScript, hand-authored CSS, Google Fonts (Press Start 2P,
JetBrains Mono, Inter), and generated pixel-art assets in `public/assets`.

## Credits

Course project and concept: **Dr. Vicki Bealman**. Game implementation and pixel
art: Manus. PeerPal, Dana Reyes and the student team are fictional course
scenarios.
