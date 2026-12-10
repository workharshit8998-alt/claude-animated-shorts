# Skill integration and production architecture

The repository-root SKILL.md is the canonical cartoon-3D-short production skill. The GitHub, Claude Code and Gemini skill entry points all point to that file so the rules and visual standards stay consistent.

## Current Galloping Gertie app

- Remotion entry: src/index.ts
- Composition registration: src/Root.tsx
- Composition ID: GallopingGertieShort
- Story timing: story.ts and src/videos/story.ts
- Current scene: src/videos/GallopingGertie.tsx
- Composition size: 1440×2560 at 30 fps, 60 seconds

The current scene is a procedural first pass with a bridge, camera motion, water, and basic camera-facing CanvasTexture characters. It is not yet the complete reference-skill implementation.

## Apply the skill without damaging the current project

1. Keep the existing project and the proven templates/bridge source intact.
2. Improve the Galloping Gertie character cards to the skill's bean-head proportions, variable-width plum outlines, consistent expressions, planted feet, subtle walk cycles and scene-lit billboards.
3. Implement the skill's dedicated world-ink pass, thin-lens depth of field, neutral tone mapping and final grade as separate post-processing passes.
4. Replace the simple bridge placeholder with the Tacoma Narrows geometry and shot-specific staging described in SHOT_PLAN.md.
5. Keep torsional motion and wind/bridge interaction visually clear. Do not depict casualties or imply a single loose bolt caused the failure.
6. Lock the 60-second narration timing before finalizing camera cues, music and SFX. The approved script is in SCRIPT.md.
7. Render preview stills for all nine beats, inspect composition and character readability, then render the full preview and fix frozen/pop/black/white frames.

## Audio and exports

A final mix belongs at audio/mix.wav in this project folder. It must be 48 kHz PCM stereo and match the 60-second composition within 0.30 seconds. The workflow muxes it into the H.264 video and checks that both audio and video streams exist.

The preview can generate a temporary wind/water ambience if no voice or mix files exist. That is only a technical preview bed, not narration or a finished soundtrack. A 2K final is blocked until the complete mix is supplied.

## Hosted workflow

Use the GitHub Actions workflow Galloping Gertie — MP4 render. Preview output is 720×1280. Final output is 1440×2560 at scale 1.0; do not apply the bridge template's 1.3333 scale to this project because its composition is already authored at 1440×2560.
