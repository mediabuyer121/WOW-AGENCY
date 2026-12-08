import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
const {JOUR,SVC,p2}=WOW;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
const backOut=t=>{const c=1.7;return t<=0?0:1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)};
let W=innerWidth,H=innerHeight,mobile=W<821;

// ---------- the WOW mark in 3D, pinned to the two hero stages ----------
const cv=$('#gl');let R=null;
try{R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch(e){cv.remove()}
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,W/H,.1,100);cam.position.z=15;
const hh=Math.tan(THREE.MathUtils.degToRad(15))*15;let hw=hh*W/H;
if(R){R.setPixelRatio(Math.min(devicePixelRatio,1.75));R.setSize(W,H,false);R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),.04).texture}
const L1=new THREE.DirectionalLight(0xfff1e6,2);L1.position.set(4,6,8);scene.add(L1);
const L2=new THREE.DirectionalLight(0x8dcd8e,3.4);L2.position.set(-7,3,-5);scene.add(L2);
const L3=new THREE.DirectionalLight(0xf0c9be,1);L3.position.set(6,-4,3);scene.add(L3);
const Mg=new THREE.MeshPhysicalMaterial({color:0x2e9a55,roughness:.16,clearcoat:1,clearcoatRoughness:.06,sheen:.4,sheenColor:new THREE.Color(0xbff0c2)});
const Mb=new THREE.MeshPhysicalMaterial({color:0x0a0d0b,roughness:.08,metalness:.1,clearcoat:1,clearcoatRoughness:.03});
const Mp=new THREE.MeshPhysicalMaterial({color:0xf2c4b8,roughness:.42,sheen:1,sheenRoughness:.35,sheenColor:new THREE.Color(0xffffff),clearcoat:.3});
const Ms=new THREE.MeshPhysicalMaterial({color:0xf7d6cd,roughness:.3,clearcoat:.6});
const fig=new THREE.Group();scene.add(fig);
const add=(geo,mat,p,r,off)=>{const g=new THREE.Group(),m=new THREE.Mesh(geo,mat);m.position.set(...p);m.rotation.set(...r);g.add(m);g.userData.off=new THREE.Vector3(...off);fig.add(g);return g};
const lensG=new THREE.SphereGeometry(1,96,64);lensG.scale(1.08,.74,.3);const coneG=new THREE.ConeGeometry(.92,1.95,96);coneG.rotateX(Math.PI);
const parts=[add(coneG,Mp,[.14,-1.28,.18],[0,0,.16],[.6,-2.2,.4]),add(lensG,Mb,[-.34,.12,.42],[0,.18,-.32],[-2.2,.2,.8]),add(new THREE.CapsuleGeometry(.085,1.05,12,32),Ms,[-.3,.18,.74],[0,.18,Math.PI/2-.42],[-1.4,-.6,2]),add(new THREE.SphereGeometry(1.02,96,64),Mg,[.42,.95,-.35],[0,0,0],[1.6,1.8,-1])];
addEventListener('resize',()=>{W=innerWidth;H=innerHeight;mobile=W<821;cam.aspect=W/H;cam.updateProjectionMatrix();hw=hh*W/H;if(R)R.setSize(W,H,false);buildWave()});
const mouse={x:0,y:0,sx:0,sy:0};addEventListener('pointermove',e=>{mouse.x=e.clientX/W*2-1;mouse.y=-(e.clientY/H*2-1)});

// ---------- journey wave ----------
const wpath=$('#wpath'),wbase=$('#wbase'),wnodes=$('#wnodes'),wave=$('#wave');let wlen=1,wpts=[],wlabs=[];
function buildWave(){
 const xs=JOUR.map((_,i)=>1130-i*(1060/6)),ys=JOUR.map((_,i)=>i%2?280:110);wpts=xs.map((x,i)=>[x,ys[i]]);
 let d=`M1200 ${ys[0]-40} C 1170 ${ys[0]-10}, 1150 ${ys[0]}, ${xs[0]} ${ys[0]}`;
 for(let i=1;i<7;i++){const dx=(xs[i-1]-xs[i])/2;d+=` C ${xs[i-1]-dx} ${ys[i-1]}, ${xs[i]+dx} ${ys[i]}, ${xs[i]} ${ys[i]}`}
 d+=` C ${xs[6]-40} ${ys[6]}, 20 ${ys[6]-60}, 0 ${ys[6]-90}`;
 wpath.setAttribute('d',d);wbase.setAttribute('d',d);wlen=wpath.getTotalLength();wpath.style.strokeDasharray=wlen;
 wnodes.innerHTML=wpts.map(([x,y])=>`<g><circle cx="${x}" cy="${y}" r="16" fill="#8dcd8e" opacity="0"/><circle cx="${x}" cy="${y}" r="7" fill="#0c2a18" stroke="#8dcd8e" stroke-width="2"/></g>`).join('')+'<circle id="wball" r="12" fill="#8dcd8e"/>';
 $$('.wl').forEach(e=>e.remove());
 wlabs=wpts.map(([x,y],i)=>{const e=document.createElement('div');e.className='wl';e.innerHTML=`<small>${p2(i+1)}</small><b>${JOUR[i]}</b>`;e.style.left=(x/12)+'%';e.style.top=(y<200?`calc(${y/3.8}% - 84px)`:`calc(${y/3.8}% + 22px)`);wave.appendChild(e);return e});
}
buildWave();document.fonts&&document.fonts.ready.then(buildWave);

const rows=$$('.sr'),svgs=$$('#win svg'),wnum=$('#wnum'),wcap=$('#wcap'),wk=$('#wk'),wbar=$('#wbar'),st1=$('#st1'),st2=$('#st2'),jr=$('#journey .room');
let act=0,hoverLock=0;
function setAct(i){if(i===act)return;act=i;rows.forEach((r,k)=>r.classList.toggle('on',k===i));svgs.forEach((s,k)=>s.classList.toggle('on',k===i));wnum.textContent=p2(i+1);wcap.textContent=SVC[i].k;wk.textContent=p2(i+1)+' / 08';wbar.style.transform=`scaleX(${(i+1)/8})`}
rows.forEach((r,k)=>{r.querySelector('.t').addEventListener('click',()=>{setAct(k);hoverLock=performance.now()+1500})});
let time=0,intro=-1,pres=0;const st={x:0,y:0,s:1,ex:0};
WOW.ready.push(()=>{st1.classList.add('in');intro=time;$$('#about .g>div,#about .caps,#svc .hd,#bento,#bento .tile,#think,.tr,#trust,#journey .stk,#know,.ac,#st2 .txt').forEach(e=>WOW.io.observe(e))});
WOW.ticks.push((dt,y,now)=>{
 time+=dt;
 // services: the row nearest the reading line is active
 if(now>hoverLock){let best=0,bd=1e9;const line=H*.42;rows.forEach((r,k)=>{const b=r.getBoundingClientRect();const d=Math.abs(b.top+30-line);if(d<bd){bd=d;best=k}});setAct(best)}
 // wave draws while the journey room is pinned
 if(!mobile){const r=jr.getBoundingClientRect();const p=clamp(-r.top/(r.height-H)*1.08);wpath.style.strokeDashoffset=(wlen*(1-p)).toFixed(1);const pt=wpath.getPointAtLength(wlen*p);const b=$('#wball');if(b){b.setAttribute('cx',pt.x);b.setAttribute('cy',pt.y)}
  wpts.forEach(([x],i)=>{const on=pt.x<=x+2;wlabs[i].classList.toggle('on',on);wlabs[i].classList.toggle('now',on&&(i===6||pt.x>wpts[i+1][0]+2));wnodes.children[i].firstChild.setAttribute('opacity',on?.25:0)})}
 // 3D mark follows whichever stage is on screen
 const k=1-Math.exp(-dt*5),k2=1-Math.exp(-dt*7);
 mouse.sx=lerp(mouse.sx,mouse.x,k2);mouse.sy=lerp(mouse.sy,mouse.y,k2);
 const a1=st1.getBoundingClientRect(),a2=st2.getBoundingClientRect();
 const vis=r=>clamp((Math.min(r.bottom,H)-Math.max(r.top,0))/Math.min(r.height,H));
 const v1=vis(a1),v2=vis(a2);const r=v2>v1?a2:a1,vv=Math.max(v1,v2);
 const ax=mobile?.5:.25,ay=mobile?.3:.5;
 const tx=((r.left+r.width*ax)/W*2-1)*hw,ty=-((r.top+r.height*ay)/H*2-1)*hh,ts=mobile?.62:Math.min(1.15,r.height/H*1.2);
 const tex=r===a1?ss(.05,.9,-a1.top/a1.height)*1.3:0;
 let tp=vv>.08?1:0;if(intro<0)tp=0;else tp*=ss(0,1.2,time-intro);
 if(pres<.02){st.x=tx;st.y=ty}
 st.x=lerp(st.x,tx,.9);st.y=lerp(st.y,ty,.9);st.s=lerp(st.s,ts,k);st.ex=lerp(st.ex,tex,k);pres=lerp(pres,tp,k2);
 fig.visible=pres>.01;
 if(fig.visible){
  fig.position.set(st.x,st.y+Math.sin(time*1.1)*.06,0);fig.scale.setScalar(st.s);
  fig.rotation.set(-mouse.sy*.2,mouse.sx*.4+Math.sin(time*.35)*.2,Math.sin(time*.5)*.03);
  parts.forEach((g,i)=>{const pi=clamp(pres*1.6-i*.2);g.scale.setScalar(Math.max(.0001,backOut(pi)));g.position.copy(g.userData.off).multiplyScalar(st.ex);g.position.y+=(1-pi)*1.6;g.rotation.y=st.ex*time*.3*(i%2?1:-1)});
 }
 if(R)R.render(scene,cam);
});
