# Converte voxels (de glb_para_voxels.py) em geometria Bedrock + textura para um mob.
# Uso: python3 voxels_para_mob.py <golem|javali> voxels.npz <Devil_RP> <pasta_previa>
import sys,json,os
import numpy as np
from PIL import Image
KIND,VOX,RP,PREV=sys.argv[1:5]
d=np.load(VOX); shell=d['shell']; solid=d['solid']; col=d['col']; X0,Y0,Z0=[int(v) for v in d['origin']]
NX,NY,NZ=solid.shape
I,J,K=np.meshgrid(np.arange(NX),np.arange(NY),np.arange(NZ),indexing='ij')
X=I+X0+0.5; Y=J+Y0+0.5; Z=K+Z0+0.5
bid=np.zeros(solid.shape,np.int8)
if KIND in ("golem","esqueleto"):
    names=["body","head","rightArm","leftArm","rightLeg","leftLeg"]
    if KIND=="golem":   # Molten Golem, 44 de altura
        head=(Y>=35)&(Z<-4)&(np.abs(X)<9)
        arm=(np.abs(X)>=13)&(Y>=6)&~head
        leg=(Y<15)&~head&~arm
        ident="geometry.devil.golem_vulcanizacao"; tex="golem_vulcanizacao"; geo="devil_golem"
        piv={"body":[0,24,0],"head":[0,35,-8],"rightArm":[-17,38,-1],"leftArm":[17,38,-1],"rightLeg":[-7,14,0],"leftLeg":[7,14,0]}
        vb=[4,3.5,[0,1.5,0]]
    else:               # Lava Golem da Meshy = Esqueleto Vulcanizacao, 32 de altura
        head=(Y>=24)&(Z<-3.6)&(np.abs(X)<6.5)
        arm=(np.abs(X)>=8.5)&(Y>=10)&~head
        leg=(Y<11)&~head&~arm
        ident="geometry.devil.esqueleto_vulcanizacao"; tex="esqueleto_vulcanizacao"; geo="devil_esqueleto"
        piv={"body":[0,17,0],"head":[0,24,-6],"rightArm":[-10,27,-1],"leftArm":[10,27,-1],"rightLeg":[-4,11,0],"leftLeg":[4,11,0]}
        vb=[4,3,[0,1.25,0]]
    bid[head]=1; bid[arm&(X<0)]=2; bid[arm&(X>0)]=3; bid[leg&(X<0)]=4; bid[leg&(X>0)]=5
else:
    names=["body","head","leg0","leg1","leg2","leg3"]
    head=(Z<-11.5)
    leg=(Y<9.5)&~head&((Z<-1.5)|(Z>3))
    bid[head]=1
    bid[leg&(Z<0)&(X<0)]=2; bid[leg&(Z<0)&(X>0)]=3; bid[leg&(Z>0)&(X<0)]=4; bid[leg&(Z>0)&(X>0)]=5
    ident="geometry.devil.hoglin_vulcanizacao"; tex="hoglin_vulcanizacao"; geo="devil_hoglin"
    piv={"body":[0,14,0],"head":[0,14,-12],"leg0":[-5,9.5,-6],"leg1":[5,9.5,-6],"leg2":[-5,9.5,8],"leg3":[5,9.5,8]}
    vb=[4,2.5,[0,1.0,0]]
bid[~solid]=-1
for i,n in enumerate(names): print(n,int((bid==i).sum()))
used=np.zeros(solid.shape,bool); boxes=[]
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
outp=np.pad(~solid,1,constant_values=True)
FACES=["north","east","south","west","up","down"]
def grids(bx,f):
    bi,i0,j0,k0,a,b,c=bx
    if f in("north","south"): w,h=a,b
    elif f in("east","west"): w,h=c,b
    else: w,h=a,c
    cc,rr=np.meshgrid(np.arange(w),np.arange(h))
    if f=="north":  v=(i0+a-1-cc, j0+b-1-rr, np.full_like(cc,k0));       n=(0,0,-1)
    elif f=="south":v=(i0+cc,     j0+b-1-rr, np.full_like(cc,k0+c-1));   n=(0,0,1)
    elif f=="east": v=(np.full_like(cc,i0+a-1), j0+b-1-rr, k0+c-1-cc);   n=(1,0,0)
    elif f=="west": v=(np.full_like(cc,i0),     j0+b-1-rr, k0+cc);       n=(-1,0,0)
    elif f=="up":   v=(i0+a-1-cc, np.full_like(cc,j0+b-1), k0+c-1-rr);   n=(0,1,0)
    else:           v=(i0+a-1-cc, np.full_like(cc,j0),     k0+rr);       n=(0,-1,0)
    return w,h,v,n
faces=[]
for bidx,bx in enumerate(boxes):
    for f in FACES:
        w,h,v,n=grids(bx,f)
        ex=outp[v[0]+n[0]+1,v[1]+n[1]+1,v[2]+n[2]+1]
        if ex.any(): faces.append((bidx,f,w,h,v,ex))
print('faces',len(faces),'texels',sum(f[2]*f[3] for f in faces))
for TW in (256,512,1024):
    order=sorted(range(len(faces)),key=lambda t:-faces[t][3]); pos={}; x=y=rowh=0; ok=True
    for t in order:
        w,h=faces[t][2],faces[t][3]
        if x+w>TW: x=0; y+=rowh; rowh=0
        if y+h>TW: ok=False; break
        pos[t]=(x,y); x+=w; rowh=max(rowh,h)
    if ok: break
print('atlas',TW,'usado até y',y+rowh)
atlas=np.zeros((TW,TW,4),np.uint8); atlas[...,:3]=(36,28,26); atlas[...,3]=255
for t,(bidx,f,w,h,v,ex) in enumerate(faces):
    c=col[v[0],v[1],v[2]]
    if not ex.all():
        mean=c[ex].mean(axis=0) if ex.any() else np.array([36,28,26]); c=np.where(ex[...,None],c,mean)
    x0,y0=pos[t]; atlas[y0:y0+h,x0:x0+w,:3]=np.clip(c,0,255).astype(np.uint8)
r,g,b=[atlas[...,q].astype(int) for q in range(3)]
lava=(r>170)&(g>70)&(g<225)&(b<110)&(r>g+30); eye=(r>150)&(g<75)&(b<95)
atlas[...,3]=np.where(lava,200,255); atlas[eye,3]=90
os.makedirs(f"{RP}/textures/entity",exist_ok=True)
Image.fromarray(atlas,"RGBA").save(f"{RP}/textures/entity/{tex}.png")
bone_cubes={n:[] for n in names}; fb={}
for t,(bidx,f,w,h,v,ex) in enumerate(faces): fb.setdefault(bidx,{})[f]={"uv":list(pos[t]),"uv_size":[w,h]}
for bidx,bx in enumerate(boxes):
    bi,i0,j0,k0,a,b,c=bx
    bone_cubes[names[bi]].append({"origin":[X0+i0,Y0+j0,Z0+k0],"size":[a,b,c],"uv":fb.get(bidx,{})})
B=[{"name":n,"pivot":piv[n],"cubes":bone_cubes[n]} for n in names]
G={"format_version":"1.12.0","minecraft:geometry":[{"description":{"identifier":ident,"texture_width":TW,"texture_height":TW,
  "visible_bounds_width":vb[0],"visible_bounds_height":vb[1],"visible_bounds_offset":vb[2]},"bones":B}]}
path=f"{RP}/models/entity/{geo}.geo.json"; json.dump(G,open(path,"w"),separators=(",",":"))
print("cubos",sum(len(v) for v in bone_cubes.values()),"KB",os.path.getsize(path)//1024)
