# Galloping Gertie — Remotion production

An original vertical historical explainer short built as a standalone Remotion + Three.js project.

## Current status

- [x] Story concept, narration draft and factual basis
- [x] Character direction and shot schedule
- [x] Standalone Remotion app scaffold
- [x] Procedural suspension-bridge scene and torsional deck animation
- [x] Basic character cards, lighting, water and camera movement
- [x] GitHub Actions type-check workflow
- [ ] Run CI and fix any compiler/runtime issues it reports
- [ ] Replace placeholder character cards with finished illustrated characters
- [ ] Implement all nine shot-specific camera/staging beats
- [ ] Add narration, sound design and final timing alignment
- [ ] Render, inspect stills, and complete final QA

## Run

From the repository root:

```bash
cd projects/galloping-gertie
npm install
npm run typecheck
npm run dev
```

Render:

```bash
npm run render
```

The output target is vertical 1440×2560 at 30 fps for a 60-second short. The current scene is a procedural first pass, not a finished production render. It has not yet been rendered or visually QA-checked.

## Android

See [README-ANDROID.md](./README-ANDROID.md). GitHub Codespaces availability depends on the account's current allowance and access.
