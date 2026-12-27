#!/usr/bin/env python3
"""
Build upgraded Episode 08 v6_master audio mix:
  1. Synthesizes clean, subtle procedural SFX cues for every entry in sfx_and_fx_plan.json
     (zero paid APIs, zero external downloads) using pure numpy + FFT filtering.
  2. Mixes:
       - Episode08-Exact-Guide-Narration.wav (parent folder)
       - numbers-bgm.mp3 (looped cleanly to full duration) at -14 dB below narration
       - Word-synced procedural SFX layer
  3. Normalizes final stereo 48kHz mix with ffmpeg loudnorm (I=-15.0:TP=-1.5:LRA=11)
     into v6_master/final-mix-v6.wav.
  4. Verifies duration, sample rate, channels, integrated LUFS, and true peak.
"""

import json
import math
import os
import re
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np

SR = 48000
ROOT = Path(__file__).resolve().parent
PARENT = ROOT.parent
PLAN_PATH = ROOT / "sfx_and_fx_plan.json"
TEMP_SFX_WAV = ROOT / "_tmp_sfx_layer_v6.wav"
TEMP_PREMIX_WAV = ROOT / "_tmp_premix_v6.wav"
TEMP_BGM_WAV = ROOT / "_tmp_bgm_loop_v6.wav"


def db_to_lin(db: float) -> float:
    return float(10.0 ** (db / 20.0))


def _fft_filter(rng: np.random.Generator, n: int, low: float | None, high: float | None, order: int = 3) -> np.ndarray:
    """Zero-scipy smooth Butterworth-shaped frequency-domain noise filter."""
    noise = rng.standard_normal(n)
    freqs = np.fft.rfftfreq(n, d=1.0 / SR)
    spec = np.fft.rfft(noise)
    gain = np.ones_like(freqs)
    if low is not None and low > 0.0:
        lc = max(10.0, low)
        gain /= np.sqrt(1.0 + (lc / np.maximum(freqs, 1e-6)) ** (2 * order))
        gain[0] = 0.0
    if high is not None and high < SR * 0.49:
        hc = min(SR * 0.49, max(20.0, high))
        gain /= np.sqrt(1.0 + (freqs / hc) ** (2 * order))
    return np.fft.irfft(spec * gain, n=n)


def band_noise(rng: np.random.Generator, n: int, low: float, high: float, order: int = 3) -> np.ndarray:
    low_c = max(10.0, low)
    high_c = min(SR * 0.49, max(low_c + 20.0, high))
    return _fft_filter(rng, n, low_c, high_c, order=order)


def low_noise(rng: np.random.Generator, n: int, cutoff: float, order: int = 3) -> np.ndarray:
    return _fft_filter(rng, n, None, cutoff, order=order)


def high_noise(rng: np.random.Generator, n: int, cutoff: float, order: int = 2) -> np.ndarray:
    return _fft_filter(rng, n, cutoff, None, order=order)


def norm_peak(sig: np.ndarray, peak: float = 0.85) -> np.ndarray:
    m = float(np.max(np.abs(sig)))
    if m < 1e-8:
        return sig
    return (sig / m) * peak


def stereoize(mono: np.ndarray, pan: float = 0.0, width_ms: float = 0.0) -> np.ndarray:
    """Convert mono array to stereo (n, 2) with equal-power pan and optional Haas width."""
    n = mono.shape[0]
    p = max(-1.0, min(1.0, pan))
    left_g = math.cos((p + 1.0) * math.pi * 0.25)
    right_g = math.sin((p + 1.0) * math.pi * 0.25)
    left = mono * left_g
    right = mono * right_g
    if width_ms > 0.0:
        shift = int(round(width_ms * 0.001 * SR))
        if 0 < shift < n:
            right = np.concatenate([np.zeros(shift, dtype=mono.dtype), right[:-shift]])
    return np.stack([left, right], axis=1)


def env_ad(n: int, attack_s: float = 0.01, decay_pow: float = 2.0) -> np.ndarray:
    a = max(1, int(attack_s * SR))
    a = min(a, max(1, n - 1))
    env = np.ones(n, dtype=np.float64)
    env[:a] = np.linspace(0.0, 1.0, a)
    tail_len = n - a
    if tail_len > 0:
        env[a:] = np.linspace(1.0, 0.0, tail_len) ** decay_pow
    return env


def env_asr(n: int, attack_s: float, release_s: float) -> np.ndarray:
    a = max(1, min(n // 2, int(attack_s * SR)))
    r = max(1, min(n - a, int(release_s * SR)))
    env = np.ones(n, dtype=np.float64)
    env[:a] = np.sin(np.linspace(0.0, math.pi * 0.5, a))
    env[-r:] = np.cos(np.linspace(0.0, math.pi * 0.5, r))
    return env


def synthesize_cue(sfx_type: str, duration: float, rng: np.random.Generator) -> np.ndarray:
    n = max(64, int(round(duration * SR)))
    t = np.arange(n, dtype=np.float64) / SR

    if sfx_type == "calendar_page_flip":
        bursts = 3 if duration >= 0.5 else 1
        out = np.zeros(n, dtype=np.float64)
        for i in range(bursts):
            offset = int(i * (n / (bursts + 0.6)))
            blen = min(n - offset, int(0.18 * SR))
            if blen <= 16:
                continue
            bt = np.arange(blen, dtype=np.float64) / SR
            paper = band_noise(rng, blen, 1100, 4800) * np.exp(-bt * 18.0)
            snap = high_noise(rng, blen, 3200) * np.exp(-bt * 45.0) * 0.55
            env = env_ad(blen, 0.006, 1.7)
            out[offset:offset + blen] += (paper + snap) * env * (0.95 - 0.12 * i)
        return stereoize(norm_peak(out, 0.8), pan=float(rng.uniform(-0.25, 0.25)), width_ms=4.0)

    if sfx_type == "blank_stamp_thud":
        freq = 115.0 * np.exp(-t * 5.0) + 46.0
        body = np.sin(2.0 * math.pi * np.cumsum(freq) / SR) * np.exp(-t * 9.5)
        puff = band_noise(rng, n, 180, 900) * np.exp(-t * 14.0) * 0.45
        return stereoize(norm_peak(body + puff, 0.82), pan=0.0, width_ms=2.0)

    if sfx_type in ("hollow_wind_gust", "wind_gust"):
        is_hollow = sfx_type == "hollow_wind_gust"
        base_low = 140.0 if is_hollow else 220.0
        base_high = 680.0 if is_hollow else 1650.0
        n_low = band_noise(rng, n, base_low, base_high)
        n_air = band_noise(rng, n, base_high * 0.7, base_high * 2.1) * (0.28 if is_hollow else 0.55)
        mod = 0.55 + 0.45 * np.sin(2.0 * math.pi * (0.7 / max(0.3, duration)) * t - 0.5)
        whistle = np.sin(2.0 * math.pi * (420.0 + 95.0 * np.sin(2.0 * math.pi * 0.5 * t)) * t) * (0.08 if is_hollow else 0.05)
        env = env_asr(n, min(0.28, duration * 0.35), min(0.42, duration * 0.42))
        mono = (n_low + n_air + whistle) * mod * env
        return stereoize(norm_peak(mono, 0.76), pan=float(rng.uniform(-0.3, 0.3)), width_ms=9.5)

    if sfx_type == "sign_creak_tick":
        f = 540.0 + 180.0 * np.sin(2.0 * math.pi * 11.0 * t)
        wood = np.sin(2.0 * math.pi * np.cumsum(f) / SR) * np.exp(-t * 14.0) * 0.5
        grain = band_noise(rng, n, 600, 2200) * np.exp(-t * 18.0) * 0.65
        return stereoize(norm_peak(wood + grain, 0.72), pan=0.22)

    if sfx_type in ("clock_tick", "room_ambience_tick"):
        click = np.sin(2.0 * math.pi * 1750.0 * t) * np.exp(-t * 95.0)
        body = np.sin(2.0 * math.pi * 520.0 * t) * np.exp(-t * 55.0) * 0.6
        snap = high_noise(rng, n, 2600) * np.exp(-t * 120.0) * 0.45
        return stereoize(norm_peak(click + body + snap, 0.78), pan=-0.12 if sfx_type == "clock_tick" else 0.15)

    if sfx_type == "clock_stop_clack":
        c1 = (np.sin(2.0 * math.pi * 1180.0 * t) * np.exp(-t * 55.0)
              + np.sin(2.0 * math.pi * 340.0 * t) * np.exp(-t * 28.0) * 0.9)
        s = min(n - 1, int(0.085 * SR))
        t2 = np.arange(n - s, dtype=np.float64) / SR
        c2 = np.sin(2.0 * math.pi * 240.0 * t2) * np.exp(-t2 * 22.0) * 0.75
        out = c1.copy()
        out[s:] += c2
        out += band_noise(rng, n, 900, 3200) * np.exp(-t * 38.0) * 0.35
        return stereoize(norm_peak(out, 0.82), pan=0.05)

    if sfx_type == "sack_rustle":
        r = band_noise(rng, n, 350, 1900)
        pulse = 0.45 + 0.55 * np.abs(np.sin(2.0 * math.pi * 5.2 * t))
        return stereoize(norm_peak(r * pulse * env_asr(n, 0.08, 0.22), 0.7), pan=-0.18, width_ms=5.0)

    if sfx_type == "compass_spin":
        f = 950.0 + 1650.0 * (1.0 - np.exp(-t * 4.5))
        whir = np.sin(2.0 * math.pi * np.cumsum(f) / SR) * 0.28
        ratchet = (0.5 + 0.5 * np.sin(2.0 * math.pi * (18.0 + 26.0 * t) * t)) ** 3
        tick_bed = band_noise(rng, n, 1800, 5200) * ratchet * 0.75
        env = env_asr(n, 0.05, 0.16)
        return stereoize(norm_peak((whir + tick_bed) * env, 0.78), pan=0.12, width_ms=3.5)

    if sfx_type == "compass_lock":
        p1 = np.sin(2.0 * math.pi * 1318.5 * t) * np.exp(-t * 9.5)
        p2 = np.sin(2.0 * math.pi * 1975.5 * t) * np.exp(-t * 11.5) * 0.65
        p3 = np.sin(2.0 * math.pi * 2637.0 * t) * np.exp(-t * 16.0) * 0.35
        snap = high_noise(rng, n, 2400) * np.exp(-t * 95.0) * 0.5
        return stereoize(norm_peak(p1 + p2 + p3 + snap, 0.85), pan=0.0, width_ms=4.5)

    if sfx_type == "door_burst":
        thump = np.sin(2.0 * math.pi * np.cumsum(140.0 * np.exp(-t * 12.0) + 42.0) / SR) * np.exp(-t * 11.0)
        latch = np.sin(2.0 * math.pi * 1450.0 * t) * np.exp(-t * 50.0) * 0.45
        scrape = band_noise(rng, n, 260, 1600) * np.exp(-t * 14.0) * 0.65
        return stereoize(norm_peak(thump + latch + scrape, 0.85), pan=-0.22)

    if sfx_type == "gear_tooth_click":
        c1 = np.sin(2.0 * math.pi * 1640.0 * t) * np.exp(-t * 28.0)
        c2 = np.sin(2.0 * math.pi * 2460.0 * t) * np.exp(-t * 36.0) * 0.72
        c3 = np.sin(2.0 * math.pi * 3290.0 * t) * np.exp(-t * 48.0) * 0.45
        metal = band_noise(rng, n, 2000, 6200) * np.exp(-t * 65.0) * 0.45
        clunk = np.sin(2.0 * math.pi * 210.0 * t) * np.exp(-t * 30.0) * 0.55
        return stereoize(norm_peak(c1 + c2 + c3 + metal + clunk, 0.88), pan=0.06, width_ms=3.0)

    if sfx_type == "jam_grind":
        grit = band_noise(rng, n, 240, 1350)
        growl = np.sin(2.0 * math.pi * (92.0 - 18.0 * t) * t) * 0.55
        mod = 0.5 + 0.5 * np.sin(2.0 * math.pi * 24.0 * t)
        env = env_ad(n, 0.015, 1.8)
        return stereoize(norm_peak((grit * mod * 0.8 + growl) * env, 0.78), pan=-0.08)

    if sfx_type in ("amber_glow_swell", "warm_chord_hint", "golden_light_swell", "sunrise_swell"):
        if sfx_type == "amber_glow_swell":
            freqs = [293.66, 440.0, 587.33, 739.99]  # D major-ish warm
        elif sfx_type == "warm_chord_hint":
            freqs = [261.63, 329.63, 392.0, 523.25]  # C major soft
        elif sfx_type == "golden_light_swell":
            freqs = [261.63, 329.63, 392.0, 493.88, 659.25]  # Cmaj7 bright
        else:
            freqs = [293.66, 369.99, 440.0, 554.37, 587.33]  # Dmaj7 sunrise
        pad = np.zeros(n, dtype=np.float64)
        for i, fq in enumerate(freqs):
            detune = 1.0 + (i - len(freqs) * 0.5) * 0.0025
            pad += (np.sin(2.0 * math.pi * fq * t) * 0.65
                    + np.sin(2.0 * math.pi * fq * detune * 2.0 * t) * 0.16)
        env = env_asr(n, duration * 0.36, duration * 0.48)
        shimmer = band_noise(rng, n, 2400, 6200) * 0.06 * env
        mono = (pad / len(freqs)) * env + shimmer
        return stereoize(norm_peak(mono, 0.78), pan=0.0, width_ms=11.0)

    if sfx_type in ("footsteps_stone", "footsteps_stairs"):
        out = np.zeros(n, dtype=np.float64)
        step_hz = 4.6 if sfx_type == "footsteps_stone" else 5.2
        interval = int(SR / step_hz)
        idx = 0
        pos = 0
        while pos < n - int(0.06 * SR):
            slen = min(n - pos, int(0.09 * SR))
            st = np.arange(slen, dtype=np.float64) / SR
            thud_f = 135.0 if sfx_type == "footsteps_stone" else 110.0
            tap = (np.sin(2.0 * math.pi * thud_f * st) * np.exp(-st * 45.0) * 0.7
                   + band_noise(rng, slen, 650, 2900) * np.exp(-st * 55.0) * 0.55)
            out[pos:pos + slen] += tap * (0.9 if idx % 2 == 0 else 0.74)
            pos += interval + int(rng.integers(-180, 180))
            idx += 1
        return stereoize(norm_peak(out, 0.74), pan=0.0, width_ms=5.0)

    if sfx_type == "satchel_scrape":
        sc = band_noise(rng, n, 420, 2100) * env_ad(n, 0.02, 2.0)
        bump = np.sin(2.0 * math.pi * 190.0 * t) * np.exp(-t * 24.0) * 0.45
        return stereoize(norm_peak(sc + bump, 0.76), pan=0.25)

    if sfx_type == "lunge_whoosh":
        f_noise = band_noise(rng, n, 300, 1800)
        sweep = np.sin(2.0 * math.pi * np.linspace(0.0, 1.0, n) * 0.5)
        env = np.sin(np.linspace(0.0, math.pi, n)) ** 1.3
        return stereoize(norm_peak((f_noise + 0.12 * sweep) * env, 0.78), pan=-0.15, width_ms=6.5)

    if sfx_type == "strap_catch_snap":
        snap = band_noise(rng, n, 900, 4200) * np.exp(-t * 60.0)
        thump = np.sin(2.0 * math.pi * 175.0 * t) * np.exp(-t * 36.0) * 0.85
        return stereoize(norm_peak(snap + thump, 0.86), pan=0.0)

    if sfx_type == "iron_bar_clang":
        partials = [(310.0, 1.0, 7.5), (585.0, 0.65, 9.5), (920.0, 0.45, 13.0), (1490.0, 0.25, 18.0)]
        sig = sum(a * np.sin(2.0 * math.pi * f * t) * np.exp(-t * d) for f, a, d in partials)
        hit = band_noise(rng, n, 1200, 4500) * np.exp(-t * 65.0) * 0.4
        return stereoize(norm_peak(sig + hit, 0.85), pan=0.1, width_ms=4.0)

    if sfx_type in ("iron_bar_lift", "gear_hoist"):
        scrape = band_noise(rng, n, 260, 1650)
        creak_f = 185.0 + 45.0 * np.sin(2.0 * math.pi * 2.2 * t)
        creak = np.sin(2.0 * math.pi * np.cumsum(creak_f) / SR) * 0.35
        env = env_asr(n, 0.10, 0.28)
        clunk_at = int(n * 0.78)
        out = (scrape * 0.75 + creak) * env
        if clunk_at < n - 32:
            ct = np.arange(n - clunk_at, dtype=np.float64) / SR
            out[clunk_at:] += np.sin(2.0 * math.pi * 220.0 * ct) * np.exp(-ct * 22.0) * 0.65
        return stereoize(norm_peak(out, 0.80), pan=0.0, width_ms=6.0)

    if sfx_type == "vault_resonance":
        hum = (np.sin(2.0 * math.pi * 65.4 * t) * 0.65
               + np.sin(2.0 * math.pi * 98.0 * t) * 0.35
               + np.sin(2.0 * math.pi * 130.8 * t) * 0.2)
        air = low_noise(rng, n, 320.0) * 0.35
        return stereoize(norm_peak((hum + air) * env_asr(n, 0.25, 0.45), 0.75), pan=0.0, width_ms=10.0)

    if sfx_type == "gears_waking_rumble":
        sub = low_noise(rng, n, 175.0) * 1.15
        drone_f = 54.0 + 18.0 * np.linspace(0.0, 1.0, n)
        drone = np.sin(2.0 * math.pi * np.cumsum(drone_f) / SR) * 0.65
        pulse_hz = 2.5 + 3.5 * np.linspace(0.0, 1.0, n)
        pulse = (0.5 + 0.5 * np.sin(2.0 * math.pi * np.cumsum(pulse_hz) / SR)) ** 2.2
        clanks = band_noise(rng, n, 320, 1400) * pulse * 0.48
        env = env_asr(n, 0.16, 0.55)
        return stereoize(norm_peak((sub + drone + clanks) * env, 0.86), pan=0.0, width_ms=10.0)

    if sfx_type == "alert_stinger":
        f1 = np.sin(2.0 * math.pi * 587.33 * t) * np.exp(-t * 14.0)
        f2 = np.sin(2.0 * math.pi * 880.0 * t) * np.exp(-t * 16.0) * 0.75
        f3 = np.sin(2.0 * math.pi * 1174.66 * t) * np.exp(-t * 22.0) * 0.35
        hit = band_noise(rng, n, 900, 3200) * np.exp(-t * 48.0) * 0.28
        return stereoize(norm_peak(f1 + f2 + f3 + hit, 0.86), pan=0.14)

    if sfx_type == "lantern_whoosh":
        air = band_noise(rng, n, 240, 1500) * np.sin(np.linspace(0.0, math.pi, n)) ** 1.15
        flame = band_noise(rng, n, 70, 320) * 0.55 * env_asr(n, 0.12, 0.22)
        return stereoize(norm_peak(air + flame, 0.80), pan=0.22, width_ms=8.0)

    if sfx_type == "lantern_settle":
        clink = np.sin(2.0 * math.pi * 1180.0 * t) * np.exp(-t * 22.0) * 0.55
        wood = np.sin(2.0 * math.pi * 195.0 * t) * np.exp(-t * 26.0) * 0.65
        return stereoize(norm_peak(clink + wood, 0.72), pan=-0.1)

    if sfx_type == "bell_foreshadow_hum":
        b = (np.sin(2.0 * math.pi * 146.83 * t) * 0.65
             + np.sin(2.0 * math.pi * 293.66 * t) * 0.28
             + np.sin(2.0 * math.pi * 349.23 * t) * 0.12)
        return stereoize(norm_peak(b * env_asr(n, 0.22, 0.45), 0.74), pan=0.0, width_ms=10.0)

    if sfx_type == "clock_tremble_tick":
        out = np.zeros(n, dtype=np.float64)
        for off_s in (0.0, 0.16, 0.34, 0.48, 0.64):
            pos = int(off_s * SR)
            if pos >= n - 32:
                continue
            slen = min(n - pos, int(0.08 * SR))
            st = np.arange(slen, dtype=np.float64) / SR
            tick = (np.sin(2.0 * math.pi * 1580.0 * st) * np.exp(-st * 75.0)
                    + np.sin(2.0 * math.pi * 420.0 * st) * np.exp(-st * 40.0) * 0.5)
            out[pos:pos + slen] += tick * (0.95 if off_s < 0.4 else 0.72)
        return stereoize(norm_peak(out, 0.80), pan=0.0)

    if sfx_type == "distant_storm_rumble":
        r = low_noise(rng, n, 150.0)
        mod = 0.6 + 0.4 * np.sin(2.0 * math.pi * 1.4 * t + 0.3)
        return stereoize(norm_peak(r * mod * env_asr(n, 0.3, 0.65), 0.82), pan=-0.15, width_ms=12.0)

    if sfx_type in ("rope_creak", "rope_pull_strain"):
        f_base = 118.0 if sfx_type == "rope_creak" else 96.0
        f = f_base + 24.0 * np.sin(2.0 * math.pi * 4.5 * t)
        fiber = band_noise(rng, n, 260, 1450) * (0.55 + 0.45 * np.abs(np.sin(2.0 * math.pi * 6.5 * t)))
        tone = np.sin(2.0 * math.pi * np.cumsum(f) / SR) * 0.45
        env = env_asr(n, 0.08, 0.25)
        return stereoize(norm_peak((fiber + tone) * env, 0.78), pan=0.0, width_ms=5.0)

    if sfx_type == "bell_swing_whoosh":
        air = low_noise(rng, n, 520.0) * 0.85 + band_noise(rng, n, 200, 1100) * 0.55
        hum = np.sin(2.0 * math.pi * (110.0 + 35.0 * np.sin(math.pi * t / duration)) * t) * 0.35
        env = np.sin(np.linspace(0.0, math.pi, n)) ** 1.1
        return stereoize(norm_peak((air + hum) * env, 0.84), pan=0.0, width_ms=11.0)

    if sfx_type == "bell_chime":
        # Rich bronze cathedral bell (D3 fundamental with classic minor-third partial stack)
        f0 = 146.83
        partials = [
            (0.50, 0.55, 0.55),   # hum
            (1.00, 1.00, 0.90),   # prime
            (1.19, 0.78, 1.25),   # minor third tierce
            (1.50, 0.48, 1.65),   # quint
            (2.00, 0.62, 2.10),   # nominal octave
            (2.52, 0.24, 3.20),
            (3.01, 0.28, 3.80),
            (4.02, 0.16, 4.90),
        ]
        bell = np.zeros(n, dtype=np.float64)
        for mult, amp, dec in partials:
            bell += amp * np.sin(2.0 * math.pi * f0 * mult * t) * np.exp(-t * dec)
        strike = (band_noise(rng, n, 850, 3800) * np.exp(-t * 48.0) * 0.55
                  + np.sin(2.0 * math.pi * 620.0 * t) * np.exp(-t * 32.0) * 0.45)
        att = min(n, int(0.008 * SR))
        env = np.ones(n, dtype=np.float64)
        env[:att] = np.linspace(0.0, 1.0, att)
        tail_fade = min(n, int(0.75 * SR))
        env[-tail_fade:] *= np.linspace(1.0, 0.0, tail_fade)
        mono = (bell + strike) * env
        return stereoize(norm_peak(mono, 0.95), pan=0.0, width_ms=14.0)

    if sfx_type == "clocks_snap_cascade":
        out = np.zeros(n, dtype=np.float64)
        offsets = [0.0, 0.09, 0.16, 0.22, 0.28, 0.35, 0.44, 0.54, 0.66, 0.78]
        for i, off_s in enumerate(offsets):
            pos = int(off_s * SR)
            if pos >= n - 32:
                continue
            slen = min(n - pos, int(0.07 * SR))
            st = np.arange(slen, dtype=np.float64) / SR
            fq = 1280.0 + i * 75.0
            tick = (np.sin(2.0 * math.pi * fq * st) * np.exp(-st * 72.0)
                    + high_noise(rng, slen, 2400) * np.exp(-st * 95.0) * 0.45)
            out[pos:pos + slen] += tick * (0.65 + 0.03 * (len(offsets) - i))
        return stereoize(norm_peak(out, 0.80), pan=float(rng.uniform(-0.2, 0.2)), width_ms=8.0)

    if sfx_type == "crowd_cheer":
        # Warm distant cheering bed using modulated vowel-like bandpass noise layers
        c1 = band_noise(rng, n, 420, 1050)
        c2 = band_noise(rng, n, 950, 2100) * 0.65
        c3 = band_noise(rng, n, 1800, 3600) * 0.30
        shimmer = 0.7 + 0.3 * np.sin(2.0 * math.pi * 3.1 * t) * np.cos(2.0 * math.pi * 1.7 * t)
        env = env_asr(n, 0.35, 0.80)
        return stereoize(norm_peak((c1 + c2 + c3) * shimmer * env, 0.72), pan=0.0, width_ms=13.0)

    if sfx_type == "chalk_scribble":
        out = np.zeros(n, dtype=np.float64)
        for i in range(4):
            pos = int(i * (n / 4.2))
            slen = min(n - pos, int(0.16 * SR))
            if slen <= 16:
                continue
            st = np.arange(slen, dtype=np.float64) / SR
            stroke = band_noise(rng, slen, 1800, 5600) * np.sin(np.linspace(0.0, math.pi, slen))
            out[pos:pos + slen] += stroke * (0.85 - 0.08 * i)
        return stereoize(norm_peak(out, 0.70), pan=0.18, width_ms=3.5)

    # Fallback clean subtle puff
    mono = band_noise(rng, n, 400, 1800) * env_ad(n, 0.01, 2.0)
    return stereoize(norm_peak(mono, 0.65), pan=0.0)


def write_wav_stereo_16(path: Path, data: np.ndarray) -> None:
    clipped = np.clip(data, -0.999, 0.999)
    pcm = (clipped * 32767.0).astype(np.int16)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())


def run_cmd(cmd: list[str]) -> subprocess.CompletedProcess:
    proc = subprocess.run(cmd, capture_output=True, text=True)
    if proc.returncode != 0:
        raise RuntimeError(f"Command failed ({proc.returncode}): {' '.join(cmd)}\n{proc.stderr}")
    return proc


def measure_loudness(path: Path) -> tuple[float, float]:
    cmd = [
        "ffmpeg", "-hide_banner", "-nostats", "-i", str(path),
        "-af", "ebur128=peak=true", "-f", "null", "-"
    ]
    proc = subprocess.run(cmd, capture_output=True, text=True)
    text = proc.stderr
    lufs_match = re.findall(r"I:\s*(-?\d+(?:\.\d+)?)\s*LUFS", text)
    peak_match = re.findall(r"Peak:\s*(-?\d+(?:\.\d+)?)\s*dBFS", text)
    lufs = float(lufs_match[-1]) if lufs_match else float("nan")
    peak = float(peak_match[-1]) if peak_match else float("nan")
    return lufs, peak


def main() -> None:
    plan = json.loads(PLAN_PATH.read_text(encoding="utf-8"))
    duration = float(plan["duration"])
    narration_path = (ROOT / plan["narrationSource"]).resolve()
    bgm_path = Path(plan["bgmSource"]).resolve()
    out_wav = ROOT / plan["outputFile"]
    bgm_rel_db = float(plan.get("bgmRelativeDb", -14.0))
    target_lufs = float(plan.get("targetLufs", -15.0))
    target_tp = float(plan.get("targetTruePeakDb", -1.5))
    target_lra = float(plan.get("targetLra", 11.0))

    if not narration_path.exists():
        raise FileNotFoundError(f"Missing narration: {narration_path}")
    if not bgm_path.exists():
        raise FileNotFoundError(f"Missing BGM: {bgm_path}")

    # 1. Build word-synced stereo SFX stem
    total_samples = int(round(duration * SR))
    sfx_bus = np.zeros((total_samples, 2), dtype=np.float64)
    rng = np.random.default_rng(20260806)

    cues = plan.get("sfxCues", [])
    for cue in cues:
        t0 = float(cue["t"])
        dur = float(cue["duration"])
        gain_lin = db_to_lin(float(cue["gainDb"]))
        seg = synthesize_cue(cue["type"], dur, rng) * gain_lin
        start = max(0, int(round(t0 * SR)))
        end = min(total_samples, start + seg.shape[0])
        if end > start:
            sfx_bus[start:end] += seg[:end - start]

    # Gentle soft safety limit on SFX stem before mixing
    sfx_peak = float(np.max(np.abs(sfx_bus)))
    if sfx_peak > 0.92:
        sfx_bus *= 0.92 / sfx_peak
    write_wav_stereo_16(TEMP_SFX_WAV, sfx_bus)

    # 2. Prepare looped BGM matching exact duration (48kHz stereo, gentle fade in/out)
    fade_out_start = max(0.0, duration - 2.6)
    run_cmd([
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
        "-stream_loop", "-1", "-i", str(bgm_path),
        "-t", f"{duration:.6f}",
        "-ar", str(SR), "-ac", "2",
        "-af", f"afade=t=in:st=0:d=0.6,afade=t=out:st={fade_out_start:.3f}:d=2.6",
        str(TEMP_BGM_WAV)
    ])

    # 3. Mix narration + BGM (-14 dB below narration) + SFX layer
    nar_lufs, _ = measure_loudness(narration_path)
    bgm_lufs, _ = measure_loudness(TEMP_BGM_WAV)
    desired_bgm_lufs = nar_lufs + bgm_rel_db
    bgm_gain_db = desired_bgm_lufs - bgm_lufs
    print(f"Narration LUFS: {nar_lufs:.2f} | Raw BGM LUFS: {bgm_lufs:.2f} | BGM gain applied: {bgm_gain_db:+.2f} dB")

    filter_complex = (
        f"[0:a]aformat=sample_rates={SR}:channel_layouts=stereo,apad=whole_dur={duration:.6f}[nar];"
        f"[1:a]aformat=sample_rates={SR}:channel_layouts=stereo,volume={bgm_gain_db:.2f}dB[bgm];"
        f"[2:a]aformat=sample_rates={SR}:channel_layouts=stereo[sfx];"
        f"[nar][bgm][sfx]amix=inputs=3:duration=first:dropout_transition=0:normalize=0[mix]"
    )
    run_cmd([
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
        "-i", str(narration_path),
        "-i", str(TEMP_BGM_WAV),
        "-i", str(TEMP_SFX_WAV),
        "-filter_complex", filter_complex,
        "-map", "[mix]",
        "-t", f"{duration:.6f}",
        "-c:a", "pcm_s24le",
        str(TEMP_PREMIX_WAV)
    ])

    # 4. Two-pass loudnorm to target -15.0 LUFS, TP=-1.5, LRA=11
    pass1 = subprocess.run([
        "ffmpeg", "-hide_banner", "-i", str(TEMP_PREMIX_WAV),
        "-af", f"loudnorm=I={target_lufs}:TP={target_tp}:LRA={target_lra}:print_format=json",
        "-f", "null", "-"
    ], capture_output=True, text=True)
    m = re.search(r"\{[\s\S]*?\}", pass1.stderr)
    if not m:
        raise RuntimeError(f"Failed to parse loudnorm pass1 JSON:\n{pass1.stderr}")
    ln = json.loads(m.group(0))

    loudnorm_p2 = (
        f"loudnorm=I={target_lufs}:TP={target_tp}:LRA={target_lra}:"
        f"measured_I={ln['input_i']}:measured_TP={ln['input_tp']}:"
        f"measured_LRA={ln['input_lra']}:measured_thresh={ln['input_thresh']}:"
        f"offset={ln['target_offset']}:linear=true:print_format=summary"
    )
    run_cmd([
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
        "-i", str(TEMP_PREMIX_WAV),
        "-af", loudnorm_p2,
        "-ar", str(SR), "-ac", "2",
        "-t", f"{duration:.6f}",
        "-c:a", "pcm_s16le",
        str(out_wav)
    ])

    # Clean up temporary stems
    for tmp in (TEMP_SFX_WAV, TEMP_BGM_WAV, TEMP_PREMIX_WAV):
        if tmp.exists():
            tmp.unlink()

    # 5. Verify final output
    probe = run_cmd([
        "ffprobe", "-v", "error",
        "-show_entries", "format=duration,size",
        "-show_entries", "stream=codec_name,sample_rate,channels",
        "-of", "json", str(out_wav)
    ])
    info = json.loads(probe.stdout)
    final_lufs, final_tp = measure_loudness(out_wav)

    print("=== VERIFICATION ===")
    print(f"Output:      {out_wav}")
    print(f"SFX cues:    {len(cues)}")
    print(f"FX overlays: {len(plan.get('fxOverlays', []))}")
    print(f"Duration:    {float(info['format']['duration']):.4f} s")
    print(f"Size:        {int(info['format']['size']):,} bytes")
    print(f"SampleRate:  {info['streams'][0]['sample_rate']} Hz")
    print(f"Channels:    {info['streams'][0]['channels']}")
    print(f"Codec:       {info['streams'][0]['codec_name']}")
    print(f"LUFS (I):    {final_lufs:.2f} LUFS (target {target_lufs:.1f})")
    print(f"True Peak:   {final_tp:.2f} dBFS (target <= {target_tp:.1f})")


if __name__ == "__main__":
    main()
