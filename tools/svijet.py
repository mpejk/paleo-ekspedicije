"""Karta cijelog svijeta (ekvirektangularna, 2:1) za dnevnik, muzejski zid i globus. python svijet.py <mapa s ne_*.json>"""
import re,os,sys
T=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'karte.py')).read()
exec(T[:T.index('def sava(')])
W,H,q=1600,800,2
LO,LA=np.meshgrid((np.arange(W)+.5)/W*360-180,90-(np.arange(H)+.5)/H*180);h=visine(LO,LA,3);h=np.where(np.abs(LA)>85,np.where(LA>0,-3000,2800),h)
m=Image.new('L',(W*q,H*q),0);d=ImageDraw.Draw(m);P=lambda R:[((x+180)/360*W*q,(90-y)/180*H*q) for x,y,*_ in R]
for A,_ in prstenovi('ne_50m_land'):
    d.polygon(P(A[0]),fill=255)
    for r in A[1:]:d.polygon(P(r),fill=0)
k=np.asarray(m.resize((W,H),Image.LANCZOS)).astype(float)/255;h=np.where(k>.5,np.maximum(h,2),np.minimum(h,-8));h=np.where((LA<-62)&(k>.5),4600,h)
s=boja(h*1.0,k,9000.);im=Image.fromarray(np.clip(s,0,255).astype(np.uint8)).filter(ImageFilter.UnsharpMask(1.2,60,2));im.save(os.path.join(OUT,'svijet.webp'),quality=82,method=6);print(im.size,os.path.getsize(os.path.join(OUT,'svijet.webp'))//1024,'KB')
