import * as THREE from 'three';
import { Toon, LOOKS } from './core/cel.js';
import { ctx, clamp, lerp } from './core/lib.js';
import { camera } from './core/engine.js';
import * as WD from './core/world.js';

const V = (x,y,z)=>new THREE.Vector3(x,y,z);
const ease = x => { x=clamp(x); return x*x*(3-2*x); };
function box(s,w,h,d,col,x,y,z,metal=0) {
  const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color:col,roughness:.8,metalness:metal}));
  o.position.set(x,y,z); o.castShadow=o.receiveShadow=true; s.add(o); return o;
}
function floor(s,col,size=18) {
  const o=new THREE.Mesh(new THREE.PlaneGeometry(size,size),new THREE.MeshStandardMaterial({color:col,roughness:.9}));
  o.rotation.x=-Math.PI/2; o.position.y=-.04; o.receiveShadow=true; s.add(o);
}
function room(E,bg='#E8DDCA',wall='#E9DFC9',floorCol='#A77953',light='#FFE3B5') {
  const s=new THREE.Scene(); s.background=new THREE.Color(bg);
  WD.sunlight(s,E,{col:light,i:2.8,pos:[-4,8,5],target:[0,1,-1],box:18,sky:'#F4E9D7',ground:'#77624C',hemi:1.1,env:.22});
  floor(s,floorCol); box(s,18,8,.3,wall,0,4,-4.6); return s;
}
function person(s,key,h=1.65) { const p=new Toon(LOOKS[key],{height:h,res:1}); s.add(p.group); return p; }
function pose(p,mood,o={}) { p.set({mood,...o}); }
function cam(E,s,chars,from,to,blit,from2=null,to2=null,k=0) {
  const c=camera(37); c.position.set(...from);
  if(from2)c.position.lerp(V(...from2),ease(k));
  const target=V(...to);if(to2)target.lerp(V(...to2),ease(k));c.lookAt(target);
  chars.filter(Boolean).forEach(p=>{if(p.group.visible)p.face(c)});
  E.render(s,c,{bloom:.12,aperture:0,focus:7,vignette:.12,grain:.004,sat:1.04,warm:.02}); blit();
}
function photo(s) {
  const c=document.createElement('canvas'); c.width=400;c.height=300;const g=c.getContext('2d');
  g.fillStyle='#705037';g.fillRect(0,0,400,300);g.fillStyle='#EEE4D2';g.fillRect(12,12,376,276);
  g.fillStyle='#A9CED8';g.fillRect(27,27,346,246);g.fillStyle='#7DB987';g.fillRect(27,194,346,79);
  for(const [x,shirt,hair] of [[130,'#F2C24E','#6B4A36'],[270,'#314E7E','#39291F']]){
    g.fillStyle=shirt;g.fillRect(x-23,147,46,94);g.fillStyle='#FFF';g.strokeStyle='#17141C';g.lineWidth=8;
    g.beginPath();g.arc(x,105,42,0,7);g.fill();g.stroke();g.fillStyle=hair;
    g.beginPath();g.arc(x,99,43,Math.PI,0);g.lineTo(x+39,83);g.lineTo(x+12,66);g.lineTo(x-15,78);g.lineTo(x-40,65);g.closePath();g.fill();
    g.fillStyle='#17141C';g.beginPath();g.ellipse(x-13,108,4,6,0,0,7);g.ellipse(x+13,108,4,6,0,0,7);g.fill();
    g.strokeStyle='#17141C';g.lineWidth=4;g.beginPath();g.moveTo(x-12,127);g.quadraticCurveTo(x,138,x+12,127);g.stroke();
  }
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;
  const f=new THREE.Mesh(new THREE.BoxGeometry(1.65,1.24,.1),new THREE.MeshStandardMaterial({map:t,roughness:.7}));
  f.position.set(.8,2.05,1.5);f.rotation.y=-.2;f.castShadow=true;s.add(f);return f;
}
export function buildShots(E) {
  const bed=room(E),living=room(E,'#E8DCC9','#E9DFC9','#967153');
  const street=new THREE.Scene();street.background=new THREE.Color('#92C9EB');
  WD.sunlight(street,E,{col:'#FFE3AD',i:3,pos:[-5,10,6],target:[0,1,-4],box:24,sky:'#C6E6F6',ground:'#7D705D',hemi:1.2,env:.22});
  floor(street,'#C6C0B5',70);
  const bath=room(E,'#263443','#677784','#697885','#C2DDF2');
  // Bedroom: timber bed, pillows, duvet, window, nightstand and lamp.
  box(bed,5.3,.42,3.9,'#805331',.2,.43,-.55);box(bed,5.1,.3,3.7,'#F3EEE4',.2,.79,-.55);box(bed,5.08,.12,2.2,'#82C6AF',.2,1.0,.1);
  for(const x of [-1.25,1.45])box(bed,1.5,.24,.9,'#FFFDF7',x,1.05,-1.5);
  box(bed,3.6,3.1,.16,'#805638',-3.8,4,-4.38);box(bed,3.25,2.76,.1,'#A9D9E8',-3.8,4,-4.25);
  box(bed,.12,2.76,.11,'#F8EDDA',-3.8,4,-4.16);box(bed,3.25,.12,.11,'#F8EDDA',-3.8,4,-4.16);
  box(bed,1,1.5,.9,'#936642',4,.72,-2.5);box(bed,.2,.15,.22,'#E9C378',4,1.55,-2.5);
  // Living room sofa and coffee table.
  box(living,6,1.55,.7,'#527C72',0,1.1,-2);box(living,6,.7,1,'#69988A',0,.72,-1.6);
  box(living,.65,1.55,1,'#527C72',-2.9,1.12,-1.5);box(living,.65,1.55,1,'#527C72',2.9,1.12,-1.5);
  box(living,1,.95,.2,'#E8B66D',-1.8,1.2,-1.06);box(living,1,.95,.2,'#D98C67',1.8,1.2,-1.06);
  box(living,3.7,.25,1.4,'#765239',0,.45,1.3);
  // Street: dimensional road, houses, roofs, windows, and trees.
  box(street,42,.08,16,'#72777A',0,-.12,-10);
  for(let x=-18;x<=18;x+=2.5)box(street,2.35,.025,4.2,'#D8D2C5',x,.02,.15);
  const house=(x,z,w,col,roof)=>{
    box(street,w,4.5,3.5,col,x,2.25,z);
    const r=new THREE.Mesh(new THREE.ConeGeometry(w*.72,1.8,4),new THREE.MeshStandardMaterial({color:roof,roughness:.85}));
    r.position.set(x,5.35,z);r.rotation.y=Math.PI/4;r.castShadow=true;street.add(r);
    for(const dx of [-w*.23,w*.23])box(street,1.05,1.3,.1,'#9DCCDB',x+dx,2.7,z+1.82);
    box(street,.78,1.65,.12,'#76503B',x,.82,z+1.83);
  };
  house(-7,-7,6,'#E8D8BF','#A8644C');house(8,-9,7,'#CFDDD0','#5C7185');house(0,-22,10,'#E4D4C1','#8B5A47');
  for(const [x,z] of [[-12,-1],[12,-3],[-5,-14],[15,-16]]){const tr=WD.tree(1.15,'#4A964E');tr.position.set(x,0,z);street.add(tr);}
  // Bathroom tiles, large mirror, vanity, sink and chrome faucet.
  for(let y=0;y<4;y++)for(let x=-5;x<=5;x++)box(bath,1.42,.98,.035,'#8495A0',x*1.47+(y%2)*.3,.5+y*1.02,-4.18);
  box(bath,4.8,4.8,.2,'#353B42',0,4,-3.94);box(bath,4.43,4.43,.07,'#9AB9C8',0,4,-3.79,.35);
  box(bath,.14,3.2,.02,'#D7E9F0',-1.42,4.05,-3.73);
  box(bath,4.3,1.2,1,'#F1F0EB',0,.65,-.7);box(bath,4.5,.18,1.15,'#FFF',0,1.34,-.7);
  const basin=new THREE.Mesh(new THREE.CylinderGeometry(.75,.52,.16,32),new THREE.MeshStandardMaterial({color:'#E6E8E7',roughness:.22}));basin.position.set(0,1.27,-.55);bath.add(basin);
  const metal=new THREE.MeshStandardMaterial({color:'#B9C2C7',roughness:.18,metalness:.82});
  const tap=new THREE.Mesh(new THREE.TorusGeometry(.28,.05,10,24,Math.PI),metal);tap.position.set(0,1.61,-1.15);tap.rotation.x=Math.PI/2;bath.add(tap);

  const A=person(bed,'alex',1.52), M=person(living,'mother',1.62),F=person(living,'father',1.76),AL=person(living,'alex',1.52);
  M.at(-.95,.55,-1.1);F.at(.95,.55,-1.1);AL.at(0,0,2);
  const AS=person(street,'alex',1.52),B=person(street,'friend',1.6),P=photo(street);B.group.visible=false;P.visible=false;
  const AB=person(bath,'alex',1.52),R=person(bath,'alex',1.52),mom=person(bath,'mother'),dad=person(bath,'father');mom.group.visible=dad.group.visible=false;
  AB.at(-1.35,0,.4);R.at(0,.75,-3.55);R.group.visible=false;
  const all=(...ps)=>ps;
  const shots=[];
  const put=(at,id,note,draw)=>shots.push({at,id,note,draw});
  const fr=(s,ps,a,b,blit)=>cam(E,s,ps,a,b,blit);
  put(0,'01','Wide morning bedroom; camera pushes toward sleeping Alex, who wakes at 2.6 seconds.',(l,d,t,b)=>{
    A.at(0,.48,-.55);pose(A,l>2.58?'shock':'sleep',{legs:'sit',blink:l<2.65?1:0,armL:[14,15],armR:[14,15]});
    fr(bed,all(A),[0,3.8,7.3],[0,1.65,-.55],b);
  });
  put(3,'02','Alex stretches, jumps out of bed and hurries toward the bedroom door.',(l,d,t,b)=>{
    const walk=ease((l-1.1)/1.6),jump=l>.65&&l<1.15;A.at(lerp(.1,3.2,walk),.02,lerp(-.5,.45,walk));
    pose(A,'happy',{legs:jump?'jump':walk>.08?'run':'stand',phase:t*11,armL:[jump?140:125,10],armR:[jump?142:128,10],bob:Math.sin(t*8)*2});
    fr(bed,all(A),[4,3.2,8],[2,1.4,-.3],b);
  });
  put(6,'03','Living room: excited Alex approaches parents on the sofa; mother looks confused.',(l,d,t,b)=>{
    AL.at(lerp(-.5,0,ease(l/1.5)),2);pose(AL,'excited',{legs:l<1.3?'run':'stand',phase:t*10,armL:[145,10],armR:[145,10]});
    pose(M,'confused',{legs:'sit',armL:[8,0],armR:[8,0],headTilt:-5});pose(F,'confused',{legs:'sit',armL:[8,0],armR:[8,0],headTilt:4});
    fr(living,all(AL,M,F),[0,3,8],[0,1.7,-.2],b);
  });
  put(8,'04','Mother points to the door; father also looks confused; Alex drops his arms in shock.',(l,d,t,b)=>{
    AL.at(0,2);pose(AL,l<.65?'excited':'disbelief',{armL:[l<.65?140:4,0],armR:[l<.65?140:4,0]});
    pose(M,'confused',{legs:'sit',armR:[145,-20],armL:[5,0],headTilt:-7});pose(F,l<1?'confused':'shock',{legs:'sit',armL:[7,0],armR:[7,0]});
    fr(living,all(AL,M,F),[0,2.5,6.8],[0,1.55,0],b);
  });
  put(9.5,'05','Alex backs away devastated and rushes through the front door; camera follows outside.',(l,d,t,b)=>{
    if(l<.48){AL.at(-1.6*ease(l/.48),2);pose(AL,'sad',{armL:[3,0],armR:[5,0],lean:-9,headTilt:-10});fr(living,all(AL,M,F),[0,2.5,6.7],[0,1.5,0],b);}
    else {const k=clamp((l-.08)/.42);AS.at(lerp(4,.1,ease(k)),0,1);pose(AS,'sad',{legs:'run',phase:t*11,lean:lerp(-8,0,ease(k)),armL:[135,8],armR:[135,8]});cam(E,street,all(AS),[5.6,2.4,8.3],[1,1.3,0],b,[.1,2.8,9],[0,1.5,-1],k);}
  });
  put(10,'06','Continue outside: Alex finishes rushing through the door and stops on the sunny street.',(l,d,t,b)=>{
    AS.at(lerp(1,.1,ease(l/.7)),0,1);pose(AS,'sad',{legs:l<.5?'run':'stand',phase:t*11,armL:[10,0],armR:[10,0]});B.group.visible=false;P.visible=false;
    fr(street,all(AS),[.1,2.8,9],[0,1.5,-1],b);
  });
  put(11.5,'07','Alex spots his orange-haired best friend, runs up and waves both arms.',(l,d,t,b)=>{
    B.group.visible=true;P.visible=false;AS.at(lerp(-1,.7,ease(l/1.5)),0,1);B.at(lerp(4,.6,ease(l/1.2)),0,-.5);
    pose(AS,'excited',{legs:l<1.1?'run':'stand',phase:t*12,armL:[145,8],armR:[145,8],lean:7});pose(B,'neutral',{legs:'walk',phase:t*7,armL:[8,0],armR:[8,0]});
    fr(street,all(AS,B),[0,2.8,8],[0,1.45,0],b);
  });
  put(13,'08','The friend walks straight past Alex, not recognizing him.',(l,d,t,b)=>{
    B.group.visible=true;AS.at(.1,0,.85);B.at(lerp(-.7,-4.5,ease(l/2.8)),0,-.5);
    pose(AS,l<.3?'excited':'confused',{armL:[l<.3?125:4,0],armR:[l<.3?125:4,0],headTilt:4});pose(B,'neutral',{legs:'walk',phase:t*7});
    fr(street,all(AS,B),[0,2.4,7],[ -1.4,1.4,-.2],b);
  });
  put(16,'09','Alex reaches for his friend and points at himself; friend steps back, puzzled, and leaves.',(l,d,t,b)=>{
    B.group.visible=true;AS.at(.1,0,.8);B.at(lerp(-1,-3,ease((l-.5)/1.4)),0,-.5);
    pose(AS,l<.6?'confused':'disbelief',{armL:[l<.6?135:4,0],armR:[l<.6?135:4,0],headTilt:3});
    pose(B,'confused',{legs:l>1?'walk':'stand',phase:t*7,armL:[20,0],armR:[20,0],headTilt:-7});
    fr(street,all(AS,B),[0,2.3,6.5],[.1,1.45,-.2],b);
  });
  put(18,'10','Close reveal: family photograph contains his parents, but no Alex.',(l,d,t,b)=>{
    B.group.visible=false;P.visible=true;AS.at(-.3,0,1.1);pose(AS,'disbelief',{armL:[130,-100],armR:[130,-100],look:[0,.3],headTilt:-5});
    fr(street,all(AS),[0,2.2,6],[.5,1.8,3.7],b);
  });
  put(20,'11','Match continuation: Alex lowers the photo and rushes into the cool-lit bathroom.',(l,d,t,b)=>{
    const k=ease((l-.4)/1.1);AB.at(lerp(1,-1.3,k),0,.4);R.group.visible=false;
    pose(AB,l<.6?'disbelief':'worried',{legs:l>.6?'run':'stand',phase:t*11,armL:[l>.7?115:45,0],armR:[l>.7?120:45,0]});
    fr(bath,all(AB,R),[1.4,2.7,8],[0,1.8,-1.5],b);
  });
  put(22,'12','Alex faces the large mirror and slowly raises his right hand; reflection copies him.',(l,d,t,b)=>{
    R.group.visible=true;AB.at(-1.3,0,.4);R.at(0,.75,-3.55);const a=lerp(5,140,ease(l/.85));
    pose(AB,'worried',{armR:[a,5],armL:[5,0],look:[.4,0]});pose(R,'worried',{armL:[a,5],armR:[5,0],flip:true,look:[-.3,0]});
    fr(bath,all(AB,R),[0,2.4,7.5],[0,2,-1.6],b);
  });
  put(24,'13','Alex lowers his hand. His reflection stays frozen with its hand raised, then smiles.',(l,d,t,b)=>{
    R.group.visible=true;const k=ease((l-.22)/.8);AB.at(-1.3,0,.4);R.at(0,.75,-3.55);
    pose(AB,k>.7?'terrified':'worried',{armR:[lerp(140,5,k),3],armL:[5,0],look:[.45,0]});
    pose(R,l<.9?'worried':'creepy',{armL:[140,5],armR:[5,0],flip:true,headTilt:-3});
    fr(bath,all(AB,R),[0,2.1,6],[0,2,-2.4],b);
  });
  put(26,'14','Camera pushes into mirror; Alex recoils while the reflection remains still and smiling.',(l,d,t,b)=>{
    R.group.visible=true;AB.at(lerp(-1.3,-2.1,ease((l-.2)/.6)),0,.4);R.at(0,.75,-3.55);
    pose(AB,'terrified',{legs:l>.25?'walk':'stand',phase:t*7,armR:[5,0],armL:[5,0],look:[.55,0]});
    pose(R,'creepy',{armL:[140,5],armR:[5,0],flip:true,headTilt:-3});
    fr(bath,all(AB,R),[0,2,5.3],[0,2.15,-2.7],b);
  });
  put(29.5,'15','Final composition holds for half a second: frightened Alex, smiling reflection; cut to black.',(l,d,t,b)=>{
    R.group.visible=true;AB.at(-1.1,0,.4);R.at(.45,.75,-3.55);
    pose(AB,'terrified',{armR:[5,0],armL:[5,0],look:[.5,0]});pose(R,'creepy',{armL:[140,5],armR:[5,0],flip:true});
    fr(bath,all(AB,R),[-.35,2.1,6.3],[-.35,2.1,-2.7],b);
    if(l>.47){ctx.fillStyle='#000';ctx.fillRect(0,0,1080,1920);}
  });
  return {shots,cues:[]};
}
