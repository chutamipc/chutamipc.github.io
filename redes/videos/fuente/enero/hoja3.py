# Hoja de contacto: hoja3.py carpeta nombre salida.png
import sys, glob
from PIL import Image, ImageDraw
c, n, s = sys.argv[1:4]; fs = sorted(glob.glob(f'{c}/{n}-*.jpg')); w, h, cols, g = 200, 356, 10, 6
l = Image.new('RGB', (cols * (w + g) + g, -(-len(fs) // cols) * (h + g + 16) + g), (50, 50, 50)); d = ImageDraw.Draw(l)
for k, a in enumerate(fs):
    x, y = g + (k % cols) * (w + g), g + (k // cols) * (h + g + 16); l.paste(Image.open(a).resize((w, h), Image.Resampling.LANCZOS), (x, y + 14)); d.text((x + 2, y + 1), f'{int(a[-8:-4]) / 100:.2f} s', fill=(255, 255, 255))
l.save(s); print(s, l.size, len(fs), 'cuadros')
