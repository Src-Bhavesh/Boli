"""Run from a model directory containing s3, indic and its indic_tiny_tts package."""
from pathlib import Path
import sys,numpy as np,subprocess
sys.path.insert(0,'indic')
from indic_tiny_tts import TinyTTSOnnx
from supertonic import TTS
root=Path(__file__).resolve().parents[1]
np.random.seed(849)
eng=TTS(model_dir='s3',auto_download=False,intra_op_num_threads=3)
style=eng.get_voice_style(voice_name="F1")
models=[None,None,TinyTTSOnnx('indic/tamil',threads=2),TinyTTSOnnx('indic/bengali',threads=2)]
rows=[(i//7,i%7-1,line) for i,line in enumerate((root/'src/scenes.txt').read_text().strip().splitlines()) if i%7]
rows.extend((i,6,line) for i,line in enumerate((root/'src/messages.txt').read_text().strip().splitlines()))
for scene,n,line in rows[int(sys.argv[1])::int(sys.argv[2])] if len(sys.argv)>2 else rows:
 fields=line.split('|')
 assert len(fields)==8,fields
 for lang in [1,2,3]:
  text=fields[lang]
  out=root/'audio'/f'c{lang}-{scene}-{n}.mp3'
  if out.exists():continue
  if lang==1:a=eng.synthesize(text.replace('।','.'),style,lang='hi',speed=1.0,total_steps=6)[0].flatten()
  else:a=models[lang].synthesize(text,seed=21,speed=.96)
  idx=np.where(abs(a)>.008)[0]
  a=a[max(0,idx[0]-2400):idx[-1]+4100];a=a*.84/np.max(abs(a))
  print(out.name,len(a)/(44100 if lang==1 else 24000),flush=True)
  subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','f32le','-ar',str(44100 if lang==1 else 24000),'-i','-','-ar','24000','-b:a','72k',str(out)],input=a.astype('<f4').tobytes(),check=True)
