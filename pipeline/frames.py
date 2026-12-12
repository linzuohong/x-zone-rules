"""Preview stills: python3 pipeline/frames.py <page.html> 0.0,4.7,29.5 [prefix]  -> prefix_TT.TT.jpg (full 1920x1080)"""
import sys, os, base64
from playwright.sync_api import sync_playwright
page = os.path.abspath(sys.argv[1]); ts = [float(x) for x in sys.argv[2].split(',')]; pre = sys.argv[3] if len(sys.argv) > 3 else 'f'
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome'); pg = b.new_page(viewport={'width': 1920, 'height': 1080})
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto('file://' + page); pg.wait_for_function("document.title==='ready'")
    for t in ts:
        d = pg.evaluate(f"(()=>{{draw({round(t*30)});return document.getElementById('c').toDataURL('image/jpeg',.9)}})()")
        open(f'{pre}_{t:05.2f}.jpg', 'wb').write(base64.b64decode(d.split(',')[1]))
    print('errors', errs[:5]); b.close()
