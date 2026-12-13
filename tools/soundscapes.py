"""Rebuild local interface sounds from scratch with numpy and scipy. Run from project root."""
from pathlib import Path
import numpy as np
from scipy import signal
from scipy.io import wavfile
S=24000
dest=Path('workbook/sounds/packs')
dest.mkdir(parents=True,exist_ok=True)
demo=[]
def design(i,k):
 rng=np.random.default_rng(10837+i*32+k)
 length=[.186,.49,.695,.475][k]
 t=np.arange(round(S*length))/S
 bus=np.zeros((len(t),2))
 def layer(samples,pan):
  bus[:,0]+=samples*np.sqrt(1-pan)
  bus[:,1]+=samples*np.sqrt(1+pan)
 def air(pos,dur,lo,hi,g=1,pan=0,rough=0):
  a=signal.sosfilt(signal.butter(2,[lo,hi],fs=S,btype='band',output='sos'),rng.normal(size=len(t)))
  a/=a.std()
  env=np.sin(np.pi*np.clip((t-pos)/dur,0,1))**1.8
  if rough: env*=.65+.35*np.sin(rough*t*6.28+.8*np.sin(108*t))
  layer(a*env*g,pan)
 def note(pos,hz,dur,g=1,timbre=(1,.15,.035),attack=.015,bend=0,pan=0,detune=0):
  x=np.maximum(t-pos,0)
  ph=2*np.pi*hz*(x+.042*bend*(1-np.exp(-x/.042)))
  env=(1-np.exp(-x/attack))**2*np.exp(-4*x/dur)
  for m,w in enumerate(timbre,1):
   layer(g*w*env*np.sin(ph*m*(1+detune*(m-1)))*np.exp(-(m-1)*x*3),pan)
 def phrase(root,notes,gap,tone,atk=.018,slide=0,tail=1):
  for j,d in enumerate(notes[k]):
   pos=gap*j
   note(pos,root*2**(d/12),length*tail,g=1-.085*j,timbre=tone,attack=atk,bend=slide,pan=(j-(len(notes[k])-1)/2)*.19)
 def rustle(n,lo,hi):
  for j in range(n):
   air(.008+length*.72*(j+rng.random()*.32)/n,length*.29*rng.uniform(.65,1.3),lo*rng.uniform(.7,1.2),hi,rng.uniform(.25,.68),rng.uniform(-.42,.42),rng.uniform(25,70))
 if i==0: # felt piano
  phrase(330,[[0],[0,7],[0,7,12],[2,-3]],.093,(1,.32,.11,.029),.012,.013)
  air(0,.067,250,900,.032)
 if i==1: # thumb on newsprint, turning a page, approving stamp, crumpling
  if k==0: air(0,.115,370,1560,.58,rough=28);air(.018,.12,1450,3200,.08)
  if k==1: air(.002,.38,120,680,.52,.25);air(.024,.23,600,2700,.19,-.38);air(.25,.18,330,1260,.37,.45,19)
  if k==2:
   for j in [0,.16]:
    air(j,.13,250,910,.21,rough=21);note(j,210+j*590,.31,.68,(1,.39,.2),.012,.22)
   note(.173,465,.48,.32)
  if k==3: rustle(11,650,2560);air(.15,.31,128,520,.62)
 if i==2: # silk, wind, three strokes with a soft trailing string, damped resonance
  for j,(at,d) in enumerate([[(0,.15)],[(0,.31),(.09,.36)],[(0,.19),(.115,.23),(.25,.35)],[(0,.25)]][k]):
   air(at,d,140,680,.44,(-1)**j*.32)
   air(at+d*.16,d*.55,820,2450,.19 if k else .084,(-1)**(j+1)*.43)
   note(at,216*2**(j*5/12),d*1.6,.59,(1,.22,.07),.022,.19)
  if k==3:note(.026,245,.5,.75,(1,.21,.08),.02,.08,detune=.19)
 if i==3: # slow orbital glissando
  phrase(246,[[7],[0,12],[0,7,14],[7,2]],.087,(1,.06,.12),.04,[-.34,-.6,-.19,.47][k],1.6)
  note(.012,164,length*1.8,.47,(1,.12),.041,-.23,-.27)
 if i==4: # small wave breaking over pebbles
  air(0,length,130,720,.44,-.21);air(.011,length*.77,530,2080,.21,.33,7)
  for j in range([1,3,5,2][k]):
   note(.012+j*.084,[480,285,340,350][k]*[1,1.27,1.14,1.5,2][j],.17,1.07,(1,.06),.008,-.53,(-1)**j*.25)
 if i==5: # leaves and breathy wooden flute
  rustle([4,8,6,9][k],700,2230)
  phrase(391,[[2],[4,2],[0,4,9],[0,-5]],.11,(1,.05,.22),.031,-.052,1.27)
 if i==6: # graphite strokes
  for j in range([1,2,3,4][k]):
   d=[.115,.21,.145,.096][k];a=.002+j*d
   air(a,d,950,2620,.31,.26*(-1)**j,49)
   air(a,d,310,821,.51,-.26*(-1)**j,29)
   note(a,[270,338,320,245][k]+j*48,d*1.45,.64,(1,.3),.015,-.09)
 if i==7: # bowed glass, non-harmonic overtones
  phrase(494,[[0],[-5,2],[-5,2,7],[0,-4]],.096,(1,.11,.03),.023,-.01,1.08)
  note(.016,737 if k<3 else 370,length,.39,(1,.12),.054,.01,-.36,detune=.22)
 if i==8: # hollow clay vessel and brush
  phrase(196,[[5],[0,5,0],[0,5,7,12],[5,0]],.079,(1,.53,.2,.11,.033),.009,.12,.58)
  air(.005,length*.63,295,1100,.065,rough=33)
 if i==9: # northern choir
  for j,ratio in enumerate([1,1.006,.995]):
   note(.007*j,ratio*[262,196,220,174][k],length*2,.68,(1,.41,.13,.04),.048,-.06,(j-1)*.5)
  phrase(220,[[7],[2,9],[7,11,14],[7,5]],.119,(1,.27,.12),.062,-.069,2)
  air(0,length,170,1140,.049)
 if i==10: # electric piano and bass
  phrase(196,[[7],[0,10,14],[0,11,16,21],[2,0,-5]],.048,(1,.23,.095,.03),.011,.008,1.15)
  note(0,130.81,length,.62,(1,.48,.14),.012,0,-.17)
  air(.009,length*.67,900,2600,.025,rough=17)
 if i==11: # aperture, advancing film and focusing
  for j in range([2,5,3,4][k]):
   a=.002+j*[.046,.064,.115,.079][k]
   air(a,.095,210,1120,.41,(-1)**j*.34,23)
   note(a,327+j*[31,72,100,-36][k],.149,.81,(1,.3,.14),.012,.24)
  if k==2:note(.24,660,.35,.37)
 if i==12: # juice drops
  phrase(466,[[0],[0,7,4],[0,4,7,12],[4,0,-3]],.081,(1,.2),.009,-.61,.46)
  air(.006,.115,1200,3070,.039)
 if i==13: # silk paper folds and koto-like string
  for j in range([1,2,3,2][k]):
   air(.11*j,.138,440,1820,.23,(-1)**j*.37,32)
  phrase(294,[[0],[7,0],[0,2,7],[2,-2]],.116,(1,.38,.07,.07),.009,.043,.93)
 if i==14: # distant low horn over surf
  air(0,length,230,1100,.102,.22)
  phrase(164.8,[[0],[0,7],[0,7,12],[5,0]],.126,(1,.56,.25,.04),.033,-.027,1.52)
 if i==15: # chorus, tape flutter
  phrase(261.6,[[4],[4,9,7],[4,7,11,14],[4,2]],.068,(1,.09,.24,.02,.055),.016,-.024,.88)
  for j in range(2):
   x=t+.00037*np.sin(t*35+j)
   layer(np.sin(2*np.pi*x*[196,196,262,174][k])*np.exp(-5*t)*(1-np.exp(-70*t))*.42,(-1)**j*.48)
  air(0,length,1100,3100,.022)
 # Short early reflections, low-pass for phone speakers, silent endpoints.
 dry=bus.copy()
 for delay,vol in [(.021,.116),(.036,.086),(.062,.066),(.097,.05),(.131,.035)]:
  n=round(S*delay)
  bus[n:]+=dry[:-n,::-1]*vol*(1.9 if i in (3,7,9,14) else .77)
 for f,typ in [(105,'highpass'),(3150,'lowpass')]:
  bus=signal.sosfilt(signal.butter(4,f,fs=S,btype=typ,output='sos'),bus,axis=0)
 bus*=((np.sin(np.clip(t/.012,0,1)*np.pi/2)*np.sin(np.clip((t[-1]-t)/(length*.24),0,1)*np.pi/2))**2)[:,None]
 weighted=signal.sosfilt(signal.butter(1,370,fs=S,btype='high',output='sos'),bus,axis=0)
 power=(.24*bus**2+.76*weighted**2).mean(axis=1)
 rms=np.sqrt(np.convolve(power,np.ones(1440)/1440,'valid').max())
 bus*=min(.285/np.abs(bus).max(),[.036,.042,.049,.037][k]/rms)
 return (32767*bus).round().astype('int16')
for i in range(16):
 for k,name in enumerate(('tap','nav','ok','err')):
  out=design(i,k)
  wavfile.write(dest/f'{i}-{name}.wav',S,out)
  demo.extend((out,np.zeros((int(.175*S),2),dtype='int16')))
 demo.append(np.zeros((int(.45*S),2),dtype='int16'))
wavfile.write('/tmp/scenes.wav',S,np.vstack(demo))
