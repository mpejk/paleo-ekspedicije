// 3D predmet pretvoren u sliku: za sličice dijelova i za slagalicu od krhotina.
import {THREE} from './jezgra.js';
import {Studio} from './studio.js';
/** vraća platno W×H s prozirnom pozadinom; svaki predmet se smjesti u sredinu */
export function slikar(p,W,H){const pv=new Studio(p,{pod:false}),q=2,tg=new THREE.WebGLRenderTarget(W*q,H*q,{colorSpace:THREE.SRGBColorSpace}),buf=new Uint8Array(W*q*H*q*4);pv.scene.background=null;
  return{slikaj(o,{az=0,el=.02,rub=1.06}={}){const oc=new THREE.Color(),oa=p.r.getClearAlpha();p.r.getClearColor(oc);p.r.setClearColor(0,0);pv.postavi(o,{az,el,auto:false,fill:1,drop:false});const c=pv.cam,f=Math.tan(c.fov*Math.PI/360),a=W/H;c.aspect=a;c.clearViewOffset();const sx=pv.size.x*Math.abs(Math.cos(az))+pv.size.z*Math.abs(Math.sin(az));pv.dist=Math.max(pv.size.y/2/f,sx/2/f/a)*rub+Math.max(pv.size.z,pv.size.x*Math.abs(Math.sin(az)))*.5;pv.zoom=1;pv.tick(0);p.r.setRenderTarget(tg);p.r.clear();p.r.render(pv.scene,c);p.r.readRenderTargetPixels(tg,0,0,W*q,H*q,buf);p.r.setRenderTarget(null);p.r.setClearColor(oc,oa);
      const cv=document.createElement('canvas');cv.width=W*q;cv.height=H*q;const g=cv.getContext('2d'),im=g.createImageData(W*q,H*q);for(let j=0;j<H*q;j++)im.data.set(buf.subarray((H*q-1-j)*W*q*4,(H*q-j)*W*q*4),j*W*q*4);for(let i=0;i<im.data.length;i+=4)for(let k=0;k<3;k++)im.data[i+k]=Math.min(255,Math.pow(im.data[i+k]/255,1/1.9)*290);g.putImageData(im,0,0);return cv;},
    kraj(){tg.dispose();}};}
