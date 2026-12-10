# Narration input

Keep narration source files in this folder. The final render workflow currently expects a completed mix at ../audio/mix.wav; it does not automatically turn a raw voice recording into a final soundtrack.

Recommended source format: 48 kHz PCM WAV, mono or stereo. Keep word-level timings in words.json with entries shaped like:

~~~json
[
  {"w": "Imagine", "s": 0.00, "e": 0.38},
  {"w": "building", "s": 0.39, "e": 0.76}
]
~~~

The s and e values are start and end times in seconds. Hand-correct timings against the actual recording before aligning camera and character reactions.

Do not commit a personal voice recording to this public repository unless you intend to publish it.
