(function(){
const EXPO=1.0;
const THREE_URL='https://unpkg.com/three@0.160.0/build/three.module.js';
const st=document.createElement('style');
st.textContent='#visual .vwrap{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(300px,1fr);gap:14px;align-items:start}#visual .vl{position:sticky;top:8px;max-height:calc(100vh - 16px);overflow:auto}#visual .vr{max-height:calc(100vh - 16px);overflow:auto;padding-right:4px}#visual details{border:1px solid #ddd;border-radius:8px;padding:6px 10px;margin:0 0 8px}#visual summary{cursor:pointer;font-weight:600}@media(max-width:900px){#visual .vwrap{grid-template-columns:1fr}#visual .vl{display:contents}#visual .vcv{position:sticky;top:0;z-index:5;background:var(--card,var(--bg,#fff));padding-bottom:4px}#visual .vr{max-height:none;overflow:visible}}';
document.head.appendChild(st);
const gr=(id,l,gap)=>'<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin:6px 0"><div><label>'+l+'</label><select id="'+id+'"><option value="off">Off</option><option value="left">Left wall</option><option value="right">Right wall</option><option value="back">Back wall</option></select></div><div><label>Position (ft)</label><input id="'+id+'_pos" type="number" step="0.5" placeholder="auto" style="width:90px"></div>'+(gap?'<div><label>From wall (ft)</label><input id="'+id+'_gap" type="number" step="0.5" placeholder="0" style="width:90px"></div>':'')+'</div>';
const cg=(id,l,a1,a2)=>'<div style="border-top:1px solid #ddd;margin-top:6px;padding-top:4px"><b>'+l+'</b><div class="r2"><div><label>Curtain</label><select id="'+id+'"><option value="off">None</option><option value="on">Hang curtain</option></select></div><div><label>Length (ft, blank = full wall)</label><input id="'+id+'_len" type="number" step="0.5" placeholder="full"></div></div><div class="r2"><div><label>Placed at</label><select id="'+id+'_al"><option value="c">Centered</option><option value="s">'+a1+'</option><option value="e">'+a2+'</option></select></div><div><label>Shift (ft)</label><input id="'+id+'_sh" type="number" step="0.5" placeholder="0"></div></div><div class="r2"><div><label>Drop from ceiling (ft, blank = full)</label><input id="'+id+'_dr" type="number" step="0.5" placeholder="full"></div></div></div>';
const card=document.createElement('div');card.className='card';card.id='visual';
card.innerHTML='<h2>Room view (3D)</h2><p class="note">Drag the room to rotate, scroll to zoom. Leave boxes blank or choose Off to hide items.</p>'
+'<div class="vwrap"><div class="vl"><div class="vcv"><div style="margin:4px 0 8px"><button type="button" id="v_b1">Golfer view</button> <button type="button" id="v_b2">Corner</button> <button type="button" id="v_b3">Top</button> <button type="button" id="v_b4">Side</button> <button type="button" id="v_b5">Zoom +</button> <button type="button" id="v_b6">Zoom -</button></div>'
+'<canvas id="v_cv" style="width:100%;max-width:720px;display:block;touch-action:none;cursor:grab;border:1px solid #ccc;border-radius:8px"></canvas></div><div id="v_out"></div></div>'
+'<div class="vr">'
+'<details open><summary>Golfer, hitting area and turf</summary><div class="r2"><div><label>Golfer</label><select id="v_hand"><option value="r">Right-handed</option><option value="l">Left-handed</option></select></div></div>'
+'<div class="r2"><div><label>Hitting area width (ft)</label><input id="v_hw" type="number" step="0.5" placeholder="ft"></div><div><label>Hitting area depth (ft)</label><input id="v_hd" type="number" step="0.5" placeholder="ft"></div></div><div class="r2"><div><label>Turf width (ft)</label><input id="v_tw" type="number" step="0.5" placeholder="ft"></div><div><label>Turf depth (ft)</label><input id="v_td" type="number" step="0.5" placeholder="ft"></div></div><label>Turf position</label><select id="v_tp"><option value="front">Front, by the screen</option><option value="center">Centered in room</option><option value="back">Back, by the rear wall</option></select></details>'
+'<details open><summary>Projector</summary><div class="r2"><div><label>Drop from ceiling (in)</label><input id="v_pdrop" type="number" step="1" value="8"></div><div><label>Distance from screen (ft, blank = auto)</label><input id="v_pdist" type="number" step="0.5" placeholder="auto"></div></div></details>'
+'<details open><summary>Launch monitor and enclosure</summary><div class="r2"><div><label>Enclosure frame and side nets</label><select id="v_enc"><option value="on">On</option><option value="off">Off</option></select></div><div><label>Launch monitor</label><select id="v_lm"><option value="off">Off</option><option value="behind">Behind the ball (radar)</option><option value="beside">Beside the ball (camera)</option><option value="over">Overhead (ceiling)</option></select></div></div>'
+'<div class="r2"><div><label>Position vs ball (ft; + behind, - toward screen, blank = auto)</label><input id="v_lmoff" type="number" step="0.5" placeholder="auto"></div><div><label>Overhead drop (in)</label><input id="v_lmdrop" type="number" step="1" value="0"></div></div></details>'
+'<details open><summary>Furniture</summary><p class="note">Walls are from the golfer\'s view facing the screen. Position is the item\'s center, in ft from the screen wall on side walls, or ft from the left wall on the back wall (blank = auto). From wall is the gap between the item and its wall.</p>'
+gr('v_couch','Couch',true)+gr('v_desk','Desk with monitor',true)+gr('v_rack','Bag rack',true)+gr('v_door','Door',false)+'</details>'
+'<details open><summary>Blackout curtains</summary><p class="note">Walls are from the golfer view facing the screen. Shift moves a curtain toward the back wall on side walls, or toward the right on the front and back walls. 118 in is 9.8 ft.</p>'+cg('v_cf','Behind the screen','Left end','Right end')+cg('v_cl','Left wall','Screen end','Back end')+cg('v_cr','Right wall','Screen end','Back end')+cg('v_cb','Back wall','Left end','Right end')+'</details>'
+'</div></div>';
$('sizes').insertAdjacentElement('afterend',card);

let S=null,yaw=0.7,pitch=0.45,zoom=1,err='';
let T=null,ren=null,scene=null,cam=null,grp=null,hemi=null,pl=null,fill=null,B3=false,WW=0,DD=0,WH=0;
const TX={};

function init3(){
ren=new T.WebGLRenderer({canvas:$('v_cv'),antialias:true});
ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;
ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=EXPO;
scene=new T.Scene();scene.background=new T.Color(0xdde3ea);
cam=new T.PerspectiveCamera(40,1.5,0.5,500);
grp=new T.Group();scene.add(grp);
hemi=new T.HemisphereLight(0xffffff,0x8a8070,1.4);scene.add(hemi);
pl=new T.PointLight(0xfff1dc,70,0,2);pl.castShadow=true;pl.shadow.mapSize.set(1024,1024);pl.shadow.bias=-0.003;pl.shadow.camera.near=0.3;pl.shadow.camera.far=80;scene.add(pl);
fill=new T.PointLight(0xcfe0ff,10,0,2);scene.add(fill);
}
import(THREE_URL).then(m=>{T=m;try{init3();}catch(e){T=null;ren=null;err='Your browser could not start 3D graphics.';}draw();}).catch(()=>{err='The 3D engine could not load. Check your internet connection and refresh the page.';draw();});

const P3=(x,y,z)=>new T.Vector3(WW-x,z,y);
const std=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:0.8,metalness:0},o||{}));
function addBox(x0,y0,z0,x1,y1,z1,c,o){
if(!B3)return null;
const m=new T.Mesh(new T.BoxGeometry(Math.max(Math.abs(x1-x0),0.01),Math.max(Math.abs(z1-z0),0.01),Math.max(Math.abs(y1-y0),0.01)),std(c,o));
m.position.copy(P3((x0+x1)/2,(y0+y1)/2,(z0+z1)/2));m.castShadow=true;m.receiveShadow=true;grp.add(m);return m;}
function label(s,x,y,z){
if(!B3)return;
const cv=document.createElement('canvas');cv.width=512;cv.height=64;const g=cv.getContext('2d');
g.font='bold 28px sans-serif';const tw=Math.min(g.measureText(s).width+28,500);
g.fillStyle='rgba(20,22,26,0.72)';g.beginPath();g.roundRect?g.roundRect(256-tw/2,8,tw,48,12):g.rect(256-tw/2,8,tw,48);g.fill();
g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(s,256,33);
const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;
const sp=new T.Sprite(new T.SpriteMaterial({map:tex,depthTest:false,transparent:true,toneMapped:false}));
sp.scale.set(3.2,0.4,1);sp.position.copy(P3(x,y,z));sp.renderOrder=10;grp.add(sp);}
function woodTex(){
if(TX.wood)return TX.wood;
const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');const n=8,ph=512/n;
for(let i=0;i<n;i++){g.fillStyle='hsl(28,'+(35+Math.random()*10)+'%,'+(46+Math.random()*10)+'%)';g.fillRect(0,i*ph,512,ph);
for(let k=0;k<70;k++){g.fillStyle='rgba(60,35,15,'+(Math.random()*0.09)+')';g.fillRect(Math.random()*512,i*ph+Math.random()*ph,40+Math.random()*120,1);}
g.fillStyle='rgba(30,18,8,0.5)';g.fillRect(0,i*ph,512,2);g.fillRect((i*173)%512,i*ph,2,ph);}
const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;TX.wood=t;return t;}
function turfTex(){
if(TX.turf)return TX.turf;
const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');
g.fillStyle='#2f7a38';g.fillRect(0,0,256,256);
for(let i=0;i<7000;i++){const l=28+Math.random()*22;g.strokeStyle='hsl('+(105+Math.random()*25)+',55%,'+l+'%)';g.lineWidth=1;const x=Math.random()*256,y=Math.random()*256;g.beginPath();g.moveTo(x,y);g.lineTo(x+(Math.random()-0.5)*3,y+2+Math.random()*4);g.stroke();}
const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;TX.turf=t;return t;}
function screenTex(){
if(TX.scr)return TX.scr;
const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');
let gd=g.createLinearGradient(0,0,0,512);gd.addColorStop(0,'#6fa9e0');gd.addColorStop(0.55,'#cfe6fa');gd.addColorStop(1,'#e8f3fb');g.fillStyle=gd;g.fillRect(0,0,512,512);
g.fillStyle='#4f8a4a';g.beginPath();g.moveTo(0,300);for(let x=0;x<=512;x+=32)g.lineTo(x,285-Math.sin(x*0.03)*18-Math.random()*8);g.lineTo(512,512);g.lineTo(0,512);g.fill();
g.fillStyle='#2f6a2c';for(let i=0;i<26;i++){const x=Math.random()*512,h=30+Math.random()*34;g.beginPath();g.moveTo(x,300);g.lineTo(x-10,300);g.lineTo(x-5,300-h);g.lineTo(x,300-h-8);g.lineTo(x+5,300-h);g.lineTo(x+10,300);g.fill();}
gd=g.createLinearGradient(0,300,0,512);gd.addColorStop(0,'#5aa84a');gd.addColorStop(1,'#2f7a2c');g.fillStyle=gd;g.beginPath();g.moveTo(190,300);g.lineTo(330,300);g.lineTo(512,512);g.lineTo(0,512);g.fill();
g.fillStyle='rgba(255,255,255,0.08)';for(let i=0;i<8;i++){g.fillRect(0,320+i*i*3.2,512,i*2);}
const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;TX.scr=t;return t;}
function curtain(a,b,z0){
const A=P3(a[0],a[1],0),Bp=P3(b[0],b[1],0);
const dx=Bp.x-A.x,dz=Bp.z-A.z,L=Math.max(Math.hypot(dx,dz),0.1),h=Math.max(WH-z0,0.1);
const geo=new T.PlaneGeometry(L,h,Math.max(8,Math.round(L/0.3)),1);
const ps=geo.attributes.position;for(let i=0;i<ps.count;i++)ps.setZ(i,0.06*Math.sin(ps.getX(i)*12));
geo.computeVertexNormals();
const m=new T.Mesh(geo,std(0x16181c,{roughness:0.95}));
const mx=(A.x+Bp.x)/2,mz=(A.z+Bp.z)/2;
m.position.set(mx,z0+h/2,mz);
let ry=Math.atan2(-dz,dx);
if(Math.sin(ry)*(WW/2-mx)+Math.cos(ry)*(DD/2-mz)<0)ry+=Math.PI;
m.rotation.y=ry;m.castShadow=true;m.receiveShadow=true;grp.add(m);}
function limb(g,a,b,r,c,sc){
const d=new T.Vector3().subVectors(b,a),len=d.length();
const m=new T.Mesh(new T.CapsuleGeometry(r,Math.max(len-2*r,0.001),6,12),std(c,{roughness:0.7}));
m.position.copy(a).add(b).multiplyScalar(0.5);
m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());
if(sc)m.scale.set(1,1,sc);m.castShadow=true;g.add(m);return m;}
function ball(g,p,r,c,sy){
const m=new T.Mesh(new T.SphereGeometry(r,20,14),std(c,{roughness:0.7}));m.position.copy(p);if(sy)m.scale.y=sy;m.castShadow=true;g.add(m);return m;}
function clearGrp(){
while(grp.children.length){const o=grp.children[0];grp.remove(o);
o.traverse(n=>{if(n.geometry)n.geometry.dispose();if(n.material){const ms=Array.isArray(n.material)?n.material:[n.material];ms.forEach(m=>{if(n.isSprite&&m.map)m.map.dispose();m.dispose();});}});}}
function buildGolfer(gxb,gy,hs,gh,swingTop){
const h=gh,V=(x,y,z)=>new T.Vector3(x,y,z);
const G=new T.Group();G.position.copy(P3(gxb,gy,0));G.rotation.y=hs===1?0:Math.PI;
const shirt=0x3f6aa6,pants=0x3d4450,skin=0xe0b48a;
const hip=V(-0.06*h,0.5*h,0),sh=V(hip.x+0.3*h*0.643,hip.y+0.3*h*0.766,0);
const lim=(a,b,r,c,s)=>limb(G,a,b,r,c,s);
[-1,1].forEach(s=>{
const ank=V(0,0.045*h,s*0.1*h),kn=V(0.07*h,0.275*h,s*0.105*h),hp=V(hip.x,hip.y,s*0.05*h);
lim(kn,hp,0.055*h,pants);lim(ank,kn,0.042*h,pants);
const shoe=new T.Mesh(new T.BoxGeometry(0.17*h,0.04*h,0.065*h),std(0xf2f2f2,{roughness:0.5}));shoe.position.set(0.035*h,0.022*h,s*0.105*h);shoe.castShadow=true;G.add(shoe);
const sp=V(sh.x,sh.y,s*0.1*h),hand=V(0.24*h,0.4*h,s*0.012*h),el=V((sp.x+hand.x)/2-0.01*h,(sp.y+hand.y)/2,s*0.075*h);
ball(G,sp,0.045*h,shirt);lim(sp,el,0.032*h,shirt);lim(el,hand,0.026*h,skin);ball(G,hand,0.03*h,skin);});
lim(hip,sh,0.075*h,shirt,1.45);
const nt=V(sh.x+0.04*h,sh.y+0.055*h,0);lim(V(sh.x,sh.y+0.02*h,0),nt,0.03*h,skin);
const hd=V(sh.x+0.07*h,sh.y+0.1*h,0);ball(G,hd,0.065*h,skin,1.12);
const cap=new T.Mesh(new T.SphereGeometry(0.07*h,18,10,0,Math.PI*2,0,Math.PI/2),std(0xf4f4f4));cap.position.set(hd.x-0.004*h,hd.y+0.014*h,0);cap.castShadow=true;G.add(cap);
const brim=new T.Mesh(new T.BoxGeometry(0.08*h,0.008*h,0.11*h),std(0xf4f4f4));brim.position.set(hd.x+0.07*h,hd.y+0.012*h,0);brim.rotation.z=-0.2;brim.castShadow=true;G.add(brim);
const hands=V(0.24*h,0.4*h,0),head=V(2.2,0.06,0.2);
const dir=new T.Vector3().subVectors(hands,head).normalize();
lim(hands.clone().addScaledVector(dir,0.35),head,0.012,0xa3a9b0);
const ch=new T.Mesh(new T.BoxGeometry(0.34,0.14,0.2),std(0x30343a,{metalness:0.5,roughness:0.4}));ch.position.set(2.2,0.08,0.28);ch.castShadow=true;G.add(ch);
grp.add(G);}
function render(){
if(!ren)return;
const c=$('v_cv');if(!c)return;
const cw=c.clientWidth||640,ch=Math.round(cw*0.66);
c.style.height=ch+'px';
ren.setPixelRatio(Math.min(window.devicePixelRatio||1,2));ren.setSize(cw,ch,false);
if(!S){ren.clear();return;}
const W=S.W,D=S.D,H=S.H,R=Math.sqrt(W*W+D*D+H*H)/2,dist=2.7*R/zoom,tx=W/2,ty=H*0.4,tz=D/2;
cam.position.set(tx+dist*Math.sin(yaw)*Math.cos(pitch),ty+dist*Math.sin(pitch),tz+dist*Math.cos(yaw)*Math.cos(pitch));
cam.aspect=cw/ch;cam.updateProjectionMatrix();cam.lookAt(tx,ty,tz);
ren.render(scene,cam);}
function draw(){
const out=$('v_out');
const W=v('W'),D=v('D'),H=v('H'),off=v('off')/12,sw=v('sw'),gh=v('gh')/12,B=v('B'),rs=RT[$('sr').value];
if([W,D,H,off,sw,gh,B].some(isNaN)||W<=0||D<=0||H<=0){out.innerHTML=err?'<p class="note" style="color:#d64545">'+err+'</p>':'';S=null;render();return;}
const sh=sw/rs;
let pn=null,pd=null,pr=null;const ps=$('c_pjsel')?$('c_pjsel').value:'auto';
if(ps!=='auto'){const p=PJ[+ps];pn=p[0];if(p[2]!=null){pr=[p[2]*sw,p[3]*sw];pd=(pr[0]+pr[1])/2;}}
else if(BALP&&BALP.p){pn=BALP.p.n;if(BALP.p.dist){pr=[BALP.p.dist[0],BALP.p.dist[1]];pd=(pr[0]+pr[1])/2;}}
const pm=v('v_pdist'),manual=pm>0;if(manual)pd=pm;
const dr=v('v_pdrop'),drop=isNaN(dr)?0:Math.max(0,Math.min(dr/12,H-1));
const RED='#d64545',AMBER='#b7791f';
const hs=$('v_hand').value==='l'?-1:1;
const gy=off+B,hw=v('v_hw'),hd=v('v_hd'),tw=v('v_tw'),td=v('v_td'),tp=$('v_tp').value;
const lm=$('v_lm').value,lmo=v('v_lmoff'),lmOff=isNaN(lmo)?(lm==='behind'?7:0):lmo,lmy=gy+lmOff,lmBad=lmy>D-0.3||lmy<off+0.3;
const ld=v('v_lmdrop'),lmDrop=isNaN(ld)?0:Math.max(0,Math.min(ld/12,H-1)),lmTop=H-lmDrop;
const lyc=Math.min(Math.max(lmy,off+0.3),D-0.3);
const hasH=hw>0&&hd>0,hasT=tw>0&&td>0;
const hx0=W/2-hw/2,hx1=W/2+hw/2,hy0=gy-hd/2,hy1=gy+hd/2;
const tx0=W/2-tw/2,tx1=W/2+tw/2,ty0=tp==='front'?off:tp==='back'?D-td:off+(D-off-td)/2,ty1=ty0+td;
const hBad=hasH&&(hw>W||hy1>D||hy0<off),tBad=hasT&&(tw>W||ty1>D||ty0<off);
const sl=(W-sw)/2,zb=Math.min(0.5,Math.max(0,H-sh)),top=zb+sh,swing=gh+2.75;
const sgc=H-swing,sgLvl=sgc<4/12?true:sgc<0.5?'y':false;
const warns=[];
WW=W;DD=D;WH=H;B3=!!(T&&ren&&grp);
if(B3){
clearGrp();
pl.position.copy(P3(W/2,(off+D)/2,H-0.6));
fill.position.copy(P3(W/2,off+1.2,zb+sh/2));
const fl=woodTex();fl.repeat.set(W/6,D/6);
const floor=new T.Mesh(new T.PlaneGeometry(W,D),std(0xffffff,{map:fl,roughness:0.65}));floor.rotation.x=-Math.PI/2;floor.position.set(W/2,0,D/2);floor.receiveShadow=true;grp.add(floor);
const ceil=new T.Mesh(new T.PlaneGeometry(W,D),std(0xf2efe9,{roughness:1}));ceil.rotation.x=Math.PI/2;ceil.position.set(W/2,H,D/2);grp.add(ceil);
const wq=(w,hh,x,y,z,ry)=>{const m=new T.Mesh(new T.PlaneGeometry(w,hh),std(0xc4beb3,{roughness:0.95}));m.position.set(x,y,z);m.rotation.y=ry;m.receiveShadow=true;grp.add(m);};
wq(W,H,W/2,H/2,0,0);wq(W,H,W/2,H/2,D,Math.PI);wq(D,H,0,H/2,D/2,Math.PI/2);wq(D,H,W,H/2,D/2,-Math.PI/2);
const edges=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(W,H,D)),new T.LineBasicMaterial({color:0x6b7280,transparent:true,opacity:0.55}));edges.position.set(W/2,H/2,D/2);grp.add(edges);
const lamp=new T.Mesh(new T.CylinderGeometry(0.55,0.55,0.08,24),new T.MeshBasicMaterial({color:0xffffff,toneMapped:false}));lamp.position.copy(P3(W/2,(off+D)/2,H-0.04));grp.add(lamp);}
[['v_cf','front'],['v_cl','left'],['v_cr','right'],['v_cb','back']].forEach(c=>{
if($(c[0]).value!=='on')return;
const side=c[1]==='left'||c[1]==='right',tot=side?D-0.1:W-0.1;
let len=v(c[0]+'_len');len=(isNaN(len)||len<=0)?tot:Math.min(len,tot);
const al=$(c[0]+'_al').value,shf=v(c[0]+'_sh');
let u0=al==='s'?0:al==='e'?tot-len:(tot-len)/2;
u0+=isNaN(shf)?0:shf;u0=Math.max(0,Math.min(u0,tot-len));
const u1=u0+len,dv=v(c[0]+'_dr'),dz=(isNaN(dv)||dv<=0)?H:Math.min(dv,H);
let a,b;
if(c[1]==='front'){a=[W-0.05-u0,0.05];b=[W-0.05-u1,0.05];}
else if(c[1]==='back'){a=[W-0.05-u0,D-0.05];b=[W-0.05-u1,D-0.05];}
else{const x=c[1]==='left'?W-0.05:0.05;a=[x,0.05+u0];b=[x,0.05+u1];}
if(B3)curtain(a,b,H-dz);});
if(B3){
if(hasT){const t=turfTex();t.repeat.set(tw/2,td/2);const m=new T.Mesh(new T.PlaneGeometry(tw,td),std(tBad?0xff9a9a:0xffffff,{map:t,roughness:1}));m.rotation.x=-Math.PI/2;m.position.copy(P3((tx0+tx1)/2,(ty0+ty1)/2,0.012));m.receiveShadow=true;grp.add(m);label('Turf '+tw+' x '+td+' ft',tx0+1.6,ty0+0.4,0.05);}
if(hasH){const m=new T.Mesh(new T.PlaneGeometry(hw,hd),new T.MeshBasicMaterial({color:hBad?0xd64545:0xe0a030,transparent:true,opacity:0.4,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.copy(P3(W/2,(hy0+hy1)/2,0.025));grp.add(m);
const o=new T.LineLoop(new T.BufferGeometry().setFromPoints([P3(hx0,hy0,0.03),P3(hx1,hy0,0.03),P3(hx1,hy1,0.03),P3(hx0,hy1,0.03)]),new T.LineBasicMaterial({color:hBad?0xd64545:0xc48a0a}));grp.add(o);label('Hitting area '+hw+' x '+hd+' ft',W/2,hy1+0.5,0.05);}
if($('v_enc').value==='on'){const eh=Math.min(sh+0.7,H-0.1),ex0=sl-0.3,ex1=sl+sw+0.3,ey=off-0.15,ny=Math.min(gy+3,D),nh=Math.min(eh,H-0.2);const fc=0x4b5159,fo={metalness:0.6,roughness:0.4};
addBox(ex0-0.1,ey-0.1,0,ex0+0.05,ey+0.05,eh,fc,fo);addBox(ex1-0.05,ey-0.1,0,ex1+0.1,ey+0.05,eh,fc,fo);addBox(ex0-0.1,ey-0.1,eh-0.15,ex1+0.1,ey+0.05,eh,fc,fo);
[ex0,ex1].forEach(x=>{const m=new T.Mesh(new T.PlaneGeometry(ny-ey,nh),new T.MeshBasicMaterial({color:0x111111,transparent:true,opacity:0.22,side:T.DoubleSide,depthWrite:false}));m.rotation.y=Math.PI/2;m.position.copy(P3(x,(ey+ny)/2,nh/2));grp.add(m);});}
const bad=top>H||sw>W;const fr=bad?0xd64545:0x15171a;
const scr=new T.Mesh(new T.PlaneGeometry(sw,sh),new T.MeshBasicMaterial({map:screenTex(),color:0xe6e6e6,toneMapped:false}));scr.position.copy(P3(W/2,off+0.03,zb+sh/2));grp.add(scr);
addBox(sl-0.12,off,zb-0.12,sl,off+0.08,top+0.12,fr);addBox(sl+sw,off,zb-0.12,sl+sw+0.12,off+0.08,top+0.12,fr);addBox(sl,off,top,sl+sw,off+0.08,top+0.12,fr);addBox(sl,off,zb-0.12,sl+sw,off+0.08,zb,fr);
label('Screen '+sw+' x '+sh.toFixed(1)+' ft',W/2,off+0.05,zb+sh+0.4);}
const pTop=H-drop,pBot=pTop-0.3,py=pd!=null?off+pd:null;
if(pd!=null){const bad=py>D;
if(B3){
if(drop>0.05)addBox(W/2-0.04,py-0.04,pTop,W/2+0.04,py+0.04,H,0x777b82);
addBox(W/2-0.6,py-0.5,pBot,W/2+0.6,py+0.5,pTop,bad?0xd64545:0xe8eaee,{roughness:0.4});
const lens=new T.Mesh(new T.CylinderGeometry(0.16,0.16,0.08,20),std(0x101114,{roughness:0.2,metalness:0.5}));lens.rotation.x=Math.PI/2;lens.position.copy(P3(W/2,py-0.5,pBot+0.15));grp.add(lens);
const apex=P3(W/2,py-0.5,pBot+0.15),cs=[[sl,off,zb],[sl+sw,off,zb],[sl+sw,off,top],[sl,off,top]].map(q=>P3(q[0],q[1],q[2]));
const pos=[apex,cs[0],cs[1],cs[2],cs[3]];const bg=new T.BufferGeometry().setFromPoints(pos);bg.setIndex([0,1,2,0,2,3,0,3,4,0,4,1]);
const bc=bad?0xd64545:0xbcd8ff;
grp.add(new T.Mesh(bg,new T.MeshBasicMaterial({color:bc,transparent:true,opacity:0.07,side:T.DoubleSide,depthWrite:false,toneMapped:false})));
const ln=[];cs.forEach(c=>{ln.push(apex,c);});
grp.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(ln),new T.LineBasicMaterial({color:bc,transparent:true,opacity:0.45,toneMapped:false})));
label('Projector',W/2,py,pBot-0.4);}}
if(B3){const lc=lmBad?0xd64545:0x1d2024,lo={roughness:0.35,metalness:0.4};
if(lm==='behind'){addBox(W/2-0.03,lyc-0.03,0,W/2+0.03,lyc+0.03,0.8,0x2a2d31,lo);addBox(W/2-0.4,lyc-0.2,0.8,W/2+0.4,lyc+0.2,1.2,lc,lo);addBox(W/2-0.3,lyc-0.21,0.9,W/2+0.3,lyc-0.2,1.1,0x44566e,lo);label('Launch monitor (radar)',W/2,lyc,1.6);}
else if(lm==='beside'){const bx1=W/2-1.6*hs,bx2=W/2-2.2*hs;addBox(Math.min(bx1,bx2),lyc-0.3,0,Math.max(bx1,bx2),lyc+0.3,0.3,lc,lo);label('Launch monitor',W/2-1.9*hs,lyc,0.8);}
else if(lm==='over'){if(lmDrop>0.05)addBox(W/2-0.03,lyc-0.03,lmTop,W/2+0.03,lyc+0.03,H,0x777b82);addBox(W/2-0.4,lyc-0.25,lmTop-0.25,W/2+0.4,lyc+0.25,lmTop,lc,lo);label('Launch monitor',W/2,lyc,lmTop-0.6);}}
const along=(wl,slot,w)=>{if(wl==='back')return slot===0?W/2:slot===1?W-w/2-0.5:slot===2?w/2+0.5:W*0.75;return slot===0?(off+D)/2:slot===1?D-w/2-0.5:slot===2?gy:off+1.5+w/2;};
const posOf=(id,wl,slot,w)=>{const p=v(id+'_pos');if(isNaN(p))return along(wl,slot,w);return wl==='back'?W-p:p;};
const gapOf=id=>{const q=v(id+'_gap');return isNaN(q)?0:Math.max(0,q);};
const chk=(wl,uc,w)=>{const lim=wl==='back'?W:D;return uc-w/2<-0.01||uc+w/2>lim+0.01;};
let gp=0;
const mk=(wl,uc,w,v0,v1,z0,z1,fill,o)=>{v0+=gp;v1+=gp;let x0,x1,y0,y1;if(wl==='back'){x0=uc-w/2;x1=uc+w/2;y0=D-v1;y1=D-v0;}else if(wl==='left'){x0=W-v1;x1=W-v0;y0=uc-w/2;y1=uc+w/2;}else{x0=v0;x1=v1;y0=uc-w/2;y1=uc+w/2;}addBox(x0,y0,z0,x1,y1,z1,fill,o);return[(x0+x1)/2,(y0+y1)/2,z1+0.3];};
const RD=0xd64545;
let wl=$('v_couch').value;
if(wl!=='off'){const w=6.5,uc=posOf('v_couch',wl,0,w),bad=chk(wl,uc,w),fc=bad?RD:0x4a5d7a,cc=bad?RD:0x5a6e8f;gp=gapOf('v_couch');
mk(wl,uc,w,0,3,0.15,1.1,fc);mk(wl,uc,w,0,0.9,1.1,3,fc);mk(wl,uc,w,0.1,0.3,0,0.15,0x222222);
mk(wl,uc-w/2+0.3,0.6,0.1,2.9,1.1,2.1,fc);mk(wl,uc+w/2-0.3,0.6,0.1,2.9,1.1,2.1,fc);
mk(wl,uc-0.95,2.5,0.95,2.9,1.1,1.5,cc,{roughness:0.9});mk(wl,uc+1.55,2.5,0.95,2.9,1.1,1.5,cc,{roughness:0.9});
const c=mk(wl,uc,w,0,0.9,3,3,fc);label('Couch',c[0],c[1],c[2]);gp=0;if(bad)warns.push('Couch runs past the end of the wall');}
wl=$('v_desk').value;
if(wl!=='off'){const w=5,uc=posOf('v_desk',wl,1,w),bad=chk(wl,uc,w),fc=bad?RD:0x7a5230;gp=gapOf('v_desk');
mk(wl,uc,w,0,2.5,2.35,2.55,fc,{roughness:0.5});mk(wl,uc-w/2+0.1,0.15,0,2.5,0,2.35,fc);mk(wl,uc+w/2-0.1,0.15,0,2.5,0,2.35,fc);
mk(wl,uc,1.8,0.3,0.45,3.1,3.6,0x101215,{emissive:0x1b3a5a,emissiveIntensity:0.6,roughness:0.3});mk(wl,uc,1.8,0.3,0.45,2.55,3.1,0x101215);
mk(wl,uc,0.3,0.3,0.7,2.55,2.7,0x2a2d31);mk(wl,uc,1.2,0.9,1.4,2.55,2.6,0x2e3238);
const c=mk(wl,uc,1.8,0.3,0.45,3.6,3.6,0x101215);label('Desk and PC',c[0],c[1],c[2]);gp=0;if(bad)warns.push('Desk runs past the end of the wall');}
wl=$('v_rack').value;
if(wl!=='off'){const w=1.5,uc=posOf('v_rack',wl,2,w),bad=chk(wl,uc,w),fc=bad?RD:0x4b5159;gp=gapOf('v_rack');
mk(wl,uc,w,0,1.5,0,0.2,fc,{metalness:0.5});mk(wl,uc-w/2+0.08,0.1,0.1,1.4,0,3.5,fc,{metalness:0.5});mk(wl,uc+w/2-0.08,0.1,0.1,1.4,0,3.5,fc,{metalness:0.5});
const c=mk(wl,uc,0.6,0.45,1.05,0.2,3.2,0x1c2630,{roughness:0.9});
if(B3){const cy=new T.Mesh(new T.CylinderGeometry(0.3,0.26,3,16),std(0x1c2630,{roughness:0.9}));cy.position.copy(P3(c[0],c[1],1.7));cy.castShadow=true;grp.add(cy);}
label('Bag rack',c[0],c[1],c[2]+0.4);gp=0;if(bad)warns.push('Bag rack runs past the end of the wall');}
wl=$('v_door').value;
if(wl!=='off'){const uc=posOf('v_door',wl,3,3),dh=Math.min(6.7,H-0.2),bad=chk(wl,uc,3);
mk(wl,uc,3.3,0,0.08,0,dh+0.15,0xf0ede6);const c=mk(wl,uc,3,0.08,0.2,0,dh,bad?RD:0x7a5a3a,{roughness:0.6});mk(wl,uc+1.1,0.12,0.2,0.4,3.0,3.15,0xc8b068,{metalness:0.8,roughness:0.3});
label('Door',c[0],c[1],dh+0.3);if(bad)warns.push('Door runs past the end of the wall');}
const gxb=W/2+2.2*hs;
if(B3){
buildGolfer(gxb,gy,hs,gh,swing);
const bm=new T.Mesh(new T.SphereGeometry(0.08,16,12),std(0xffffff,{roughness:0.4}));bm.position.copy(P3(W/2,gy,0.08));bm.castShadow=true;grp.add(bm);
const pts=[];for(let i=0;i<48;i++){const a=i/48*Math.PI*2;pts.push(new T.Vector3(WW-(gxb+2.8*Math.cos(a)),Math.min(swing,H),gy+2.8*Math.sin(a)));}
const rc=sgLvl===true?0xd64545:sgLvl==='y'?0xc48a0a:0x7a808a;
const ring=new T.LineLoop(new T.BufferGeometry().setFromPoints(pts),new T.LineDashedMaterial({color:rc,dashSize:0.3,gapSize:0.2}));ring.computeLineDistances();grp.add(ring);}
S={W:W,D:D,H:H};
const behind=D-gy,gap=H-sh,fm=(x,b)=>'<span style="color:'+(b==='y'?AMBER:b?RED:'inherit')+'">'+x+'</span>';
const usable=W*(D-off),A=hasH?hw*hd:0,Tt=hasT?tw*td:0;
const ov=(hasH&&hasT)?Math.max(0,Math.min(hx1,tx1)-Math.max(hx0,tx0))*Math.max(0,Math.min(hy1,ty1)-Math.max(hy0,ty0)):0;
const open=usable-(A+Tt-ov);
let t='<p class="note">'+fm('Space behind golfer: '+behind.toFixed(1)+' ft',behind<0)+'<br>'+fm('Space beside screen, each side: '+sl.toFixed(1)+' ft',sl<0)+'<br>'+fm('Driver swing clearance: '+(sgc*12).toFixed(0)+' in'+(sgLvl===true?' (too tight)':sgLvl==='y'?' (tight, but workable)':''),sgLvl)+'<br>'+fm('Screen height vs ceiling: '+gap.toFixed(1)+' ft to spare',gap<0)+'<br>';
if(pd!=null){t+=fm(pn+' sits '+pd.toFixed(1)+' ft from the screen ('+(manual?'your setting':'middle of its range')+'), hanging '+(drop*12).toFixed(0)+' in below the ceiling',py>D);
if(pr)t+='<br>'+fm('Throw range at this screen width: '+pr[0].toFixed(1)+' to '+pr[1].toFixed(1)+' ft'+((manual&&(pm<pr[0]-0.05||pm>pr[1]+0.05))?' (your distance is outside it)':''),manual&&(pm<pr[0]-0.05||pm>pr[1]+0.05));
if(lm==='over'&&Math.abs(py-lmy)<0.75&&pBot<lmTop&&pTop>lmTop-0.25)t+='<br>'+fm('Projector overlaps the overhead launch monitor: change the projector distance, or move the launch monitor',true);
const pgd=Math.hypot(py-gy,W/2-gxb);
if(pBot<swing&&pgd<1.5)t+='<br>'+fm('Projector is in the driver swing path',true);
else if(pBot<swing&&pgd<2.5)t+='<br>'+fm('Projector is close to the driver swing path','y');}
else t+='Projector distance is not available for this projector. Type a distance to place it.';
if(lm!=='off')t+='<br>'+fm('Launch monitor is '+Math.abs(lmOff).toFixed(1)+' ft '+(lmOff>=0?'behind':'in front of')+' the ball'+(lmy>D-0.3?' (past the back wall)':lmy<off+0.3?' (inside the screen)':''),lmBad);
warns.forEach(s=>{t+='<br>'+fm(s,true);});
if(hasH)t+='<br>'+fm('Hitting area: '+Math.round(A)+' sq ft'+(hBad?' (does not fit the room as placed)':''),hBad);
if(hasT)t+='<br>'+fm('Turf: '+Math.round(Tt)+' sq ft'+(tBad?' (does not fit the room as placed)':''),tBad);
if(hasH||hasT)t+='<br>Open floor after hitting area and turf: '+Math.round(Math.max(open,0))+' of '+Math.round(usable)+' sq ft';
t+='</p>';
out.innerHTML=(err?'<p class="note" style="color:#d64545">'+err+'</p>':'')+t;render();}
const setV=(y,p,z)=>{yaw=y;pitch=p;zoom=z;render();};
$('v_b1').onclick=()=>setV(0,0.12,1);
$('v_b2').onclick=()=>setV(0.7,0.45,1);
$('v_b3').onclick=()=>setV(0,1.5,1);
$('v_b4').onclick=()=>setV(Math.PI/2,0.08,1);
$('v_b5').onclick=()=>setV(yaw,pitch,Math.min(2.2,zoom*1.2));
$('v_b6').onclick=()=>setV(yaw,pitch,Math.max(0.6,zoom/1.2));
const cv=$('v_cv');let drag=null;
cv.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing';});
cv.addEventListener('pointermove',e=>{if(!drag)return;yaw-=(e.clientX-drag[0])*0.01;pitch=Math.max(0.02,Math.min(1.55,pitch+(e.clientY-drag[1])*0.01));drag=[e.clientX,e.clientY];render();});
const endDrag=()=>{drag=null;cv.style.cursor='grab';};
cv.addEventListener('pointerup',endDrag);cv.addEventListener('pointercancel',endDrag);
cv.addEventListener('wheel',e=>{e.preventDefault();zoom=Math.max(0.6,Math.min(2.2,zoom*Math.exp(-e.deltaY*0.001)));render();},{passive:false});
window.addEventListener('resize',render);
document.querySelectorAll('input,select').forEach(e=>{e.addEventListener('input',draw);e.addEventListener('change',draw);});
const _u=useSize;useSize=function(k,w){_u(k,w);draw();};
draw();
})();
