"""Chunked film render (JPEG frames piped to x264). Run two processes in parallel on a 2-core box, e.g.
  python3 pipeline/render.py page.html out/ 0 1640 c0  &   python3 pipeline/render.py page.html out/ 1640 3269 c1
Then: pipeline/mux.sh out/ c0,c1 mix.wav "Final.mp4"   (skips chunks that already exist; atomic rename on success)"""
import sys, os, base64, subprocess
from playwright.sync_api import sync_playwright
page, out, a, z, name = os.path.abspath(sys.argv[1]), sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), sys.argv[5]
os.makedirs(out, exist_ok=True); dst = f'{out}/{name}.mp4'
if os.path.exists(dst): sys.exit(0)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome'); pg = b.new_page(viewport={'width': 1920, 'height': 1080})
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto('file://' + page); pg.wait_for_function("document.title==='ready'")
    tmp = f'{out}/{name}.tmp.mp4'
    ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-pix_fmt', 'yuv420p', '-r', '30', tmp], stdin=subprocess.PIPE)
    for fi in range(a, z):
        d = pg.evaluate(f"(()=>{{draw({fi});return document.getElementById('c').toDataURL('image/jpeg',.94)}})()")
        ff.stdin.write(base64.b64decode(d.split(',')[1]))
    ff.stdin.close()
    if ff.wait() == 0: os.replace(tmp, dst); print(name, 'ok', flush=True)
    print('errors', errs); b.close()
