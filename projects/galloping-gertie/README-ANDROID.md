# Run from Android using GitHub Codespaces

1. Open this repository branch in GitHub.
2. Open the `projects/galloping-gertie` folder.
3. Use GitHub Codespaces (Create codespace on this branch), if enabled for your account.
4. In the terminal: `cd projects/galloping-gertie && npm install`
5. Preview: `npm run dev -- --host 0.0.0.0` (forward port 3000 in Codespaces).
6. Render: `npm run render`

This scaffold is an initial procedural Three.js scene, not yet the finished reference-skill look. It still needs the source template's full ink/DOF/grade post-processing, proper character billboard implementation, scene-by-scene camera choreography, narration audio, timing alignment and QA. The canvas-based character cards use browser CanvasTexture and require a browser/WebGL rendering environment; they do not render in GitHub's file preview.
