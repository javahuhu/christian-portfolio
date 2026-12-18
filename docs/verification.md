# Local verification

Work stayed on `main`. No remote writes or deployments. The design reference supplied to the workspace was [docs/design/image.png](design/image.png). The [comparison](../artifacts/built/comparison.png) places it next to three independent browser captures, each preserving its actual aspect ratio.

## Visual review

- The [hero](../artifacts/built/hero.png) uses the approved reading order, separated limbs and violet chest light. The actual model has a separate waist and full leg assemblies. The live previews show PetSymp, the Businessware technology stack, backend tools and delivery tools. The three figures are derived from project, employment and technology records.
- [Core](../artifacts/built/core.png), [Intelligence](../artifacts/built/intelligence.png), [Creation](../artifacts/built/creation.png), [Engineering](../artifacts/built/engineering.png), [Experience](../artifacts/built/foundation.png), [Infrastructure](../artifacts/built/infrastructure.png) and [Education](../artifacts/built/learning.png) use the same figure. In Creation, the right arm approaches from the viewer's left. The storyboard illustrates the opposite side in the middle frame. The written anatomical mapping takes precedence. Detached lower pieces remain visible alongside the destination outline.
- [Assembled](../artifacts/built/assembled.png) and [selected](../artifacts/built/selected.png) show the overview and the Frontend & Mobile panel. The live wordmark is now CG. The reference retains the original branding. The model is an original interpretation. The face, hair, pose and suit differ in detail from the concept illustration. No original 3D file was supplied.
- [Phone](../artifacts/built/mobile.png), [right arm during assembly](../artifacts/built/mobile-creation-details.png), [right arm after selection](../artifacts/built/mobile-selected.png), [tablet](../artifacts/built/tablet.png) and [Recruiter Mode](../artifacts/built/recruiter.png) use the same underlying records. Phone screens reduce the number of simultaneous previews. The motion button takes the place of the optional theme toggle.

## Evidence

| Check | Result |
| --- | --- |
| `npm run lint`, `npm test`, `npm run build`, `git diff --check` | Passed. The two Node tests load the actual GLB and check independent motion, bind positions, reverse replay, still poses, ribbon growth, endpoint tracking and release. |
| `node scripts/studio.mjs` and Khronos glTF Validator via `validateBytes` | Inspected front, three-quarter, side and close views. The GLB has 45,136 vertices, 81,680 triangles, 14 materials and 65 draw calls. Validator returned zero errors and warnings. |
| `node scripts/interactions.mjs` against Vite preview | Passed motion sampling, live right shoulder hover and click, all seven keyboard modules, tabs, Escape, focus return, history, reverse scroll, repeat seeks, refresh, five case studies, phone touch, menu and direct navigation. Compared each of the seven panels during assembly and after selection at 1440×900 and 390×844. Text, image sources and links matched across all available tabs. The four floating previews matched the first project artwork in their panels. The local PDF returned a PDF signature and the email target matched the profile. |
| Completed character | Checked all seven strings against the clickable meshes with the pointer. During 1.4-second samples the largest label movement between frames was 0.10 px on desktop and 0.06 px on the phone viewport. Each line stayed within 1 px of the label edge. With reduced motion the labels and strings stayed still. |
| Resilience checks | Passed no-WebGL, missing model, context loss, delayed loading and reduced-motion tests. Each retained project access. |
| `node scripts/review.mjs` | Chrome captures on development and production servers. Production at 1440×900, 1920×1080, 1280×720, 1024×768, 768×1024, 390×844 and 360×800. Checks horizontal overflow, label collisions, console errors and warnings. |
| Accessibility | Local axe-core WCAG A/AA checks on home, creation, selected activation and recruiter. The first pass found a mismatch between chapter numbers and accessible names. The repeat passed all four. Automated checks do not establish complete WCAG conformance. |
| Public links | HTTP GET checks returned 200 for the prior site, GitHub profile, PetSymp-Team/PetSymp, javahuhu/Dating-App and javahuhu/KPOP-On. No mail or calls were sent. |

## Design tools

The project-local skill files were read and applied directly in this session. The installations are excluded from Git. The existing reference and written contract determined the visual direction.

- [Impeccable](https://github.com/pbakaus/impeccable) README, Codex SKILL.md, context, new-work, comp, craft-floor, animate and polish guidance informed the hierarchy, consistent margins, motion and visual review. The manual changed-file detector returned an empty result. No background hook was enabled.
- [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) README, generated Codex SKILL.md, design-system search and React effect guidance informed touch sizing, motion opt-out, focus, contrast, resize behavior and resource cleanup. Its suggested documentation layout and dark palette conflicted with the storyboard and were discarded.
- [Taste Skill](https://github.com/Leonxlnx/taste-skill) README, design-taste-frontend SKILL.md, writing and object guides, exploded direction and local look checks informed the silhouette, close-ups, floor contact, compact copy and narrow layouts. The supplied chapter labels remain. The fragment checker flagged the dynamically mounted projects route, which was verified with browser navigation.

## Performance and scope

The GLB is 2,184,812 bytes. A local gzip check gave 872,167 bytes. Actual response compression depends on the server. The main JavaScript is about 249 kB (81 kB gzip). The two deferred scene chunks total about 639 kB (164 kB gzip). CSS is about 27 kB (10 kB gzip). Recruiter Mode can open directly without the renderer or model.

Headless Google Chrome reported ANGLE Metal on an Apple M5. The instrument sampled requestAnimationFrame callbacks over 2.6 seconds while the hero ran. The production run with the shared panels gave 60 callbacks/s at 1440×900 and 390×844. The local navigation load events occurred at 23 ms and 20 ms respectively. These are local browser measurements. They do not measure time to first GLB frame, remote load time, GPU-presented frames or performance on physical phones. Safari and Firefox were outside this run.
