(function(){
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
let S=null,yaw=Math.PI+0.6,pitch=0.5,zoom=1;
const css=(n,fb)=>(getComputedStyle(document.documentElement).getPropertyValue(n)||'').trim()||fb;
function render(){
const c=$('v_cv');if(!c)return;
const cw=c.clientWidth||640,ch=Math.round(cw*0.66),dpr=window.devicePixelRatio||1;
c.style.height=ch+'px';c.width=Math.round(cw*dpr);c.height=Math.round(ch*dpr);
const g=c.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,cw,ch);
if(!S)return;
const col={acc:css('--acc','#2e7d46'),ink:css('--ink','#222222'),mute:css('--mute','#777777'),red:'#d64545',amb:'#c48a0a',wht:'#ffffff',tan:'#d8c9a8',brn:'#8a5a2b',blu:'#3b5b8a',gry:'#6b7280',skn:'#e0b48a',blk:'#15171a',drp:'#4a505a'};
const W=S.W,D=S.D,H=S.H,cx=W/2,cy=D/2,cz=H/2,R=Math.sqrt(W*W+D*D+H*H)/2;
const ca=Math.cos(yaw),sa=Math.sin(yaw),cb=Math.cos(pitch),sb=Math.sin(pitch);
const dist=3*R/zoom,f=1.36*ch;
const P=p=>{const x=p[0]-cx,y=p[1]-cy,z=p[2]-cz;const x1=x*ca-y*sa,y1=x*sa+y*ca;const y2=y1*cb-z*sb,z2=y1*sb+z*cb;const s=f/Math.max(dist+y2,0.1*R);return[cw/2+x1*s,ch/2-z2*s,y2,s];};
const list=S.items.map(it=>{it.q=it.p.map(P);it.d=it.q.reduce((a,b)=>a+b[2],0)/it.q.length;return it;});
list.sort((a,b)=>(a.L==null?3:a.L)-(b.L==null?3:b.L)||b.d-a.d);
g.lineCap='round';
for(const it of list){
if(it.wall&&it.d<0)continue;
g.globalAlpha=it.a==null?1:it.a;g.setLineDash(it.dash?[6,4]:[]);
if(it.k==='poly'){g.beginPath();it.q.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();if(it.fill){g.fillStyle=col[it.fill];g.fill();}if(it.stroke){g.strokeStyle=col[it.stroke];g.lineWidth=it.lw||1.5;g.stroke();}}
else if(it.k==='line'){g.beginPath();g.moveTo(it.q[0][0],it.q[0][1]);g.lineTo(it.q[1][0],it.q[1][1]);g.strokeStyle=col[it.c];g.lineWidth=it.lw||(it.w?it.w*it.q[0][3]:1.5);g.stroke();}
else if(it.k==='circ'){g.beginPath();g.arc(it.q[0][0],it.q[0][1],Math.max(it.r*it.q[0][3],1.5),0,6.2832);if(it.fill){g.fillStyle=col[it.fill];g.fill();}if(it.stroke){g.strokeStyle=col[it.stroke];g.lineWidth=1.5;g.stroke();}}
else{g.fillStyle=col[it.c||'mute'];g.font='12px sans-serif';g.textAlign=it.al||'center';g.fillText(it.s,it.q[0][0],it.q[0][1]);}
}
g.globalAlpha=1;g.setLineDash([]);
}
function draw(){
const out=$('v_out');
const W=v('W'),D=v('D'),H=v('H'),off=v('off')/12,sw=v('sw'),gh=v('gh')/12,B=v('B'),rs=RT[$('sr').value];
if([W,D,H,off,sw,gh,B].some(isNaN)||W<=0||D<=0||H<=0){out.innerHTML='';S=null;render();return;}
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
const items=[],warns=[];
const AL=[0.6,1,0.85,0.7,0.85,0.7];
const box=(x0,y0,z0,x1,y1,z1,fill,stroke,a)=>{const q=[[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]];[[0,1,2,3],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]].forEach((fc,i)=>items.push({k:'poly',p:fc.map(j=>q[j]),fill:fill,stroke:stroke,a:AL[i]*(a==null?1:a),lw:1}));};
items.push({k:'poly',L:0,p:[[0,0,0],[W,0,0],[W,D,0],[0,D,0]],fill:'brn',a:0.12});
for(let x=0.5;x<W;x+=0.5)items.push({k:'line',L:0.4,p:[[x,0,0],[x,D,0]],c:'brn',a:0.14,lw:1});
[[[0,0,0],[W,0,0],[W,0,H],[0,0,H]],[[0,D,0],[W,D,0],[W,D,H],[0,D,H]],[[0,0,0],[0,D,0],[0,D,H],[0,0,H]],[[W,0,0],[W,D,0],[W,D,H],[W,0,H]]].forEach(q=>items.push({k:'poly',wall:true,L:0.3,p:q,fill:'tan',a:0.16}));
const cpan=(a,b,z0)=>{items.push({k:'poly',wall:true,L:0.35,p:[[a[0],a[1],z0],[b[0],b[1],z0],[b[0],b[1],H],[a[0],a[1],H]],fill:'blk',stroke:'blk',a:0.75,lw:1});const n=Math.max(2,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/0.6));for(let i=0;i<=n;i++){const x=a[0]+(b[0]-a[0])*i/n,y=a[1]+(b[1]-a[1])*i/n;items.push({k:'line',wall:true,L:0.36,p:[[x,y,z0],[x,y,H]],c:'drp',a:0.8,lw:1});}};
const csum=[];
[['v_cf','front','behind the screen'],['v_cl','left','left wall'],['v_cr','right','right wall'],['v_cb','back','back wall']].forEach(c=>{
if($(c[0]).value!=='on')return;
const side=c[1]==='left'||c[1]==='right',tot=side?D-0.1:W-0.1;
let len=v(c[0]+'_len');len=(isNaN(len)||len<=0)?tot:Math.min(len,tot);
const al=$(c[0]+'_al').value,sh=v(c[0]+'_sh');
let u0=al==='s'?0:al==='e'?tot-len:(tot-len)/2;
u0+=isNaN(sh)?0:sh;u0=Math.max(0,Math.min(u0,tot-len));
const u1=u0+len,dv=v(c[0]+'_dr'),dz=(isNaN(dv)||dv<=0)?H:Math.min(dv,H);
let a,b;
if(c[1]==='front'){a=[W-0.05-u0,0.05];b=[W-0.05-u1,0.05];}
else if(c[1]==='back'){a=[W-0.05-u0,D-0.05];b=[W-0.05-u1,D-0.05];}
else{const x=c[1]==='left'?W-0.05:0.05;a=[x,0.05+u0];b=[x,0.05+u1];}
cpan(a,b,H-dz);
csum.push(c[2]+' '+len.toFixed(1)+' ft'+(dz<H-0.01?', '+dz.toFixed(1)+' ft drop':', full height'));});
const cs=[];for(const x of[0,W])for(const y of[0,D])for(const z of[0,H])cs.push([x,y,z]);
for(let i=0;i<8;i++)for(let j=i+1;j<8;j++){const a=cs[i],b=cs[j];const n=(a[0]!==b[0]?1:0)+(a[1]!==b[1]?1:0)+(a[2]!==b[2]?1:0);if(n===1)items.push({k:'line',p:[a,b],c:'ink',a:0.5,lw:1.5});}
if(hasT){items.push({k:'poly',L:1,p:[[tx0,ty0,0],[tx1,ty0,0],[tx1,ty1,0],[tx0,ty1,0]],fill:tBad?'red':'acc',stroke:tBad?'red':'acc',a:0.4,lw:2,dash:true});items.push({k:'text',L:1.5,p:[[tx0+0.2,ty0+0.4,0.05]],s:'Turf '+tw+' x '+td+' ft',al:'left'});}
if(hasH){items.push({k:'poly',L:2,p:[[hx0,hy0,0],[hx1,hy0,0],[hx1,hy1,0],[hx0,hy1,0]],fill:hBad?'red':'amb',stroke:hBad?'red':'amb',a:0.55,lw:2});items.push({k:'text',L:2.5,p:[[W/2,hy1+0.5,0.05]],s:'Hitting area '+hw+' x '+hd+' ft'});}
if($('v_enc').value==='on'){const eh=Math.min(sh+0.7,H-0.1),ex0=sl-0.3,ex1=sl+sw+0.3,ey=off-0.15,ny=Math.min(gy+3,D),nh=Math.min(eh,H-0.2);
box(ex0-0.1,ey-0.1,0,ex0+0.05,ey+0.05,eh,'gry','wht');
box(ex1-0.05,ey-0.1,0,ex1+0.1,ey+0.05,eh,'gry','wht');
box(ex0-0.1,ey-0.1,eh-0.15,ex1+0.1,ey+0.05,eh,'gry','wht');
[ex0,ex1].forEach(x=>items.push({k:'poly',p:[[x,ey,0],[x,ny,0],[x,ny,nh],[x,ey,nh]],fill:'mute',stroke:'mute',a:0.14,lw:1}));}
const scr=[[sl,off,zb],[sl+sw,off,zb],[sl+sw,off,top],[sl,off,top]];
items.push({k:'poly',p:scr,fill:'wht',stroke:top>H||sw>W?'red':'acc',a:0.9,lw:3});
items.push({k:'text',p:[[W/2,off+0.05,zb+sh/2]],s:'Screen '+sw+' x '+sh.toFixed(1)+' ft',c:'ink'});
const pTop=H-drop,pBot=pTop-0.3,py=pd!=null?off+pd:null;
if(pd!=null){const bad=py>D,pc=bad?'red':'acc',pz=pTop-0.15;
if(drop>0.05)items.push({k:'line',p:[[W/2,py,pTop],[W/2,py,H]],c:'mute',lw:3});
box(W/2-0.6,py-0.5,pBot,W/2+0.6,py+0.5,pTop,'ink','wht',0.9);
scr.forEach(q=>items.push({k:'line',p:[[W/2,py,pz],q],c:pc,a:0.5,lw:1.2}));
items.push({k:'text',p:[[W/2,py,pBot-0.4]],s:'Projector'});}
if(lm==='behind'){
items.push({k:'line',p:[[W/2,lyc,0],[W/2,lyc,0.8]],c:'ink',lw:2});
box(W/2-0.4,lyc-0.2,0.8,W/2+0.4,lyc+0.2,1.2,lmBad?'red':'ink','wht');
items.push({k:'text',p:[[W/2,lyc,1.5]],s:'Launch monitor (radar)'});}
else if(lm==='beside'){const bx1=W/2-1.6*hs,bx2=W/2-2.2*hs;box(Math.min(bx1,bx2),lyc-0.3,0,Math.max(bx1,bx2),lyc+0.3,0.3,lmBad?'red':'ink','wht');items.push({k:'text',p:[[W/2-1.9*hs,lyc,0.7]],s:'Launch monitor'});}
else if(lm==='over'){
if(lmDrop>0.05)items.push({k:'line',p:[[W/2,lyc,lmTop],[W/2,lyc,H]],c:'mute',lw:3});
box(W/2-0.4,lyc-0.25,lmTop-0.25,W/2+0.4,lyc+0.25,lmTop,lmBad?'red':'ink','wht');items.push({k:'text',p:[[W/2,lyc,lmTop-0.6]],s:'Launch monitor'});}
const along=(wl,slot,w)=>{if(wl==='back')return slot===0?W/2:slot===1?W-w/2-0.5:slot===2?w/2+0.5:W*0.75;return slot===0?(off+D)/2:slot===1?D-w/2-0.5:slot===2?gy:off+1.5+w/2;};
const posOf=(id,wl,slot,w)=>{const p=v(id+'_pos');if(isNaN(p))return along(wl,slot,w);return wl==='back'?W-p:p;};
const gapOf=id=>{const q=v(id+'_gap');return isNaN(q)?0:Math.max(0,q);};
const chk=(wl,uc,w)=>{const lim=wl==='back'?W:D;return uc-w/2<-0.01||uc+w/2>lim+0.01;};
let gp=0;
const mk=(wl,uc,w,v0,v1,z0,z1,fill)=>{v0+=gp;v1+=gp;let x0,x1,y0,y1;if(wl==='back'){x0=uc-w/2;x1=uc+w/2;y0=D-v1;y1=D-v0;}else if(wl==='left'){x0=W-v1;x1=W-v0;y0=uc-w/2;y1=uc+w/2;}else{x0=v0;x1=v1;y0=uc-w/2;y1=uc+w/2;}box(x0,y0,z0,x1,y1,z1,fill,'wht');return[(x0+x1)/2,(y0+y1)/2,z1+0.3];};
let wl=$('v_couch').value;
if(wl!=='off'){const w=6.5,uc=posOf('v_couch',wl,0,w),bad=chk(wl,uc,w),fc=bad?'red':'blu';gp=gapOf('v_couch');mk(wl,uc,w,0,3,0,1.6,fc);const c=mk(wl,uc,w,0,0.9,1.6,3,fc);items.push({k:'text',p:[c],s:'Couch'});gp=0;if(bad)warns.push('Couch runs past the end of the wall');}
wl=$('v_desk').value;
if(wl!=='off'){const w=5,uc=posOf('v_desk',wl,1,w),bad=chk(wl,uc,w),fc=bad?'red':'brn';gp=gapOf('v_desk');mk(wl,uc,w,0,2.5,2.4,2.55,fc);mk(wl,uc-w/2+0.1,0.15,0,2.5,0,2.4,fc);mk(wl,uc+w/2-0.1,0.15,0,2.5,0,2.4,fc);const c=mk(wl,uc,1.8,0.3,0.45,2.55,3.6,'ink');items.push({k:'text',p:[c],s:'Desk and PC'});gp=0;if(bad)warns.push('Desk runs past the end of the wall');}
wl=$('v_rack').value;
if(wl!=='off'){const w=1.5,uc=posOf('v_rack',wl,2,w),bad=chk(wl,uc,w);gp=gapOf('v_rack');const c=mk(wl,uc,w,0,1.5,0,3.5,bad?'red':'gry');items.push({k:'text',p:[c],s:'Bag rack'});gp=0;if(bad)warns.push('Bag rack runs past the end of the wall');}
wl=$('v_door').value;
if(wl!=='off'){const uc=posOf('v_door',wl,3,3),dh=Math.min(6.7,H-0.2),bad=chk(wl,uc,3),dc=bad?'red':'brn';let q;
if(wl==='back')q=[[uc-1.5,D-0.03,0],[uc+1.5,D-0.03,0],[uc+1.5,D-0.03,dh],[uc-1.5,D-0.03,dh]];
else if(wl==='left')q=[[W-0.03,uc-1.5,0],[W-0.03,uc+1.5,0],[W-0.03,uc+1.5,dh],[W-0.03,uc-1.5,dh]];
else q=[[0.03,uc-1.5,0],[0.03,uc+1.5,0],[0.03,uc+1.5,dh],[0.03,uc-1.5,dh]];
items.push({k:'poly',p:q,fill:dc,stroke:'ink',a:0.8,lw:2});
items.push({k:'text',p:[[(q[0][0]+q[1][0])/2,(q[0][1]+q[1][1])/2,dh+0.3]],s:'Door'});if(bad)warns.push('Door runs past the end of the wall');}
const gxb=W/2+2.2*hs,gf=-hs,L=0.3*gh;
const hipx=gxb-gf*0.25,hipz=0.53*gh,shx=hipx+gf*0.57*L,shz=hipz+0.82*L,headx=shx+gf*0.2,headz=shz+0.1*gh,handx=gxb+gf*0.7,handz=0.5*gh;
const lk=(a,b,c,w)=>items.push({k:'line',p:[a,b],c:c,w:w});
[-1,1].forEach(sd=>{
const ank=[gxb,gy+sd*0.55,0.1],kn=[gxb+gf*0.2,gy+sd*0.4,0.28*gh],hip=[hipx,gy+sd*0.25,hipz];
lk(ank,kn,'gry',0.3);lk(kn,hip,'gry',0.34);
lk([gxb-gf*0.3,gy+sd*0.55,0.06],[gxb+gf*0.5,gy+sd*0.55,0.06],'ink',0.22);
lk([shx,gy+sd*0.11*gh,shz],[handx,gy+sd*0.05,handz],'skn',0.18);});
lk([hipx,gy-0.25,hipz],[hipx,gy+0.25,hipz],'gry',0.4);
lk([hipx,gy,hipz],[shx,gy,shz],'blu',0.6);
lk([shx,gy-0.11*gh,shz],[shx,gy+0.11*gh,shz],'blu',0.35);
lk([shx,gy,shz],[headx,gy,headz],'skn',0.15);
items.push({k:'circ',p:[[headx,gy,headz]],r:0.06*gh,fill:'skn',stroke:'ink'});
lk([handx,gy,handz],[W/2,gy,0.1],'mute',0.05);
items.push({k:'circ',p:[[W/2,gy,0.1]],r:0.15,fill:'wht',stroke:'ink'});
const ring=[];for(let i=0;i<24;i++){const a=i/24*6.2832;ring.push([gxb+2.8*Math.cos(a),gy+2.8*Math.sin(a),Math.min(swing,H)]);}
items.push({k:'poly',p:ring,stroke:sgLvl===true?'red':sgLvl==='y'?'amb':'mute',a:0.8,lw:1.5,dash:true});
S={W:W,D:D,H:H,items:items};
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
out.innerHTML=t;render();}
const setV=(y,p,z)=>{yaw=y;pitch=p;zoom=z;render();};
$('v_b1').onclick=()=>setV(Math.PI,0.12,1);
$('v_b2').onclick=()=>setV(Math.PI+0.6,0.5,1);
$('v_b3').onclick=()=>setV(Math.PI,1.5,1);
$('v_b4').onclick=()=>setV(Math.PI/2,0.08,1);
$('v_b5').onclick=()=>setV(yaw,pitch,Math.min(2.2,zoom*1.2));
$('v_b6').onclick=()=>setV(yaw,pitch,Math.max(0.6,zoom/1.2));
const cv=$('v_cv');let drag=null;
cv.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing';});
cv.addEventListener('pointermove',e=>{if(!drag)return;yaw+=(e.clientX-drag[0])*0.01;pitch=Math.max(0.02,Math.min(1.55,pitch+(e.clientY-drag[1])*0.01));drag=[e.clientX,e.clientY];render();});
const endDrag=()=>{drag=null;cv.style.cursor='grab';};
cv.addEventListener('pointerup',endDrag);cv.addEventListener('pointercancel',endDrag);
cv.addEventListener('wheel',e=>{e.preventDefault();zoom=Math.max(0.6,Math.min(2.2,zoom*Math.exp(-e.deltaY*0.001)));render();},{passive:false});
window.addEventListener('resize',render);
document.querySelectorAll('input,select').forEach(e=>{e.addEventListener('input',draw);e.addEventListener('change',draw);});
const _u=useSize;useSize=function(k,w){_u(k,w);draw();};
draw();
})();
