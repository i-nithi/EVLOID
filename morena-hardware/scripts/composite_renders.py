from pathlib import Path
from PIL import Image
root=Path(__file__).resolve().parent.parent/'renders'
def composite(src,dst):
 image=Image.open(root/src).convert('RGBA'); bg=Image.new('RGBA',image.size,(232,104,38,255)); Image.alpha_composite(bg,image).convert('RGB').save(root/dst)
composite('morena_transparent.png','morena_perspective.png')
for name in ('morena_front.png','morena_4k.png'):composite(name,name)
