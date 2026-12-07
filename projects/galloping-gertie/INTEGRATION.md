# Remotion integration

The parent repository is a skill package and does not currently contain a Remotion app shell. Use a separate Remotion host app or add one before attempting to render.

## 1. Copy the proven renderer
Copy every source file from `templates/bridge/` into a new host-app folder:
`src/videos/galloping-gertie/`

Keep the bridge template intact. The renderer modules include Bridge.tsx, build.ts, cardshade.ts, cast.ts, grade.ts, ink.ts, lensblur.ts, lights.ts, paint.ts, shade.ts, story.ts, toon.ts and world.ts.

## 2. Adapt, do not blindly reuse
- Rename the exported composition from `BridgeShort` to `GallopingGertieShort`.
- Keep the post chain and its order: ink → lens pre → lens main → bloom → NEUTRAL tone map → grade.
- Replace the bridge-specific story physics, bridge geometry and character cast with this project's version.
- Preserve the skill's `NOINK`, `dofAt`, `LIGHTS` and camera contracts when changing dependent modules.
- Use the original renderer's painted materials, world ink and camera-facing 2D character-card system.
- Register the composition in `src/Root.tsx` at 1440×2560, 30 fps, with duration derived from the locked voice track.

## 3. Voice and sound
Create `voice/voice.wav` and word-level `voice/words.json`. Hand-correct word times. All visual reactions should land 0–3 frames before their spoken word. Only after the picture timing is locked, generate synthesized SFX and an original score, then mix at 48 kHz. Skill mix convention: music +3 dB, SFX -6 dB, voice unchanged.

## 4. QA and final render
- Render stills from each major beat and inspect character scale, bridge twisting, horizon, foreground props and outlines.
- Run TypeScript checks.
- Render H.264 at scale 1.3333, CRF 16.
- Explicitly mux the real audio stream with ffmpeg; Remotion writes a silent audio track.
- Run the skill's frame-by-frame QA and fix black, white, frozen, pop-frame and loudness issues.
- Keep film grain off.
- Put Remotion temp files on a drive with ample free space; the skill warns that bundles can consume substantial disk space.
