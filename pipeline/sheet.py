"""Contact sheet of preview stills: python3 pipeline/sheet.py prefix  -> prefixsheet0.jpg ... (2x2 per sheet, half size)"""
import sys, glob
from PIL import Image
pre = sys.argv[1]; fs = sorted(glob.glob(f'{pre}_*.jpg'), key=lambda f: float(f[len(pre) + 1:-4]))
for k in range(0, len(fs), 4):
    s = Image.new('RGB', (1920, 1080))
    for i, f in enumerate(fs[k:k + 4]): s.paste(Image.open(f).resize((960, 540)), ((i % 2) * 960, (i // 2) * 540))
    s.save(f'{pre}sheet{k // 4}.jpg')
print(len(fs))
