"""Assemble an episode page: series core + series engine + the episode's own JS (episode.json lists them, in order).
usage: python3 pipeline/build.py episodes/ep02   -> episodes/ep02/build/episode.html"""
import json, os, sys
K = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); ep = os.path.abspath(sys.argv[1]); cfg = json.load(open(f'{ep}/episode.json'))
core = ['series/core/rig_ui.js', 'series/core/scene_infra.js', 'series/core/scene_helpers.js']
engine = ['series/engine/fx.js', 'series/engine/cast.js', 'series/engine/talk.js', 'series/engine/game.js', 'series/engine/ana.js']
html = open(f'{K}/series/core/base_head.html').read()
for f in core + engine + cfg['js']: html += f'\n/* ==== {f} ==== */\n' + open(f'{K}/{f}').read()
html += '\ndocument.fonts.ready.then(()=>{document.title="ready"});</script></body></html>'
os.makedirs(f'{ep}/build', exist_ok=True); open(f'{ep}/build/episode.html', 'w').write(html); print(f'{ep}/build/episode.html')
