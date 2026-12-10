#!/usr/bin/env python3
"""Create a temporary, narration-free wind/water ambience bed for preview renders."""
from __future__ import annotations
import argparse
import wave
from pathlib import Path

import numpy as np
from scipy.signal import butter, sosfilt
from scipy.ndimage import gaussian_filter1d

SR = 48_000


def band_noise(rng: np.random.Generator, n: int, low: float, high: float) -> np.ndarray:
    x = rng.standard_normal(n)
    sos = butter(3, [low, high], btype="bandpass", fs=SR, output="sos")
    return sosfilt(sos, x)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", default="out/preview-atmosphere.wav")
    parser.add_argument("--duration", type=float, default=60.0)
    args = parser.parse_args()
    if args.duration <= 0 or args.duration > 180:
        raise ValueError("Duration must be between 0 and 180 seconds.")

    n = round(args.duration * SR)
    rng = np.random.default_rng(1940)
    t = np.arange(n, dtype=np.float64) / SR

    # Slow gust envelope; deliberately restrained so it remains a placeholder bed.
    control_n = max(8, round(args.duration * 3))
    control = gaussian_filter1d(rng.uniform(0.35, 1.0, control_n), sigma=2.0)
    gust = np.interp(np.linspace(0, control_n - 1, n), np.arange(control_n), control)
    gust = 0.55 + 0.45 * gust / max(float(gust.max()), 1e-9)

    wind = band_noise(rng, n, 90, 1100) * gust
    water = band_noise(rng, n, 240, 2400)
    water_env = 0.65 + 0.12 * np.sin(2 * np.pi * 0.07 * t + 0.8)
    low_air = 0.10 * np.sin(2 * np.pi * 54.0 * t) + 0.045 * np.sin(2 * np.pi * 81.0 * t)

    left = 0.48 * wind + 0.20 * water * water_env + low_air
    right = 0.44 * wind + 0.22 * np.roll(water, 173) * water_env + low_air
    stereo = np.stack([left, right], axis=1)

    fade_n = min(SR, n // 2)
    fade = np.ones(n)
    fade[:fade_n] = np.linspace(0, 1, fade_n)
    fade[-fade_n:] = np.linspace(1, 0, fade_n)
    stereo *= fade[:, None]

    rms = float(np.sqrt(np.mean(stereo ** 2)))
    if rms < 1e-9:
        raise RuntimeError("Atmosphere generator produced silence.")
    stereo *= 0.035 / rms
    stereo = np.clip(stereo, -0.95, 0.95)
    pcm = np.round(stereo * 32767).astype("<i2")

    output = Path(args.output)
    output.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(output), "wb") as wav:
        wav.setnchannels(2)
        wav.setsampwidth(2)
        wav.setframerate(SR)
        wav.writeframes(pcm.tobytes())
    print(f"Wrote temporary ambience only (no narration): {output} | {args.duration:.2f}s | 48 kHz stereo")


if __name__ == "__main__":
    main()
