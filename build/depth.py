"""The depth maps of the walk, made from the raw ones: python3 build/depth.py (needs numpy and Pillow; about a minute)
  build/depth/*.webp   as the network gave them (red: near is bright, green: leaves)
  assets/depth/*.webp  what the page uses, with blue: what fills the strip that opens beside a frame or a post
The raw maps are noisy from top to bottom, so posts, boards and door handles trembled when the eye moved aside. In every column the jumps between near and far stay;
between two jumps the depth becomes a straight or gently bent run. Then the rooms behind the doors get the depth that was measured in the pictures.
A changed picture needs new places in the tables below. How to see it: move the pointer from edge to edge in every room and look at the boards beside the frames."""
import os,glob,numpy as np
from PIL import Image
from concurrent.futures import ProcessPoolExecutor
HERE=os.path.dirname(os.path.abspath(__file__)); A,O=HERE+"/depth",HERE+"/../assets/depth"
# All places in shares of the picture, measured in the pictures themselves.
# ROOM: a room behind a door that is seen straight on. Left and right border of the glass, then depth at every corner of the room from top to bottom: ceiling, wall, seat, floor. In between it runs straight, so every board stays straight. The third room lies half as deep as it is, else the strip beside its frame shows.
ROOM={"door1-tall":(.3135,.6860,[(.2195,115),(.2715,6),(.6544,8),(.675,39),(.6873,39),(.6874,6),(.7658,12),(.891,143)]),
 "door1-wide":(.4205,.5807,[(.1625,85),(.2208,8),(.6612,9),(.6844,21),(.6987,22),(.6988,17),(.7936,20),(.9365,111)]),
 "door3-tall":(.3400,.6550,[(0.2328,53),(0.295,30),(0.6174,31),(0.6325,34),(0.717,34),(0.8368,61)]),
 "door3-wide":(.4250,.5738,[(0.1645,66),(0.25,39),(0.6472,41),(0.6636,48),(0.771,49),(0.9195,81)])}
# SAME: here everything has the depth of the column x at its edge (the seal of the garden door, the leaves around its handle, the second door at the edge of the picture).
SAME={"look-tall":[(.288,.2073,.323,.854,.287),(.598,.2073,.6380,.85,.595)],"look-wide":[(.401,.1385,.424,.93,.399),(.545,.1385,.5650,.925,.542)],"door1-wide":[(.978,0,1,.97,.972)]}
# FLAT: one depth, that of the wall around it (the window of the pool house with all that is behind it).
FLAT={"pool-wide":(.31,.22,.69,.73),"pool-tall":(.167,.283,.835,.628)}
# GRIP: door handles have the depth of the door, taken at column x.
GRIP={"door1-tall":(.6565,.4645,.6875,.618,.693),"door1-wide":(.569,.4395,.582,.6215,.587),"door3-tall":(.348,.449,.37,.5935,.33),"door3-wide":(.4278,.436,.4395,.606,.418),"look-tall":(.6155,.4485,.64,.5895,.646),"look-wide":(.5543,.434,.567,.609,.571)}
# What fills the strip that opens beside a door frame or a post (blue): 0 nothing special, the edge itself is drawn out; RUN the first clean colour behind the edge runs on; LEAF leaves are mirrored; in between boards run on towards the point where they meet, and the number is the height of the corner where they end.
RUN,LEAF=.04,1
RULE={"door1-tall":[(.31,.2195,.69,.891,RUN),(.31,.2195,.69,.2715,.2700),(.31,.6544,.69,.675,.6560),(.31,.7658,.69,.891,.7680)],"door1-wide":[(.41,.1625,.59,.9365,RUN),(.41,.1625,.59,.2208,.2190),(.41,.6612,.59,.6844,.6630),(.41,.7936,.59,.9365,.7960)],
 "door3-tall":[(.33,.2328,.66,.8368,RUN),(.33,.640,.40,.8368,.6430)],"door3-wide":[(.415,.1645,.58,.9195,RUN),(.415,.670,.455,.9195,.6730)],
 "water-tall":[(.048,0,.948,.70,LEAF)],"water-wide":[(.099,0,.902,.79,LEAF)],"vestibule-wide":[(0,0,.425,.62,LEAF)],"look-tall":[(.28,.2,.65,.52,LEAF),(.28,.52,.65,.854,RUN)],"look-wide":[(.40,.13,.57,.52,LEAF),(.40,.52,.57,.925,RUN)],
 "pool-tall":[(0,0,1,.68,LEAF),(.167,.283,.835,.628,0)],"pool-wide":[(0,0,1,.79,LEAF),(.31,.22,.69,.73,0)]}
# RIM: the door frame right beside the glass is flat, on both sides, from this height to that one.
RIM={"look-tall":(.3115,.6380,.2,.86),"look-wide":(.424,.5650,.13,.93),"door1-tall":(.3135,.6860,.21,.9),"door1-wide":(.4205,.5807,.15,.945),"door3-tall":(.34,.655,.225,.845),"door3-wide":(.425,.5738,.155,.93)}
def at(z,x0,y0,x1,y1): H,W=z.shape; return slice(round(y0*H),round(y1*H)),slice(round(x0*W),round(x1*W))
def rooms(n,z):
    H,W=z.shape; old=z.copy(); mid=(np.arange(H)+.5)/H
    if n in ROOM: x0,x1,p=ROOM[n]; b=at(z,x0,p[0][0],x1,p[-1][0]); z[b]=np.interp(mid,[y for y,v in p],[v for y,v in p])[b[0],None]
    for x0,y0,x1,y1,x in SAME.get(n,[]): b=at(z,x0,y0,x1,y1); z[b]=old[b[0],round(x*W)][:,None]
    if n in FLAT: x0,y0,x1,y1=FLAT[n]; b=at(z,x0,y0,x1,y1); r=np.r_[old[b[0],b[1].start-2],old[b[0],b[1].stop+1],old[b[0].start-2,b[1]],old[b[0].stop+1,b[1]]]; z[b]=np.median(r)
    if n in RIM:
        x0,x1,y0,y1=RIM[n]; a,b,c,d=round(x0*W),round(x1*W),round(y0*H),round(y1*H); z[c:d,a-7:a]=old[c:d,a-8:a-7]; z[c:d,b:b+7]=old[c:d,b+8:b+9]
    if n in GRIP: x0,y0,x1,y1,x=GRIP[n]; b=at(z,x0,y0,x1,y1); z[b]=old[b[0],round(x*W)][:,None]
    s=np.zeros_like(z)
    for x0,y0,x1,y1,v in RULE.get(n,[]): s[at(z,x0,y0,x1,y1)]=round(255*v)
    return z,s
def median(z,n):
    p=np.pad(z,((n//2,n//2),(0,0)),mode="edge"); return np.median(np.lib.stride_tricks.sliding_window_view(p,n,axis=0),axis=-1)
def line(z,at,slope,R,ss,sr):
    """In each column a straight line through the neighbours that lie on the same surface: near the line known so far. Behind a jump nothing counts."""
    H,W=z.shape; pz=np.pad(z,((R,R),(0,0)),mode="edge"); inside=np.pad(np.ones((H,W)),((R,R),(0,0))); s0=s1=s2=t0=t1=0
    for sign in (1,-1):
        go=np.ones((H,W))
        for d in range(0 if sign==1 else 1,R+1):
            y=sign*d; k=slice(R+y,R+y+H); v=pz[k]; off=v-at-slope*y; go=go*(np.abs(off)<3.5*sr); w=np.exp(-d*d/(2*ss*ss)-off*off/(2*sr*sr))*go*inside[k]
            s0=s0+w; s1=s1+w*y; s2=s2+w*y*y; t0=t0+w*v; t1=t1+w*y*v
    det=s0*s2-s1*s1; ok=det>1e-3*s0*s0*ss; det=np.where(ok,det,1); return np.where(ok,(t0*s2-t1*s1)/det,t0/np.maximum(s0,1e-9)),np.where(ok,(s0*t1-s1*t0)/det,0)
def one(f):
    n=os.path.basename(f)[:-5]; a=np.asarray(Image.open(f).convert("RGB")).astype(float).copy(); z=a[:,:,0]; H=z.shape[0]; k=H/432
    m=median(z,2*round(7*k)+1); g,s=line(m,m,0*m,round(9*k),5*k,14)
    for R,ss,sr in ((16,8,9),(30,14,7),(44,20,6),(44,22,5)): g,s=line(m,g,s,round(R*k),ss*k,sr)
    g,s=rooms(n,g); a[:,:,0]=g.clip(0,255); a[:,:,1]=np.round(a[:,:,1]/17)*17; a[:,:,2]=s
    out=f"{O}/{n}.webp"; im=Image.fromarray(a.round().astype(np.uint8)); im.save(out,lossless=True,method=6); return n,z.shape,os.path.getsize(f),os.path.getsize(out)
if __name__=="__main__":
    os.makedirs(O,exist_ok=True)
    with ProcessPoolExecutor(6) as ex:
        for n,s,x,y in ex.map(one,[f for f in sorted(glob.glob(A+"/*.webp")) if "stones" not in f]): print(f"{n:15} {s[1]}x{s[0]} {x} -> {y}")
