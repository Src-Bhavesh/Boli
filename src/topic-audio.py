from pathlib import Path
import sys
root=Path(__file__).resolve().parents[1]
init=(root/'src/dialogue-audio.py').read_text()
exec(init[:init.index('rows=')])
lines=(root/'src/topics.txt').read_text().strip().splitlines()
for i in range(int(sys.argv[1]),len(lines)//3,int(sys.argv[2])):
 data=[s.split('|') for s in lines[i*3:i*3+3]]
 for lang in range(1,4):
  texts=data[0][1+lang].split(',')+[data[1][lang],data[2][lang]]
  assert len(texts)==10
  for n,text in enumerate(texts):
   out=root/'audio'/f'w{lang}-{i}-{n}.mp3'
   if out.exists():continue
   if lang==1:a=eng.synthesize(text.replace('।','.'),style,lang='hi',speed=1.0,total_steps=6)[0].flatten()
   else:a=models[lang].synthesize(text,seed=21,speed=.96)
   idx=np.where(abs(a)>.008)[0]
   a=a[max(0,idx[0]-2400):idx[-1]+4100];a=a*.84/np.max(abs(a))
   print(out.name,len(a)/(44100 if lang==1 else 24000),flush=True)
   subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','f32le','-ar',str(44100 if lang==1 else 24000),'-i','-','-ar','24000','-b:a','72k',str(out)],input=a.astype('<f4').tobytes(),check=True)
