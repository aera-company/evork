#!/usr/bin/env python3
"""CUT 06 audio: the track (untouched, entered at 3:13.4) plus synthesised sound design.
Everything but the music is made here with numpy: no samples, no licences.
Tuned to F, the key of the final hit. Writes public/cut06_mix.wav and the public variant."""
import numpy as np, subprocess, scipy.io.wavfile as wf, scipy.signal as sg
SR=48000; FPS=30; TOTAL=1218; AS=193.4; rng=np.random.default_rng(5)
N=int(TOTAL/FPS*SR)
raw=subprocess.run(['ffmpeg','-v','error','-ss',str(AS),'-i','public/track.mp3','-t',str(TOTAL/FPS),'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout
mus=np.frombuffer(raw,np.float32).reshape(-1,2).astype(float); m=np.zeros((N,2)); m[:min(N,len(mus))]=mus[:N]
B=lambda k:(319.8+13.59*k)/FPS          # seconds
fx=np.zeros((N,2))
def put(t,s,g=1.,pan=0.):
    i=int(round(t*SR))
    if i<0: s=s[-i:]; i=0
    s=s[:max(0,N-i)]; th=(pan+1)*np.pi/4
    fx[i:i+len(s),0]+=s*g*np.cos(th)*1.414; fx[i:i+len(s),1]+=s*g*np.sin(th)*1.414
def env(n,a,d): t=np.arange(n)/SR; return np.minimum(1,t/a)*np.exp(-np.maximum(0,t-a)/d)
def noise(d,lo,hi):
    n=int(round(d*SR)); return sg.sosfilt(sg.butter(2,[lo,hi],'band',fs=SR,output='sos'),rng.standard_normal(n))
def whoosh(d=.5,lo=300,hi=5000,peak=.75):
    n=int(round(d*SR)); t=np.linspace(0,1,n); e=np.where(t<peak,(t/peak)**3,np.clip((1-t)/(1-peak),0,1)**1.5); return noise(d,lo,hi)*e*.5
def fiber(d,dens=70):      # dry friction: many tiny grains
    n=int(round(d*SR)); o=np.zeros(n)
    for _ in range(int(d*dens)):
        p=rng.integers(0,max(1,n-2000)); L=rng.integers(200,1500); o[p:p+L]+=noise(L/SR,1800,9000)[:L]*np.hanning(L)*rng.uniform(.2,1)
    return o*np.hanning(n)*.22
def cloth(d): n=int(round(d*SR)); t=np.arange(n)/SR; return noise(d,180,2200)*np.hanning(n)*(.6+.4*np.sin(2*np.pi*3.3*t))*.35
def sub(d=1.6,f0=92,f1=34): n=int(round(d*SR)); t=np.arange(n)/SR; f=f1+(f0-f1)*np.exp(-t/.09); return np.sin(2*np.pi*np.cumsum(f)/SR)*env(n,.003,d/3.2)
def thump(): n=int(round(.25*SR)); return sub(.25,150,50)*.8+noise(.25,60,500)*env(n,.001,.03)*.4
def tick(f=2600): n=int(round(.06*SR)); t=np.arange(n)/SR; return (np.sin(2*np.pi*f*t)*.5+rng.standard_normal(n)*.3)*np.exp(-t/.008)
def pluck(f,d=2.4):       # taut-thread: string with a slightly metallic body
    n=int(round(d*SR)); t=np.arange(n)/SR; o=sum(np.sin(2*np.pi*f*k*np.sqrt(1+.0004*k*k)*t)*np.exp(-t*(1.2+.55*k))/k**1.1 for k in range(1,10))
    return o*np.minimum(1,t/.002)*.4+noise(d,1500,6000)*np.exp(-t/.01)*.12
def air(d,lo=40,hi=260): return noise(d,lo,hi)*np.hanning(int(round(d*SR)))*.6
# 1 material
put(.1,fiber(3.6,80),.5,-.3); put(B(-15),fiber(2.4,110),.5,.3)
for k in (-19,-15,-11): put(B(k)-.35,whoosh(.4),.22)
for i,k in enumerate(np.arange(-14.5,-9,.5)): put(B(k),tick(1500+140*i),.12,.5*(-1)**i)      # loom
# 2 engineering
put(B(-9)-.6,whoosh(.65,200,4000),.4); put(B(-9),sub(1.3),.45)
for i,k in enumerate(np.arange(-7,-.5,.5)): put(B(k),tick(1900+60*i),.13,.4*(-1)**i); put(B(k),thump(),.07)
for k in np.arange(-.5,.5,.25): put(B(k),thump(),.16)                                           # needle
put(B(.5),noise(.42,2500,9000)*np.linspace(.2,1,int(round(.42*SR))),.12)                               # zip
# 3 performance
put(B(1.5)-.15,cloth(2.2),.4,-.2); put(B(4.5)-.3,whoosh(.6,250,6000),.4,.4); put(B(4.5),cloth(1.2),.35,.4)
put(B(7)-.4,whoosh(.45),.3); put(B(7),sub(1.1,80,38),.35); put(B(10)-.35,fiber(.8,160),.6); put(B(10)-.3,whoosh(.45,600,7000),.25)
put(B(13),air(3,50,320),.55); put(B(13),sub(.9,70,40),.3); put(B(16)-.35,whoosh(.45,150,2600),.35)
put(B(17.2),whoosh(B(19)-B(17.2),120,7000,.97),.6)                                              # riser
put(B(19),sub(2.4,110,29),.95); put(B(19),thump(),.7); put(B(19),noise(1.2,200,3000)*env(int(round(1.2*SR)),.002,.22),.3)
for i,k in enumerate((20,21,22)): put(B(k),sub(.7,90,44),.42); put(B(k),tick(900+300*i),.35,(-.5,0,.5)[i]); put(B(k)-.16,whoosh(.2),.2)
put(B(23),thump(),.5); put(B(24),thump(),.4)
# 4 human
put(B(27)-.5,whoosh(.6,150,3000),.35); put(B(27),air(2.6,60,420),.45)
for k in (30,30.5): put(B(k),thump(),.35)
put(B(31)-.25,whoosh(.4),.3); put(B(35.5)-.5,whoosh(.55,120,4000),.45); put(B(35.5),sub(2,84,36),.6)
# 5 product
put(B(39.5),air(2.6,40,220),.4); put(B(43),sub(1.2,96,44),.5); put(B(43),tick(700),.5)
for k,p in ((45,.6),(46,-.6),(46.75,.6)): put(B(k)-.2,whoosh(.34),.4,p)
# 6 signature: threads gather, one taut string per bar (C F A), then F on the final hit
put(B(47.5),fiber(3.2,140),.55); put(B(47.5)-.3,whoosh(.4,300,6000),.3)
sy=B(51)
for i,f in enumerate((130.81,174.61,220.0)):
    put(sy+(i*5+18)/30,pluck(f),.5,(-.4,0,.4)[i]); put(sy+(i*5+18)/30,thump(),.35)
HIT=1073/FPS; CH=1097/FPS
put(HIT-.75,whoosh(.78,150,8000,.97),.5); put(HIT,sub(2.8,87.3,43.65),.85); put(HIT,thump(),.4)
for f,g in ((87.31,.5),(174.61,.42),(261.63,.3),(349.23,.22),(440,.14)): put(HIT+.005,pluck(f,4.2),g)
for f,g in ((174.61,.2),(261.63,.22),(349.23,.18),(523.25,.12)): put(CH,pluck(f,3.4),g)
# small room for the design
ir=rng.standard_normal((int(round(1.3*SR)),2))*np.exp(-np.arange(int(round(1.3*SR)))/SR/.32)[:,None]; ir/=np.sqrt((ir**2).sum(0))
wet=np.stack([sg.fftconvolve(fx[:,c],ir[:,c])[:N] for c in (0,1)],1)
fx=fx+wet*.16
# the music steps back a little under the two moments that need the room
duck=np.ones(N)
for a,b,g in ((B(17.9),B(19),.72),(B(19),B(20.5),.9)): duck[int(round(a*SR)):int(round(b*SR))]=g
k=int(round(.06*SR)); duck=np.convolve(np.pad(duck,k,mode='edge'),np.ones(k)/k,'same')[k:-k]
mix=m*duck[:,None]*.95+fx*.52
fi=int(round(.25*SR)); mix[:fi]*=np.linspace(0,1,fi)[:,None]; fo=int(round(1.0*SR)); mix[-fo:]*=np.linspace(1,0,fo)[:,None]
def save(x,p):
    # loudness then true-peak-safe limiter
    wf.write('/tmp/_c5.wav',SR,x.astype(np.float32)) if False else None
    wf.write(p+'.raw.wav',SR,x.astype(np.float32))
    subprocess.run(['ffmpeg','-v','error','-y','-i',p+'.raw.wav','-af','alimiter=limit=0.84:attack=4:release=90:level=false,volume=-0.3dB','-ar','48000','-c:a','pcm_s16le',p],check=True)
    subprocess.run(['rm',p+'.raw.wav'])
save(mix,'public/cut06_mix.wav'); save(mix,'public/cut06_mix_public.wav')
wf.write('out/cut06_fx_stem.wav',SR,np.clip(fx*.5,-1,1).astype(np.float32))
print('music rms',np.sqrt((m**2).mean()),'fx rms',np.sqrt((fx**2).mean())*.5)
