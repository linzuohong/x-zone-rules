#!/bin/bash
# One-time setup in a fresh workspace (package registries + GitHub are reachable).
set -e
apt-get update -qq >/dev/null 2>&1 || true                                                    # fresh images have no package lists
apt-get install -y fluidsynth fluid-soundfont-gm fonts-noto-cjk fonts-lmodern >/dev/null      # score renderer + FluidR3_GM soundfont + CJK fonts
pip install --break-system-packages -q playwright mido soundfile scipy numpy pillow sherpa-onnx
which google-chrome || python3 -m playwright install chromium   # render.py expects /usr/bin/google-chrome; edit executable_path if needed
# Placeholder System voice model (sherpa-onnx GitHub releases):
mkdir -p /home/claude/tts && cd /home/claude/tts
curl -sLO https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/matcha-icefall-zh-baker.tar.bz2 && tar xjf matcha-icefall-zh-baker.tar.bz2
curl -sLO https://github.com/k2-fsa/sherpa-onnx/releases/download/vocoder-models/vocos-22khz-univ.onnx
echo "setup done"
