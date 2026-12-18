# BUILT. — Complete ReactJS Portfolio Rebuild
## Master execution contract for the coding agent
**Owner:** Christian Gelera  
**Existing live portfolio:** https://christian-gelera-portfolio.vercel.app  
**Primary visual reference:** The attached approved BUILT. mockup showing the exploded character, “Built to create” assembly scene, and fully assembled character with the Frontend & Mobile detail panel.

> Implement this entire specification in the existing portfolio repository. This is an execution task, not a request for another concept, plan, wireframe, generic template, or explanation. The target is a finished, deployable portfolio with genuine 3D interaction and polished visual fidelity. Continue implementing and testing until the acceptance criteria are met. Do not declare completion with unresolved core requirements.

## 1. Mission and authority

Rebuild the portfolio from scratch in ReactJS, retaining only useful verified professional content, assets, working integrations, and appropriate project configuration from the old repository. The old UI is not a design constraint.

The new identity is **BUILT. — Every project built a part of me.**

The portfolio is a cinematic, minimalist, interactive storytelling experience. A custom stylized human character in a modular futuristic outfit is initially scattered across a spacious 3D environment. Every detached component represents a part of the owner's professional journey. As the visitor scrolls, fine animated magnetic strings connect to specific components and pull them toward their attachment sockets. Unattached components are continuously floating. Real projects accompany the relevant body parts. The final assembled character is a clickable navigation system for projects, skills, experience and background.

### Non-negotiable operating rules

- Work in the **currently checked-out branch**. Do not create, switch to, or merge a new branch; do not perform destructive resets or discard unrelated user edits.
- Inspect the repository and Git status before touching code. Inventory existing content, assets, configuration, routes, links and integrations. Preserve real portfolio information before replacing obsolete UI.
- The user has authorized a complete UI rebuild, not deletion of unrelated work or publication of private information.
- Do not push, deploy, force-push, or update the live Vercel site during execution. The owner will push changes after reviewing the finished portfolio (or explicitly authorize a push later). Local implementation and validation only.
- **ReactJS only** as the web framework. Do not migrate to Next.js, Vue, Angular, Svelte or another application framework. Keep JavaScript/JSX unless the existing repo already uses TypeScript and the owner wants that preserved. Supporting React-compatible libraries are allowed.
- Use the approved attached mockup as the primary visual source of truth; this document defines all behavior, including states not pictured. Do not substitute a generic AI portfolio, dashboard layout, game-style HUD or another design.
- Implement all functional requirements in one complete delivery. The implementation can be ordered internally, but no unfinished “phase 1 now, phase 2 later” handoff.
- Do not fake results. If a required model, permitted project screenshot or integration is unobtainable, report the exact blocker, what is missing and the smallest required owner action. Continue completing independent work. Do not mark a placeholder or mock image as final functionality.
- Never invent projects, job titles, clients, years of experience, statistics, skills, certifications, testimonials or live links. Respect third-party asset licenses and employer confidentiality.

## 2. Required design skills

Before implementing, obtain and read the current instructions and relevant supporting resources from these three repositories using the coding environment's supported skill installation/discovery mechanism:

1. **Impeccable:** https://github.com/pbakaus/impeccable
2. **UI/UX Pro Max:** https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
3. **Taste Skill:** https://github.com/Leonxlnx/taste-skill

Read each repository's actual README and applicable skill files; use its documented installation/activation method for your coding agent. Do not invent installation commands, assume a skill was loaded, or paste a skill name into a prompt and claim it was applied. Prefer repository-local setup or the environment's normal skill mechanism; do not make destructive/global system changes. If a skill is unavailable, explain why and apply the relevant design principles manually while being transparent about the limitation.

Apply them throughout design and implementation, not only at the beginning:
- Impeccable: typographic hierarchy, precise alignment, generous whitespace, intentional contrast, coherent motion, critique generic AI UI, and polish visual details.
- UI/UX Pro Max: coherent design tokens, responsive UI, navigation, interaction feedback, accessibility, readable color contrast, usable touch targets and performance.
- Taste Skill: deliberate art direction, premium editorial composition, restraint, authentic visual assets and cinematic 3D storytelling without unnecessary decoration.

If skill guidance conflicts with the explicit user requirements or attached approved mockup, the user's requirements and mockup take priority. In the completion report, identify the instructions actually read and the specific design improvements applied.

## 3. Approved reference and factual corrections

Save or locate the user-supplied image in the repository's design reference directory (for example, `docs/design/BUILT-reference.png`). Read it visually at full size before creating components. If the attachment is unavailable to the agent, request that the owner attach it; do not hallucinate its visual content.

The image is a storyboard of three viewport states of **one continuous experience**, not three vertically stacked screenshots to reproduce literally:
1. Exploded character at the hero: head/torso/arms/leg components/boots, floating project previews, delicate connecting curves, editorial headline on the left and soft gradient environment.
2. Mid-assembly: head and other completed pieces fixed in place, one arm actively pulled into its shoulder by a glowing string, subtle ghost outline of missing lower body, Businessware feature preview on the right.
3. Final character: full-body human avatar, selected right arm illuminated, subtle hotspot callouts, and a contextual Frontend & Mobile project panel with tabs and actions.

Keep one persistent 3D character, the same design, materials, lighting, body proportions, and environment throughout. The header appears persistent in the image because it represents different scroll states. Implement **one persistent header**, not repeated headers. Its active item should reflect the current destination or section. Use the reference as layout/art-direction guidance and implement real DOM content, 3D meshes and animation, not a background image of the mockup.

**The reference is visually authoritative, but its sample text, statistics and tech logos are not facts.** The visible “4+ projects / 2+ years / 10+ technologies,” Laravel logo, example project count, mock UI screenshots and demo buttons are illustrative. Do not copy them unless independently supported by the owner's actual repository/content. The owner's known Businessware stack is Flutter, FastAPI and MySQL; verify before displaying and do not use Laravel merely because the sample shows it. Refer to the owner as a software developer and aspiring AI engineer (or their verified current professional title), not as an established AI engineer without evidence. AI work in development must be clearly labeled. For internal products such as Businessware, only use owner-authorized, redacted public-facing screenshots and case-study claims. Do not expose private URLs, credentials, customer data or company systems.

## 4. Visual design system

### Palette
Use the approved pastel/porcelain direction, not the earlier dark neon concept. Define centralized CSS custom properties or equivalent tokens.

| Token | Reference value | Use |
|---|---|---|
| Porcelain | #F7F6FC | Base background |
| Lavender wash | #DCD5F5 | Main soft atmospheric gradient |
| Ice blue | #D6E5F5 | Secondary gradient and depth |
| Mint mist | #D7EDE7 | Subtle highlight near bottom/edges |
| Ink | #26243B | Primary readable typography |
| Muted ink | #625D75 | Supporting text (validate contrast) |
| Violet accent | #7953B9 | Headline emphasis and selected indicators (adjust for contrast) |
| Soft violet light | #B9A7ED | 3D accents, glow and strings |
| White ceramic | #F8F7FF | Character material and light surfaces |

Colors are suggested starting tokens from the approved visual direction; visually tune them to the actual reference and validate contrast. Keep text dark and controls legible. Use soft, layered radial/linear gradients and subtle flowing wave shapes in the environment; do not make backgrounds visually noisy. No hard neon, excessive blur, rainbow gradients, glowing text everywhere, decorative grids, large shadows, generic glassmorphism or borders around every block.

### Typography and layout
- Choose one high-quality modern sans family (e.g. locally hosted licensed Manrope or Plus Jakarta Sans) with strong bold geometric/editorial display hierarchy. Refine letter spacing and use readable body line height. Use actual text, not rendered image text.
- Desktop heading approximately 52–76px fluid, section titles 40–60px, body 15–18px; adjust with clamp() and fit at actual widths. Body text must remain comfortable on mobile.
- Use generous whitespace, an aligned desktop grid, and compact consistent content boundaries.
- Desktop composition: left editorial content (~26–32%), central/spacious 3D area (~40–50% during assembly), optional right contextual project area (~25–32%). At the hero the character and dispersed parts may occupy the entire remaining area. Never let graphics overlap crucial text or controls.
- Header: BUILT. wordmark (ink), Home / About / Projects / Experience / Contact, Recruiter Mode. A subtle active underline, restrained styling, no giant container.
- Primary CTA: dark ink with light text and small direction icon; secondary CTA: quiet outline/text style. Soft corners and visible focus. Use consistent padding.
- Show a slim scroll/chapter rail with current stage at desktop widths, only if it helps navigation. Accessible programmatic labels and clickable stage anchors. On small screens use compact progress rather than the same rail.
- Project previews are quiet, lightly translucent or porcelain surfaces with soft shadows, real thumbnails and minimal metadata. Use panels only where needed; no repeating decorative card grid in the cinematic experience.
- The reference includes a theme icon. Implement it only if a fully designed, contrast-tested alternative theme exists; otherwise omit it rather than ship an inert toggle. The light pastel theme is mandatory; dark mode is not required.
- Maintain premium composition with the character as the primary focus. Do not overfill the viewport with badges, section numbers, fake metrics, repeated headings or ornamental UI.

## 5. Technical approach

Use compatible versions of dependencies based on the existing React version and lockfile; avoid conflicting duplicate Three.js installs or unnecessary framework migrations. Read current package documentation where needed.

Recommended:
- Existing ReactJS + Vite setup where applicable; preserve equivalent build tooling if appropriate.
- `three`, `@react-three/fiber`, `@react-three/drei` for rendering, scene ownership, GLB loading, pointer interaction and useful helpers.
- GSAP with ScrollTrigger for a deterministic scroll timeline and camera transitions. Use one scroll source of truth. Lenis is optional, only if properly synchronized with ScrollTrigger without double-smoothing or scroll conflicts; native scrolling is acceptable.
- Shared React context/reducer or Zustand if necessary for selection, stage, view mode and panel state. Do not trigger React renders for each 3D frame.
- Native CSS/CSS modules or the existing styling system; Tailwind is optional, not a requirement. Favor central tokens over arbitrary styling.
- Blender with a valid GLB export pipeline for original 3D asset preparation. No backend needed for the portfolio itself. Preserve contact integration only if it exists and works; do not add unnecessary servers or a fabricated AI assistant.
- Prefer semantic HTML for text and project data, real links and buttons. Use WebGL for the scene and high-quality DOM overlays for accessible information.

Use a maintainable structure suited to the existing repo, e.g.:

```text
src/
  app/                      # routes/modes, layout, app state
  components/
    navigation/
    portfolio/
    project-details/
    ui/
  scene/
    PortfolioCanvas.jsx
    Character.jsx
    BodyPart.jsx
    MagneticString.jsx
    CharacterLighting.jsx
    CameraController.jsx
    ProjectAnchor.jsx
    sceneConfig.js
    assemblyTimeline.js
  sections/
    Introduction.jsx
    Intelligence.jsx
    Creation.jsx
    Engineering.jsx
    Foundation.jsx
    Activation.jsx
  data/
    profile.js
    projects.js
    bodyParts.js
  hooks/
  styles/
public/
  models/
  textures/
  projects/
docs/
  design/
  asset-manifest.md
```

Treat this as an architectural example, not a requirement to introduce empty abstractions. Build reusable BodyPart and MagneticString modules. Centralize data, poses, timeline segment configuration, material and color settings. Remove obsolete dependencies/components only after confirming they are not needed.

## 6. Real modular 3D character — critical asset requirement

Do not use primitive cylinders, boxes, emojis, blocky robots, a flat PNG, a sprite sheet, or the entire reference screenshot as the final character. The target is the same *original* visual identity as the attached concept: a friendly stylized young human male with expressive face, dark sculpted hair, white ceramic/titanium segmented futuristic suit, graphite flexible joints, violet diamond chest core and subtle accent lighting, well-proportioned arms/legs and white footwear. An original collectible-quality designer avatar, not a reproduction of another website's proprietary character.

### Acquisition and preparation
1. Inspect whether the repo already has a suitable licensed asset or source artwork. Use only original/authorized or properly licensed models and textures. Do not extract another portfolio's assets.
2. If there is no suitable asset, pursue an original model using available authorized 3D-generation tools or Blender modeling workflows. A generated concept/reference image is not itself a rigged 3D asset. Make the asset visually faithful to our original mockup; obtain owner approval for paid generation, account requirements, or unavailable tools rather than making unapproved purchases. Record asset origin, license, modifications and required attribution.
3. In Blender or equivalent, prepare the head/hair/headgear, central torso/core, left/right arms (upper and lower arm/hand assemblies), pelvis where needed, left/right leg segments, and footwear as independently transformable mesh groups. Retain smooth joint transitions and clean silhouette in both exploded and assembled states. Avoid random cutting of a skinned model that leaves holes, floating clothing or broken weights.
4. Define named sockets/anchors on the torso/pelvis and relevant limb segments, consistent model scale and axes, correct pivots, and parent/child socket hierarchy. Export stable names such as `Head`, `Core`, `Arm_R`, `Arm_L`, `Leg_R`, `Leg_L`, `Foot_R`, `Foot_L`, with socket marker nodes or stored transforms; exact names may adapt to asset.
5. Capture final world/local transforms from the fully assembled source pose. Store per-part exploded transforms and final transforms in config. Verify every socket alignment in a render from front, side and 3/4 angles. No intersections, visible seams beyond intentional armor joints, gaps or floating pieces at completion.
6. Configure a subtle assembled rig (or quality articulated mesh hierarchy) for breathing, blink when actual face features permit, gentle posture and limited head/cursor tracking. Do not attempt to deform rigid armor unnaturally. If using two principal asset representations (exploded mesh groups and rigged avatar), register them to identical position/pose/materials and blend/switch at the exact matching pose without visible jump; prefer a single compatible asset where practical.
7. Export a valid optimized .glb/.gltf with real material/texture data, correct color space, no unsupported nodes, and properly named meshes. Store source asset or reproducible preparation script where license permits. Render and inspect the model before integrating.
8. If professional-quality model preparation genuinely requires a missing tool or artist input, report the specific missing asset and required mesh/rig specs. Implement all dependent interfaces against the defined asset contract, but explicitly report that the visual requirement is blocked. Do not label a procedural placeholder as completed quality.

### Visual presentation
Use soft studio area-light appearance (ambient/environment + key/fill/rim), tasteful ambient occlusion/contact shadow, subtle specularity and physically believable ceramic/graphite material response. Avoid heavy bloom and excessive postprocessing. Aim for a clean, well-lit hero render with visible depth and a soft violet floor glow / contact shadow. Keep the character's expression friendly and confident. Ensure the fully assembled body remains visible and recognizable. The light environment and avatar must agree visually across all chapters.

## 7. Detailed motion and scroll architecture

### Single persistent scene
Use one persistent Canvas/3D scene for the entire story; do not mount duplicate avatars per chapter or swap between static screenshots. Keep an appropriately sticky/pinned scene while the visitor naturally scrolls through semantic chapter sections. Header and panels are live DOM overlays. Commit timeline positions only once the layout is measured. Recompute safely on resize and orientation changes. Release sticky positioning at the correct end so the page remains usable.

Define a normalized progress value (0–1), clamped, derived from actual scroll. Configure intervals per body part so the story is deterministic, scrubbed and reversible. Support direct stage navigation and deep links by seeking the same state. No independent one-shot scroll handlers that fight one another, forced scroll hijacking, or runaway timelines.

### Suggested story sequence
The following sequence fills in intermediate states not shown in the approved reference. Adjust exact ranges for storytelling while keeping all transitions and accessibility requirements.

| Progress | Story | Assembly target / reveal |
|---|---|---|
| 0–0.14 | Initialization | Core floating in center; all other components widely dispersed; overview and floating project glimpses |
| 0.14–0.30 | Intelligence | Head pulled toward neck; AI-related work or learning (verified status) |
| 0.30–0.48 | Creation | Character's right arm pulled into shoulder; frontend/mobile/web project preview, e.g. Businessware |
| 0.48–0.64 | Engineering | Character's left arm pulled into shoulder; APIs, backend and databases |
| 0.64–0.86 | Foundation | Pelvis/legs/feet pull in via staggered connections; experience, infrastructure, education |
| 0.86–1.00 | Activation | All pieces aligned and connected; transition to natural idle and interactive exploration |

“Right” and “left” refer to the character's anatomical sides, not the viewer's screen sides. Use consistent mapping in model, labels, content and pointer interactions. If the mockup composition benefits from viewing the avatar from a slight angle, frame it accordingly without mislabeling parts.

### Continuous floating animation: mandatory
Every body part that is not attached must have continuous smooth floating motion, from the first viewport through all incomplete assembly states. This is not optional and must be observable even when the user stops scrolling.

- Place all unconnected pieces widely and asymmetrically across 3D space, around the main torso. Include varying depth and gentle orientation. Leave a clear reading zone for content. Never stack detached pieces in a neat UI grid or cluster them all around the neck.
- Assign a stable per-part phase, amplitude, direction, and base rotation; gentle sine-based vertical bobbing plus slightly different X/Z drift and rotational sway on local axes. Avoid identical synchronized movement, random jumps, rapid orbiting or intense spin.
- Suggested initial tuning for a roughly 1.8-unit avatar: vertical bob amplitude 0.04–0.12 units, X/Z drift 0.02–0.06, rotation 2–7 degrees, a ~3–7 second oscillation period with per-part phase. Tune visually for actual asset scale and camera. Keep motion soft, visible and elegant.
- Maintain floating parts during **every** scroll stage until their own attachment begins. When the scroll pauses, unrelated detached parts continue floating independently and the active tether can subtly pulse.
- Derive each part's visual position from its immutable base pose, scrubbed assembly path and time-based idle offset; avoid adding offsets cumulatively to the previous frame.
- Once a part travels inward, smoothly reduce the detached idle amplitude to zero as it approaches its socket. Suggested float weight = 1 - smoothstep(pullStart, settleEnd, localProgress). Blend derivatives/poses so entering the pull phase or reversing does not teleport or pop. Floating animation must not fight GSAP for the same transform; compute the composed transform in one place.
- Attached pieces follow the correct parent and no longer drift independently. The core may have very subtle global float during the build; use its current transform to compute sockets. At final activation, smoothly settle into whole-character idle.
- Respect prefers-reduced-motion and a full-motion opt-out. In those modes remove ambient bobbing, string motion and cinematic scrubbing, but keep all content and selection functional.

### Magnetic string animation: central signature interaction
Use thin, elegant, three-dimensional curved strands with translucent violet/white light and restrained accent glow. They are animated objects with live endpoints, not decorative static background arcs.

For each attaching component:
1. A string extends from the correct body socket toward the floating component's coupling point. Show a smoothly growing curve.
2. It establishes a connection, with a subtle pulse at the endpoint.
3. As scrolling progresses, the string tightens along a smooth curved path and pulls the **specific** part toward its socket. Adjust component orientation gradually into correct alignment.
4. Maintain real endpoint attachment to the moving mesh throughout; update from world-space anchor transforms each frame as floating changes. Apply slerp or quaternion-based interpolation for rotation. Use Bézier/Catmull–Rom style paths or another deterministic equivalent. Ensure the curve is dynamic without creating new geometry/material allocations every frame.
5. The final approach decelerates into the socket. A brief, restrained violet joint pulse visually signals the connection; no large explosion, repetitive flashing or loud effects.
6. Retract/fade the tether once the piece locks and preserve that assembled state. Other parts keep independently floating.
7. On scroll reversal, undo the sequence smoothly: detach, restore the tether and return the part to its original floating region. Do not leave parts attached after reversing, and do not duplicate meshes.

Suggested local-progress curve: connect/reach 0–0.18, pull/align 0.18–0.85, settle/lock 0.85–1. Use smooth derivatives and authored pose/path data, not nondeterministic full physics. If using spring dynamics for secondary motion, assembly completion remains controlled by scroll progress. No motion that forces visitors to wait for an animation before navigating.

Attached groups must snap perfectly into their designated sockets; do not merely approximate with disconnected pieces near each other. A subtle ghost/wireframe outline of missing limbs (as shown in the mid-assembly mockup) is welcome only when useful and should fade as parts attach.

### Camera and scene transitions
Use a restrained front/three-quarter camera angle showing the full character and enough space for scattered parts. Pan/rotate/zoom subtly to emphasize the currently assembling limb, preserving legibility and orientation. Maintain one camera owner with coordinated interpolated target/position. Avoid arbitrary zoom, disorienting spins, camera clipping, excessive parallax or motion sickness. When changing aspect ratio, recompute camera framing and part placement to protect the entire scene.

## 8. Portfolio content and body-part data mapping

Read existing repo data and verify current facts with owner-approved materials. Build a single source of truth (e.g. projects.js, profile.js, bodyParts.js). Do not hard-code repetitive project markup in animation sections.

| Anatomical module | User-facing category | Expected content (only if verified) |
|---|---|---|
| Core / chest | About Me | Owner's name, current role, philosophy, professional interests |
| Head | AI & Intelligence | AI learning, AI agent/model projects with honest status labels |
| Right arm | Frontend & Mobile | Flutter/mobile/web applications, UI/UX, reusable component work; Businessware if publishable |
| Left arm | Backend & Systems | FastAPI, API integrations, MySQL/database design and server-side engineering |
| Right leg | Experience | Verified roles, responsibilities, contributions and timeline |
| Left leg | DevOps & Infrastructure | GitLab CI/CD, web deployment, relevant infrastructure work |
| Feet | Education | Actual education, certifications or foundations |

Suggested data includes stable ID, category, title, concise description, status, verified technology list, role, date if known, project thumbnail(s), details, contributions, challenges/solutions, case-study content, and optional verified public links. Module config associates mesh keys, socket/anchor identifiers, content IDs, visible labels and active color. Support modules with multiple projects and projects legitimately tagged to more than one module without duplicating content or inventing unrelated examples. If a module has no publishable project, present its real skills/experience or learning content, not an invented project.

### Floating project previews
- During the exploded hero, use a few compact, actual project previews distributed near the corresponding floating parts, like the reference image (AI, mobile/web, API, CI/CD when applicable).
- Anchor each preview to a configured point on its specific part, projected to screen coordinates or using carefully controlled DOM/3D anchoring. It must visually follow that part's gentle floating and pull motion, not remain disconnected from the animation. Use subtle visual link/association where needed, distinct from the actual assembly tether.
- Avoid putting a preview behind the character, blocking text, or overcrowding the composition. Use camera-aware layout, depth and bounds logic; reposition or reduce the number of simultaneously visible previews on narrower screens. Preserve an accessible HTML list for all projects.
- When a part attaches, transition its associated preview into the featured project detail area for that stage. Animate opacity and position smoothly, retain readable text, and avoid duplicate overlapping previews.
- Use high-quality, owner-provided or authorized screenshots with appropriate alt text. Do not publish fabricated Businessware UI, fake dashboards, fake code/images or internal company data. If only conceptual visuals are permissible, label them as conceptual and keep actual claims accurate.
- Include only useful project titles/metadata, not meaningless badge clutter. No placeholder links, fictitious GitHub links or fake live demo buttons.

## 9. Complete UI states and interaction contract

### Hero — Initial exploded state
- One header and minimal navigation.
- Left editorial introduction: “Every project built a part of me.” Violet emphasis on “part of me.” Supporting concise copy about building useful software and exploring AI, tailored to the verified profile.
- Main `Start the Assembly` CTA scrolls smoothly into the first assembly chapter. Secondary `View Projects` opens/navigates directly to the project index. Both must work before assets load.
- Show central chest core with bright (but modest) violet diamond, detached head, arms, legs and footwear scattered in wide, depthful space. All unattached pieces float continuously.
- Compact project previews travel with their corresponding bodies. Soft pastel gradient/waves and restrained abstract floating details, only if visually useful.
- Any stats must be computed from verified data or omitted. Do not reproduce mock sample numbers.

### Assembly chapters
Each chapter updates heading/copy, active progress marker, controlled character assembly, and relevant preview. Keep a consistent layout identity and stage navigation rather than designing unrelated pages. Use narratives like:
- “Built to think.” (Intelligence)
- “Built to create.” (Frontend & Mobile)
- “Built to solve.” (Backend & Systems)
- “Built through experience.” (Foundation)
Feature real project details on the right when the viewport permits. Stage CTA opens its related projects accessible without finishing the cinematic sequence. Avoid long duplicated marketing copy.

### Activation — Fully assembled
- “Built for what's next.” Verified short professional introduction, Get in Touch and Download CV (only if an actual CV is present).
- Character fully assembled in the same lighting/materials/pose identity, displayed head-to-toe, with gentle breathing/posture and optional blink and limited cursor tracking. Do not continue independent floating of assembled components.
- Show concise body-part hotspot labels anchored to actual geometry, with subtle connector lines as in the approved mockup. Labels must be clickable, keyboard-accessible DOM buttons and not obstruct each other.
- Support an unselected full-character overview state and a selected state. Selecting the right arm should reproduce the mockup's highlighted arm and Frontend & Mobile panel.
- Consider a “Replay assembly” or “Explore exploded view” control only if it genuinely seeks the timeline and behaves coherently; unnecessary controls are not required.

### Hover / touch / selection
- Raycast or pointer hit-test individual actual meshes (or tightly fitted invisible hit zones) and map them to module IDs. Clicking arm geometry selects the arm, not the whole character. Avoid transparent overlays swallowing events or back-facing meshes matching the wrong module.
- On pointer hover, briefly apply a soft violet rim, material/emissive highlight and a small concise label; use cursor feedback. Store base materials or use localized material clones/uniforms so highlighting one part doesn't recolor every shared mesh.
- On click/tap/keyboard activation, persist selected module state, highlight that specific body part and gently mute others without obscuring the whole avatar. Smoothly focus the camera toward the selected region and reframe to keep the character and detail panel visible. Do not zoom in so far that the rest of the character disappears.
- Selection changes update highlight, label and panel together. Hover must not clear a persistent selection. Clicking another module switches content directly. Closing panel via its button, Escape, or an intentional outside interaction restores the overview framing and clears selection. Restore logical keyboard focus.
- On touch, first tap selects; no reliance on hover. Make targets adequately sized. Avoid accidental selection while swiping/scrolling.
- Define behavior on scroll-back: clear or close final exploration state when leaving the activation segment, restore timeline camera ownership, and preserve correct story state. Do not allow the camera selection transition and scroll timeline to compete.

### Contextual detail panel
Match the mockup: an elegant right-side translucent/porcelain panel, clear header with module name and close button, and a restrained Projects / Skills / Approach tab strip when those categories have actual content.
- Projects tab shows verified cards/list with clear thumbnails, titles, descriptions and meaningful contributions. The number shown is derived from data.
- Skills tab ties technologies to real work; Approach tab explains actual methods/engineering responsibilities. Hide tabs without real content.
- Include meaningful "View Case Study" and "Live Demo" or repository links only when available. Case study can be a dedicated route, accessible dialog or expanded view with readable content.
- Panel should scroll independently when needed without scroll trapping visitors. Desktop stays visibly connected to the character; on tablet/mobile use a clear responsive sheet or inline detail area.
- Support loading, no content, missing screenshot and error states truthfully and elegantly. The character remains visible while browsing whenever the layout reasonably permits.
- Keep native browser back and close behavior coherent; manage focus for modal dialogs if used and avoid focus traps in non-modal desktop panels.

### Recruiter Mode and navigation
A real, direct, fast-access alternative to the animated story is mandatory. Accessible from header and keyboard without WebGL or animation. Include an ordinary semantic layout of profile, actual projects, skills, experience, education, contact and résumé links. Use the same design system with no forced sequence or scroll gate. Preserve intuitive back navigation / mode exit and optional URL/deep-link state.
Home/About/Projects/Experience/Contact navigation must resolve to real content and work from any route, even before GLB load or on WebGL failure. Use an accessible mobile menu if required. Provide an actual CV download from the existing repo if present; otherwise omit rather than generate fake résumé. Existing contact links/forms must be genuine and tested. Do not claim a form delivered mail unless its integration confirms delivery.

## 10. Responsive and accessibility requirements

- Desktop (e.g. 1440×900 and 1920×1080): reproduce reference composition, quality typography, anchored previews, full character, unobstructed action areas.
- Smaller laptop (1280×720): scale stage content, camera and previews without hiding critical elements. Avoid clipping header, panel or character feet.
- Tablet (768×1024, portrait and landscape): rebalance layout; keep fewer previews visible simultaneously; place details in a responsive sheet or section.
- Mobile (390×844, 360×800): mobile-specific art direction, text and controls above/around a smaller scene; prevent detached parts or panels covering copy. Use touch-friendly hotspots/list, clear stage navigation, optimized camera/mesh settings and no horizontal overflow. Preserve the same narrative and module access rather than squeezing desktop into a phone.
- Ensure readable contrast, visible keyboard focus, logical tab order, semantic headings and navigation landmarks, descriptive links, reduced-motion support, alt text for project media and appropriate labels. Do not rely on color alone to identify a selected module.
- WebGL is not required to discover any essential content. Provide an accessible text/project alternative and a meaningful static visual where available. If WebGL fails or is too slow, display the fallback without breaking the site. Keep core cinematic sequence available on capable devices.
- Prefer native scroll and allow users to skip the story. Do not trap focus, hijack wheel input, disable touch scrolling, or make every decorative mesh keyboard-focusable.

## 11. Performance, resilience and deployment readiness

- Lazy-load 3D dependencies/assets when beneficial; show a tasteful lightweight loading state with real progress if available. Keep header, hero text and navigation functional while loading.
- Optimize GLB geometry/materials and textures with suitable supported compression (Meshopt/Draco/KTX2 where appropriate, with correctly bundled decoders). Use texture resolutions justified by on-screen sizes and optimized WebP/AVIF for project images.
- Target a compact model transfer (aim for ~5 MB or less initially where quality permits); record actual model and bundle sizes and explain tradeoffs. Do not sacrifice the approved character's quality merely to hit an arbitrary number. Lazy-load nonessential assets.
- Cap/adapt DPR, avoid excessive real-time shadows, multiple canvases or expensive postprocessing. Keep one render loop and no per-frame React state updates. Reuse vector/quaternion/material/geometry allocations. Pause/reduce rendering when hidden or offscreen, respecting interaction state.
- Clean up GSAP contexts/ScrollTrigger, listeners, RAFs, observers, textures and Three.js resources as appropriate on unmount. Ensure React StrictMode does not create duplicate timelines or animation loops. Handle context loss gracefully.
- Validate fast scroll, reverse scroll, resize, route changes, loading failure, asset load failure, reduced motion and touch. Avoid scroll jumps on refresh and mode switching.
- Keep metadata (title, description, social preview and favicon) accurate and aligned to the new identity. Preserve Vercel-compatible build output, base paths and SPA routing where applicable. No leaked environment variables or internal URLs.
- Aim for smooth 60 FPS on a representative desktop and acceptable interaction on mobile (e.g. stable 30+ FPS under representative load); measure and report the actual environment/results, not unsupported promises. Keep content readable if animation quality must adapt.
- Prefer local or permitted sources, no copied proprietary characters, no unnecessary tracking, no secrets, and no insecure embedded external content.

## 12. Execution order — complete the work, do not stop at the plan

1. Inspect Git status, existing files, existing build commands/dependencies and deployed content where accessible. Make a verified content/assets inventory; note unavailable references and confidential material.
2. Activate/read the three skills and the attached reference. Establish tokens, layout, data contracts, and scene composition. Compare a desktop layout skeleton with the approved reference before investing in details.
3. Obtain or prepare the actual modular 3D model; test socket alignment, materials, license and dimensions. Integrate the real persistent scene. This is a critical path, not a cosmetic afterthought.
4. Build deterministic exploded positions, independent floating motion, magnetic string attachment paths, reversible scroll sequence, camera and project anchors. Validate every stage before adding more effects.
5. Implement persistent navigation, hero and chapter content, activation, actual raycast/keyboard selection, project panel and case-study functionality, Recruiter Mode, contact/CV flows.
6. Finish responsive layouts, accessibility and WebGL/reduced-motion fallback. Populate only verified content. Remove mock data, obsolete UI, unused dependencies and debug overlays.
7. Run lint, tests, production build and real browser tests. Perform visual comparisons against the reference, iterate on asset quality/typography/colors/spacing and fix all discovered defects. Do not stop after the first successful build.
8. Deliver a concise completion report with actual test evidence and screenshots, remaining limitations if any, model provenance, and exact local commands for review and later deployment. Leave the existing branch and remote deployment unchanged.

Work autonomously where possible. Ask the owner only for material missing decisions/assets/permissions, not for routine architecture choices. Do not substitute words like “implemented” for actual verified behavior.

## 13. Acceptance criteria — all core items must pass

### Visual
- [ ] Three state screenshots (exploded hero, mid-arm pull, selected right-arm final state) convincingly match the approved mockup's pastel styling, composition and visual hierarchy.
- [ ] Polished original human avatar with recognizable face/hair and ceramic modular suit; same model and environment in every state. No primitive final character or static screenshot substitute.
- [ ] Wide asymmetrical scattered parts, smooth gradients, excellent typography, clean navigation, real project preview imagery and restraint. No illegible text, clipping, unnecessary borders or fake design details.

### Motion and 3D
- [ ] Every detached part visibly floats independently while stopped at the initial and intermediate scroll positions.
- [ ] Correct individual magnetic string extends, tracks endpoints, pulls the intended component along a smooth path, then retracts/fades on lock.
- [ ] Each part reaches its correct socket and rotation; no gaps or jumps; previously assembled parts stay attached. No floating drift of locked components.
- [ ] Forward and reverse scrubbing work at any speed; jumping to a chapter and refreshing its position produces a consistent assembly pose.
- [ ] Anchored project previews follow the correct parts and transition to appropriate featured project display.
- [ ] Final avatar is fully assembled, shows subtle whole-character idle, and stays coherent during interaction.

### Interaction and content
- [ ] Actual part geometry and accessible hotspots select correct categories; hover, tap, keyboard, persistent selection, close/Escape, camera reframing and reset behave consistently.
- [ ] Project panels display actual category data, working tabs and only genuine actions. Case studies, navigation, Recruiter Mode, CV/contact links and back behavior work.
- [ ] All portfolio claims verified; no mock metrics, tech-stack errors (e.g. sample Laravel), confidential screenshots or misrepresented AI work.

### Accessibility and resilience
- [ ] Route and content access works without WebGL, with reduced motion, keyboard-only and on mobile.
- [ ] User can skip assembly and reach all projects immediately. No scroll/focus traps, pointer-only functionality or severe contrast issues.
- [ ] No severe runtime errors, missing assets, console warnings caused by implementation, layout overflow or broken links. Loading and failure states are handled.

### Repository
- [ ] Existing branch retained; unrelated modifications preserved; nothing pushed or deployed.
- [ ] Local development and production build succeed; project's real lint/test commands are run or their absence explicitly noted.
- [ ] Documentation includes asset/license manifest, model nodes/sockets, where to edit project content, how to run/build, and known limitations.

## 14. Required verification evidence and completion report

Use actual browser testing (Playwright or available equivalent) rather than relying on code inspection. Record tested browser/device viewports and commands. Capture desktop screenshots of the three approved reference states plus mobile and recruiter views; inspect those visually at full size. Test at least these interactions:
1. Open home: screenshot after load; wait several seconds without scrolling and verify each detached mesh position changes gently while its base region and project anchor remain coherent.
2. Seek mid-assembly: compare attached/unattached parts and live curve endpoints; hold scroll to verify remaining detached components float. Reverse and repeat; check deterministic alignment.
3. Scroll to full activation: validate every socket, labels and breathing/idle. Select right arm by actual mesh and by keyboard-accessible hotspot. Verify expected module content, still-visible body, highlight and smooth camera; switch to another part and close.
4. Click projects/recruiter/navigation links from hero and final states; test keyboard, small screens, resize and browser back. Check real external links using appropriate safe tests (do not submit real contact messages merely to test).
5. Simulate reduced motion and WebGL/model failure: verify usable fallback with identical essential profile/project content and working controls.
6. Run available checks (package manager's actual lint/test/build scripts) and inspect the built app, not just dev server. Measure load/bundle/asset sizes and representative animation performance where tooling allows; do not invent measurements.
7. Review against attached reference side by side. Fix all unintended overlaps, clipping, color/spacing deviations, weak avatar quality, broken animations and content mismatches before returning.

Completion report must state:
- What was implemented, with key changed files and actual commands/results.
- Design skills truly applied and any source or skill access limitations.
- Character asset method, source/license, named modular groups/sockets and actual animation approach.
- Screenshots and testing artifacts/paths; measured performance where available.
- Any failure or unresolved asset/content/permission blocker, explicitly marked (not hidden behind “done”).
- How the owner can run the portfolio locally and review before deciding to push.

**Definition of done:** the actual working ReactJS portfolio closely matches the approved pastel BUILT. reference and performs the entire continuous interaction — detached pieces visibly floating, magnetic strings dynamically pulling the pieces into place on scroll, project previews following the body parts, complete character becoming an interactive highlighted portfolio navigator, all essential professional content accessible immediately and on mobile. The owner can inspect the finished result locally. Do not push or deploy it.
