# TECH460 Senior Project — Game Alignment

Source: attached course syllabus (`pasted_content.txt`, 2026-12-10).

Course: **TECH460 Senior Project**
Description: students integrate technical and soft skills to develop requirements
and design specifications for a technology-focused project, working
individually with approval, using problem-solving, application design and
planning/management methods.

## Course objectives

1. Understand the structure of web applications — Modules 1 and 8.
2. Develop advanced web pages using JavaScript — Modules 2 and 8.
3. Develop client-side applications — Modules 3 and 8.
4. Understand server-side development and technologies — Modules 4 and 8.
5. Create and integrate back-end databases — Modules 5 and 8.
6. Apply security concepts such as authentication and authorization — Modules 6 and 8.
7. Explore careers in full stack development — Modules 7 and 8.

## Modules

| Module | Topic | Readings | Activities |
| --- | --- | --- | --- |
| 1 | Structure of web applications (HTML/CSS foundations) | Lessons 1–5 | Discussion, practices, course project |
| 2 | Fundamentals of JavaScript | Lessons 1–5 | Graded discussion, practices, course project |
| 3 | Client-side Web Development with React.js | Lessons 1–5 | Graded discussion, practices, course project |
| 4 | Server-side Web Development with Node.js and Express.js | Lessons 1–4 | Graded discussion, practices, course project |
| 5 | Introduction to MongoDB | Lessons 1–4 | Graded discussion, practices, course project |
| 6 | Introduction to Authentication and Authorization | Lessons 1–4 | Graded discussion, practices, course project |
| 7 | Careers in full stack development | — | Module 7 discussion, Career Explorer Activity (75 pts) |
| 8 | Senior project capstone | — | Final report and presentation |

## Course project

- Course Project spans Modules 2–6 (50 points each, 250 points total, 25%).
- Discussions: 25 points per module, Modules 1–7 (175 points, 17.5%).
- Practices: Modules 1–6 (500 points, 50%).
- Career Explorer Activity: 75 points (7.5%).
- Final course total: 1,000 points; A 900–1,000, B 800–899, C 700–799,
  D 600–699, F 599 and below.

## Full assignment schedule

The in-game Course Map reproduces the 2026 assignment schedule from the attached
syllabus. All 91 practice titles are stored in `src/game/syllabus.ts` and shown
by the Course Map screen, not just summarized by module.

| Module | Due | Readings | Discussion(s) | Practices | Project / activity | Points shown |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Sun Nov 1, 11:59 pm | Lessons 1–5 | Course Objectives Discussion (orientation) + Module 1 Discussion | 20 | — | 25 discussion |
| 2 | Sun Nov 8, 11:59 pm | Lessons 1–5 | Module 2 Discussion | 20 | Course Project | 75 (25 + 50) |
| 3 | Sun Nov 15, 11:59 pm | Lessons 1–5 | Module 3 Discussion | 25 | Course Project | 75 (25 + 50) |
| 4 | Sun Nov 22, 11:59 pm | Lessons 1–4 | Module 4 Discussion | 20 | Course Project | 75 (25 + 50) |
| 5 | Sun Nov 29, 11:59 pm | Lessons 1–4 | Module 5 Discussion | 6 | Course Project | 75 (25 + 50) |
| 6 | Sun Dec 6, 11:59 pm | Lessons 1–4 | Module 6 Discussion | 0 | Course Project | 75 (25 + 50) |
| 7 | Sun Dec 13, 11:59 pm | No assigned readings | Module 7 Discussion | 0 | Career Explorer Activity | 100 (25 + 75) |
| 8 | Capstone review date set by instructor | No assigned readings | — | 0 | Capstone report + presentation | Required |

The 500 practice points are a category total across Modules 1–6; the syllabus
does not assign individual points per exercise. The game keeps that distinction
visible in the Course Map. The 1,000-point grade scale is also reproduced in the
map.

## Game mapping

| Game module | Topic | Hand-path challenge | AI review flaw |
| --- | --- | --- | --- |
| 1 | Web structure | Place six bookstore components into UI/API/DB | Database call inside browser code |
| 2 | JavaScript | 3-question language check and cart debug | Missing `return` in a discount function |
| 3 | React | 3-question cart components/state check | Direct cart state mutation |
| 4 | Node & Express | 3-question customer server/routing check | Customer sign-up defaults to admin |
| 5 | MongoDB | 3-question catalog/query check | NoSQL-injection-prone customer login |
| 6 | Auth & security | 3-question auth/JWT/access check | `jwt.decode()` instead of `jwt.verify()` |
| 7 | Careers | 3-question ecommerce portfolio check | Misleading AI career advice |
| 8 | Capstone | Three final-review scenarios | Technical-debt / AI-transparency / hand-built branches |

The game keeps the original hand-versus-AI mechanic, 40 project days, quality,
mentor trust, technical debt, scoring, ranks and badges. It is branded
"by Dr. Vicki Bealman" and remains a retro pixel-art arcade.
