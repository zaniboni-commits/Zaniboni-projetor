import sys,json,os
import numpy as np
from PIL import Image
VOX=sys.argv[1]; RP=sys.argv[2]; PREV=sys.argv[3]
d=np.load(VOX); shell=d['shell']; solid=d['solid']; col0=d['col']; X0,Y0,Z0=[int(v) for v in d['origin']]
NX,NY,NZ=solid.shape
# ---------- parte do corpo de cada voxel (coordenadas do modelo) ----------
I,J,K=np.meshgrid(np.arange(NX),np.arange(NY),np.arange(NZ),indexing='ij')
X=I+X0+0.5; Y=J+Y0+0.5; Z=K+Z0+0.5
names=["body","head","rightArm","leftArm","rightLeg","leftLeg","tail1","tail2","tail3"]
bid=np.zeros(solid.shape,np.int8)   # 0 = body
head=(Y>=40)&(Z<=7); bid[head]=1
tail=(Z>=11)&(Y<=30)&~head
arm=(np.abs(X)>=10.5)&(Y>=9)&(Y<=40)&(Z<=14)&~head&~tail
legs=(np.abs(X)<10.5)&(Y<22)&(Z<11)&~head&~arm&~tail
bid[arm&(X<0)]=2; bid[arm&(X>0)]=3
bid[legs&(X<0)]=4; bid[legs&(X>0)]=5
bid[tail&(Z<22)]=6; bid[tail&(Z>=22)&(Z<35)]=7; bid[tail&(Z>=35)]=8
bid[~solid]=-1
for i,n in enumerate(names): print(n,int((bid==i).sum()))
# ---------- fases: dilata a lava nos voxels de casca ----------
def lavamask(c): r,g,b=c[...,0],c[...,1],c[...,2]; return shell&(r>170)&(g>70)&(g<225)&(b<110)&(r>g+30)
def eyemask(c):  r,g,b=c[...,0],c[...,1],c[...,2]; return shell&(r>150)&(g<75)&(b<95)
def nb(m):
    n=np.zeros_like(m)
    n[1:]|=m[:-1]; n[:-1]|=m[1:]; n[:,1:]|=m[:,:-1]; n[:,:-1]|=m[:,1:]; n[:,:,1:]|=m[:,:,:-1]; n[:,:,:-1]|=m[:,:,1:]
    return n
def phase(c,level):
    c=c.copy(); lv=lavamask(c); ey=eyemask(c)
    if level==1: return c
    rnd=np.random.default_rng(level).random(c.shape[:3])
    prob=0.55 if level==2 else 0.9
    grow=shell&nb(lv)&~lv&~ey&(rnd<prob)
    hot=np.array([255,175,50] if level==2 else [255,215,90],np.float32)
    c[grow]=hot
    lv2=lv|grow
    c[lv]=np.clip(c[lv]*1.0+np.array([20,25,0] if level==2 else [0,45,40]),0,255)
    st=shell&~lv2&~ey
    c[st,0]=np.clip(c[st,0]*(1.12 if level==2 else 1.35),0,255)
    c[st,1]=c[st,1]*(0.95 if level==2 else 0.85); c[st,2]=c[st,2]*(0.95 if level==2 else 0.85)
    return c
cols=[phase(col0,1),phase(col0,2),phase(col0,3)]
# ---------- junta voxels em caixas (guloso) por parte ----------
used=np.zeros(solid.shape,bool); boxes=[]   # (bone, i0,j0,k0,a,b,c)
for bi in range(len(names)):
    m=(bid==bi)
    for i in range(NX):
        for j in range(NY):
            for k in range(NZ):
                if not m[i,j,k] or used[i,j,k]: continue
                a=1
                while i+a<NX and m[i+a,j,k] and not used[i+a,j,k]: a+=1
                b=1
                while j+b<NY and m[i:i+a,j+b,k].all() and not used[i:i+a,j+b,k].any(): b+=1
                c=1
                while k+c<NZ and m[i:i+a,j:j+b,k+c].all() and not used[i:i+a,j:j+b,k+c].any(): c+=1
                used[i:i+a,j:j+b,k:k+c]=True; boxes.append((bi,i,j,k,a,b,c))
print('caixas',len(boxes))
# ---------- faces expostas e retângulos de textura ----------
outp=np.pad(~solid,1,constant_values=True)      # índice real v -> outp[v+1]
FACES=["north","east","south","west","up","down"]
def grids(bx,f):
    bi,i0,j0,k0,a,b,c=bx
    if f in("north","south"): w,h=a,b
    elif f in("east","west"): w,h=c,b
    else: w,h=a,c
    cc,rr=np.meshgrid(np.arange(w),np.arange(h))        # (h,w)
    if f=="north":  v=(i0+a-1-cc, j0+b-1-rr, np.full_like(cc,k0));       n=(0,0,-1)
    elif f=="south":v=(i0+cc,     j0+b-1-rr, np.full_like(cc,k0+c-1));   n=(0,0,1)
    elif f=="east": v=(np.full_like(cc,i0+a-1), j0+b-1-rr, k0+c-1-cc);   n=(1,0,0)
    elif f=="west": v=(np.full_like(cc,i0),     j0+b-1-rr, k0+cc);       n=(-1,0,0)
    elif f=="up":   v=(i0+a-1-cc, np.full_like(cc,j0+b-1), k0+c-1-rr);   n=(0,1,0)
    else:           v=(i0+a-1-cc, np.full_like(cc,j0),     k0+rr);       n=(0,-1,0)
    return w,h,v,n
faces=[]   # (box, face, w, h, voxel_idx, exposed)
for bidx,bx in enumerate(boxes):
    for f in FACES:
        w,h,v,n=grids(bx,f)
        ex=outp[v[0]+n[0]+1,v[1]+n[1]+1,v[2]+n[2]+1]
        if ex.any(): faces.append((bidx,f,w,h,v,ex))
print('faces visíveis',len(faces),'texels',sum(f[2]*f[3] for f in faces))
TW=TH=512
order=sorted(range(len(faces)),key=lambda t:-faces[t][3])
pos={}; x=y=rowh=0
for t in order:
    w,h=faces[t][2],faces[t][3]
    if x+w>TW: x=0; y+=rowh; rowh=0
    if y+h>TH: raise SystemExit("atlas cheio: aumentar para 1024")
    pos[t]=(x,y); x+=w; rowh=max(rowh,h)
print('atlas usado até y =',y+rowh)
def bake(cg):
    atlas=np.zeros((TH,TW,4),np.uint8); atlas[...,:3]=(36,28,26); atlas[...,3]=255
    for t,(bidx,f,w,h,v,ex) in enumerate(faces):
        c=cg[v[0],v[1],v[2]]                      # (h,w,3)
        if not ex.all():
            mean=c[ex].mean(axis=0) if ex.any() else np.array([36,28,26])
            c=np.where(ex[...,None],c,mean)
        x0,y0=pos[t]; atlas[y0:y0+h,x0:x0+w,:3]=np.clip(c,0,255).astype(np.uint8)
    r,g,b=atlas[...,0].astype(int),atlas[...,1].astype(int),atlas[...,2].astype(int)
    lava=(r>170)&(g>70)&(g<225)&(b<110)&(r>g+30); eye=(r>150)&(g<75)&(b<95)
    atlas[...,3]=np.where(lava,200,255); atlas[eye,3]=90
    return atlas
os.makedirs(f"{RP}/textures/entity",exist_ok=True)
for p_,cg in enumerate(cols,1):
    Image.fromarray(bake(cg),"RGBA").save(f"{RP}/textures/entity/diabo_nether_{p_}.png")
# ---------- geometria ----------
piv={"body":[0,22,3],"head":[0,40,0],"rightArm":[-14,38,3],"leftArm":[14,38,3],"rightLeg":[-5,22,3],"leftLeg":[5,22,3],
     "tail1":[0,14,11],"tail2":[0,14,22],"tail3":[0,14,35]}
par={"head":"body","tail1":"body","tail2":"tail1","tail3":"tail2"}
bone_cubes={n:[] for n in names}
for bidx,bx in enumerate(boxes):
    bi,i0,j0,k0,a,b,c=bx
    uv={}
    bone_cubes[names[bi]].append({"origin":[X0+i0,Y0+j0,Z0+k0],"size":[a,b,c],"uv":uv})
fb={}
for t,(bidx,f,w,h,v,ex) in enumerate(faces): fb.setdefault(bidx,{})[f]={"uv":list(pos[t]),"uv_size":[w,h]}
# reatribui uv na ordem original das caixas
idx_in_bone={n:0 for n in names}
for bidx,bx in enumerate(boxes):
    n=names[bx[0]]; cube=bone_cubes[n][idx_in_bone[n]]; idx_in_bone[n]+=1; cube["uv"]=fb.get(bidx,{})
B=[]
for n in names:
    bd={"name":n,"pivot":piv[n]}
    if n in par: bd["parent"]=par[n]
    bd["cubes"]=bone_cubes[n]; B.append(bd)
geo={"format_version":"1.12.0","minecraft:geometry":[{"description":{"identifier":"geometry.devil.diabo_nether",
  "texture_width":TW,"texture_height":TH,"visible_bounds_width":8,"visible_bounds_height":8,"visible_bounds_offset":[0,2.5,1.5]},"bones":B}]}
path=f"{RP}/models/entity/devil_diabo.geo.json"
json.dump(geo,open(path,"w"),separators=(",",":"))
print("cubos",sum(len(v) for v in bone_cubes.values()),"tamanho geo KB",os.path.getsize(path)//1024)
