// Kora debla: duge pukotine uz deblo i sitna hrapavost, iz šuma koji igra već ima. Za valjke s uv-om; os je smjer u kojem deblo leži.
import {THREE,patch} from './jezgra.js';
export const koraMat=(boja='#6f5638',os='z',R=.47,blizu=0)=>patch(new THREE.MeshStandardMaterial({color:boja,roughness:.95,envMapIntensity:.4}),{key:'kora'+os+R+blizu,
  vertPars:'varying vec2 vKo;',vert:`vKo=vec2(uv.x*${Math.max(1,Math.round(R*5))}.,position.${os}*length(modelMatrix[${{x:0,y:1,z:2}[os]}].xyz)*.10);`,
  fragPars:'varying vec2 vKo;float hKo(vec2 q){vec2 s=q+.018*(texture2D(uNoise,q*vec2(1.,3.)).ra-.5);vec4 a=texture2D(uNoise,s),b=texture2D(uNoise,s*vec2(2.,5.)+.37);return smoothstep(0.,.5,a.b)*.40+b.g*.25+b.r*.20+a.a*.25;}',
  /* deblo tik uz kameru postane prozirno, da ne zakloni igrača */
  color:blizu?`if(smoothstep(${(blizu*.55).toFixed(2)},${blizu.toFixed(2)},length(vWPos-cameraPosition))<.06+.9*fract(52.9829*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.00584)))))discard;`:'',
  normal:`{float h=hKo(vKo);normal=bumpD(normal,-vViewPosition,h,hKo(vKo+dFdx(vKo)),hKo(vKo+dFdy(vKo)),.06);diffuseColor.rgb*=.50+.72*h;}`});
