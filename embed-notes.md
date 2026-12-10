# ShipIt / MySkillSphere embed notes

## Current delivered game

- Project directory: `/home/ubuntu/shipit`
- Commit: `a81c3c8` — "Rebuild as individual BookNook capstone with full syllabus map"
- Public URL: https://shipit-g93hvvld.manus.space
- Publish status: completed public, version `a81c3c86a0d9d461e593e73427c340d9b4120de5`
- Game title: Ship It! The Full-Stack Sprint — by Dr. Vicki Bealman
- Premise: individual TECH460 senior building BookNook, an ecommerce bookstore
- Full course map: 8 modules, 106 assignment items, 91 practices, 7 graded discussions, 5 Course Project milestones, Career Explorer Activity, capstone report/presentation, 1,000-point grade scale
- Course map is accessible from the title screen and HUD; module intros show assignment chips and a course-map link.

## MySkillSphere admin

- Admin URL: https://myskillsphere.com/admin/courses
- Unauthenticated page says "Admin Access Required" with a Sign In link to Manus OAuth.
- My Browser connector was enabled at 2026-12-10 17:19 UTC; browser routing switched to My Browser.
- User reported: "i am signed in" after the takeover card.
- Goal: embed the game into Lesson 1 of the ShipIt course.
- If My Browser still shows the admin gate, user may need to complete sign-in in the actual browser.

## Publish service note

- First `POST publish {}` returned `owner_unavailable`; retry returned accepted and completed successfully. Do not publish again unless the game changes.


## Verified embed status (2026-12-10 17:29 UTC)

The admin session is authenticated. The course is **SHIP IT! Game**, with one lesson, **ShipIt! Play the game!**. Public page: https://myskillsphere.com/courses/ship-it-the-full-stack-sprint-by-dr-vicki-bealman-1796323006141. Preview: https://myskillsphere.com/learn/ship-it-the-full-stack-sprint-by-dr-vicki-bealman-1796323006141?module=930001.

Lesson 1 already renders a custom `ShipItGameEmbed` component at 560px minimum height with an “Open in new tab” link. Its caption was hardcoded as “Play the Full-Stack Sprint and make the project decisions for PeerPal.” The source belongs to the separate Manus task **Workforce Development Course Platform with Marketing and Chat** (`dRFIGeXcJhydFoSw7Gh7vd`), WebDev project `wdp_e3b1c52bfd0339426e28d50c`, directory `/home/ubuntu/skillsphere`. A request was delivered at 17:28 UTC to change that caption to “Play the Full-Stack Sprint and guide an individual TECH460 senior building BookNook, an ecommerce bookstore.” and republish.

A rich-text iframe was also inserted into the lesson content via the editor’s video button. It duplicates the built-in embed at a smaller height and must be removed while keeping the instructional paragraph. The edit modal currently has the duplicate embed visible above the paragraph.

Final checks: remove the duplicate iframe and save; confirm the separate task updates/republishes the caption; reload the student preview and verify BookNook copy and only one game embed; update `TODO.md` if the repository is touched.

## Final verification (2026-12-10 17:33 UTC)

The duplicate rich-text iframe was removed from Lesson 1 using the editor field. The lesson now contains only the instructional paragraph plus the custom `ShipItGameEmbed`. The save toast “Lesson updated!” confirmed success.

The separate SkillSphere task finished at 17:30:46 UTC. Checkpoint `fb1402c7df93b8caadc7d4a9cbe92003f8bf014b` changed only the caption line, and the publish request completed after a short propagation delay. The live JavaScript bundle `/assets/index-BVbFqc7i.js` contains the BookNook caption and no PeerPal text.

Student preview verified at https://myskillsphere.com/learn/ship-it-the-full-stack-sprint-by-dr-vicki-bealman-1796323006141?module=930001: one “Interactive ShipIt game” section, one embedded frame, the BookNook caption, the intro paragraph, and a loaded game title screen reading “You are a TECH460 senior building BookNook, an ecommerce bookstore, as your individual capstone project.” `TODO.md` now marks the embed complete.

## GitHub source repository (2026-12-10 17:52 UTC)

- Private repository: https://github.com/DrVicki/shipit-the-full-stack-sprint
- Connected as the canonical WebDev GitHub repository with the project’s existing history transferred without force-pushing.
- The repository is private on a GitHub plan that does not include Pages, so GitHub Pages was not enabled or deployed.
- The attempted Pages workflow and its placeholder were removed from `main`; the Pages-specific build changes were reverted.
- Manus remains the deployment target: https://shipit-g93hvvld.manus.space. The GitHub repository is the private source mirror for version control and review.
- Auto-publish was enabled in the WebDev Dashboard at 17:57 UTC, so new checkpoints on `main` deploy automatically to Manus.
