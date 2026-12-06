from pathlib import Path
from zipfile import ZipFile
import shutil
import xml.etree.ElementTree as ET

PPTX = Path('/workspace/scratch/afca00559a77/upload/TME 19_Caribbean_Coral_ID.pptx')
OUT = Path('/workspace/scratch/afca00559a77/coral-id-app/public/corals')
OUT.mkdir(parents=True, exist_ok=True)

slides = [4, 7, 8, 9, 10, 11, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 25, 26, 27, 28, 30, 32, 33, 35, 36, 38, 39, 40]
with ZipFile(PPTX) as z:
    for slide in slides:
        rel_path = f'ppt/slides/_rels/slide{slide}.xml.rels'
        root = ET.fromstring(z.read(rel_path))
        targets = []
        for rel in root:
            target = rel.attrib.get('Target', '')
            if '../media/' in target and not target.lower().endswith('.wdp'):
                targets.append('ppt/media/' + target.split('../media/', 1)[1])
        for i, source in enumerate(targets, 1):
            suffix = Path(source).suffix.lower()
            dest = OUT / f'slide-{slide}-{i}{suffix}'
            with z.open(source) as src, dest.open('wb') as dst:
                shutil.copyfileobj(src, dst)
        print(slide, ', '.join(Path(t).name for t in targets))
