# Galloping Gertie — Remotion production

A new, original short built with the repository's `cartoon-3d-short` skill.

## Project status
- [x] Story concept and approved premise
- [x] Original character direction
- [x] Narration draft expanded to the skill's 55–70 second target
- [x] Shot timing and camera intent
- [x] Technical integration notes
- [ ] Copy the full `templates/bridge/` renderer into `src/videos/galloping-gertie/`
- [ ] Register the composition in the host Remotion app's `src/Root.tsx`
- [ ] Record/generate voice and create word-level `words.json`
- [ ] Implement and render the new world, characters and bridge motion
- [ ] Stills review, audio mix, final 2K render and QA

## Important repository note
This repository is the skill/template distribution, not a complete Remotion application: it has no root `package.json`, `src/Root.tsx` or `src/index.ts`. The renderer integration must be done in a Remotion host project. The full reference renderer remains in `templates/bridge/`; do not overwrite it with Galloping Gertie-specific edits.

## Source layout
- `SCRIPT.md`: narration and factual basis
- `story.ts`: 30 fps shot schedule, frame ranges and camera cues
- `CHARACTERS.md`: original character design specification
- `SHOT_PLAN.md`: visual beat-by-beat direction
- `INTEGRATION.md`: exact host-app integration steps

## Render target
Vertical 1440×2560, 30 fps, H.264, Remotion + three.js. The skill's final render command uses `--scale 1.3333`. Keep film grain off. Audio must be muxed explicitly because Remotion's render includes a silent audio track.
