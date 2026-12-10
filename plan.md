# Ship It! The Full-Stack Sprint — TECH460 Senior Project Edition

## Product

A polished retro pixel-art game **by Dr. Vicki Bealman** that turns the eight
modules of **TECH460 Senior Project** into a playable full-stack campaign.
Players are solo TECH460 seniors building **BookNook**, an ecommerce
bookstore, as their individual capstone project, through the course objectives:

1. **Structure of Web Applications** — UI, API and database layers; semantic
   HTML and responsive CSS.
2. **Fundamentals of JavaScript** — variables, functions, arrays and debugging.
3. **Client-side Web Development with React.js** — cart components, props,
   state, immutable updates and keys.
4. **Server-side Web Development with Node.js and Express.js** — customer
   routes, middleware, status codes and environment variables.
5. **Introduction to MongoDB** — catalog documents, collections, references
   and safe queries.
6. **Introduction to Authentication and Authorization** — hashing, JWTs,
   least privilege and ownership checks.
7. **Careers in Full Stack Development** — roles, ecommerce portfolio
   evidence and interview storytelling.
8. **Senior Project Capstone** — integrate the stack, defend decisions and
   present the report, demo and reflection.

The game keeps the original hand-versus-AI mechanic, meters, technical debt and
scoring, but every module, mini-game, question, review, scenario and ending line
is rewritten around TECH460. Branding includes "by Dr. Vicki Bealman".

## Implementation approach

- **Stack:** Vite + React 18 + TypeScript, hand-authored CSS. Google Fonts:
  Press Start 2P, JetBrains Mono, Inter.
- **Flow:** `title → module intro → play → module complete → capstone review →
  ending`, with one typed game state in `App.tsx`.
- **Content:** all course content lives in `src/game/data.ts`; scoring is pure
  and auditable in `src/game/scoring.ts`.
- **Syllabus map:** `src/game/syllabus.ts` transcribes the assignment schedule,
  including all 91 practice titles, due dates, readings and points. The Course
  Map screen and every module intro surface those assignments.
- **Mini-games:** three-layer architecture for Module 1, a reusable
  three-question knowledge check for Modules 2–7, an AI output review in every
  module, and three capstone-review scenarios in Module 8.
- **Presentation:** sticky HUD, eight-node module map with dynamic rail
  progress, four-column module strip on the title screen, panels, buttons,
  feedback, responsive CSS and reduced-motion support.
- **Audio:** Web Audio synth for clicks, success/error, module completion and
  the ending fanfare, with persisted mute.
- **Persistence:** personal best score and mute preference in `localStorage`.

## Project structure

```
src/
  App.tsx                  Screen state machine and game transitions
  styles.css               Retro arcade design system
  game/
    types.ts               Game state, module, quiz, review and result types
    data.ts                All TECH460 content and constants
    syllabus.ts            Full assignment schedule and grade weights
    scoring.ts             Module completion, final score, rank, badges
    audio.ts               Web Audio sound effects
    storage.ts             Best-score and mute persistence
  components/
    Hud.tsx                Project days, quality, mentor trust, sound
    SprintMap.tsx          Eight-module progress circuit
    Panel.tsx              Shared panel/tag/header primitives
    ModePicker.tsx         Manual coding vs AI studio choice cards
    screens/
      TitleScreen.tsx
      CourseMapScreen.tsx
      LevelIntroScreen.tsx
      SprintCompleteScreen.tsx
      ArchitectureGame.tsx
      ModuleQuizGame.tsx
      AiReviewGame.tsx
      DemoDayScreen.tsx
      EndingScreen.tsx
public/
  assets/                  Generated pixel-art hero, capstone and logo images
  manus-routes.json
```

## Game rules

- Start: 40 project days, quality 0, mentor trust 60.
- Seven playable modules. **By hand** costs 5 days, quality
  `6 + round(6 × perf)`, skill `60 + 40 × perf`, trust +4. **With AI** costs
  2 days, reviews +1; a caught flaw gives quality +7, skill 55, trust +2; a
  missed flaw gives quality +4, skill 20, trust −3 and one debt item.
- Module 1 architecture: place six bookstore components into UI/API/DB, score correct /6.
- Modules 2–7 knowledge checks: three multiple-choice questions each; correct
  answers /3 set the performance value.
- Every module has one AI review flaw to catch: browser-side database access,
  a missing return, direct cart state mutation, a customer admin default, a
  NoSQL-injection login query, an unverified JWT or misleading career advice.
- Module 8 capstone: three scenarios (solo report, stack integration, and a
  judge branch on debt/AI/hand), each affecting trust by
  `round(score × 20 − 8)`; then 3 days pass, Project Delivery skill and quality
  are awarded.
- The Course Map is a reference layer, not an extra scoring path. It maps all
  106 assignment items and 1,000 course points while the sprint keeps its
  40-project-day game economy.
- Final score: `round(quality×10 + days×10 + trust×5 + 100 if hybrid and no
  debt)`; ranks at 1300 / 1150 / 950; six badges.

## Skills

`HTML & CSS`, `JavaScript`, `React`, `Node & Express`, `MongoDB`,
`Auth & Security`, `Career Readiness`, `Project Delivery`.

## Design direction

- **Design movement:** 16-bit arcade cabinet meets a modern developer console —
  CRT glow, pixel typography, hard-edged UI, contemporary spacing.
- **Core principles:** signal over decoration; every state change visible;
  chunky tactile controls; neon reserved for meaning (cyan = player, magenta =
  AI, yellow = project time, green = success, red = failure).
- **Color philosophy:** deep space navy for late-night build-room focus;
  electric cyan for player agency; hot magenta for AI; warm yellow for
  deadlines and rewards.
- **Layout paradigm:** a single arcade-cabinet column with sticky status deck,
  eight-node module circuit and full-width CRT panels.
- **Signature elements:** offset pixel shadows; faint scanlines; a connected
  eight-module circuit with a glowing current node; a Module 1–8 strip.
- **Interaction philosophy:** pressable controls respond physically; review
  choices lock and reveal the truth; every answer explains why.
- **Animation:** 150–350 ms screen wipes, meter fills, error shakes, ending
  confetti; disabled under `prefers-reduced-motion`.
- **Typography:** Press Start 2P for the wordmark, screen titles and counters;
  JetBrains Mono for labels, tags, code and buttons; Inter for body prose.
- **Brand essence:** a senior-project arcade cabinet that teaches full-stack
  judgment by making you ship. Plucky, candid, technical.
- **Brand voice:** direct senior-engineer candor with arcade energy. "Ship it —
  then own it." / "AI writes fast. You decide what's true."
- **Wordmark and logo:** chunky pixel "SHIP IT!" with magenta offset shadow and
  the rocket badge; byline "by Dr. Vicki Bealman".
- **Signature brand color:** electric cyan `#4cc9f0`.

## Assets

Three generated 16-bit pixel-art assets: the solo-student build-room hero, the
solo capstone presentation banner and the rocket logo used for the favicon and
project logo.

## Status

Production build passes. The full manual, AI-caught, AI-missed and mixed paths
were exercised end to end; scoring, rank and badge branches were simulated; the
eight-module flow, Course Map, module assignment briefs, Module 1 architecture,
Module 2–7 quizzes, AI reviews, solo capstone and ending were visually inspected
at desktop and mobile widths. No horizontal overflow was found at 390 px.

## Delivery

`/manus-routes.json` lists `/`. Static build to `dist` with
`npm ci && npm run build`. Logo metadata in `app.config.ts`. The game is ready
for Lesson 1 of the ShipIt course on MySkillSphere; publishing that embed still
requires admin access to the course.
