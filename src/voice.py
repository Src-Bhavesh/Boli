from pathlib import Path
from supertonic import TTS
import numpy as np
import soundfile as sf

Path('generated-audio').mkdir(exist_ok=True)
tts=TTS(auto_download=True,intra_op_num_threads=4)
def generate(text,lang,v):
 a,_=tts.synthesize(text,tts.get_voice_style(voice_name=v),lang=lang,speed=1.0,total_steps=7)
 return a.flatten()

import json,os,subprocess
np.random.seed(70)
def clip(n,t,lang='en'):
 path='generated-audio/'+n+'.mp3'
 if os.path.exists(path):return
 a=generate(t,lang,'F1')
 active=np.where(abs(a)>.009)[0]
 if len(active)<100:raise Exception(n)
 a=a[max(0,active[0]-3100):active[-1]+6400]
 sf.write('generated-audio/preview.wav',a*.9/max(.01,max(abs(a))),44100)
 subprocess.run(['ffmpeg','-y','-loglevel','error','-i','generated-audio/preview.wav','-af','loudnorm=I=-18:TP=-2:LRA=7','-ar','24000','-b:a','80k',path],check=True)
 print(n,len(a)/44100,flush=True)
for n,t in {'h0':"Hey, I’m Miso! Imagine we’ve just met. Here’s how to say hello.",'h1':"I just held the door for you. Here’s how you’d say thank you.",'h2':"Would you like some tea? Let’s say yes.",'h3':"Or maybe you’d rather have coffee. Here’s how to say no.",'after':'Can you say that back to me?', 'next':'Your turn!', 'turn':"Let’s hear you say it.",'try':'Now you try.', 'great':'You got it!', 'good':'That’s it!', 'nice':'Nicely done!', 'bravo':'Nice! Let’s put it all together.', 'ending':'You did it! See you next time.', 'revisit':'Let’s try that again, a little slower.', 'done':'That’s it for today. See you soon!', 'slow':'Listen closely.', 'quiet':'I missed that. Could you say it again?', 'compare':'Listen to your recording. How did that feel?', 'hint1':'Start with a quick K sound, then glide into yaa.', 'hint2':'Hold the double N sound for a moment.', 'hint3':'Keep it short, just one beat.'}.items():clip(n,t)
for j,t in enumerate(['क्या','कहाँ','कब','क्यों']):
 clip('sample1-'+str(j),t+'.','hi')
 clip('question'+str(j),["Let’s ask a question. Here’s how you say what.", "And here’s how to ask where.", "What if you need to ask when?", "One last question. How do we ask why?"][j])
data=json.loads(subprocess.check_output(['node','-e',"console.log(JSON.stringify(require('./course.js')))"]))
for j,row in enumerate([r for _,lesson in data['course'] for r in lesson]):
 clip('hi'+str(j),row[1].replace('।','.').rstrip('.')+('.' if not row[1].endswith('?') else ''),'hi')
 if j>=4:clip('en'+str(j),['Here’s how to say, ', 'Let’s try this one. ', 'Listen closely. ', 'And here’s how to say, '][j%4]+row[0].replace(' (cooked)',''))
for j,(t,_) in enumerate(data['situations']):clip('scene'+str(j),t.strip())
guide=json.loads(subprocess.check_output(['node','-e',"console.log(JSON.stringify(require('vm').runInNewContext(require('fs').readFileSync('guide.js','utf8')+'\\nglossClips')))"]))
for t,n in guide.items():clip(n,t.capitalize()+'.')
for t,n in json.load(open('catalog.json'))[1].items():
 if n.startswith('hix') and (not 6<=int(n[3:])<56 or n in ("hix50","hix55")):clip(n,t.strip('।?')+'।','hi')
