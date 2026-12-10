# Claude Animated Shorts

A reusable production skill and Remotion project for original vertical cartoon stories: flat 2D characters in a colourful 3D world, painted environments, ink outlines, cinematic camera movement, depth of field, original narration, music and sound effects.

The repository contains the canonical production skill, a proven BridgeShort visual template, and the active Galloping Gertie Remotion project.

## Render Galloping Gertie from an Android phone

1. Open this repository on GitHub and switch to the branch containing the Galloping Gertie project.
2. Tap Actions.
3. Select **Galloping Gertie — MP4 render**.
4. Tap Run workflow and choose preview first.
5. When the run completes, download the galloping-gertie-mp4 artifact.
6. Inspect the MP4 and QA report. For the final 1440×2560 export, add a complete narration/music/SFX mix at projects/galloping-gertie/audio/mix.wav and run quality 2k.

The preview automatically creates a temporary wind-and-water atmosphere if no mix is supplied. That fallback has **no narration** and is not the final soundtrack. A 2K final requires the complete mixed audio file.

Full instructions: [GITHUB_RENDER.md](GITHUB_RENDER.md).

## Galloping Gertie project

The active project is in projects/galloping-gertie/. Its story draft, character direction, shot plan, Remotion scene, typecheck configuration and Android guide are kept separate from the root skill template.

Current scene status: procedural 3D bridge, camera movement and basic 2D character cards are implemented. The complete measured ink/DOF/grade treatment and final character-card polish still need visual iteration. Do not describe the current first-pass scene as a finished style match.

## What's included

| Path | Purpose |
|---|---|
| SKILL.md | Canonical full production skill |
| templates/bridge/ | Proven 3D world, character, lighting, camera and post-processing reference |
| templates/audio/ | Procedural audio modules and the bridge-specific voice mixer |
| projects/galloping-gertie/ | Active Remotion project |
| references/ | Style bible, measured visual reports and reference frames |
| .github/skills/ | GitHub Copilot skill entry point |
| .claude/skills/ | Claude Code skill entry point |
| .gemini/skills/ | Gemini CLI skill entry point |
| GITHUB_RENDER.md | Phone-first GitHub Actions guide |

## Local development

Requires Node.js 20+, Python 3.11+, FFmpeg and a Remotion-compatible browser.

~~~bash
cd projects/galloping-gertie
npm install
npm run typecheck
npm run render:preview
npm run render:2k
~~~

The GitHub Actions renderer uses software WebGL and may take longer than a desktop GPU render. Always inspect a preview before starting a 2K render.

## Originality and license

Create original stories, characters, narration and shots. Reference material is for visual study only; do not republish private reference clips or reproduce their content. Source code and documentation are MIT-licensed.
