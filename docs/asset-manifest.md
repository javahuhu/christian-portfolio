# CG. assets and rig

## Character

[The GLB](../public/models/built.glb) is original work authored for this portfolio from the supplied [storyboard](design/image.png). The reproducible [modeling script](../scripts/model.mjs) builds indexed surfaces from cross sections and curved sweeps, sculpts the face, assembles individually shaped hair locks, and exports through Three.js GLTFExporter. It uses vertex color for local shading and skin warmth, with metallic-roughness and emissive materials. There are no external meshes, downloaded textures, purchased assets or embedded motion clips. No third-party character attribution is required. No separate redistribution license is granted here.

Run `npm run model` at the repository root to rebuild. With Vite on port 5173, `node scripts/studio.mjs` captures bind-pose views in [studio.png](../artifacts/built/studio.png) and writes the transparent portrait. To update the fallback, run `cwebp -q 93 artifacts/built/portrait.png -o public/models/portrait.webp`. The interactive model itself requires no external tools after checkout.

### Coordinates and sockets

The model faces +Z with +Y up. Dimensions use centimetres. Negative X is the character’s right. Top-level pivots are the saved assembly transforms in model space, with identity rotations and unit scales. Each GLB group stores its bind position in extras.bind. The timeline computes the socket vector once from the difference between the child and parent bind positions. It then applies the parent’s live scale, quaternion and translation each frame.

| Group | Parent socket | Bind pivot | Selection |
| --- | --- | --- | --- |
| Core | Scene origin plus chest offset | 0, 115, 0 | About Me |
| Head | Core neck | 0, 140, 0 | AI & Intelligence |
| Arm_R / Arm_L | Core shoulders | ±22, 129, 0 | Frontend & Mobile / Backend & Systems |
| Pelvis | Core waist | 0, 94, 0 | About Me |
| Leg_R / Leg_L | Pelvis hips | ±10, 84, 0 | Experience / DevOps & Infrastructure |
| Foot_R / Foot_L | Leg ankles | ±21, 12, 0 | Education |

Eyes are local to Head. Forearm_R/L and Hand_R/L are articulated descendants of their upper arms. Shin_R/L are children of their legs. The shared torso frame supplies breathing and posture at activation. Eye scaling creates the blink. The head tracks the pointer within a small angle. The WebGL renderer uses an orthographic camera, hemisphere fill and three studio lights. Project previews and hotspot connectors track projected points on the same groups.

## Other materials

- The storyboard is owner-supplied design guidance. It is used only in the review artifact. The shipped site draws live text, real meshes and its own environment.
- Case-study WebPs are local encodings of the existing portfolio images in `src/assets/projects`. The originals remain unchanged. The two KPOP-ON source files map to `kpop-on.webp` for the JPEG and `kpop-shop.webp` for the PNG. Existing media and trademarks retain their original rights. Businessware uses a technology stack diagram. The backend and infrastructure views show the tools for those roles. No internal screenshot, private link or mock dashboard is included.
- The résumé PDF and technology marks came from the existing portfolio. Technology names and logos identify the respective products. The controls use local SVG paths. The diamond favicon and social preview were created for this build.
- Manrope is served locally through Fontsource under the [SIL Open Font License](../public/manrope-license.txt). React, Vite, and Three.js use their respective MIT licenses. Playwright Core is an Apache-2.0 development dependency. Design skill installations are local and excluded from the app and Git.
