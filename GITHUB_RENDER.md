# GitHub-hosted Galloping Gertie rendering

The active Remotion app lives in projects/galloping-gertie. Its composition is GallopingGertieShort, 30 fps, 60 seconds, authored at 1440×2560. GitHub Actions can render it without a local PC, Chrome install, or GPU.

## Run from an Android phone

1. Open the repository on GitHub and switch to the branch containing the Galloping Gertie project.
2. Tap Actions.
3. Select **Galloping Gertie — MP4 render**.
4. Tap Run workflow and choose preview first.
5. Open the completed run and download the galloping-gertie-mp4 artifact.
6. Inspect the MP4 and QA report. For the final export, provide the complete soundtrack described below and run quality 2k.

## Render modes

| Mode | Output | Purpose |
|---|---:|---|
| preview | 720×1280 | Fast visual and timing check |
| 2k | 1440×2560 | Final vertical export |

The composition is already authored at 1440×2560, so the 2K workflow uses scale 1.0, not 1.3333. It uses H.264 CRF 16 and software WebGL. The software renderer can be slower than a desktop GPU.

## Audio requirements

For a 2K final, add projects/galloping-gertie/audio/mix.wav:

- 48 kHz PCM WAV, stereo, approximately 60 seconds.
- Complete narration, original music and synchronized SFX.
- The workflow checks audio/video duration within 0.30 seconds, muxes AAC audio, and verifies that the MP4 contains both streams.

The preview workflow generates a temporary wind-and-water ambience only when no soundtrack or raw narration inputs exist. It has no narration and is not a finished soundtrack. If a raw voice file or word-timing file exists without the final mix, the workflow stops rather than silently dropping the voice.

See projects/galloping-gertie/audio/README.md and projects/galloping-gertie/voice/README.md.

## Quality checks

Every render runs TypeScript checking, then frame/audio QA on the final muxed MP4. The artifact includes final.mp4, audio.wav and the QA report. The QA checks dimensions, frame motion, black/white frames, frozen spans, pop frames and audio loudness/silence.

## Skill and visual status

The repository-root SKILL.md is the canonical production specification. GitHub Copilot, Claude Code and Gemini skill entry points reference it. The current Galloping Gertie scene is a procedural first pass; the full measured ink/DOF/grade look and polished character cards still require visual iteration. Do not treat a successful render as proof that the art direction is finished.
