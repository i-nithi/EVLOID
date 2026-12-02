"""Trace the supplied alpha artwork; run with opencv-python and numpy installed."""
import base64, json, re
from pathlib import Path
import cv2
import numpy as np

ROOT = Path(__file__).resolve().parents[2]
svg = (ROOT / 'static/img/evloid-wordmark.svg').read_text()
image = cv2.imdecode(np.frombuffer(base64.b64decode(re.search(r'base64,([^\"]+)', svg)[1]), np.uint8), cv2.IMREAD_UNCHANGED)
mask = np.uint8(image[:, :, 3] > 128) * 255
contours, hierarchy = cv2.findContours(mask, cv2.RETR_TREE, cv2.CHAIN_APPROX_SIMPLE)
paths = []
for contour in contours:
    if cv2.contourArea(contour) < 40:
        continue
    simplified = cv2.approxPolyDP(contour, .35, True).reshape(-1, 2)
    paths.append([[round((int(x)-350)/270, 6), round((500-int(y))/270, 6)] for x,y in simplified])
(ROOT / 'artwork/evloid-footer/outlines.json').write_text(json.dumps(paths, separators=(',', ':')) + '\n')
# An editable vector source, with nested contours forming the D counter.
parts = ['M ' + ' L '.join(f'{x},{y}' for x,y in points) + ' Z' for points in paths]
(ROOT / 'artwork/evloid-footer/outlines.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 5.481482 1"><g transform="translate(0 1) scale(1 -1)"><path fill="#fff" fill-rule="evenodd" d="' + ' '.join(parts) + '"/></g></svg>\n')
print(f'Traced {len(paths)} contours')
