import sys,struct,json,io,time
sys.path.insert(0,sys.argv[1])
import numpy as np
import glb_load as g  # ferramentas/glb_load.py
GLB=sys.argv[2]; OUT=sys.argv[3]
t0=time.time()
pos,uv,img,j=g.load(GLB)
pos=np.array(pos,np.float32); uv=np.array(uv,np.float32)
# índices
b=open(GLB,'rb').read(); cl,_=struct.unpack('<I4s',b[12:20]); bin0=20+cl+8
acc=j['accessors'][j['meshes'][0]['primitives'][0]['indices']]; bv=j['bufferViews'][acc['bufferView']]
idx=np.frombuffer(b,dtype=np.uint32,count=acc['count'],offset=bin0+bv.get('byteOffset',0)+acc.get('byteOffset',0)).reshape(-1,3)
tex=np.array(img); TH,TW=tex.shape[:2]
# ---- transformação: glTF -> modelo Bedrock (x, y, -z), pés em y=0 e z=0
ALT=float(sys.argv[4]) if len(sys.argv)>4 else 57.0
S=ALT/(pos[:,1].max()-pos[:,1].min()); ymin=pos[:,1].min()
foot=pos[pos[:,1]<ymin+0.05]; zf=foot[:,2].mean(); xf=0.0
M=np.stack([(pos[:,0]-xf)*S,(pos[:,1]-ymin)*S,-(pos[:,2]-zf)*S],1)
print('escala',round(S,2),'modelo min',M.min(0).round(1),'max',M.max(0).round(1))
X0,Y0,Z0=np.floor(M.min(0)).astype(int)-1
NX,NY,NZ=(np.ceil(M.max(0)).astype(int)-np.array([X0,Y0,Z0])+2)
print('grade',NX,NY,NZ)
# ---- amostragem de pontos nas faces dos triângulos
v0,v1,v2=M[idx[:,0]],M[idx[:,1]],M[idx[:,2]]
area=0.5*np.linalg.norm(np.cross(v1-v0,v2-v0),axis=1)
h=0.5   # espaçamento entre amostras em unidades do modelo (meio voxel)
e0=np.linalg.norm(v1-v0,axis=1); e1=np.linalg.norm(v2-v1,axis=1); e2=np.linalg.norm(v0-v2,axis=1)
mx=np.maximum(np.maximum(e0,e1),e2)
print('aresta máx média',mx.mean().round(3),'máx',mx.max().round(1),'área média',area.mean().round(4))
k=np.clip(np.ceil(area/(h*h)).astype(np.int64)+np.ceil(mx/(h*0.5)).astype(np.int64),1,6000)
print('triângulos',len(idx),'amostras',k.sum())
N=NX*NY*NZ; csum=np.zeros((N,3),np.float64); cnt=np.zeros(N,np.float64)
rng=np.random.default_rng(3)
ntri=len(idx); step=60000
for s in range(0,ntri,step):
    kk=k[s:s+step]; ti=np.repeat(np.arange(s,min(s+step,ntri)),kk)
    r1=rng.random(len(ti)).astype(np.float32); r2=rng.random(len(ti)).astype(np.float32)
    u=np.sqrt(r1); w0=1-u; w1=u*(1-r2); w2=u*r2
    P=M[idx[ti,0]]*w0[:,None]+M[idx[ti,1]]*w1[:,None]+M[idx[ti,2]]*w2[:,None]
    UV=uv[idx[ti,0]]*w0[:,None]+uv[idx[ti,1]]*w1[:,None]+uv[idx[ti,2]]*w2[:,None]
    cx=np.clip((UV[:,0]%1.0*TW).astype(int),0,TW-1); cy=np.clip((UV[:,1]%1.0*TH).astype(int),0,TH-1)
    C=tex[cy,cx].astype(np.float64)
    vi=np.floor(P[:,0]).astype(int)-X0; vj=np.floor(P[:,1]).astype(int)-Y0; vk=np.floor(P[:,2]).astype(int)-Z0
    lin=(vi*NY+vj)*NZ+vk
    cnt+=np.bincount(lin,minlength=N)
    for c in range(3): csum[:,c]+=np.bincount(lin,weights=C[:,c],minlength=N)
print('amostragem ok',round(time.time()-t0,1),'s')
shell=(cnt>0).reshape(NX,NY,NZ)
col=(csum/np.maximum(cnt,1)[:,None]).reshape(NX,NY,NZ,3).astype(np.float32)
# ---- preenche o interior: "fora" = vazio alcançável a partir da borda
empty=~shell; outside=np.zeros_like(shell)
outside[0,:,:]=outside[-1,:,:]=outside[:,0,:]=outside[:,-1,:]=outside[:,:,0]=outside[:,:,-1]=True
outside&=empty
for it in range(400):
    n=outside.copy()
    n[1:]|=outside[:-1]; n[:-1]|=outside[1:]; n[:,1:]|=outside[:,:-1]; n[:,:-1]|=outside[:,1:]; n[:,:,1:]|=outside[:,:,:-1]; n[:,:,:-1]|=outside[:,:,1:]
    n&=empty
    if (n==outside).all(): break
    outside=n
solid=~outside
print('voxels casca',int(shell.sum()),'sólidos',int(solid.sum()),'iterações',it)
np.savez_compressed(OUT,shell=shell,solid=solid,col=col,origin=np.array([X0,Y0,Z0]),S=S)
