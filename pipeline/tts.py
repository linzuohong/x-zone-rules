"""System voice (placeholder TTS, sherpa-onnx Matcha zh-baker). Replace with a real voice actor before publishing.
usage: python3 pipeline/tts.py out_dir '{"pa_rule1":"冰面区第一条：……"}' [speed=1.27]
Rule: a System line is voiced only AFTER its text is on screen."""
import sys, json, os, numpy as np, soundfile as sf, sherpa_onnx
M = os.environ.get('TTS_DIR', '/home/claude/tts'); d = f'{M}/matcha-icefall-zh-baker'
cfg = sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(matcha=sherpa_onnx.OfflineTtsMatchaModelConfig(acoustic_model=f'{d}/model-steps-3.onnx', vocoder=f'{M}/vocos-22khz-univ.onnx', lexicon=f'{d}/lexicon.txt', tokens=f'{d}/tokens.txt', dict_dir=f'{d}/dict'), num_threads=2), rule_fsts=f'{d}/phone.fst,{d}/date.fst,{d}/number.fst')
tts = sherpa_onnx.OfflineTts(cfg); out, lines = sys.argv[1], json.loads(sys.argv[2]); sp = float(sys.argv[3]) if len(sys.argv) > 3 else 1.27
for k, l in lines.items():
    a = tts.generate(l, sid=0, speed=sp); x = np.array(a.samples); sf.write(f'{out}/{k}.wav', x, a.sample_rate); print(k, round(len(x) / a.sample_rate, 2))
