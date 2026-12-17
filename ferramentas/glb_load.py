import struct,json,io
import numpy as np
from PIL import Image
def load(path):
    b=open(path,'rb').read()
    off=12; chunks=[]
    while off<len(b):
        cl,ct=struct.unpack('<I4s',b[off:off+8]); chunks.append((ct,off+8,cl)); off+=8+cl
    j=json.loads(b[chunks[0][1]:chunks[0][1]+chunks[0][2]]); bin0=chunks[1][1]
    def acc(i,dt,n):
        a=j['accessors'][i]; bv=j['bufferViews'][a['bufferView']]
        o=bin0+bv.get('byteOffset',0)+a.get('byteOffset',0)
        isz=np.dtype(dt).itemsize; st=bv.get('byteStride') or isz*n
        return np.ndarray(shape=(a['count'],n),dtype=dt,buffer=b,offset=o,strides=(st,isz)) if n>1 else np.ndarray(shape=(a['count'],),dtype=dt,buffer=b,offset=o,strides=(st,))
    p=j['meshes'][0]['primitives'][0]
    pos=acc(p['attributes']['POSITION'],np.float32,3).copy()
    uv=acc(p['attributes']['TEXCOORD_0'],np.float32,2).copy()
    bc=j['materials'][0]['pbrMetallicRoughness']['baseColorTexture']['index']
    src=j['textures'][bc]['source']; im=j['images'][src]; bv=j['bufferViews'][im['bufferView']]
    img=Image.open(io.BytesIO(b[bin0+bv.get('byteOffset',0):bin0+bv.get('byteOffset',0)+bv['byteLength']])).convert('RGB')
    return pos,uv,img,j
def vertex_colors(uv,img):
    a=np.array(img); h,w=a.shape[:2]
    x=np.clip((uv[:,0]%1.0*w).astype(int),0,w-1); y=np.clip((uv[:,1]%1.0*h).astype(int),0,h-1)
    return a[y,x].astype(np.float32)
