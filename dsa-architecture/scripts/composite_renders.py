"""Place transparent Blender renders on the exact solid sandstone background."""
from pathlib import Path
from PIL import Image
root = Path(__file__).resolve().parent.parent / 'renders'
def composite(source, dest):
    foreground = Image.open(root / source).convert('RGBA')
    background = Image.new('RGBA', foreground.size, (228, 213, 193, 255))
    Image.alpha_composite(background, foreground).convert('RGB').save(root / dest)
composite('dsa_transparent.png', 'dsa_perspective.png')
for name in ('dsa_front.png', 'dsa_4k.png', 'dsa_detail.png'):
    composite(name, name)
