import numpy as np, scipy.io.wavfile as W, subprocess, sys, os
SR=32000; rng=np.random.default_rng(7)
def hz(n): return 440*2**((n-69)/12)
def env(n,a,r,L=None): 
    t=np.arange(n)/SR; e=np.minimum(1,t/a)*np.exp(-t/r) if L is None else np.minimum(1,t/a)*np.minimum(1,(L-t)/r).clip(0,1)
    return e
def tone(f,dur,a=0.02,r=0.4,harm=((1,1),(2,.4),(3,.2),(4,.1)),detune=0.0):
    n=int(dur*SR); t=np.arange(n)/SR; y=0
    for k,g in harm: y=y+g*np.sin(2*np.pi*f*k*t+rng.random()*6.28)
    if detune: y=y+0.6*np.sin(2*np.pi*f*(1+detune)*t)
    return y*env(n,a,r)
def pad(f,dur):
    n=int(dur*SR); t=np.arange(n)/SR; y=0
    for d in (-0.004,0,0.004):
        y=y+np.sin(2*np.pi*f*(1+d)*t+rng.random()*6.28)+0.5*np.sin(2*np.pi*2*f*(1+d)*t)+0.25*np.sin(2*np.pi*3*f*t)
    e=np.minimum(1,t/(dur*0.35))*np.minimum(1,(dur-t)/(dur*0.35)); return y*e
def lp(x,k):  # passa-baixa simples
    c=np.cumsum(np.insert(x,0,0)); y=(c[k:]-c[:-k])/k if k>1 else x; return np.concatenate([y,np.zeros(len(x)-len(y))])
def mix(buf,y,t0,pan=0.0,g=1.0):
    i=int(t0*SR); y=y[:max(0,len(buf)-i)]; 
    buf[i:i+len(y),0]+=y*g*(1-max(0,pan)); buf[i:i+len(y),1]+=y*g*(1+min(0,pan))
def reverb(buf):
    out=buf.copy()
    for d,g in ((0.23,.5),(0.41,.38),(0.67,.3),(0.97,.22)):
        k=int(d*SR); out[k:]+=g*buf[:-k][:,::-1]
    return out
def norm(buf,peak=0.85):
    buf=buf/np.abs(buf).max()*peak; return buf
def save(buf,name):
    w=os.path.join(sys.argv[1],name+".wav"); W.write(w,SR,(buf*32767).astype(np.int16))
    o=os.path.join(sys.argv[2],name+".ogg"); subprocess.run(["ffmpeg","-y","-loglevel","error","-i",w,"-c:a","vorbis","-strict","-2","-ac","2","-b:a","96k",o],check=True); print(o,os.path.getsize(o)//1024,"KB")
# ======== Terras da Ruína: ambiente sombrio, 96 s, d menor frígio ========
D=104
buf=np.zeros((D*SR,2))
ch=[(38,45,50,53),(34,41,46,50),(31,38,43,46),(33,40,45,49)]   # Dm, Bb, Gm, A (grave)
for i in range(D//12+1):
    c=ch[i%4]; t0=i*12
    for j,n in enumerate(c): mix(buf,pad(hz(n),16),t0,pan=(-.4,.4,-.2,.3)[j],g=0.30)
    mix(buf,lp(tone(hz(c[0]-12),12,a=3,r=6,harm=((1,1),(2,.5))),1)*0.8,t0,g=0.5)
mel=[74,72,70,69,67,65,64,62]   # escala frígia descendo
t=6
while t<D-10:
    for j,n in enumerate(rng.choice(mel,size=3,replace=False)):
        mix(buf,tone(hz(int(n)+12*int(rng.integers(0,2))),4,a=0.005,r=1.2,harm=((1,1),(2.76,.3),(5.4,.1))),t+j*0.9,pan=float(rng.uniform(-.7,.7)),g=0.16)
    t+=float(rng.uniform(5,9))
ru=lp(rng.normal(0,1,D*SR),40)*np.linspace(0.6,0.6,D*SR)*(0.5+0.5*np.sin(np.arange(D*SR)/SR*0.2))
buf[:,0]+=ru*0.05; buf[:,1]+=np.roll(ru,900)*0.05
fx=int(2*SR); buf[:fx]*=np.linspace(0,1,fx)[:,None]; buf[-fx:]*=np.linspace(1,0,fx)[:,None]
save(norm(reverb(buf)),"ruina",) if False else None
ruina=norm(reverb(buf)); save(ruina,"musica_ruina")
# ======== Diabo do Nether: batalha, 80 s, 120 bpm ========
D=80; bpm=120; beat=60/bpm
buf=np.zeros((D*SR,2))
def kick(): 
    n=int(.5*SR); t=np.arange(n)/SR; f=110*np.exp(-t*9)+38; return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*7)
def taiko():
    n=int(.9*SR); t=np.arange(n)/SR; f=70*np.exp(-t*4)+48; return (np.sin(2*np.pi*np.cumsum(f)/SR)+0.3*rng.normal(0,1,n)*np.exp(-t*30))*np.exp(-t*4)
def stab(root,dur=.45):
    y=0
    for iv in (0,3,7,12): y=y+tone(hz(root+iv),dur,a=0.005,r=0.18,harm=((1,1),(2,.6),(3,.5),(4,.4),(5,.3)))
    return y
prog=[38,38,34,36]  # D D Bb C (graves) sobre o ostinato
nb=int(D/beat)
for b in range(nb):
    t0=b*beat; bar=b//4
    if b%4 in (0,2): mix(buf,kick(),t0,g=0.9)
    if b%4==0: mix(buf,taiko(),t0,g=0.8)
    if b%2==1: mix(buf,taiko()*0.5,t0+beat*0.5,g=0.5)
    root=prog[bar%4]
    for e in range(2):   # ostinato em colcheias
        n=root+(0,0,3,0,5,0,3,7)[ (b*2+e)%8 ]
        mix(buf,tone(hz(n+12),beat/2,a=0.004,r=0.12,harm=((1,1),(2,.7),(3,.5),(4,.3),(5,.2))),t0+e*beat/2,g=0.18)
    if b%4==0: mix(buf,stab(root+24,beat*2)*0.9,t0,g=0.12)
    if b%16==0: mix(buf,pad(hz(root+12),beat*16),t0,g=0.22); mix(buf,pad(hz(root+19),beat*16),t0,g=0.16,pan=.3)
    if b%8==4 and bar>=2:  # lead agudo
        for k,n in enumerate((root+31,root+30,root+27,root+26)):
            mix(buf,tone(hz(n),beat*.9,a=0.01,r=0.5,harm=((1,1),(2,.25),(3,.15)),detune=0.003),t0+k*beat,g=0.14,pan=-.2)
fx=int(1*SR); buf[:fx]*=np.linspace(0,1,fx)[:,None]; buf[-fx:]*=np.linspace(1,0,fx)[:,None]
save(norm(reverb(buf*0.8),0.88),"musica_diabo")
