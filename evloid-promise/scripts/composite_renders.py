"""Composite preview images over exact #080808, retaining the transparent render."""
from pathlib import Path
from PIL import Image
root=Path(__file__).resolve().parent.parent/'renders'
for name in ('promise_front.png','promise_perspective.png','promise_detail.png','promise_4k.png','initial_pose.png','final_pose.png'):
 image=Image.open(root/name).convert('RGBA')
 base=Image.new('RGBA',image.size,(8,8,8,255))
 Image.alpha_composite(base,image).convert('RGB').save(root/name)
