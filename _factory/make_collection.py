from PIL import Image, ImageDraw, ImageFont
import pathlib

root = pathlib.Path(r'D:\新建文件夹')
models = [
    ('Claude', 'CLAUDE — AMBER SCRIBE'),
    ('DeepSeek', 'DEEPSEEK — ABYSSAL WHALE'),
    ('Gemini', 'GEMINI — TWIN STAR'),
    ('GLM', 'GLM — CLEAR MIND'),
    ('Grok', 'GROK — BLACK SUN'),
    ('Kimi', 'KIMI — MOONSHOT'),
    ('Llama', 'LLAMA — OPEN HERD'),
    ('Qwen', 'QWEN — CLOUD QUERY'),
]
cell, gap, label_h = 456, 24, 40
cols, rows = 4, 2
W = cols * cell + (cols + 1) * gap
H = rows * (cell + label_h) + (rows + 1) * gap
sheet = Image.new('RGB', (W, H), (14, 16, 21))
draw = ImageDraw.Draw(sheet)
font = ImageFont.truetype(str(root / 'GPT' / 'Inter.ttf'), 20)
for i, (folder, label) in enumerate(models):
    cl, rw = i % cols, i // cols
    x = gap + cl * (cell + gap)
    y = gap + rw * (cell + label_h + gap)
    im = Image.open(root / folder / 'preview.jpg').convert('RGB').resize((cell, cell), Image.LANCZOS)
    sheet.paste(im, (x, y))
    bbox = draw.textbbox((0, 0), label, font=font)
    tw = bbox[2] - bbox[0]
    draw.text((x + (cell - tw) / 2, y + cell + 10), label, font=font, fill=(232, 234, 240))
sheet.save(root / 'collection.jpg', quality=90)
print('collection.jpg', sheet.size)
