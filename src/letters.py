from indic_tiny_tts import TinyTTSOnnx
from pathlib import Path
import json,subprocess,numpy as np
letters=json.loads(Path(__file__).with_name('letters.json').read_text())
for i,lang in enumerate(['hindi','tamil','bengali'],1):
 t=TinyTTSOnnx(lang,threads=2)
 for c,stem in json.load(open('catalog.json'))[i].items():
  if c not in letters:continue
  a=t.synthesize(letters[c][0],speed=.91,seed=18)
  if np.max(abs(a))<.006:raise ValueError(c)
  subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','24000','-i','-','-b:a','72k','voice/letter'+stem+'.mp3'],input=(a*.83/np.max(abs(a))).astype('<f4').tobytes(),check=True)
