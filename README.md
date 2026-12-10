# Ship It! The Full-Stack Sprint — TECH460 Senior Project Edition

An interactive, retro pixel-art game **by Dr. Vicki Bealman** that turns the
eight modules of **TECH460 Senior Project** into a playable full-stack campaign.

You lead a student capstone team building **PeerPal**, a campus tutoring app.
Each module, choose to do the work **by hand** (slower, builds control) or
**with AI** (faster, but its draft hides a flaw). Missed flaws become technical
debt that resurfaces in the Module 8 capstone review.

## The eight modules

| Module | TECH460 topic | In-game challenge | AI review flaw |
| --- | --- | --- | --- |
| 1 | Structure of Web Applications | Place six components into the UI, API or database layer | A MongoDB call inside browser code |
| 2 | Fundamentals of JavaScript | Three-question language check | A function that never returns its result |
| 3 | Client-side Web Development with React.js | Three-question components/props/state check | Direct state mutation |
| 4 | Server-side Web Development with Node.js and Express.js | Three-question routes/middleware/secrets check | A new-user route that silently grants admin |
| 5 | Introduction to MongoDB | Three-question documents/queries/safety check | A login query that trusts raw user input |
| 6 | Introduction to Authentication and Authorization | Three-question hashing/JWT/access check | JWT middleware that decodes without verifying |
| 7 | Careers in Full Stack Development | Three-question roles/portfolio/interview check | Career advice that skips evidence and junior roles |
| 8 | Senior Project Capstone | Three capstone-review scenarios | Technical debt, AI transparency or hand-built justification branch |

Modules 1–7 are playable sprints. Module 8 is the final review, where a
teammate/report situation, a full-stack integration question and a branch on
your technical debt and manual/AI mix determine your ending.

## Course alignment

The content follows the attached TECH460 syllabus: CO1 web-application
structure, CO2 JavaScript, CO3 client-side React, CO4 Node/Express, CO5 MongoDB,
CO6 authentication and authorization, CO7 full-stack careers, and the Module 8
senior project. Module readings and the course-project sequence (Modules 2–6,
50 points each) are summarized in [`COURSE-PROJECT.md`](./COURSE-PROJECT.md).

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

- Start with 40 project days, quality 0 and team trust 60.
- Manual work costs 5 days; AI work costs 2 days.
- Manual quality: `6 + round(6 × performance)`; manual skill:
  `60 + 40 × performance`; trust +4.
- A caught AI flaw: quality +7, skill 55, trust +2. A missed flaw: quality +4,
  skill 20, trust −3 and one technical-debt item.
- The capstone review costs 3 days, adds up to 12 quality, awards the
  **Project Delivery** skill and applies live team-trust changes.
- Final score combines quality, remaining days and team trust, plus a 100-point
  bonus for a hybrid run with zero technical debt.
- Ranks at 1300 / 1150 / 950: Full-Stack Capstone Lead, Production-Ready
  Developer, Full-Stack Apprentice, Junior Builder.
- Badges include Capstone Complete, Zero Tech Debt, Hybrid Engineer,
  Eagle-Eyed Reviewer, Craftsperson and Team Glue.

Progress, personal best and sound preference are stored in the browser.

## Skills tracked

`HTML & CSS`, `JavaScript`, `React`, `Node & Express`, `MongoDB`,
`Auth & Security`, `Career Readiness`, `Project Delivery`.

## Stack

Vite 6, React 18, TypeScript, hand-authored CSS, Google Fonts (Press Start 2P,
JetBrains Mono, Inter), and generated pixel-art assets in `public/assets`.

## Credits

Course content and concept: **Dr. Vicki Bealman**. Game implementation and pixel
art: Manus. PeerPal and the student team are fictional course scenarios.
Designed as a companion for the ShipIt course on MySkillSphere.
