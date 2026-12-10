# Galloping Gertie — Remotion production

An original vertical historical explainer short built as a standalone Remotion + Three.js project.

## Current status

- [x] Story concept, narration draft and factual basis
- [x] Character direction and nine-beat shot schedule
- [x] Standalone Remotion app scaffold
- [x] Procedural suspension-bridge scene and torsional deck animation
- [x] Basic 2D character cards, lighting, water and camera movement
- [x] GitHub Actions typecheck and hosted MP4 render pipeline
- [x] Audio/video mux verification and frame/audio QA
- [ ] Replace placeholder character cards with finished illustrated character cards
- [ ] Implement all nine shot-specific camera/staging beats
- [ ] Integrate the full skill ink, lens blur and grade post-processing
- [ ] Add approved narration, original score and synchronized SFX
- [ ] Render and visually inspect each major beat; complete final QA

## Render on GitHub

From a phone, open Actions → Galloping Gertie — MP4 render → Run workflow.

- Preview: 720×1280 with temporary wind/water ambience if no mix exists. This has no narration.
- 2K: 1440×2560 and requires a complete 48 kHz soundtrack at audio/mix.wav.

See the repository-root GITHUB_RENDER.md for the full workflow and audio requirements.

## Local development

From this folder:

~~~bash
npm install
npm run typecheck
npm run dev
npm run render:preview
npm run render:2k
~~~

The current scene is a procedural first pass, not yet a finished production render or a verified visual match to the complete skill look.
