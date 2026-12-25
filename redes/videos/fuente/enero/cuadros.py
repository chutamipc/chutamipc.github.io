# Montaje de cuadros del mp4 final: cuadros.py nombre t1,t2,... [columnas]
import sys, subprocess, io
from PIL import Image, ImageDraw
n, ts, cols = sys.argv[1], [float(x) for x in sys.argv[2].split(',')], int(sys.argv[3]) if len(sys.argv) > 3 else 4
w, h = 432, 768; l = Image.new('RGB', (cols * (w + 8) + 8, -(-len(ts) // cols) * (h + 8) + 8), (40, 40, 40))
for i, t in enumerate(ts):
    p = subprocess.run(['ffmpeg', '-loglevel', 'error', '-ss', str(t), '-i', f'listo/{n}.mp4', '-frames:v', '1', '-f', 'image2pipe', '-c:v', 'png', '-'], capture_output=True).stdout
    im = Image.open(io.BytesIO(p)).convert('RGB').resize((w, h), Image.Resampling.LANCZOS); ImageDraw.Draw(im).text((6, 4), f'{t:.2f}', fill=(255, 255, 0)); l.paste(im, (8 + (i % cols) * (w + 8), 8 + (i // cols) * (h + 8)))
l.save(f'hojas/{n}-g.png'); print(l.size)
