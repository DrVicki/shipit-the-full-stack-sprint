# Ship It! The Full-Stack Sprint — Course Project Edition

## Product

A faithful, polished recreation of the supplied educational game, reworked into **Dr. Vicki Bealman's full-stack course project** (Weeks 2–6). Players lead a student dev team building **PeerPal**, a campus tutoring app, through the five actual project phases:

1. **Week 2 — Requirement Analysis and Design:** community needs analysis and Google/GitHub logins.
2. **Week 3 — Basic Full Stack Application Using Kiln:** multiple JSX pages, MongoDB data, a running app.
3. **Week 4 — Create AI-Enhanced Full Stack Application:** build from an AI prompt and publish a web page.
4. **Week 5 — Edit a Full Stack Application:** compare manual coding with AI studio development and improve the generated app.
5. **Week 6 — Final Project:** report on the process and defend it in a final review.

The game keeps the original hand-versus-AI mechanic, meters, technical debt and scoring, but every phase, mini-game, question, review, scenario and ending line is rewritten around the course milestones. Branding includes "by Dr. Vicki Bealman".

## Implementation approach

- **Stack:** Vite + React 18 + TypeScript, hand-authored CSS. Google Fonts: Press Start 2P, JetBrains Mono, Inter.
- **Flow:** `title → phase intro → play → phase complete → final review → ending`, with one typed game state in `App.tsx`.
- **Content:** all course content lives in `src/game/data.ts`; scoring is pure and auditable in `src/game/scoring.ts`.
- **Mini-games:** interview, architecture, prompt-to-publish pipeline, manual-vs-AI classification, AI output review, and final-review scenarios.
- **Presentation:** sticky HUD, five-node phase map, phase strip on the title screen, panels, buttons, feedback, responsive CSS, reduced-motion support.
- **Audio:** Web Audio synth for clicks, success/error, phase completion and the ending fanfare, with persisted mute.
- **Persistence:** personal best score and mute preference in `localStorage`.

## Project structure

```
src/
  App.tsx                  Screen state machine and game transitions
  styles.css               Retro arcade design system
  game/
    types.ts               Game state, phase, review and result types
    data.ts                All course content and constants
    scoring.ts             Phase completion, final score, rank, badges
    audio.ts               Web Audio sound effects
    storage.ts             Best-score and mute persistence
  components/
    Hud.tsx                Project days, quality, team trust, sound
    SprintMap.tsx          Five-phase progress circuit
    Panel.tsx              Shared panel/tag/header primitives
    ModePicker.tsx         Manual coding vs AI studio choice cards
    screens/
      TitleScreen.tsx
      LevelIntroScreen.tsx
      SprintCompleteScreen.tsx
      InterviewGame.tsx
      ArchitectureGame.tsx
      BuildPipelineGame.tsx
      ComparisonGame.tsx
      AiReviewGame.tsx
      DemoDayScreen.tsx
      EndingScreen.tsx
public/
  assets/                  Generated pixel-art hero, final-review and logo images
  manus-routes.json
```

## Status

Implemented and verified in the Manus Preview: production build passes, the five-phase flow and technical-debt path were exercised end to end, scoring/rank/badge branches were checked, and desktop/mobile layouts were visually inspected.

## Game rules (preserved from the original)

- Start: 26 project days, quality 0, team trust 60.
- Each of the four work phases: **By hand** costs 5 days, quality +`12 + round(10 × perf)`, skill `60 + 40 × perf`, trust +4. **With AI** costs 2 days, reviews +1; a perfect review gives quality +18, skill 55, trust +2 and a caught flaw; a missed flaw gives quality +6, skill 20, trust −3 and technical debt.
- Phase 1 interview: three questions out of six, insight points /6.
- Phase 2 architecture: place six components into UI/API/DB, score correct /6.
- Phase 3 pipeline: six prompt-to-publish steps in order; each wrong move costs 25% performance.
- Phase 4 comparison: classify six tasks as manual, AI studio, or both; score /6.
- Phase 5 final review: three scenarios (teammate/report, manual-vs-AI reflection, and a judge branch on debt/AI/hand), each affecting trust by `round(score × 20 − 8)`; then 3 days pass, Communication skill and quality are awarded.
- Final score: `round(quality×10 + days×10 + trust×5 + 100 if hybrid and no debt)`; course ranks at 1450 / 1200 / 950; the original five badges.

## Skills

`Requirements`, `Design`, `Engineering`, `AI Collaboration`, `Communication`.

## Design direction

- **Design movement:** 16-bit arcade cabinet meets a modern developer console — CRT glow, pixel typography, hard-edged UI, contemporary spacing.
- **Core principles:** signal over decoration; every state change visible; chunky tactile controls; neon reserved for meaning (cyan = player, magenta = AI/manual comparison, yellow = project time, green = success, red = failure).
- **Color philosophy:** deep space navy for late-night build-room focus; electric cyan for player agency; hot magenta for AI and manual-vs-AI tension; warm yellow for deadlines and rewards.
- **Layout paradigm:** a single arcade-cabinet column with sticky status deck, five-node phase circuit, and full-width CRT panels.
- **Signature elements:** offset pixel shadows; faint scanlines; a connected five-phase circuit with a glowing current node; a Week 2–6 phase strip.
- **Interaction philosophy:** pressable controls respond physically; review choices lock and reveal the truth; every answer explains why.
- **Animation:** 150–350 ms screen wipes, meter fills, bubble slide-ins, error shakes, ending confetti; disabled under `prefers-reduced-motion`.
- **Typography:** Press Start 2P for the wordmark, screen titles and counters; JetBrains Mono for labels, tags, code and buttons; Inter for body prose.
- **Brand essence:** a course-project arcade cabinet that teaches full-stack judgment by making you ship. Plucky, candid, technical.
- **Brand voice:** direct senior-engineer candor with arcade energy. "Ship it — then own it." / "AI writes fast. You decide what's true."
- **Wordmark and logo:** chunky pixel "SHIP IT!" with magenta offset shadow and the rocket badge; byline "by Dr. Vicki Bealman".
- **Signature brand color:** electric cyan `#4cc9f0`.

## Assets

Three generated 16-bit pixel-art assets: the build-room hero, the final-review celebration banner, and the rocket logo used for the favicon and project logo.

## Delivery

`/manus-routes.json` lists `/`. Static build to `dist` with `npm ci && npm run build`. Logo metadata in `app.config.ts`. Development server declared through the platform runtime, then checkpoint pushed to `origin/main`.
