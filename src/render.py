"""Run in the model directory with indic_tiny_tts on PYTHONPATH and catalog.json from node src/catalog.cjs."""
import json,subprocess,os
import numpy as np
from indic_tiny_tts import TinyTTSOnnx
examples={"ஆ":"ஆடு","எ":"எலி","ஏ":"ஏணி","ஐ":"ஐந்து","ஔ":"ஔவை","க":"கடல்","ட":"படம்","த":"தமிழ்","ழ":"மழை","ள":"பள்ளி","ঢ":"ঢাকা","ফ":"ফল","ह":"हवा"}
os.makedirs('voice',exist_ok=True)
for i,lang in enumerate(['tamil','bengali','hindi']):
 model=TinyTTSOnnx(lang,threads=2)
 for text,stem in json.load(open('catalog.json'))[[2,3,1][i]].items():
  if lang=='hindi' and stem.startswith('hi') and not stem.startswith('hix'):continue
  file='voice/'+stem+'.mp3'
  if os.path.exists(file):continue
  try:
   a=model.synthesize(examples.get(text,text),seed=14,speed=.95)
   ix=np.where(abs(a)>.008)[0]
   a=a[max(0,ix[0]-1600):ix[-1]+2900]
   a=a*.85/np.max(np.abs(a))
   subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','f32le','-ar','24000','-i','-','-b:a','72k',file],input=a.astype('<f4').tobytes(),check=True)
  except Exception as e:print('ERROR',text,stem,str(e),flush=True)
 print(lang,'complete',flush=True)
