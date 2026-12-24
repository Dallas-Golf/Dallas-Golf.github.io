(function(){
const EXPO=1.0;
const ENVI=0.55;   // reflection / ambient realism strength. 0 turns it off, higher = shinier
const RB=1;       // edge rounding: 0 = sharp corners, 1 = default, 1.5 = softer
const BUMP=0.35;   // surface depth on floor and turf. 0 turns it off
const HQ=!(window.matchMedia&&matchMedia('(pointer:coarse)').matches);
const THREE_URL='https://unpkg.com/three@0.160.0/build/three.module.js';
const st=document.createElement('style');
st.textContent='#visual .vwrap{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(300px,1fr);gap:14px;align-items:start}#visual .vl{position:sticky;top:8px;max-height:calc(100vh - 16px);overflow:auto}#visual .vr{max-height:calc(100vh - 16px);overflow:auto;padding-right:4px}#visual details{border:1px solid #ddd;border-radius:8px;padding:6px 10px;margin:0 0 8px}#visual summary{cursor:pointer;font-weight:600}@media(max-width:900px){#visual .vwrap{grid-template-columns:1fr}#visual .vl{display:contents}#visual .vcv{position:sticky;top:0;z-index:5;background:var(--card,var(--bg,#fff));padding-bottom:4px}#visual .vr{max-height:none;overflow:visible}}';
document.head.appendChild(st);
const gr=(id,l,gap)=>'<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin:6px 0"><div><label>'+l+'</label><select id="'+id+'"><option value="off">Off</option><option value="left">Left wall</option><option value="right">Right wall</option><option value="back">Back wall</option></select></div><div><label>Position (ft)</label><input id="'+id+'_pos" type="number" step="0.5" placeholder="auto" style="width:90px"></div>'+(gap?'<div><label>From wall (ft)</label><input id="'+id+'_gap" type="number" step="0.5" placeholder="0" style="width:90px"></div>':'')+'</div>';
const STI={
shelf:{n:'Shelving unit',o:'Shelving unit (4 ft wide, 18 in deep, 6 ft tall)',l:4,d:1.5,h:6},
shallow:{n:'Shallow shelving',o:'Shallow shelving (4 ft wide, 12 in deep)',l:4,d:1,h:6},
basecab:{n:'Base cabinets',o:'Base cabinets with countertop (24 in deep)',l:6,d:2,h:3.1},
tallcab:{n:'Tall cabinet',o:'Tall cabinet (30 in wide, 24 in deep, 6.7 ft tall)',l:2.5,d:2,h:6.7},
wallcab:{n:'Wall cabinets',o:'Wall cabinets (13 in deep, mounted high)',l:6,d:1.1,h:2.5,mt:true,zb:4.8},
bench:{n:'Workbench',o:'Workbench (6 ft long, 24 in deep)',l:6,d:2,h:3.2},
slat:{n:'Slatwall panels',o:'Slatwall panels with hooks (3 rows, 45 in tall)',l:6,d:0.15,h:3.75,mt:true,zb:1.25},
tchest:{n:'Rolling tool chest',o:'Rolling tool chest (41 in wide)',l:3.4,d:1.9,h:4.2},
bins:{n:'Trash and recycling bins',o:'Trash and recycling bins (two)',l:5,d:2.5,h:3.6},
rack:{n:'Overhead rack',o:'Overhead ceiling rack (4 x 8 ft)',l:8,d:4,h:1.2,mt:true}};
const STUI=()=>'<p class="note">For the garage you already have. Walls are from the golfer\'s view facing the screen. Use the slider to slide each item along its wall: ft from the screen wall on side walls, or ft from the left wall on the back wall. Length changes how long the item is. Mount height is the bottom edge above the floor, for wall cabinets, slatwall and overhead racks. Items turn red when they run past the wall, overlap each other, a vehicle or the hitting area, or block the garage door.</p>'+[['L','Left wall'],['R','Right wall'],['B','Back wall (garage door side)']].map(w=>'<div style="border-top:1px solid #ddd;margin-top:6px;padding-top:4px"><b>'+w[1]+'</b>'+[1,2,3].map(n=>{const id='v_s'+w[0]+n;return '<div style="margin:6px 0"><label>Item '+n+'</label><select id="'+id+'"><option value="off">Off</option>'+Object.keys(STI).map(k=>'<option value="'+k+'">'+STI[k].o+'</option>').join('')+'</select><div class="r2"><div><label>Position along wall (ft)</label><input id="'+id+'_sl" type="range" min="0" max="24" step="0.5" value="0" style="width:100%" oninput="document.getElementById(\''+id+'_pos\').value=this.value"><input id="'+id+'_pos" type="number" step="0.5" placeholder="auto"></div><div><label>Length (ft)</label><input id="'+id+'_len" type="number" step="0.5" placeholder="default"></div></div><div class="r2"><div><label>Mount height (ft)</label><input id="'+id+'_mt" type="number" step="0.25" placeholder="default"></div></div></div>';}).join('')+'</div>').join('');
let VFOOT=[];
const cg=(id,l,a1,a2)=>'<div style="border-top:1px solid #ddd;margin-top:6px;padding-top:4px"><b>'+l+'</b><div class="r2"><div><label>Curtain</label><select id="'+id+'"><option value="off">None</option><option value="on">Hang curtain</option></select></div><div><label>Length (ft, blank = full wall)</label><input id="'+id+'_len" type="number" step="0.5" placeholder="full"></div></div><div class="r2"><div><label>Placed at</label><select id="'+id+'_al"><option value="c">Centered</option><option value="s">'+a1+'</option><option value="e">'+a2+'</option></select></div><div><label>Shift (ft)</label><input id="'+id+'_sh" type="number" step="0.5" placeholder="0"></div></div><div class="r2"><div><label>Drop from ceiling (ft, blank = full)</label><input id="'+id+'_dr" type="number" step="0.5" placeholder="full"></div></div></div>';
const ar=(id,l)=>'<div style="border-top:1px solid #ddd;margin-top:6px;padding-top:4px"><b>'+l+'</b><div class="r2"><div><label>Wall</label><select id="'+id+'"><option value="off">Off</option><option value="left">Left wall</option><option value="right">Right wall</option><option value="back">Back wall</option></select></div><div><label>Picture</label><select id="'+id+'_img"><option value="0">Fairway sunset</option><option value="1">Blue sky</option><option value="2">Dusk</option></select></div></div><div class="r2"><div><label>Position (ft)</label><input id="'+id+'_pos" type="number" step="0.5" placeholder="auto"></div><div><label>Height (ft)</label><input id="'+id+'_ht" type="number" step="0.5" placeholder="5.2"></div></div><div class="r2"><div><label>Size</label><select id="'+id+'_sz"><option value="s">Small</option><option value="m">Medium</option><option value="l">Large</option></select></div></div></div>';
const vh=i=>'<div style="border-top:1px solid #ddd;margin-top:6px;padding-top:4px"><b>Vehicle '+i+'</b><div class="r2"><div><label>Type</label><select id="v_vh'+i+'"><option value="off">Off</option><option value="sc">Small car</option><option value="mc">Mid-size car</option><option value="ms">Mid-size SUV</option><option value="fs">Full-size SUV</option><option value="ct">Crew cab truck</option><option value="mb">Motorcycle</option><option value="at">ATV</option><option value="sx">Side-by-side</option></select></div><div><label>Color</label><select id="v_vh'+i+'_col"><option value="white">White</option><option value="black">Black</option><option value="silver">Silver</option><option value="gray">Gray</option><option value="red">Red</option><option value="blue">Blue</option><option value="green">Green</option><option value="orange">Orange</option></select></div></div><div class="r2"><div><label>Position (ft from left wall)</label><input id="v_vh'+i+'_pos" type="number" step="0.5" placeholder="auto"></div><div><label>Gap from door wall (ft)</label><input id="v_vh'+i+'_gap" type="number" step="0.5" placeholder="auto"></div></div><div class="r2"><div><label>Facing</label><select id="v_vh'+i+'_face"><option value="screen">Nose toward screen wall</option><option value="door">Nose toward door wall</option></select></div></div></div>';
const CAT_=typeof CATALOG!=='undefined'?CATALOG:{},CAT2_=typeof CAT2!=='undefined'?CAT2:{};
const TURFS=(CAT_.turf||[]);
const MATS=[].concat(CAT_.hit||[],CAT_.stance||[],CAT2_.insert||[]).sort((a,b)=>(a[3]||0)-(b[3]||0)).map(x=>{const q=/(\d+(?:\.\d+)?)\s*x\s*(\d+(?:\.\d+)?)\s*(ft|in)?/i.exec(x[0]);if(!q)return null;const f=(q[3]||'ft').toLowerCase()==='in'?1/12:1;return{n:x[0],p:x[1],r:x[2],w:+q[1]*f,d:+q[2]*f};}).filter(Boolean);
const AUTO={};
const twF=(id,d)=>{const x=parseFloat(document.getElementById(id).value);return(isNaN(x)&&document.getElementById('v_turfp').value!=='')?d:x;};
const card=document.createElement('div');card.className='card';card.id='visual';
card.innerHTML='<h2>Room view (3D)</h2><p class="note">'+(window.matchMedia&&matchMedia('(pointer:coarse)').matches?'Drag to rotate, pinch to zoom.':'Drag the room to rotate, scroll to zoom.')+' Leave boxes blank or choose Off to hide items.</p>'
+'<div class="vwrap"><div class="vl"><div class="vcv"><div style="margin:4px 0 8px"><button type="button" id="v_b1">Golfer view</button> <button type="button" id="v_b2">Corner</button> <button type="button" id="v_b3">Top</button> <button type="button" id="v_b4">Side</button> <button type="button" id="v_b5">Zoom +</button> <button type="button" id="v_b6">Zoom -</button></div>'
+'<canvas id="v_cv" style="width:100%;max-width:720px;display:block;touch-action:none;cursor:grab;border:1px solid #ccc;border-radius:8px"></canvas></div><div id="v_out"></div></div>'
+'<div class="vr">'
+'<details open><summary>Space type</summary><div class="r2"><div><label>Space</label><select id="v_space"><option value="home">Home room</option><option value="garage">Garage</option></select></div><div id="v_gszw" style="display:none"><label>Garage size</label><select id="v_gsz"><option value="1">1-car (12 x 24 ft)</option><option value="2">2-car (24 x 24 ft)</option><option value="3">3-car (36 x 24 ft)</option></select></div></div><p class="note">Choosing Garage fills in room width, depth, and a 10 ft ceiling. You can still edit them.</p>'
+'<div id="v_garbox" style="display:none"><div class="r2"><div><label>Door opener</label><select id="v_gop"><option value="ceil">On the ceiling</option><option value="wall">On the wall</option><option value="none">No opener</option></select></div><div><label>Lowest door part (ft)</label><input id="v_glow" type="number" step="0.1" min="0" inputmode="decimal"></div></div>'
+'<div class="r2"><div><label>While you play</label><select id="v_gdoor"><option value="shut">Door shut</option><option value="open">Door open</option><option value="fixed">Door and tracks removed</option></select></div><div><label>Car parked after</label><select id="v_gpark"><option value="">No car</option><option value="sc">Small car</option><option value="mc">Mid-size car</option><option value="ms">Mid-size SUV</option><option value="fs">Full-size SUV</option><option value="ct">Crew cab truck</option></select></div></div>'
+'<p class="note">Open the door, then measure from the floor to the lowest track, opener or door panel.</p></div></details>'
+'<details open><summary>Sim position</summary><p class="note">Moves the screen, projector, hitting area, mat, turf, launch monitor and golfer together. Hold an arrow to keep moving.</p><input id="v_shift" type="hidden"><input id="v_fwd" type="hidden"><div style="display:grid;grid-template-columns:repeat(3,44px);gap:4px;justify-content:center;margin:8px 0"><span></span><button type="button" id="v_mv_u" title="Toward the screen wall">&#9650;</button><span></span><button type="button" id="v_mv_l" title="Left">&#9664;</button><button type="button" id="v_mv_c" title="Center the sim">&#9679;</button><button type="button" id="v_mv_r" title="Right">&#9654;</button><span></span><button type="button" id="v_mv_d" title="Toward the back wall">&#9660;</button><span></span></div><p class="note" style="text-align:center;margin:0">Left and right are from the golfer facing the screen.</p></details>'
+'<details><summary>Golfer, hitting area and turf</summary><div class="r2"><div><label>Golfer</label><select id="v_hand"><option value="r">Right-handed</option><option value="l">Left-handed</option></select></div><div><label>Sample turf and mat</label><select id="v_sample"><option value="on">Shown</option><option value="off">Off</option></select></div></div>'
+'<div class="r2"><div><label>Hitting area width (ft)</label><input id="v_hw" type="number" step="0.5" placeholder="ft"></div><div><label>Hitting area depth (ft)</label><input id="v_hd" type="number" step="0.5" placeholder="ft"></div></div><div class="r2"><div><label>Turf width (ft)</label><input id="v_tw" type="number" step="0.5" placeholder="ft"></div><div><label>Turf depth (ft)</label><input id="v_td" type="number" step="0.5" placeholder="ft"></div></div><label>Turf position</label><select id="v_tp"><option value="front">Front, by the screen</option><option value="center">Centered in room</option><option value="back">Back, by the rear wall</option></select><label>Putting turf product</label><select id="v_turfp"><option value="">Default look</option>'+TURFS.map((t,i)=>'<option value="'+i+'">'+t[0]+' - '+$$(t[1])+' ('+t[2]+')</option>').join('')+'</select><label>Hitting mat</label><select id="v_matp"><option value="">None</option>'+MATS.map((q,i)=>'<option value="'+i+'">'+q.n+' - '+$$(q.p)+' ('+(Math.round(q.w*10)/10)+' x '+(Math.round(q.d*10)/10)+' ft)</option>').join('')+'</select><label>Mat orientation</label><select id="v_matrot"><option value="n">As listed (first number across)</option><option value="r">Rotated 90 degrees</option></select></details>'
+'<details><summary>Flooring</summary><p class="note">Pick a floor to see how it looks around your turf.</p><label>Floor type</label><select id="v_floor"><option value="wood" selected>Medium oak planks</option><option value="oak">Light oak planks</option><option value="walnut">Dark walnut planks</option><option value="concrete">Raw concrete (garage)</option><option value="polished">Polished concrete</option><option value="epoxy">Gray epoxy flake</option><option value="rubber">Black rubber gym flooring</option><option value="foam">Interlocking gym tiles</option><option value="carpet">Gray carpet</option></select></details>'
+'<details><summary>Projector</summary><label>Projector model</label><select id="v_pjsel"><option value="auto">Use my pick from the cost list</option>'+(typeof PJ!=='undefined'?PJ:[]).map((p,i)=>'<option value="'+i+'">'+p[0]+'</option>').join('')+'</select><div class="r2"><div><label>Drop from ceiling (in)</label><input id="v_pdrop" type="number" step="1" value="8"></div><div><label>Distance from screen (ft)</label><input id="v_pdist" type="number" step="0.5" placeholder="auto"></div></div></details>'
+'<details><summary>Launch monitor and enclosure</summary><div class="r2"><div><label>Enclosure frame and side nets</label><select id="v_enc"><option value="on">On</option><option value="off">Off</option></select></div><div><label>Launch monitor</label><select id="v_lm"><option value="off">Off</option><option value="behind">Behind the ball (radar)</option><option value="beside">Beside the ball (camera)</option><option value="over">Overhead (ceiling)</option></select></div></div>'
+'<div class="r2"><div><label>Distance behind ball (ft; negative = toward screen)</label><input id="v_lmoff" type="number" step="0.5" placeholder="auto"></div><div><label>Overhead drop (in)</label><input id="v_lmdrop" type="number" step="1" value="0"></div></div></details>'
+'<details><summary>Furniture</summary><p class="note">Walls are from the golfer\'s view facing the screen. Position is the item\'s center, in ft from the screen wall on side walls, or ft from the left wall on the back wall (blank = auto). From wall is the gap between the item and its wall.</p>'
+gr('v_couch','Couch',true)+gr('v_chair','Chair',true)+'<div class="r2"><div><label>Chair type</label><select id="v_chair_st"><option value="arm">Armchair</option><option value="desk">Office chair</option></select></div></div>'+gr('v_desk','Computer and desk',true)+'<div class="r2"><div><label>Computer setup</label><select id="v_desk_st"><option value="desk">Desk with monitor</option><option value="wall">Wall-mounted monitor and PC (saves floor space)</option></select></div></div>'+gr('v_fridge','Mini fridge',true)+gr('v_rack','Bag rack',true)+gr('v_crack','Golf club rack (wall mounted)',false)+gr('v_door','Door',false)+'</details>'
+'<details><summary>Vehicles (garage or room)</summary><p class="note">Up to four vehicles. Position is the vehicle\'s center in ft from the left wall (blank = auto bay). Gap is the distance from the door (back) wall.</p>'+vh(1)+vh(2)+vh(3)+vh(4)+'</details>'
+'<details><summary>Garage storage</summary>'+STUI()+'</details>'
+'<details><summary>Wall decor</summary><p class="note">Walls are from the golfer\'s view facing the screen. Position is the picture\'s center, in ft from the screen wall on side walls, or ft from the left wall on the back wall (blank = auto). Height is the center of the picture above the floor.</p><div class="r2"><div><label>Baseboards and crown molding</label><select id="v_trim"><option value="on">On</option><option value="off">Off</option></select></div><div><label>Dark screen wall</label><select id="v_acc"><option value="on">On</option><option value="off">Off</option></select></div></div>'+ar('v_a1','Picture 1')+ar('v_a2','Picture 2')+ar('v_a3','Picture 3')+'</details>'
+'<details><summary>Foam protection panels</summary><p class="note">2 x 2 ft panels. Ceiling and walls each start at the screen wall and run back toward the golfer, with their own distances. The ceiling can also be narrower than the room and shifted left or right. Wall panels start at the floor and stack up. Panels at the end of a zone, or at the edge of the room, are cut to fit and shown in a lighter shade.</p><div class="r2"><div><label>Ceiling panels</label><select id="v_fc"><option value="off">Off</option><option value="on">On</option></select></div><div><label>Ceiling: distance back from screen wall (ft)</label><input id="v_fd" type="number" step="0.5" value="8"></div></div><div class="r2"><div><label>Ceiling width (ft, blank = wall to wall)</label><input id="v_fw" type="number" step="0.5" placeholder="full"></div><div><label>Ceiling shift (ft)</label><input id="v_fc_sh" type="number" step="0.25" placeholder="0"></div></div><div class="r2"><div><label>Left wall panels</label><select id="v_fl"><option value="off">Off</option><option value="on">On</option></select></div><div><label>Right wall panels</label><select id="v_fr"><option value="off">Off</option><option value="on">On</option></select></div></div><div class="r2"><div><label>Walls: distance back from screen wall (ft)</label><input id="v_fdw" type="number" step="0.5" value="8"></div><div><label>Walls: height up from floor (ft, blank = full wall)</label><input id="v_fh" type="number" step="0.5" placeholder="full"></div></div><div class="r2"><div><label>Panel thickness (in)</label><input id="v_ft" type="number" step="0.5" value="2"></div></div></details>'
+'<details><summary>Blackout curtains</summary><p class="note">Walls are from the golfer view facing the screen. Shift moves a curtain toward the back wall on side walls, or toward the right on the front and back walls. 118 in is 9.8 ft.</p>'+cg('v_cf','Behind the screen','Left end','Right end')+cg('v_cl','Left wall','Screen end','Back end')+cg('v_cr','Right wall','Screen end','Back end')+cg('v_cb','Back wall','Left end','Right end')+'</details>'
+'</div></div>';
$('sizes').insertAdjacentElement('afterend',card);
(function nudgeify(){
const DEF={v_hw:5,v_hd:5,v_tw:8,v_td:10,v_pdist:12};
const NAME={v_lmoff:'Launch monitor position',v_pdist:'Distance from screen',v_pdrop:'Drop from ceiling',v_lmdrop:'Overhead drop',v_fd:'Ceiling panel length',v_fw:'Ceiling panel width',v_fc_sh:'Ceiling shift left / right',v_fdw:'Wall panel length',v_fh:'Wall panel height',v_ft:'Panel thickness',v_hw:'Hitting area width',v_hd:'Hitting area depth',v_tw:'Turf width',v_td:'Turf depth'};
const SUF={_pos:'Position',_gap:'Distance from wall',_len:'Length',_mt:'Mount height',_sh:'Shift',_dr:'Drop',_ht:'Height'};
const kind=id=>/_(pos|sh)$/.test(id)?['\u25C0','\u25B6']:/_(ht|mt)$/.test(id)?['\u25BC','\u25B2']:/(_dr|pdrop|lmdrop|pdist|lmoff)$/.test(id)?['\u25B2','\u25BC']:['\u2212','+'];
const KEEP={v_pdist:1,v_pdrop:1,v_lmoff:1,v_lmdrop:1,v_tw:1,v_td:1};
const stepOf=(id,s)=>/_(pos|sh|gap)$|pdist$|lmoff$/.test(id)?0.25:(s||0.5);
const neg=id=>/_sh$|lmoff$/.test(id);
card.querySelectorAll('input[type="number"]:not(#v_glow)').forEach(inp=>{
const id=inp.id,wrap=inp.parentElement,lab=wrap&&wrap.querySelector('label');
if(!id||!lab)return;
const sfx=Object.keys(SUF).find(k=>id.endsWith(k));
if(!KEEP[id])lab.textContent=NAME[id]||(sfx&&!/^v_vh/.test(id)||sfx?SUF[sfx]:lab.textContent.replace(/\s*\([^)]*\)/g,''));
if(/^v_vh\d_gap$/.test(id))lab.textContent='Distance from door wall';
const def=inp.hasAttribute('value')?inp.getAttribute('value'):'';
const st=parseFloat(inp.getAttribute('step'))||0.5,step=stepOf(id,st),k=kind(id);
if(!KEEP[id])inp.type='hidden';
const box=document.createElement('span');box.className='nz';box.style.cssText='display:inline-flex;gap:4px;align-items:center';
const mk=(txt,tt)=>{const b=document.createElement('button');b.type='button';b.textContent=txt;b.title=tt;b.style.minWidth='34px';box.appendChild(b);return b;};
const bm=mk(k[0],'Less'),bp=mk(k[1],'More'),br=mk('\u21BA','Reset');
const go=d=>{
let cur=parseFloat(inp.value);
let first=false;if(isNaN(cur)){first=AUTO[id]==null&&DEF[id]!=null;cur=AUTO[id]!=null?AUTO[id]:(DEF[id]!=null?DEF[id]:(/_ht$/.test(id)?5.2:0));}
if(first&&d>0){inp.value=cur;draw();return;}
let nv=Math.round((cur+d*step)*100)/100;
if(!neg(id)&&nv<0)nv=0;
if(nv<=0&&!neg(id)&&inp.hasAttribute('placeholder')&&!def)nv='';
if(nv<=0&&/_gap$/.test(id)&&!/^v_vh/.test(id))nv='';
inp.value=nv;draw();};
const hold=(b,d)=>{let t=null,iv=null;const stop=()=>{clearTimeout(t);clearInterval(iv);t=iv=null;};
b.addEventListener('pointerdown',e=>{e.preventDefault();go(d);t=setTimeout(()=>{iv=setInterval(()=>go(d),90);},350);});
['pointerup','pointerleave','pointercancel'].forEach(n=>b.addEventListener(n,stop));b.addEventListener('contextmenu',e=>e.preventDefault());};
hold(bm,-1);hold(bp,1);
br.addEventListener('click',()=>{inp.value=def;draw();});
if(id==='v_pdist'||id==='v_lmoff'){const tg=document.createElement('label');tg.title='Show a distance line in the 3D view';tg.style.cssText='display:inline-flex;align-items:center;gap:3px;margin:0;font-size:.72rem;cursor:pointer';const cb=document.createElement('input');cb.type='checkbox';cb.id=id==='v_pdist'?'v_pdim':'v_lmdim';cb.style.cssText='width:auto;margin:0';tg.appendChild(cb);tg.appendChild(document.createTextNode('Line'));box.appendChild(tg);}
if(KEEP[id]){const row=document.createElement('div');row.style.cssText='display:flex;gap:6px;align-items:center;flex-wrap:wrap';inp.parentElement.insertBefore(row,inp);row.appendChild(inp);row.appendChild(box);inp.style.width='92px';}else inp.insertAdjacentElement('afterend',box);
});
})();


let S=null,yaw=0.7,pitch=0.45,zoom=1,err='',FIT=null;
let T=null,ren=null,scene=null,cam=null,grp=null,hemi=null,pl=null,fill=null,B3=false,WW=0,DD=0,WH=0;
let shadowDirty=true;
const TX={};

let dl=null;
function init3(){
ren=new T.WebGLRenderer({canvas:$('v_cv'),antialias:true});
ren.shadowMap.enabled=true;ren.shadowMap.autoUpdate=false;ren.shadowMap.type=T.PCFSoftShadowMap;
ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=EXPO;
scene=new T.Scene();scene.background=new T.Color(0xe7e3dc);
cam=new T.PerspectiveCamera(40,1.5,0.5,500);
grp=new T.Group();scene.add(grp);
hemi=new T.HemisphereLight(0xffffff,0x8a8070,ENVI>0?0.85:1.2);scene.add(hemi);
pl=new T.PointLight(0xfff1dc,22,0,2);scene.add(pl);
dl=new T.DirectionalLight(0xfff1dc,1.65);dl.castShadow=true;dl.shadow.mapSize.set(HQ?4096:2048,HQ?4096:2048);dl.shadow.bias=-0.0004;dl.shadow.normalBias=0.04;dl.shadow.radius=4;scene.add(dl);scene.add(dl.target);fill=new T.PointLight(0xcfe0ff,0,0,2);scene.add(fill);
if(ENVI>0){try{const pm=new T.PMREMGenerator(ren),es=new T.Scene();
es.add(new T.Mesh(new T.BoxGeometry(14,8,14),new T.MeshBasicMaterial({color:0x8d9399,side:T.BackSide})));
const lp=(w,h,d,x,y,z,v)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:new T.Color(0xffffff).multiplyScalar(v)}));m.position.set(x,y,z);es.add(m);};
lp(4,0.1,4,-2.5,3.9,-1,7);lp(4,0.1,4,2.8,3.9,2,5);lp(0.1,3,5,-6.9,0.8,0,4);lp(5,2.4,0.1,0,1,-6.9,2.5);
scene.environment=pm.fromScene(es,0.03).texture;pm.dispose();}catch(e){scene.environment=null;}}
}
import(THREE_URL).then(m=>{T=m;try{init3();}catch(e){T=null;ren=null;err='Your browser could not start 3D graphics.';}draw();}).catch(()=>{err='The 3D engine could not load. Check your internet connection and refresh the page.';draw();});

const P3=(x,y,z)=>new T.Vector3(WW-x,z,y);
const RGC={};let RGN=0;
function rbox(w,h,d,rm){
const mn=Math.min(w,h,d);
if(!(RB>0)||mn<0.08)return new T.BoxGeometry(w,h,d);
const r=Math.min(rm*RB,mn*0.3),key=w.toFixed(3)+'_'+h.toFixed(3)+'_'+d.toFixed(3)+'_'+r.toFixed(3);
if(RGC[key])return RGC[key];
const hw=w/2-r,hh=h/2-r,sh=new T.Shape();
sh.moveTo(-hw,-hh);sh.lineTo(hw,-hh);sh.lineTo(hw,hh);sh.lineTo(-hw,hh);sh.closePath();
const dp=Math.max(d-2*r,0.001);
const g=new T.ExtrudeGeometry(sh,{depth:dp,bevelEnabled:true,bevelThickness:r,bevelSize:r,bevelSegments:HQ?3:2,curveSegments:1});
g.translate(0,0,-dp/2);
if(++RGN>500){for(const k in RGC)delete RGC[k];RGN=0;}
RGC[key]=g;return g;}
const std=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:0.8,metalness:0,envMapIntensity:ENVI},o||{}));
function addBox(x0,y0,z0,x1,y1,z1,c,o){
if(!B3)return null;
const m=new T.Mesh(rbox(Math.max(Math.abs(x1-x0),0.01),Math.max(Math.abs(z1-z0),0.01),Math.max(Math.abs(y1-y0),0.01),0.04),std(c,o));
m.position.copy(P3((x0+x1)/2,(y0+y1)/2,(z0+z1)/2));m.castShadow=true;m.receiveShadow=true;grp.add(m);return m;}
function label(s,x,y,z){
return;
}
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
// soft tone patches that wrap around the edges, so repeats never show a seam
function mottle(g,n,rad,a){
for(let i=0;i<n;i++){const x=Math.random()*512,y=Math.random()*512,r=rad*(0.5+Math.random()),v=Math.random()<0.5?0:255;
for(const ox of [-512,0,512])for(const oy of [-512,0,512]){const px=x+ox,py=y+oy;if(px+r<0||px-r>512||py+r<0||py-r>512)continue;
const gr=g.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,'rgba('+v+','+v+','+v+','+a+')');gr.addColorStop(1,'rgba('+v+','+v+','+v+',0)');g.fillStyle=gr;g.fillRect(px-r,py-r,r*2,r*2);}}}
function wallTex(){
if(TX.wall)return TX.wall;
const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');
g.fillStyle='#f3f3f3';g.fillRect(0,0,512,512);mottle(g,90,70,0.016);
for(let i=0;i<9000;i++){g.fillStyle=i%2?'rgba(255,255,255,0.35)':'rgba(0,0,0,0.07)';g.fillRect(Math.random()*512,Math.random()*512,2,2);}
const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return TX.wall=t;}
function floorTex(k){
if(k==='wood')return{t:woodTex(),s:6,r:0.65};
const S={oak:6,walnut:6,concrete:8,polished:8,epoxy:6,rubber:6,carpet:6,foam:4},RR={oak:0.6,walnut:0.55,concrete:0.92,polished:0.25,epoxy:0.3,rubber:0.9,carpet:1,foam:0.85};
const key='fl_'+k;
if(!TX[key]){
const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');const R=Math.random;
const noise=(n,cols,sz,a)=>{for(let i=0;i<n;i++){g.fillStyle=cols[(R()*cols.length)|0];g.globalAlpha=a;g.fillRect(R()*512,R()*512,sz*(0.5+R()),sz*(0.5+R()));}g.globalAlpha=1;};
const plank=(hh,ss,l0,l1)=>{const n=8,ph=512/n;for(let i=0;i<n;i++){g.fillStyle='hsl('+hh+','+(ss+R()*8)+'%,'+(l0+R()*l1)+'%)';g.fillRect(0,i*ph,512,ph);for(let q=0;q<70;q++){g.fillStyle='rgba(40,25,10,'+(R()*0.09)+')';g.fillRect(R()*512,i*ph+R()*ph,40+R()*120,1);}g.fillStyle='rgba(20,12,5,0.5)';g.fillRect(0,i*ph,512,2);g.fillRect((i*173)%512,i*ph,2,ph);}};
const joints=()=>{g.strokeStyle='rgba(30,30,30,0.55)';g.lineWidth=3;g.strokeRect(0,0,512,512);};
if(k==='oak')plank(36,48,60,10);
else if(k==='walnut')plank(22,34,24,9);
else if(k==='concrete'){g.fillStyle='#909294';g.fillRect(0,0,512,512);mottle(g,70,80,0.035);mottle(g,240,18,0.03);noise(2600,['#77797c','#a7a9ab'],2,0.45);g.fillStyle='rgba(40,40,40,0.3)';g.fillRect(0,0,512,2);g.fillRect(0,0,2,512);}
else if(k==='polished'){g.fillStyle='#a9abae';g.fillRect(0,0,512,512);mottle(g,60,100,0.04);mottle(g,160,30,0.025);noise(700,['#96989c','#bcbec1'],2,0.35);g.fillStyle='rgba(40,40,40,0.22)';g.fillRect(0,0,512,2);g.fillRect(0,0,2,512);}
else if(k==='epoxy'){g.fillStyle='#6c7076';g.fillRect(0,0,512,512);noise(6000,['#ffffff','#2a2d31','#9aa0a8','#4b4f55','#c9ccd0'],4,0.8);}
else if(k==='rubber'){g.fillStyle='#26282b';g.fillRect(0,0,512,512);noise(3500,['#34373b','#1c1e20','#3f4347'],3,0.8);noise(160,['#b84a3a','#d9d9d9'],3,0.9);}
else if(k==='carpet'){g.fillStyle='#5b5f68';g.fillRect(0,0,512,512);noise(16000,['#4f535b','#666a73','#575b63','#6d717a'],2,0.6);}
else{g.fillStyle='#34373c';g.fillRect(0,0,512,512);noise(4000,['#2a2c30','#3d4046','#303338'],3,0.7);g.strokeStyle='rgba(10,10,12,0.9)';g.lineWidth=4;for(let i=0;i<=2;i++){g.beginPath();g.moveTo(i*256,0);g.lineTo(i*256,512);g.stroke();g.beginPath();g.moveTo(0,i*256);g.lineTo(512,i*256);g.stroke();}}
const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;TX[key]=t;}
return{t:TX[key],s:S[k]||6,r:RR[k]||0.65};}
let COURSE=null,COURSE_TRY=false;
function courseImg(){
if(COURSE_TRY)return COURSE;
COURSE_TRY=true;
try{const im=new Image();
im.onload=function(){COURSE=im;Object.keys(TX).forEach(function(k){if(k.indexOf('scr:')===0)delete TX[k];});try{draw();}catch(e){}};
var tried=0;im.onerror=function(){if(tried++===0){im.src='course.png';}else{COURSE=null;}};
im.src='course.jpg';}catch(e){}
return COURSE;}
function screenTex(ar){
const im=courseImg();
if(im&&ar>0){
const key='scr:'+Math.round(ar*100);
if(TX[key])return TX[key];
const t=new T.CanvasTexture(im),ia=im.width/im.height;
t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
if(ar>ia){const r=ia/ar;t.repeat.set(1,r);t.offset.set(0,(1-r)*0.5);}
else{const r=ar/ia;t.repeat.set(r,1);t.offset.set((1-r)/2,0);}
TX[key]=t;return t;}
if(TX.scr)return TX.scr;
const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');
let gd=g.createLinearGradient(0,0,0,512);gd.addColorStop(0,'#6fa9e0');gd.addColorStop(0.55,'#cfe6fa');gd.addColorStop(1,'#e8f3fb');g.fillStyle=gd;g.fillRect(0,0,512,512);
g.fillStyle='#4f8a4a';g.beginPath();g.moveTo(0,300);for(let x=0;x<=512;x+=32)g.lineTo(x,285-Math.sin(x*0.03)*18-Math.random()*8);g.lineTo(512,512);g.lineTo(0,512);g.fill();
g.fillStyle='#2f6a2c';for(let i=0;i<26;i++){const x=Math.random()*512,h=30+Math.random()*34;g.beginPath();g.moveTo(x,300);g.lineTo(x-10,300);g.lineTo(x-5,300-h);g.lineTo(x,300-h-8);g.lineTo(x+5,300-h);g.lineTo(x+10,300);g.fill();}
gd=g.createLinearGradient(0,300,0,512);gd.addColorStop(0,'#5aa84a');gd.addColorStop(1,'#2f7a2c');g.fillStyle=gd;g.beginPath();g.moveTo(190,300);g.lineTo(330,300);g.lineTo(512,512);g.lineTo(0,512);g.fill();
g.fillStyle='rgba(255,255,255,0.08)';for(let i=0;i<8;i++){g.fillRect(0,320+i*i*3.2,512,i*2);}
const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;TX.scr=t;return t;}
function netTex(){
if(TX.net)return TX.net;
const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');
g.strokeStyle='rgba(22,24,28,0.95)';g.lineWidth=5;
g.beginPath();g.moveTo(32,0);g.lineTo(64,32);g.lineTo(32,64);g.lineTo(0,32);g.lineTo(32,0);g.stroke();
const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;TX.net=t;return t;}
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
function clearGrp(){shadowDirty=true;
while(grp.children.length){const o=grp.children[0];grp.remove(o);
o.traverse(n=>{if(n.geometry)n.geometry.dispose();if(n.material){const ms=Array.isArray(n.material)?n.material:[n.material];ms.forEach(m=>{if(n.isSprite&&m.map)m.map.dispose();m.dispose();});}});}}
function taper(g,a,b,r1,r2,c,sz){
const d=new T.Vector3().subVectors(b,a),len=Math.max(d.length(),0.001);
const m=new T.Mesh(new T.CylinderGeometry(r2,r1,len,24,1),std(c,{roughness:0.75}));
m.position.copy(a).add(b).multiplyScalar(0.5);
m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());
if(sz)m.scale.z=sz;m.castShadow=true;g.add(m);
[[a,r1],[b,r2]].forEach(e=>{const s=new T.Mesh(new T.SphereGeometry(e[1],20,14),std(c,{roughness:0.75}));s.position.copy(e[0]);if(sz)s.scale.z=sz;s.castShadow=true;g.add(s);});
return m;}
function buildGolfer(gxb,gy,hs,gh){
const h=gh,V=(x,y,z)=>new T.Vector3(x,y,z),G=new T.Group();
G.position.copy(P3(gxb,gy,0));G.rotation.y=hs===1?0:Math.PI;
const shirt=0x2f6fa8,collar=0x3b80bd,pants=0xc2b08a,skin=0xe0b48a,hair=0x4a3626;
const beltC=0x3a2a1e,gold=0xd4b24c,capW=0xf6f6f6,capN=0x1d2b4a,glove=0xf7f7f7;
const tp=(a,b,r1,r2,c,s)=>taper(G,a,b,r1*h,r2*h,c,s);
const el=(p,rx,ry,rz,c,ry2,o)=>{const m=new T.Mesh(new T.SphereGeometry(1,24,16),std(c,Object.assign({roughness:0.7},o||{})));m.position.copy(p);m.scale.set(rx*h,ry*h,rz*h);if(ry2)m.rotation.y=ry2;m.castShadow=true;G.add(m);return m;};
const lerp=(a,b,t)=>new T.Vector3().lerpVectors(a,b,t);
const band=(a,b,r,c,sz,o)=>{const d=new T.Vector3().subVectors(b,a);const m=new T.Mesh(new T.CylinderGeometry(r*h,r*h,d.length(),28,1),std(c,Object.assign({roughness:0.6},o||{})));m.position.copy(a).add(b).multiplyScalar(0.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());if(sz)m.scale.z=sz;m.castShadow=true;G.add(m);return m;};
const hip=V(-0.09*h,0.53*h,0);
const waist=V(hip.x+0.12*h*0.588,hip.y+0.12*h*0.809,0);
const chest=V(waist.x+0.17*h*0.643,waist.y+0.17*h*0.766,0);
const nb=V(chest.x+0.02*h,chest.y+0.045*h,0),nt=V(nb.x+0.03*h,nb.y+0.055*h,0);
// one smooth skin through a row of cross-sections: [point, half width, half depth, color, fold]
const loft=(secs,rough,parent)=>{
const N=28,sub=5,R=[],cr=(a,b,c,d,t)=>0.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
for(let i=0;i<secs.length-1;i++){const p0=secs[Math.max(i-1,0)],p1=secs[i],p2=secs[i+1],p3=secs[Math.min(i+2,secs.length-1)];
if(p1[0].distanceTo(p2[0])<1e-5){R.push([p1[0],p1[1],p1[2],p1[3],0],[p2[0],p2[1],p2[2],p2[3],0]);continue;}
for(let k=0;k<sub;k++){const t=k/sub,f=j=>cr(p0[0].getComponent(j),p1[0].getComponent(j),p2[0].getComponent(j),p3[0].getComponent(j),t);
R.push([V(f(0),f(1),f(2)),Math.max(cr(p0[1],p1[1],p2[1],p3[1],t),0.001),Math.max(cr(p0[2],p1[2],p2[2],p3[2],t),0.001),p1[3],(p1[4]||0)*(1-t)+(p2[4]||0)*t]);}}
R.push(secs[secs.length-1]);
const pos=[],col=[],idx=[],tg=V(0,1,0),side=V(0,0,1),front=V(1,0,0),C=new T.Color();
R.forEach((r,i)=>{const d=new T.Vector3().subVectors(R[Math.min(i+1,R.length-1)][0],R[Math.max(i-1,0)][0]);if(d.lengthSq()>1e-8)tg.copy(d.normalize());
side.set(0,0,1).addScaledVector(tg,-tg.z).normalize();front.crossVectors(tg,side).normalize();C.set(r[3]);
for(let j=0;j<=N;j++){const a=j/N*Math.PI*2,w=1+(r[4]||0)*Math.sin(i*1.9+a*3)*Math.sin(i*0.8-a*2);
const q=r[0].clone().addScaledVector(side,Math.cos(a)*r[1]*h*w).addScaledVector(front,Math.sin(a)*r[2]*h*w);
pos.push(q.x,q.y,q.z);col.push(C.r,C.g,C.b);}});
for(let i=0;i<R.length-1;i++)for(let j=0;j<N;j++){const a=i*(N+1)+j,b=a+1,c=a+N+1,d=c+1;idx.push(a,b,c,b,d,c);}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();
const m=new T.Mesh(g,std(0xffffff,{vertexColors:true,roughness:rough}));m.castShadow=true;m.receiveShadow=true;(parent||G).add(m);return m;};
const at=(p,x,y,z)=>V(p.x+x*h,p.y+y*h,p.z+z*h);
// torso: seat, belt, waist, ribcage and shoulders in one piece
const b0=lerp(hip,waist,0.42),b1=lerp(hip,waist,0.57);
loft([[at(hip,-0.005,-0.065,0),0.01,0.008,pants],[at(hip,-0.008,-0.045,0),0.075,0.05,pants],[at(hip,-0.014,-0.008,0),0.1,0.072,pants,0.015],
[b0,0.09,0.062,pants,0.02],[b0,0.093,0.065,0x4a3827],[b1,0.09,0.062,0x4a3827],[b1,0.086,0.058,shirt,0.05],
[waist,0.083,0.056,shirt,0.06],[lerp(waist,chest,0.55),0.099,0.069,shirt,0.025],[at(chest,-0.006,0,0),0.114,0.076,shirt,0.01],
[at(chest,0.008,0.03,0),0.118,0.064,shirt],[at(chest,0.016,0.05,0),0.088,0.048,shirt],[at(nb,0.004,0.012,0),0.042,0.038,shirt],[at(nb,0.008,0.018,0),0.008,0.008,shirt]],0.82);
loft([[at(nb,-0.006,-0.005,0),0.034,0.034,skin],[lerp(nb,nt,0.5),0.028,0.029,skin],[at(nt,0.012,0.008,0),0.029,0.03,skin],[at(nt,0.02,0.02,0),0.01,0.01,skin]],0.6);
const bc=lerp(hip,waist,0.49),bk=new T.Mesh(new T.BoxGeometry(0.008*h,0.016*h,0.024*h),std(gold,{metalness:0.8,roughness:0.3}));bk.position.copy(at(bc,0.055,-0.04,0));bk.rotation.z=-0.62;G.add(bk);
// collar
const col3=new T.Mesh(new T.TorusGeometry(0.032*h,0.0055*h,10,32),std(0x285f91,{roughness:0.8}));col3.position.copy(at(nb,0.008,0.014,0));col3.rotation.set(Math.PI/2,0,0);col3.rotateY(-0.5);col3.scale.set(1,1.08,1);col3.castShadow=true;G.add(col3);
const grip=V(0.19*h,0.44*h,0);
const lead=hs===1?-1:1;
const HEADP=V(2.45,0.075,0.11),hdir=new T.Vector3().subVectors(grip,HEADP).normalize();
// head, tilted to look down at the ball
const hd=V(nt.x+0.034*h,nt.y+0.032*h,0),HD=new T.Group();HD.position.copy(hd);HD.rotation.z=-0.3;G.add(HD);
const P=(x,y,z)=>V(x*h,y*h,z*h);
loft([[P(0.03,-0.066,0),0.004,0.004,skin],[P(0.022,-0.061,0),0.02,0.022,skin],[P(0.012,-0.046,0),0.034,0.039,skin],[P(0.004,-0.026,0),0.041,0.05,skin],[P(0,-0.004,0),0.045,0.055,skin],[P(-0.002,0.02,0),0.047,0.056,skin],[P(-0.006,0.042,0),0.043,0.052,skin],[P(-0.008,0.057,0),0.03,0.038,skin],[P(-0.008,0.064,0),0.004,0.004,skin]],0.6,HD);
const dot=(x,y,z,rx,ry,rz,c,o)=>{const m=new T.Mesh(new T.SphereGeometry(1,20,14),std(c,Object.assign({roughness:0.65},o||{})));m.position.copy(P(x,y,z));m.scale.set(rx*h,ry*h,rz*h);m.castShadow=true;HD.add(m);return m;};
dot(-0.013,0.012,0,0.053,0.054,0.049,hair,{roughness:0.95});
dot(0.052,-0.015,0,0.009,0.015,0.0075,skin);
dot(0.0485,-0.036,0,0.004,0.0035,0.013,0xb0735f);
[-1,1].forEach(s=>{dot(0.049,0.004,s*0.0175,0.0035,0.0036,0.0062,0x3a2c22,{roughness:0.3});dot(0.0525,0.0145,s*0.018,0.004,0.003,0.012,hair);
dot(-0.008,-0.006,s*0.0465,0.009,0.017,0.006,0xd5a37b);});
const HG=new T.Group();HG.position.copy(P(-0.004,0.028,0));HG.rotation.z=0.06;HD.add(HG);
const cap=new T.Mesh(new T.SphereGeometry(0.057*h,32,16,0,Math.PI*2,0,Math.PI*0.52),std(capW,{roughness:0.85}));cap.scale.set(1.08,0.82,0.94);cap.castShadow=true;HG.add(cap);
const tor=new T.Mesh(new T.TorusGeometry(0.0565*h,0.003*h,8,40),std(capN,{roughness:0.8}));tor.rotation.x=Math.PI/2;tor.position.y=-0.002*h;tor.scale.set(1.08,0.94,1);HG.add(tor);
const btn=new T.Mesh(new T.SphereGeometry(0.0055*h,10,8),std(capN));btn.position.set(0,0.047*h,0);HG.add(btn);
const bs=new T.Shape();bs.absarc(0,0,0.046*h,-Math.PI/2,Math.PI/2,false);
const bg=new T.ExtrudeGeometry(bs,{depth:0.004*h,bevelEnabled:true,bevelThickness:0.0015*h,bevelSize:0.0015*h,bevelSegments:2,curveSegments:24});bg.rotateX(-Math.PI/2);
const brim=new T.Mesh(bg,std(capN,{roughness:0.8}));brim.position.set(0.038*h,-0.004*h,0);brim.scale.set(1.15,1,1.02);brim.rotation.z=-0.12;brim.castShadow=true;HG.add(brim);
// hands: palm, four fingers wrapped round the grip, thumb down the shaft
const qa=new T.Quaternion().setFromUnitVectors(V(0,0,1),hdir);
const hand3=(c,col)=>{const H3=new T.Group();H3.position.copy(c);H3.quaternion.copy(qa);G.add(H3);
const mk=(geo,p,sc)=>{const m=new T.Mesh(geo,std(col,{roughness:0.65}));m.position.copy(p);if(sc)m.scale.copy(sc);m.castShadow=true;H3.add(m);return m;};
for(let k=0;k<4;k++)mk(new T.TorusGeometry(0.0085*h,(0.0062-k*0.0004)*h,8,20,Math.PI*1.7),V(0,0,(k-1.5)*0.0115*h));
return mk;};
[-1,1].forEach(s=>{
const isL=s===lead;
const sp=V(chest.x+0.03*h,chest.y+(isL?0.03:0.01)*h,s*0.095*h),c=isL?grip.clone():grip.clone().addScaledVector(hdir,-0.27);
const hand=c.clone().add(V(-0.008*h,0.008*h,s*0.014*h));
const mid=lerp(sp,hand,0.5),elb=V(mid.x-0.015*h,mid.y-0.012*h,mid.z+s*0.022*h),hem=lerp(sp,elb,0.66);
loft([[lerp(sp,chest,0.45),0.012,0.012,shirt],[lerp(sp,chest,0.15),0.036,0.036,shirt],[lerp(sp,elb,0.1),0.042,0.04,shirt],[lerp(sp,elb,0.38),0.035,0.034,shirt,0.03],[hem,0.031,0.031,shirt,0.02],[hem,0.0265,0.0265,skin],
[elb,0.025,0.025,skin],[lerp(elb,hand,0.22),0.0295,0.028,skin],[lerp(elb,hand,0.6),0.023,0.022,skin],[lerp(elb,hand,0.86),0.0155,0.017,skin],[hand,0.018,0.02,isL?glove:skin],[lerp(hand,c,0.6),0.012,0.015,isL?glove:skin]],0.65);
const hc=isL?glove:skin,mk=hand3(c,hc);
const th=new T.Mesh(new T.CapsuleGeometry(0.0062*h,0.03*h,4,10),std(hc,{roughness:0.65}));th.position.copy(c).add(V(0.012*h,0,-s*0.002*h)).addScaledVector(hdir,-0.012*h);th.quaternion.setFromUnitVectors(V(0,1,0),hdir);th.castShadow=true;G.add(th);
const hp=V(hip.x-0.004*h,hip.y-0.004*h,s*0.05*h),kn=V(0.04*h,0.30*h,s*0.1*h),ank=V(0.004*h,0.058*h,s*0.108*h);
loft([[at(ank,0,-0.016,0),0.02,0.022,pants],[at(ank,0,-0.014,0),0.033,0.036,pants],[at(ank,0,0.02,0),0.028,0.03,pants,0.09],[lerp(ank,kn,0.3),0.033,0.035,pants,0.03],[at(lerp(ank,kn,0.68),-0.008,0,0),0.039,0.041,pants],
[kn,0.036,0.037,pants,0.07],[lerp(kn,hp,0.3),0.047,0.047,pants,0.025],[lerp(kn,hp,0.72),0.059,0.06,pants],[lerp(kn,hp,0.93),0.05,0.056,pants],[at(hp,0,0.004,-s*0.004),0.02,0.022,pants]],0.85);
// golf shoe: shaped upper on a dark sole
const SH=new T.Group();SH.position.set(0.04*h,0,s*0.106*h);SH.rotation.y=s*(isL?-0.38:-0.12);SH.scale.set(0.9,0.95,0.93);G.add(SH);
const up=0xf4f4f2,sole=0x33363b;
loft([[P(-0.068,0.032,0),0.006,0.006,up],[P(-0.06,0.033,0),0.028,0.022,up],[P(-0.035,0.036,0),0.036,0.028,up],[P(0,0.036,0),0.037,0.028,up],[P(0.035,0.028,0),0.04,0.02,up],[P(0.065,0.023,0),0.036,0.015,up],[P(0.082,0.019,0),0.022,0.01,up],[P(0.087,0.017,0),0.003,0.003,up]],0.45,SH);
loft([[P(-0.072,0.009,0),0.008,0.004,sole],[P(-0.06,0.01,0),0.033,0.01,sole],[P(-0.02,0.01,0),0.039,0.01,sole],[P(0.04,0.01,0),0.044,0.01,sole],[P(0.075,0.01,0),0.035,0.01,sole],[P(0.091,0.011,0),0.006,0.004,sole]],0.8,SH);
});
const hands=grip.clone(),cp=HEADP,hosel=cp.clone().add(V(-0.115,0.1,0.02)),dc=new T.Vector3().subVectors(hands,hosel).normalize(),butt=hands.clone().addScaledVector(dc,0.32),gl2=butt.clone().addScaledVector(dc,-0.88);
const ccyl=(a,b,rt,rb,c,o)=>{const d=new T.Vector3().subVectors(b,a),m=new T.Mesh(new T.CylinderGeometry(rt,rb,d.length(),14),std(c,Object.assign({roughness:0.5},o||{})));m.position.copy(a).add(b).multiplyScalar(0.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize());m.castShadow=true;G.add(m);return m;};
ccyl(hosel,gl2,0.0075,0.0075,0xc9ced4,{metalness:0.8,roughness:0.25});
ccyl(gl2,butt,0.0185,0.0145,0x17181a,{roughness:0.9});
ccyl(gl2.clone().addScaledVector(dc,0.05),gl2.clone().addScaledVector(dc,0.08),0.0155,0.0155,0xb01020,{roughness:0.7});
const bcap=new T.Mesh(new T.SphereGeometry(0.0185,12,8),std(0x17181a,{roughness:0.9}));bcap.position.copy(butt);G.add(bcap);
const CH=new T.Group();CH.position.copy(cp);CH.rotation.x=0.6;G.add(CH);
const csh=new T.Shape();[[-0.14,0],[0.14,0.005],[0.15,0.045],[0.13,0.1],[-0.08,0.105],[-0.14,0.07]].forEach((q,i2)=>{if(i2)csh.lineTo(q[0],q[1]);else csh.moveTo(q[0],q[1]);});csh.closePath();
const ceg=new T.ExtrudeGeometry(csh,{depth:0.03,bevelEnabled:true,bevelThickness:0.01,bevelSize:0.008,bevelSegments:2});ceg.translate(0,-0.05,-0.015);
const blade=new T.Mesh(ceg,std(0xc3c8ce,{metalness:0.85,roughness:0.28}));blade.castShadow=true;CH.add(blade);
for(let i3=0;i3<6;i3++){const gv=new T.Mesh(new T.BoxGeometry(0.22,0.004,0.003),std(0x4a4f55,{roughness:0.6}));gv.position.set(0.02,-0.03+i3*0.014,-0.0275);CH.add(gv);}
const cav=new T.Mesh(new T.BoxGeometry(0.18,0.05,0.004),std(0x8d939a,{metalness:0.7,roughness:0.4}));cav.position.set(0.02,0.0,0.0275);CH.add(cav);
ccyl(cp.clone().add(V(-0.11,0.03,0.0)),hosel,0.011,0.011,0xc9ced4,{metalness:0.8,roughness:0.25});
grp.add(G);}
let DEC=[];
function artTex(i){
const k='art'+i;if(TX[k])return TX[k];
const c=document.createElement('canvas');c.width=320;c.height=240;const g=c.getContext('2d');
const sky=[['#f6b26b','#ffe3b3'],['#6aa7d8','#dff0fb'],['#2d3e57','#8aa1bd']][i];
let gd=g.createLinearGradient(0,0,0,240);gd.addColorStop(0,sky[0]);gd.addColorStop(0.6,sky[1]);g.fillStyle=gd;g.fillRect(0,0,320,240);
g.fillStyle=['#5b7f3a','#4f8a4a','#3d5a45'][i];g.beginPath();g.moveTo(0,150);g.quadraticCurveTo(120,110+i*10,320,150-i*15);g.lineTo(320,240);g.lineTo(0,240);g.fill();
g.fillStyle=['#7aa24a','#6dab5a','#547a5a'][i];g.beginPath();g.moveTo(0,190);g.quadraticCurveTo(160,150,320,200);g.lineTo(320,240);g.lineTo(0,240);g.fill();
g.strokeStyle='#f4f4f4';g.lineWidth=3;g.beginPath();g.moveTo(220-i*30,185);g.lineTo(220-i*30,110);g.stroke();
g.fillStyle='#d64545';g.beginPath();g.moveTo(220-i*30,110);g.lineTo(250-i*30,120);g.lineTo(220-i*30,130);g.fill();
g.fillStyle='#fff';g.beginPath();g.arc(120+i*20,215,5,0,6.3);g.fill();
const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;TX[k]=t;return t;}
function decorRoom(W,D,H){
DEC=[];
const put=(tag,m)=>{grp.add(m);DEC.push({tag:tag,mesh:m});return m;};
const bx=(tag,sx,sy,sz,x,y,z,c)=>{const m=new T.Mesh(new T.BoxGeometry(sx,sy,sz),std(c,{roughness:0.5}));m.position.set(x,y,z);m.receiveShadow=true;return put(tag,m);};
const WT=0xf3f1ec;
if($('v_acc').value==='on'){const acc=new T.Mesh(new T.PlaneGeometry(W,H),std(0x59606b,{roughness:0.95}));acc.position.set(W/2,H/2,0.006);acc.receiveShadow=true;put('zmin',acc);}
if($('v_trim').value==='on'){
const band=(h,d,y)=>{bx('zmin',W,h,d,W/2,y,d/2,WT);bx('zmax',W,h,d,W/2,y,D-d/2,WT);bx('xmin',d,h,D,d/2,y,D/2,WT);bx('xmax',d,h,D,W-d/2,y,D/2,WT);};
band(0.32,0.05,0.16);band(0.04,0.08,0.02);band(0.16,0.07,H-0.08);}
const cap=(tag,sx,sz,x,z)=>{const m=bx(tag,sx,0.14,sz,x,H+0.07,z,0xf4f2ed);m.material.roughness=0.8;m.receiveShadow=false;};
cap('zmin',W+0.32,0.16,W/2,-0.08);cap('zmax',W+0.32,0.16,W/2,D+0.08);cap('xmin',0.16,D,-0.08,D/2);cap('xmax',0.16,D,W+0.08,D/2);
const frame=(tag,w,h,px,py,pz,ry,tex)=>{
const g=new T.Group();g.position.set(px,py,pz);g.rotation.y=ry;
const f=new T.Mesh(new T.BoxGeometry(w,h,0.07),std(0x1b1b1e,{roughness:0.5}));f.position.z=0.035;f.castShadow=true;g.add(f);
const mt=new T.Mesh(new T.PlaneGeometry(w-0.14,h-0.14),std(0xf5f3ee,{roughness:0.9}));mt.position.z=0.0715;g.add(mt);
const im=new T.Mesh(new T.PlaneGeometry(w-0.5,h-0.5),new T.MeshStandardMaterial({map:tex,roughness:0.6}));im.position.z=0.073;g.add(im);
put(tag,g);};
const SZ={s:[1.8,1.3],m:[2.6,1.9],l:[3.4,2.2]};
['v_a1','v_a2','v_a3'].forEach((id,i)=>{
const wl=$(id).value;if(wl==='off')return;
const sz=SZ[$(id+'_sz').value]||SZ.m,w=sz[0],hh=sz[1];
const len=wl==='back'?W:D;
let p=v(id+'_pos');
if(isNaN(p))p=wl==='back'?[0.3,0.7,0.5][i]*W:[0.38,0.66,0.52][i]*D;AUTO[id+'_pos']=p;
p=Math.max(w/2+0.2,Math.min(p,len-w/2-0.2));
let ht=v(id+'_ht');if(isNaN(ht))ht=5.2;
ht=Math.max(hh/2+0.6,Math.min(ht,H-0.5-hh/2));
const tex=artTex(+$(id+'_img').value||0);
if(wl==='back')frame('zmax',w,hh,p,ht,D,Math.PI,tex);
else if(wl==='left')frame('xmin',w,hh,0,ht,p,Math.PI/2,tex);
else frame('xmax',w,hh,W,ht,p,-Math.PI/2,tex);});}


const VIN=1/12;
const VT={
sc:{n:'Small car',k:'hatch',L:165,W:67,H:59,wb:100,fo:31,R:12.6,gc:5.5,hf:34,bl:36,nz:27,dk:36,tw:0.62},
mc:{n:'Mid-size car',k:'sedan',L:190,W:73,H:57,wb:111,fo:36,R:13.2,gc:5.5,hf:35,bl:38,nz:28,dk:38,tw:0.68},
ms:{n:'Mid-size SUV',k:'suv',L:190,W:76,H:69,wb:110,fo:36,R:14.8,gc:7.5,hf:43,bl:45,nz:34,dk:46,tw:0.75},
fs:{n:'Full-size SUV',k:'suv',L:211,W:81,H:76,wb:121,fo:39,R:17,gc:8.5,hf:54,bl:56,nz:41,dk:56,tw:0.85},
ct:{n:'Crew cab truck',k:'truck',L:232,W:80,H:77,wb:145,fo:38,R:17.5,gc:9,hf:53,bl:54,nz:50,dk:51,tw:0.88},
mb:{n:'Motorcycle',k:'moto',L:95,W:36,H:47},
at:{n:'ATV',k:'atv',L:83,W:47,H:48},
sx:{n:'Side-by-side',k:'sxs',L:120,W:64,H:75}
};
const VCOL={white:0xf2f2f0,black:0x16181b,silver:0xaeb4ba,gray:0x50565d,red:0xa3192b,blue:0x1f4f9a,green:0x2f5d3a,orange:0xd9741a};
function vmat(c,o){return std(c,Object.assign({roughness:0.36,metalness:0.2},o||{}));}
function vglass(){return std(0x16212b,{roughness:0.06,metalness:0.1,transparent:true,opacity:0.9});}
function vadd(g,m,noShadow){m.castShadow=!noShadow;m.receiveShadow=true;g.add(m);return m;}
function vbox(g,sx,sy,sz,x,y,z,mat){const m=new T.Mesh(rbox(Math.abs(sx),Math.abs(sy),Math.abs(sz),0.035),mat);m.position.set(x,y,z);return vadd(g,m);}
function vcyl(g,p0,p1,r,mat){const a=new T.Vector3(p0[0],p0[1],p0[2]),b=new T.Vector3(p1[0],p1[1],p1[2]),d=b.clone().sub(a),len=Math.max(d.length(),0.001);const m=new T.Mesh(new T.CylinderGeometry(r,r,len,10),mat);m.position.copy(a.clone().add(b).multiplyScalar(0.5));m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize());return vadd(g,m);}
function vsph(g,r,sx,sy,sz,x,y,z,mat){const m=new T.Mesh(new T.SphereGeometry(r,20,14),mat);m.scale.set(sx,sy,sz);m.position.set(x,y,z);return vadd(g,m);}
function vchaikin(p,n){for(let k=0;k<n;k++){const q=[];for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];q.push([0.75*a[0]+0.25*b[0],0.75*a[1]+0.25*b[1]]);q.push([0.25*a[0]+0.75*b[0],0.25*a[1]+0.75*b[1]]);}p=q;}return p;}
function vext(g,pts,wd,mat,bev,sm,x,y,z){const p=sm?vchaikin(pts,sm):pts,sh=new T.Shape();p.forEach((q,i)=>{if(i)sh.lineTo(q[0],q[1]);else sh.moveTo(q[0],q[1]);});sh.closePath();const dp=Math.max(wd-2*bev,0.02);const ge=new T.ExtrudeGeometry(sh,{depth:dp,bevelEnabled:bev>0,bevelThickness:bev,bevelSize:bev,bevelSegments:2,curveSegments:6});ge.translate(0,0,-dp/2);const m=new T.Mesh(ge,mat);m.position.set(x||0,y||0,z||0);return vadd(g,m);}
function vfender(g,x,y,r,w,z,a0,a1,mat){const m=new T.Mesh(new T.CylinderGeometry(r,r,w,24,1,true,a0,a1-a0),mat);m.rotation.x=Math.PI/2;m.position.set(x,y,z);return vadd(g,m);}
function vcarwheel(g,x,R,z,tw){
const s=z>=0?1:-1,fz=s*(tw/2),tire=new T.Mesh(new T.CylinderGeometry(R,R,tw,40),std(0x161718,{roughness:0.92}));tire.rotation.x=Math.PI/2;tire.position.set(x,R,z);vadd(g,tire);
const rimM=vmat(0xcfd3d8,{roughness:0.2,metalness:0.6}),rr0=R*0.72;
const sw=new T.Mesh(new T.TorusGeometry(R*0.9,tw*0.09,8,40),std(0x2a2b2d,{roughness:0.9}));sw.position.set(x,R,z+fz);vadd(g,sw,true);
const rim=new T.Mesh(new T.CylinderGeometry(rr0,rr0,tw+0.05,36),rimM);rim.rotation.x=Math.PI/2;rim.position.set(x,R,z);vadd(g,rim,true);
const dsk=new T.Mesh(new T.CylinderGeometry(rr0*0.8,rr0*0.8,0.02,30),std(0x232527,{roughness:0.6,metalness:0.3}));dsk.rotation.x=Math.PI/2;dsk.position.set(x,R,z+s*(tw/2+0.03));vadd(g,dsk,true);
for(let i=0;i<5;i++){const a=i*Math.PI*2/5+0.3,sp=new T.Mesh(new T.BoxGeometry(rr0*0.78,rr0*0.2,0.03),rimM);sp.position.set(x+Math.cos(a)*rr0*0.42,R+Math.sin(a)*rr0*0.42,z+s*(tw/2+0.05));sp.rotation.z=a;vadd(g,sp,true);}
const cap=new T.Mesh(new T.CylinderGeometry(rr0*0.2,rr0*0.2,0.03,18),std(0x8a8e93,{roughness:0.3,metalness:0.6}));cap.rotation.x=Math.PI/2;cap.position.set(x,R,z+s*(tw/2+0.06));vadd(g,cap,true);}
function vflare(g,x,R,z,rr,tube,mat){const m=new T.Mesh(new T.TorusGeometry(rr,tube,8,28,Math.PI),mat);m.position.set(x,R,z);return vadd(g,m,true);}
function vknob(g,x,R,z,tw,rimR,rimCol){
const s=z>=0?1:-1,tire=new T.Mesh(new T.CylinderGeometry(R-0.07,R-0.07,tw,32),std(0x17181a,{roughness:0.95}));tire.rotation.x=Math.PI/2;tire.position.set(x,R,z);vadd(g,tire);
const lm=std(0x26282b,{roughness:0.95});
for(let i=0;i<20;i++){const a=i*Math.PI*2/20;[-1,1].forEach(h=>{const b=new T.Mesh(new T.BoxGeometry(0.1,0.14,tw*0.5),lm);b.position.set(x+Math.cos(a+h*0.08)*(R-0.03),R+Math.sin(a+h*0.08)*(R-0.03),z+h*tw*0.25);b.rotation.z=a+h*0.08;b.rotation.x=h*0.35;vadd(g,b,true);});}
for(const h of [-1,1]){const w=new T.Mesh(new T.TorusGeometry(R*0.78,0.06,8,36),lm);w.position.set(x,R,z+h*tw/2);vadd(g,w,true);}
const rim=new T.Mesh(new T.CylinderGeometry(rimR,rimR,tw+0.1,28),vmat(rimCol,{roughness:0.35,metalness:0.5}));rim.rotation.x=Math.PI/2;rim.position.set(x,R,z);vadd(g,rim,true);
const ring=new T.Mesh(new T.TorusGeometry(rimR*0.92,0.035,8,28),vmat(0xd2d6db,{roughness:0.2,metalness:0.7}));ring.position.set(x,R,z+s*(tw/2+0.05));vadd(g,ring,true);
for(let i=0;i<6;i++){const a=i*Math.PI/3,bt=new T.Mesh(new T.CylinderGeometry(0.035,0.035,0.05,8),vmat(0xd2d6db,{metalness:0.7,roughness:0.2}));bt.rotation.x=Math.PI/2;bt.position.set(x+Math.cos(a)*rimR*0.55,R+Math.sin(a)*rimR*0.55,z+s*(tw/2+0.07));vadd(g,bt,true);}
const hub=new T.Mesh(new T.CylinderGeometry(rimR*0.24,rimR*0.24,0.08,16),std(0x2e3135,{roughness:0.4,metalness:0.5}));hub.rotation.x=Math.PI/2;hub.position.set(x,R,z+s*(tw/2+0.06));vadd(g,hub,true);}
function vCar(sp,col){
const g=new T.Group(),k=sp.k,L=sp.L*VIN,Wd=sp.W*VIN,Ht=sp.H*VIN,wb=sp.wb*VIN,fo=sp.fo*VIN,R=sp.R*VIN,gc=sp.gc*VIN,hf=sp.hf*VIN,bl=sp.bl*VIN,nz=sp.nz*VIN,dk=sp.dk*VIN,tw=sp.tw;
const x0=-L/2,x1=L/2,fa=x1-fo,ra=fa-wb,rr=R+0.13,bLow=gc;
const paint=vmat(col,{roughness:0.3,metalness:0.25}),dark=vmat(0x1b1d20,{roughness:0.75,metalness:0.1}),chr=vmat(0xcfd4d9,{roughness:0.2,metalness:0.6}),glass=vglass();
let cowl,rfx,rrx,dkx,bedX=0;
if(k==='sedan'){cowl=x1-0.30*L;rfx=cowl-0.13*L;rrx=x0+0.34*L;dkx=x0+0.21*L;}
else if(k==='hatch'){cowl=x1-0.29*L;rfx=cowl-0.13*L;rrx=x0+0.13*L;dkx=x0+0.05*L;}
else if(k==='suv'){cowl=x1-0.27*L;rfx=cowl-0.12*L;rrx=x0+0.075*L;dkx=x0+0.03*L;}
else{cowl=x1-0.285*L;rfx=cowl-0.115*L;rrx=x0+0.37*L;dkx=rrx;bedX=x0+0.345*L;}
const pts=[[x0+0.05,bLow]];
const arch=cx=>{const sn=(gc-R)/rr,b=Math.abs(Math.asin(Math.max(-1,Math.min(1,sn)))),t0=Math.PI+b,t1=-b;for(let i=0;i<=16;i++){const t=t0+(t1-t0)*i/16;pts.push([cx+rr*Math.cos(t),R+rr*Math.sin(t)]);}};
arch(ra);arch(fa);
pts.push([x1-0.05,bLow]);pts.push([x1,bLow+0.5]);pts.push([x1,nz]);pts.push([x1-0.7,nz+0.2]);pts.push([cowl,hf]);pts.push([cowl+0.2,bl]);
if(k==='sedan'){pts.push([dkx,bl]);pts.push([x0+0.45,dk]);pts.push([x0,dk-0.12]);pts.push([x0,bLow+0.6]);}
else if(k==='truck'){const bf=sp.dk*VIN*0.78;sp._bf=bf;pts.push([bedX,bl]);pts.push([bedX,bf]);pts.push([x0+0.25,bf]);pts.push([x0,bf-0.15]);pts.push([x0,bLow+0.6]);}
else{pts.push([x0+0.15,bl]);pts.push([x0,bl-0.3]);pts.push([x0,bLow+0.6]);}
vext(g,pts,Wd,paint,0.09,1,0,0,0);
const gw=Wd*0.9,roofT=Ht-0.12,dTop=(k==='sedan'?dk+0.02:bl);
const gb=hf-0.08,gp=[[cowl,gb],[rfx,roofT],[rrx,roofT],[dkx,dTop],[dkx,gb]];
vext(g,gp,gw,glass,0.02,0,0,0,0);
vext(g,[[rfx-0.16,roofT-0.04],[rfx+0.02,Ht],[rrx-0.02,Ht],[rrx-0.12,roofT-0.04]],Wd*0.88,paint,0.04,1,0,0,0);
const pz=gw/2-0.04;
[-1,1].forEach(s=>{
vext(g,[[cowl-0.04,hf-0.1],[cowl+0.16,hf-0.1],[rfx+0.1,Ht-0.08],[rfx-0.14,Ht-0.08]],0.13,paint,0.02,0,0,0,s*pz);
vext(g,[[rrx+0.2,Ht-0.08],[rrx-0.22,Ht-0.08],[dkx-0.3,dTop-0.04],[dkx+0.12,dTop-0.04]],0.13,paint,0.02,0,0,0,s*pz);
const bx=(cowl+rrx)/2+0.05;
vbox(g,0.26,Ht-0.12-(bl-0.12),0.1,bx,(Ht-0.12+bl-0.12)/2,s*(pz+0.015),dark);
[cowl+0.55,bx,bx-(bx-rrx)*0.0-0.0].forEach((lx,ii)=>{if(ii<2)vbox(g,0.02,bl-gc-0.55,0.02,lx+(ii?0.13:0),(bl+gc+0.55)/2-0.05,s*(Wd/2+0.004),dark);});
const rdx=(k==='truck')?(bx-(bx-rrx)*0.7):(k==='sedan'?bx-1.55:bx-1.25);
vbox(g,0.02,bl-gc-0.55,0.02,rdx,(bl+gc+0.55)/2-0.05,s*(Wd/2+0.004),dark);
vbox(g,0.28,0.05,0.04,bx+0.55,bl-0.28,s*(Wd/2+0.02),chr);vbox(g,0.28,0.05,0.04,rdx+0.5,bl-0.28,s*(Wd/2+0.02),chr);
vbox(g,Math.abs(cowl+0.2-(x0+0.3)),0.035,0.03,(cowl+0.2+x0+0.3)/2,bl-0.04,s*(Wd/2+0.012),chr);
vbox(g,0.14,0.2,0.3,cowl+0.12,bl+0.28,s*(Wd/2+0.2),paint);vbox(g,0.06,0.06,0.2,cowl+0.14,bl+0.12,s*(Wd/2+0.08),dark);
vbox(g,L*0.48,0.14,0.06,(x0+x1)/2-0.1,gc+0.4,s*(Wd/2+0.01),dark);
const wz=Wd/2-tw/2-0.08;
vcarwheel(g,fa,R,s*wz,tw);vcarwheel(g,ra,R,s*wz,tw);{const ft=(k==='truck'||k==='suv')?0.08:0.045;vflare(g,fa,R,s*(Wd/2+0.012),rr+0.03,ft,dark);vflare(g,ra,R,s*(Wd/2+0.012),rr+0.03,ft,dark);}
[fa,ra].forEach(ax=>vbox(g,rr*2+0.06,R+rr-gc,Wd-2*tw-0.22,ax,(gc+R+rr)/2,0,dark));
vbox(g,0.05,0.2,0.55,x1-0.01,nz-0.18,s*(Wd/2-0.62),vmat(0xfff6dc,{emissive:0xfff0c0,emissiveIntensity:0.45,roughness:0.15}));
vbox(g,0.05,0.12,0.2,x1-0.01,bLow+0.2,s*(Wd/2-0.3),vmat(0xffffff,{emissive:0xfff0c0,emissiveIntensity:0.3}));
});
vbox(g,fa-ra,gc-0.2,Wd-0.5,(fa+ra)/2,(0.3+gc+0.1)/2,0,dark);
vbox(g,0.05,0.34,Wd*0.42,x1-0.005,nz-0.32,0,dark);vbox(g,0.05,0.2,Wd*0.58,x1-0.005,bLow+0.28,0,dark);vbox(g,0.07,0.1,Wd*0.88,x1-0.02,bLow+0.05,0,dark);vbox(g,0.07,0.1,Wd*0.88,x0+0.02,bLow+0.05,0,dark);
const tlY=k==='sedan'?dk-0.2:(k==='truck'?sp.dk*VIN-0.55:bl-0.55),tlH=(k==='sedan'||k==='hatch')?0.22:0.55;
[-1,1].forEach(s=>vbox(g,0.05,tlH,0.4,x0+0.005,tlY,s*(Wd/2-0.28),vmat(0xb01020,{emissive:0xc01020,emissiveIntensity:0.5,roughness:0.2})));
vbox(g,0.03,0.5,1.0,x0-0.005,bLow+0.85,0,vmat(0xf4f4ef,{roughness:0.6}));
if(k==='suv'){[-1,1].forEach(s=>vbox(g,L*0.36,0.06,0.07,(rfx+rrx)/2,Ht+0.05,s*(Wd*0.36),chr));}
if(k==='truck'){
const bf=sp._bf,rail=sp.dk*VIN;
[-1,1].forEach(s=>{vext(g,[[x0+0.02,bf-0.02],[bedX,bf-0.02],[bedX,rail],[x0+0.02,rail]],0.17,paint,0.03,0,0,0,s*(Wd/2-0.09));vbox(g,bedX-x0,0.06,0.2,(bedX+x0)/2,rail+0.02,s*(Wd/2-0.09),chr);});
vbox(g,0.17,rail-bf,Wd-0.3,x0+0.1,(rail+bf)/2,0,paint);vbox(g,0.18,0.12,Wd-0.3,x0+0.1,rail,0,chr);
vbox(g,bedX-x0-0.35,0.05,Wd-0.5,(bedX+x0)/2+0.1,bf+0.03,0,dark);
vbox(g,0.14,rail-bf+0.5,Wd-0.4,bedX-0.07,(rail+bf)/2+0.2,0,paint);
vbox(g,0.09,1.15,Wd*0.66,x1-0.02,nz-0.55,0,chr);vbox(g,0.07,0.95,Wd*0.58,x1-0.005,nz-0.55,0,dark);
for(let i=0;i<3;i++)vbox(g,0.1,0.07,Wd*0.58,x1+0.02,nz-0.22-i*0.28,0,chr);
vbox(g,0.35,0.34,Wd*0.92,x1-0.15,bLow+0.28,0,chr);vbox(g,0.3,0.25,Wd*0.9,x0+0.12,bLow+0.28,0,chr);
vbox(g,1.8,0.1,Wd*0.3,cowl+1.9,hf+0.12,0,paint);
[-1,1].forEach(s=>{vbox(g,0.1,0.3,0.95,x1-0.02,nz-0.2,s*(Wd/2-0.7),vmat(0xfff6dc,{emissive:0xfff0c0,emissiveIntensity:0.5,roughness:0.15}));
vbox(g,(cowl-rrx)*0.78,0.1,0.42,(cowl+rrx)/2-0.1,gc+0.35,s*(Wd/2+0.2),chr);vbox(g,(cowl-rrx)*0.78,0.05,0.4,(cowl+rrx)/2-0.1,gc+0.4,s*(Wd/2+0.2),dark);
vbox(g,0.3,0.36,0.1,cowl+0.15,bl+0.4,s*(Wd/2+0.32),dark);vcyl(g,[cowl+0.1,bl+0.25,s*(Wd/2+0.04)],[cowl+0.1,bl+0.45,s*(Wd/2+0.3)],0.025,dark);});
}
return g;}
function vMoto(col){
const g=new T.Group(),paint=vmat(col,{roughness:0.28,metalness:0.3}),chr=vmat(0xd6dade,{roughness:0.15,metalness:0.7}),blk=vmat(0x17181a,{roughness:0.7,metalness:0.2}),eng=vmat(0x7e848b,{roughness:0.45,metalness:0.5}),R=1.1,tb=0.27,xr=-2.55,xf=2.8;
[xr,xf].forEach((xc,ii)=>{
const t=new T.Mesh(new T.TorusGeometry(R-tb,ii?tb*0.85:tb,14,40),std(0x121314,{roughness:0.95}));t.position.set(xc,R,0);vadd(g,t);
const rim=new T.Mesh(new T.CylinderGeometry(R-tb-0.02,R-tb-0.02,0.1,32),vmat(0xc6cacf,{metalness:0.6,roughness:0.25}));rim.rotation.x=Math.PI/2;rim.position.set(xc,R,0);vadd(g,rim,true);
for(let i=0;i<18;i++){const a=i*Math.PI*2/18;vcyl(g,[xc,R,(i%2?0.07:-0.07)],[xc+Math.cos(a)*(R-tb-0.04),R+Math.sin(a)*(R-tb-0.04),0],0.007,chr);}
const dsc=new T.Mesh(new T.CylinderGeometry(0.42,0.42,0.02,28),vmat(0x9a9ea3,{metalness:0.6,roughness:0.35}));dsc.rotation.x=Math.PI/2;dsc.position.set(xc,R,0.09);vadd(g,dsc,true);
const hub=new T.Mesh(new T.CylinderGeometry(0.1,0.1,0.3,14),chr);hub.rotation.x=Math.PI/2;hub.position.set(xc,R,0);vadd(g,hub,true);});
vfender(g,xf,R,R+0.1,0.48,0,Math.PI-1.0,Math.PI+1.0,paint).material.side=T.DoubleSide;
vfender(g,xr,R,R+0.12,0.8,0,Math.PI-1.25,Math.PI+1.35,paint).material.side=T.DoubleSide;
[-1,1].forEach(s=>{
vcyl(g,[1.5,3.15,s*0.27],[xf-0.05,R+0.2,s*0.27],0.055,chr);vcyl(g,[1.62,3.2,s*0.27],[1.45,2.95,s*0.27],0.075,blk);vcyl(g,[xf-0.18,R+0.55,s*0.27],[xf,R,s*0.27],0.075,chr);
vcyl(g,[1.45,3.2,s*0.2],[1.25,3.5,s*0.85],0.04,chr);vcyl(g,[1.25,3.5,s*0.85],[1.12,3.55,s*1.42],0.04,chr);vcyl(g,[1.12,3.55,s*1.0],[1.12,3.55,s*1.5],0.065,blk);
vcyl(g,[-0.9,1.15,s*0.34],[xr,R,s*0.32],0.06,blk);vcyl(g,[-2.35,1.2,s*0.42],[-1.7,2.4,s*0.42],0.04,chr);vcyl(g,[-2.38,1.2,s*0.42],[-2.38,1.0,s*0.42],0.07,blk);
vcyl(g,[1.0,1.05,s*0.34],[-0.9,0.9,s*0.64],0.08,chr);vcyl(g,[-0.9,0.9,s*0.64],[-2.55,1.25,s*0.64],0.14,chr);vcyl(g,[-2.55,1.25,s*0.64],[-2.7,1.28,s*0.64],0.15,blk);
vbox(g,1.0,0.05,0.28,0.35,0.78,s*0.72,blk);vcyl(g,[0.2,0.78,s*0.5],[0.2,1.3,s*0.3],0.04,blk);
vcyl(g,[1.1,3.55,s*1.2],[0.95,3.8,s*1.28],0.025,chr);vsph(g,0.12,0.5,1.0,1.2,0.88,3.88,s*1.28,chr);
});
vcyl(g,[1.55,3.05,0],[0.6,2.1,0],0.07,blk);vcyl(g,[0.6,2.1,0],[-0.9,1.15,0],0.07,blk);vcyl(g,[-0.9,1.15,0],[-1.7,2.2,0],0.06,blk);
vbox(g,0.1,0.06,0.7,1.5,3.22,0,chr);
vsph(g,0.34,1.1,1.0,1.0,1.95,2.95,0,chr);vsph(g,0.27,0.5,0.85,0.85,2.14,2.95,0,vmat(0xfff6dc,{emissive:0xfff0c0,emissiveIntensity:0.6,roughness:0.1}));
vsph(g,1,1.05,0.52,0.6,0.35,3.12,0,paint);
vext(g,[[-2.2,2.5],[-1.3,2.3],[-0.1,2.0],[0.35,2.12],[0.1,2.4],[-1.0,2.7],[-1.9,2.8]],0.95,vmat(0x1c1a19,{roughness:0.9,metalness:0}),0.08,2,0,0,0);
vbox(g,0.95,0.8,0.7,0.5,1.4,0,eng);vcyl(g,[0.5,1.5,0],[0.98,2.3,0],0.19,eng);vcyl(g,[0.5,1.5,0],[0.05,2.4,0],0.19,eng);vcyl(g,[0.98,2.3,0],[1.02,2.4,0],0.24,blk);vcyl(g,[0.05,2.4,0],[0.0,2.5,0],0.24,blk);
vsph(g,0.12,0.5,1.0,0.8,-3.7,2.45,0,vmat(0xb01020,{emissive:0xc01020,emissiveIntensity:0.6}));vbox(g,0.03,0.4,0.55,-3.62,1.9,0,vmat(0xf4f4ef));
return g;}
function vATV(col){
const g=new T.Group(),paint=vmat(col,{roughness:0.35,metalness:0.2}),blk=vmat(0x1a1c1f,{roughness:0.75,metalness:0.15}),chr=vmat(0xc0c5cb,{metalness:0.6,roughness:0.25}),eng=vmat(0x6f757c,{roughness:0.5,metalness:0.5}),spr=vmat(0xd9741a,{roughness:0.4,metalness:0.2}),lens=vmat(0xfff6dc,{emissive:0xfff0c0,emissiveIntensity:0.55,roughness:0.15}),R=1.04,tw=0.82;
[[2.1,1],[2.1,-1],[-2.1,1],[-2.1,-1]].forEach(q=>{const sg=q[1];vknob(g,q[0],R,sg*1.55,tw,0.62,0xb9bec4);
vcyl(g,[q[0]*0.45,1.05,sg*0.5],[q[0],1.0,sg*1.2],0.055,blk);vcyl(g,[q[0]*0.45,1.5,sg*0.5],[q[0],1.45,sg*1.2],0.055,blk);vcyl(g,[q[0]*0.6,2.15,sg*0.65],[q[0],1.25,sg*1.22],0.1,spr);vcyl(g,[q[0]*0.6,2.15,sg*0.65],[q[0],1.25,sg*1.22],0.035,chr);});
vbox(g,4.6,0.3,1.5,0,1.15,0,blk);vbox(g,1.3,0.85,1.0,0.1,1.4,0,eng);vbox(g,0.5,0.5,0.9,-1.0,1.35,0,blk);
vcyl(g,[0.6,0.95,0.55],[-2.2,1.05,0.78],0.1,chr);vcyl(g,[-2.2,1.05,0.78],[-3.05,1.15,0.78],0.16,blk);
vext(g,[[1.0,1.7],[1.7,2.1],[2.45,2.0],[2.9,1.6],[2.85,1.25],[1.0,1.25]],1.9,paint,0.08,2,0,0,0);
vext(g,[[-0.5,1.7],[0.1,2.15],[1.1,2.1],[1.15,1.65]],1.2,paint,0.08,1,0,0,0);
vext(g,[[-2.1,1.9],[-1.3,2.2],[-0.35,2.1],[-0.35,1.75],[-2.1,1.75]],1.0,vmat(0x1b1a1a,{roughness:0.92,metalness:0}),0.07,1,0,0,0);
vext(g,[[-3.0,2.0],[-2.1,2.25],[-1.1,2.0],[-1.1,1.45],[-3.0,1.45]],2.1,paint,0.08,1,0,0,0);
vbox(g,1.4,0.05,1.9,-2.4,2.32,0,blk);vbox(g,1.0,0.05,1.7,2.0,2.2,0,blk);
for(let i=0;i<3;i++){vcyl(g,[1.6+i*0.4,2.2,-0.85],[1.6+i*0.4,2.2,0.85],0.03,chr);vcyl(g,[-2.9+i*0.4,2.33,-0.95],[-2.9+i*0.4,2.33,0.95],0.03,chr);}
[-1,1].forEach(s=>{
vfender(g,2.1,R,R+0.14,tw+0.1,s*1.55,Math.PI-1.25,Math.PI+1.25,paint).material.side=T.DoubleSide;vfender(g,-2.1,R,R+0.14,tw+0.1,s*1.55,Math.PI-1.25,Math.PI+1.25,paint).material.side=T.DoubleSide;
vbox(g,2.6,0.07,0.55,-0.1,0.98,s*0.95,blk);for(let i=0;i<5;i++)vbox(g,0.04,0.05,0.5,-1.1+i*0.5,1.02,s*0.95,chr);
vbox(g,0.12,0.22,0.5,2.88,1.75,s*0.62,lens);
vcyl(g,[0.7,3.72,s*0.15],[0.65,3.78,s*1.1],0.05,blk);vcyl(g,[0.65,3.78,s*1.1],[0.6,3.8,s*1.55],0.05,blk);vcyl(g,[0.62,3.78,s*1.1],[0.62,3.78,s*1.62],0.07,blk);
vcyl(g,[0.62,3.82,s*1.2],[0.95,3.82,s*1.1],0.022,chr);
vbox(g,0.12,0.14,0.12,-3.0,1.95,s*0.8,vmat(0xb01020,{emissive:0xc01020,emissiveIntensity:0.55}));});
vcyl(g,[1.15,2.0,0],[0.72,3.72,0],0.09,blk);vbox(g,0.5,0.35,0.9,0.72,3.55,0,paint);vbox(g,0.04,0.2,0.5,0.45,3.65,0,vmat(0x10243a,{emissive:0x1b3a5a,emissiveIntensity:0.6}));
return g;}
function vSxS(col){
const g=new T.Group(),paint=vmat(col,{roughness:0.35,metalness:0.2}),blk=vmat(0x1a1c1f,{roughness:0.75,metalness:0.15}),cage=vmat(0x202225,{roughness:0.45,metalness:0.4}),chr=vmat(0xc0c5cb,{metalness:0.6,roughness:0.25}),seat=vmat(0x2a2b2e,{roughness:0.95,metalness:0}),lens=vmat(0xfff6dc,{emissive:0xfff0c0,emissiveIntensity:0.55,roughness:0.15}),gl=std(0x16212b,{roughness:0.06,transparent:true,opacity:0.5}),net=std(0x0d0e10,{roughness:1,transparent:true,opacity:0.4}),spr=vmat(0xd9741a,{roughness:0.4}),R=1.25,tw=0.95,tz=2.17,xf=3.3,xr=-3.3;
[[xf,1],[xf,-1],[xr,1],[xr,-1]].forEach(q=>{vknob(g,q[0],R,q[1]*tz,tw,0.74,0x8a9097);vcyl(g,[q[0]*0.8,1.3,q[1]*0.9],[q[0],1.25,q[1]*(tz-0.4)],0.07,blk);vcyl(g,[q[0]*0.8,1.95,q[1]*0.9],[q[0],1.5,q[1]*(tz-0.4)],0.07,blk);vcyl(g,[q[0]*0.7,2.4,q[1]*1.2],[q[0],1.35,q[1]*(tz-0.5)],0.12,spr);});
vbox(g,8.2,0.4,3.0,0,1.35,0,blk);vbox(g,1.8,0.1,3.0,3.9,1.12,0,vmat(0x6f757c,{metalness:0.5}));
vext(g,[[1.0,3.0],[3.3,2.9],[4.4,2.5],[4.6,1.95],[4.4,1.6],[1.0,1.6]],3.2,paint,0.09,2,0,0,0);
for(let i=0;i<3;i++)vbox(g,0.5,0.03,2.0,2.6+i*0.4,2.95-i*0.03,0,blk);
vbox(g,0.14,0.3,1.0,4.6,2.25,0,blk);
[1,-1].forEach(s=>{vfender(g,xf,R,R+0.14,1.05,s*tz,Math.PI-1.05,Math.PI+1.25,paint).material.side=T.DoubleSide;vfender(g,xr,R,R+0.14,1.05,s*tz,Math.PI-1.25,Math.PI+1.25,paint).material.side=T.DoubleSide;
vbox(g,0.14,0.26,0.9,4.52,2.3,s*1.1,lens);
vbox(g,3.4,0.32,0.22,-0.2,1.55,s*1.9,blk);
vext(g,[[-1.0,1.7],[0.85,1.7],[0.85,2.7],[-1.0,2.7]],0.12,paint,0.03,1,0,0,s*1.92);
vbox(g,1.9,1.15,0.04,-0.1,3.3,s*1.93,net);
vcyl(g,[1.0,1.75,s*1.95],[0.25,6.1,s*1.85],0.1,cage);vcyl(g,[0.25,6.1,s*1.85],[-2.3,6.1,s*1.85],0.1,cage);vcyl(g,[-2.3,6.1,s*1.85],[-2.5,2.0,s*1.95],0.1,cage);
vcyl(g,[1.0,3.0,s*1.95],[-2.5,3.0,s*1.95],0.08,cage);vcyl(g,[1.0,4.3,s*1.92],[-2.4,4.5,s*1.9],0.07,cage);vcyl(g,[-0.8,2.0,s*1.95],[-0.8,6.1,s*1.85],0.08,cage);
const sx=s*0.92;vbox(g,1.0,0.3,1.4,-0.1,2.0,sx,seat);vext(g,[[-0.9,2.1],[-0.55,4.0],[-0.95,4.1],[-1.25,2.1]],1.3,seat,0.06,1,0,0,sx);vext(g,[[-0.95,3.6],[-0.75,4.35],[-1.15,4.4],[-1.3,3.6]],0.8,seat,0.05,1,0,0,sx);
vcyl(g,[4.85,1.8,s*2.0],[4.2,1.5,s*1.9],0.09,cage);vbox(g,0.1,0.25,0.35,-5.1,2.5,s*1.4,vmat(0xb01020,{emissive:0xc01020,emissiveIntensity:0.5}));});
vcyl(g,[4.85,1.8,-2.0],[4.85,1.8,2.0],0.11,cage);vcyl(g,[4.85,2.4,-1.6],[4.85,2.4,1.6],0.08,cage);vcyl(g,[4.85,1.8,-1.6],[4.85,2.4,-1.6],0.08,cage);vcyl(g,[4.85,1.8,1.6],[4.85,2.4,1.6],0.08,cage);
vcyl(g,[0.25,6.1,-1.85],[0.25,6.1,1.85],0.1,cage);vcyl(g,[-2.3,6.1,-1.85],[-2.3,6.1,1.85],0.1,cage);vcyl(g,[-0.8,6.1,-1.85],[-0.8,6.1,1.85],0.08,cage);
vbox(g,2.6,0.1,3.9,-1.05,6.18,0,paint);
vext(g,[[1.0,3.0],[0.3,6.05],[0.18,6.05],[0.85,3.0]],3.6,gl,0.02,0,0,0,0);
vbox(g,0.5,0.9,3.2,1.1,2.4,0,blk);vbox(g,0.3,0.25,1.3,0.95,3.0,0,blk);
const sw=new T.Mesh(new T.TorusGeometry(0.4,0.05,8,22),blk);sw.rotation.y=Math.PI/2;sw.rotation.x=0.35;sw.position.set(0.7,3.35,-0.92);vadd(g,sw);vcyl(g,[0.9,2.9,-0.92],[0.7,3.35,-0.92],0.05,blk);
vext(g,[[-1.1,1.8],[-1.1,3.2],[-1.6,3.6],[-2.8,3.1],[-2.9,2.4],[-2.9,1.8]],3.0,paint,0.08,1,0,0,0);
vbox(g,2.1,0.2,3.7,-4.05,2.0,0,blk);[-1,1].forEach(s=>{vbox(g,2.1,0.85,0.1,-4.05,2.45,s*1.85,paint);});vbox(g,0.1,0.85,3.7,-5.1,2.45,0,paint);vbox(g,0.1,0.85,3.7,-3.0,2.45,0,paint);
vcyl(g,[-5.2,1.5,-1.7],[-5.2,1.5,1.7],0.1,cage);
return g;}
function vBuild(t,col){const sp=VT[t];if(sp.k==='moto'){const g=vMoto(col);return vFit(g,sp,7.65);}if(sp.k==='atv'){const g=vATV(col);return vFit(g,sp,6.9);}if(sp.k==='sxs'){const g=vSxS(col);return vFit(g,sp,10.0);}return vCar(sp,col);}
function vFit(g,sp,nominal){const s=sp.L*VIN/nominal,o=new T.Group();o.add(g);o.scale.set(s,s,s);return o;}
function vehiclesBuild(W,D,warns,hasH,hx0,hx1,hy0,hy1){
VFOOT=[];
const gar=$('v_space').value==='garage',n=gar?Math.max(1,+$('v_gsz').value||1):Math.max(1,Math.min(3,Math.round(W/10)));
for(let i=1;i<=4;i++){
const t=$('v_vh'+i).value;if(t==='off'||!VT[t])continue;
const sp=VT[t],col=VCOL[$('v_vh'+i+'_col').value]||VCOL.white,g=vBuild(t,col),Lf=sp.L*VIN,Wf=sp.W*VIN;
const pp=v('v_vh'+i+'_pos'),gq=v('v_vh'+i+'_gap'),row=Math.floor((i-1)/n);
const cx=isNaN(pp)?W*(((i-1)%n)+0.5)/n:pp,gap=isNaN(gq)?(row?9:1.5):Math.max(0,gq),cz=D-gap-Lf/2,door=$('v_vh'+i+'_face').value==='door';AUTO['v_vh'+i+'_pos']=cx;AUTO['v_vh'+i+'_gap']=gap;
g.position.set(cx,0,cz);g.rotation.y=door?-Math.PI/2:Math.PI/2;grp.add(g);
const ex0=cx-Wf/2,ex1=cx+Wf/2,ez0=cz-Lf/2,ez1=cz+Lf/2;
VFOOT.push({nm:'Vehicle '+i+' ('+sp.n+')',x0:W-ex1,x1:W-ex0,y0:ez0,y1:ez1,h:sp.H*VIN});
if(ex0<-0.01||ex1>W+0.01||ez0<-0.01||ez1>D+0.01)warns.push('Vehicle '+i+' ('+sp.n+') does not fit inside the room');
else if(hasH&&ex0<hx1&&ex1>hx0&&ez0<hy1&&ez1>hy0)warns.push('Vehicle '+i+' ('+sp.n+') overlaps the hitting area');}}
// Garage doors in plan coordinates (x runs from the right wall, facing the screen).
function garDoors(W){const g=$('v_gsz').value;return g==='1'?[{c:W/2,w:Math.min(9,W-1)}]:g==='2'?[{c:W/2,w:Math.min(16,W-1)}]:[{c:W*0.72,w:16},{c:W*0.25,w:9}];}
const ovl2=(a,b,c,d)=>Math.min(b,d)-Math.max(a,c);
function garageShell(W,D,H){
const g=$('v_gsz').value,ws=g==='1'?[9]:g==='2'?[16]:[16,9],cs=g==='3'?[W*0.28,W*0.75]:[W/2],dh=Math.min(7,H-0.6),WT=0xf3f1ec;
const G=new T.Group();
ws.forEach((w,i)=>{const cx=cs[i],pn=4,ph=dh/pn;
const jam=x=>{const m=new T.Mesh(new T.BoxGeometry(0.2,dh+0.25,0.12),std(WT,{roughness:0.6}));m.position.set(x,(dh+0.25)/2,D-0.07);G.add(m);};
jam(cx-w/2-0.1);jam(cx+w/2+0.1);
const hd=new T.Mesh(new T.BoxGeometry(w+0.4,0.25,0.12),std(WT,{roughness:0.6}));hd.position.set(cx,dh+0.125,D-0.07);G.add(hd);
for(let k=0;k<pn&&$('v_gdoor').value!=='open';k++){
const p=new T.Mesh(new T.BoxGeometry(w,ph-0.03,0.08),std(0xe9e7e2,{roughness:0.55}));p.position.set(cx,ph*(k+0.5),D-0.08);p.castShadow=true;p.receiveShadow=true;G.add(p);
if(k===2){const nw=Math.max(2,Math.round(w/3)),sp=(w-0.6)/nw;for(let j=0;j<nw;j++){const gl=new T.Mesh(new T.PlaneGeometry(sp-0.15,ph*0.45),std(0x1c2a38,{roughness:0.1,metalness:0.3}));gl.position.set(cx-w/2+0.3+(j+0.5)*sp,ph*(k+0.5),D-0.123);gl.rotation.y=Math.PI;G.add(gl);}}
else{const rb=new T.Mesh(new T.BoxGeometry(w-0.4,ph*0.6,0.02),std(0xdcd9d3,{roughness:0.7}));rb.position.set(cx,ph*(k+0.5),D-0.125);G.add(rb);}
}});
grp.add(G);DEC.push({tag:'zmax',mesh:G});}
const SHTX={};
function shadeTex(kind){
if(SHTX[kind])return SHTX[kind];
const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');
const gr=kind==='blob'?g.createRadialGradient(64,64,0,64,64,64):g.createLinearGradient(0,128,0,0);
gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(kind==='blob'?0.4:0.35,'rgba(0,0,0,0.5)');gr.addColorStop(1,'rgba(0,0,0,0)');
g.fillStyle=gr;g.fillRect(0,0,128,128);return SHTX[kind]=new T.CanvasTexture(c);}
function shade(kind,w,h,op){
const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:shadeTex(kind),transparent:true,opacity:op,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));
grp.add(m);return m;}
// soft darkening where floor, walls and ceiling meet
function cornerShade(W,D,H){
const flat=(w,x,z,rz)=>{const m=shade('edge',w,1.8,0.3);m.rotation.set(-Math.PI/2,0,rz);m.position.set(x,0.008,z);};
flat(W,W/2,0.9,Math.PI);flat(W,W/2,D-0.9,0);flat(D,0.9,D/2,-Math.PI/2);flat(D,W-0.9,D/2,Math.PI/2);
[[W,0,0,0,1],[W,W,D,Math.PI,-1],[D,0,D,Math.PI/2,-1],[D,W,0,-Math.PI/2,1]].forEach(a=>{
const len=a[0],g=new T.Group();g.position.set(a[1],0,a[2]);g.rotation.y=a[3];grp.add(g);
const put=(w,h,x,y,rz,op)=>{const m=shade('edge',w,h,op);m.position.set(x,y,0.014);m.rotation.z=rz;g.add(m);};
put(len,1.6,len/2,0.8,0,0.24);put(len,1.4,len/2,H-0.7,Math.PI,0.2);
put(H,1.6,0.8,H/2,-Math.PI/2,0.2);put(H,1.6,len-0.8,H/2,Math.PI/2,0.2);});}
// contact shadow on the floor, in plan coordinates
function blob(x,y,w,d,op,z){const m=shade('blob',w,d,op);m.rotation.x=-Math.PI/2;m.position.copy(P3(x,y,z||0.1));m.renderOrder=1;}
function fabTex(){
if(TX.fab)return TX.fab;
const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');
g.fillStyle='#d6d6d6';g.fillRect(0,0,128,128);
for(let x=0;x<128;x++){const l=Math.round(214+34*Math.sin(x/128*Math.PI*4));g.fillStyle='rgb('+l+','+l+','+l+')';g.fillRect(x,0,1,128);}
for(let i=0;i<1400;i++){g.fillStyle=i%2?'rgba(255,255,255,0.22)':'rgba(0,0,0,0.16)';g.fillRect(Math.random()*128,Math.random()*128,2,1);}
const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return TX.fab=t;}
// flat panel through 3D points (a convex outline), with a texture repeating every `cell` feet
function panel(pts,uv,cell,mat){
const g=new T.BufferGeometry().setFromPoints(pts),ix=[];for(let i=1;i<pts.length-1;i++)ix.push(0,i,i+1);
g.setAttribute('uv',new T.Float32BufferAttribute(uv.flatMap(q=>[q[0]/cell,q[1]/cell]),2));g.setIndex(ix);g.computeVertexNormals();
const m=new T.Mesh(g,mat);m.receiveShadow=true;grp.add(m);return m;}
// round padded tube between two points
function pad(a,b,r){
const d=new T.Vector3().subVectors(b,a),L=d.length();if(L<0.05)return;
const m=new T.Mesh(new T.CapsuleGeometry(r,L,6,18),std(0x2b2e34,{roughness:0.72}));
m.position.copy(a).addScaledVector(d,0.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());m.castShadow=true;m.receiveShadow=true;grp.add(m);}
// screen enclosure: padded front frame, fabric surround and wings, netted sides
function enclosure(eh,sl,sw,off,zb,top,D){
const x0=sl-0.3,x1=sl+sw+0.3,fy=off-0.05,r=0.18;
const run=Math.max(0.5,Math.min(eh,D-0.2-fy)),wing=Math.min(1.8,run*0.4),endZ=eh*0.4;
const fab=std(0x2a2d33,{map:fabTex(),roughness:1,side:T.DoubleSide});
const net=new T.MeshBasicMaterial({map:netTex(),transparent:true,side:T.DoubleSide,depthWrite:false,opacity:0.6});
const front=(za,zc)=>{if(zc-za<0.03)return;const q=[[x0,za],[x1,za],[x1,zc],[x0,zc]];panel(q.map(p=>P3(p[0],off-0.02,p[1])),q,1.2,fab);};
front(top+0.1,eh);front(0,zb-0.1);
[x0,x1].forEach(x=>{
const side=(q,cell,mat)=>panel(q.map(p=>P3(x,p[0],p[1])),q,cell,mat);
side([[fy,0],[fy+wing,0],[fy+wing,eh],[fy,eh]],1.2,fab);
side([[fy+wing,0],[fy+run,0],[fy+run,endZ],[fy+wing,eh]],0.3,net);
pad(P3(x,fy,r),P3(x,fy,eh),r);
pad(P3(x,fy,eh),P3(x,fy+wing,eh),0.07);
pad(P3(x,fy+wing,eh),P3(x,fy+run,endZ),0.05);
pad(P3(x,fy+run,0.05),P3(x,fy+run,endZ),0.05);
pad(P3(x,fy,0.05),P3(x,fy+run,0.05),0.05);});
pad(P3(x0,fy,eh),P3(x1,fy,eh),r);}
function render(){
if(!ren)return;
const c=$('v_cv');if(!c)return;
const cw=c.clientWidth||640,ch=Math.round(cw*(cw<560?0.78:0.66));
if(c._cw!==cw||c._ch!==ch){c._cw=cw;c._ch=ch;c.style.height=ch+'px';ren.setPixelRatio(Math.min(window.devicePixelRatio||1,cw<560?1.5:2));ren.setSize(cw,ch,false);shadowDirty=true;}
if(shadowDirty){ren.shadowMap.needsUpdate=true;shadowDirty=false;}
if(!S){ren.clear();return;}
const W=S.W,D=S.D,H=S.H,tx=W/2,ty=H/2,tz=D/2;
const dir=new T.Vector3(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)),mid=new T.Vector3(tx,ty,tz);
const place=d=>{cam.position.copy(mid).addScaledVector(dir,d);cam.lookAt(mid);cam.updateMatrixWorld();};
cam.clearViewOffset();cam.aspect=cw/ch;cam.updateProjectionMatrix();
const key=[W,D,H,cw,ch].join();
if(!FIT||FIT.key!==key){
let dist=2*Math.sqrt(W*W+D*D+H*H),ox=0,oy=0;
for(let i=0;i<6;i++){place(dist);let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
for(const x of [0,W])for(const y of [0,H])for(const z of [0,D]){
if(y&&(x?cam.position.x>W:cam.position.x<0)&&(z?cam.position.z>D:cam.position.z<0))continue;
const p=new T.Vector3(x,y,z).project(cam);x0=Math.min(x0,p.x);x1=Math.max(x1,p.x);y0=Math.min(y0,p.y);y1=Math.max(y1,p.y);}
ox=(x0+x1)/2;oy=(y0+y1)/2;dist*=Math.max((x1-x0)/2,(y1-y0)/2)/0.93;}
FIT={key:key,dist:dist,ox:ox,oy:oy};}
const {dist,ox,oy}=FIT;
place(dist/zoom);cam.setViewOffset(cw,ch,ox*zoom*cw/2,-oy*zoom*ch/2,cw,ch);
DEC.forEach(d=>{const t=d.tag;d.mesh.visible=!((t==='zmin'&&cam.position.z<0)||(t==='zmax'&&cam.position.z>D)||(t==='xmin'&&cam.position.x<0)||(t==='xmax'&&cam.position.x>W));});
ren.render(scene,cam);}
function draw(){
const out=$('v_out');
const W=v('W'),D=v('D'),H=v('H'),off=v('off')/12+(isNaN(v('v_fwd'))?0:v('v_fwd')),swr=v('sw'),gh=v('gh')/12,B=v('B'),rs=RT[$('sr').value];
const swUser=(isNaN(swr)||swr<=0)?0:swr;
const swAuto=(!isNaN(W)&&!isNaN(H)&&rs>0)?Math.max(0,Math.floor(Math.min(W-3,(H-1)*rs)*10)/10):0;
const sw=swUser>0?swUser:swAuto,hasS=sw>0,swIsAuto=swUser<=0&&hasS;
if([W,D,H,off,gh,B].some(isNaN)||W<=0||D<=0||H<=0){out.innerHTML=err?'<p class="note" style="color:#d64545">'+err+'</p>':'';S=null;window.PMGS_LAYOUT=null;render();return;}
const sh=sw/rs;
let pn=null,pd=null,pr=null;const vps=$('v_pjsel').value,ps=vps!=='auto'?vps:($('c_pjsel')?$('c_pjsel').value:'auto');
if(ps!=='auto'){const p=PJ[+ps];pn=p[0];if(p[2]!=null){pr=[p[2]*sw,p[3]*sw];pd=(pr[0]+pr[1])/2;}}
else if(BALP&&BALP.p){pn=BALP.p.n;if(BALP.p.dist){pr=[BALP.p.dist[0],BALP.p.dist[1]];pd=(pr[0]+pr[1])/2;}}
// Zoom lenses: if the middle of the range is past the back wall, zoom wider so the projector stays in the room.
let pcl=false;if(pr&&pd>D-off-1&&pr[0]<pr[1]){pd=Math.max(pr[0],D-off-1);pcl=true;}
const pm=v('v_pdist'),manual=pm>0;if(manual)pd=pm;else if(pd!=null)AUTO.v_pdist=pd;
$('v_pdist').placeholder=(!manual&&pd!=null)?(Math.round(pd*10)/10)+' (auto)':'auto';
if(!hasS){pd=null;pr=null;}
const dr=v('v_pdrop'),drop=isNaN(dr)?0:Math.max(0,Math.min(dr/12,H-1));
const RED='#d64545',AMBER='#b7791f';
const hs=$('v_hand').value==='l'?-1:1;
const shr=v('v_shift'),CX=W/2-(isNaN(shr)?0:shr);
const gy=off+B,hw=v('v_hw'),hd=v('v_hd'),tw=twF('v_tw',8),td=twF('v_td',10),tp=$('v_tp').value;
const lm=$('v_lm').value,lmo=v('v_lmoff'),lmOff=isNaN(lmo)?(lm==='behind'?7:0):lmo,lmy=gy+lmOff,AUTOLM=(AUTO.v_lmoff=lmOff),lmBad=false;
$('v_lmoff').placeholder=isNaN(lmo)?(Math.round(lmOff*10)/10)+' (auto)':'auto';
const ld=v('v_lmdrop'),lmDrop=isNaN(ld)?0:Math.max(0,Math.min(ld/12,H-1)),lmTop=H-lmDrop;
const lyc=Math.min(Math.max(lmy,off+0.3),D-0.3);
const hasH=hw>0&&hd>0,hasT=tw>0&&td>0;
// Positions for the printable setup sheet. y is feet from the screen wall; left is feet from the left wall, facing the screen.
{const m=MATS[+$('v_matp').value],has=$('v_matp').value!==''&&m,rot=$('v_matrot').value==='r';
window.PMGS_LAYOUT={W,D,H,gh,screen:hasS?{w:sw,h:sh,y:off,left:W-CX-sw/2,bottom:Math.min(0.5,Math.max(0,H-sh))}:null,ball:{y:gy,left:W-CX},hand:hs,
mat:{w:has?(rot?m.d:m.w):Math.min(5,W-1),d:has?(rot?m.w:m.d):4,picked:!!has},
projector:pd!=null?{y:off+pd,left:W-CX,drop:drop,name:pn,range:pr}:null,
monitor:(lm==='behind'||lm==='beside'||lm==='over')?{type:lm,y:lyc,left:lm==='beside'?W-(CX-1.9*hs):W-CX}:null};}
const hx0=CX-hw/2,hx1=CX+hw/2,hy0=gy-hd/2,hy1=gy+hd/2;
const tx0=CX-tw/2,tx1=CX+tw/2,ty0=tp==='front'?off:tp==='back'?D-td:off+(D-off-td)/2,ty1=ty0+td;
const hBad=hasH&&(hw>W||hy1>D||hy0<off),tBad=hasT&&(tw>W||ty1>D||ty0<off);
const tpi=$('v_turfp').value,tsel=tpi!==''?TURFS[+tpi]:null;let tint=0xffffff;if(tsel){const nm=tsel[0];tint=/SYNLawn|SYNPutt/i.test(nm)?0xe6ffd2:/Money Putt/i.test(nm)?0xa9bfa0:0xffffff;}
const sl=CX-sw/2,zb=Math.min(0.5,Math.max(0,H-sh)),top=zb+sh,swing=gh+2.75;
const sgc=H-swing,sgLvl=sgc<4/12?true:sgc<0.5?'y':false;
const warns=[],notes=[];
WW=W;DD=D;WH=H;B3=!!(T&&ren&&grp);
const dimLine=(x0,y0,x1,y1,col,txt)=>{if(!B3)return;
const a=P3(x0,y0,0.05),b=P3(x1,y1,0.05);
grp.add(new T.Line(new T.BufferGeometry().setFromPoints([a,b]),new T.LineBasicMaterial({color:col,depthTest:false,transparent:true})));
[a,b].forEach(p=>{const q=new T.Mesh(new T.SphereGeometry(0.12,12,8),new T.MeshBasicMaterial({color:col,depthTest:false}));q.position.copy(p);q.renderOrder=9;grp.add(q);});
const c=document.createElement('canvas');c.width=320;c.height=84;const g2=c.getContext('2d');
g2.fillStyle='rgba(18,22,26,0.88)';g2.fillRect(0,0,320,84);g2.strokeStyle='#'+('000000'+col.toString(16)).slice(-6);g2.lineWidth=5;g2.strokeRect(2,2,316,80);
g2.fillStyle='#ffffff';g2.font='bold 34px sans-serif';g2.textAlign='center';g2.textBaseline='middle';g2.fillText(txt,160,44);
const sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),depthTest:false,transparent:true}));
sp.scale.set(3.4,0.89,1);sp.renderOrder=10;sp.position.copy(P3((x0+x1)/2,(y0+y1)/2,0.7));grp.add(sp);};
if(tsel&&hasT&&tsel[1]<=30)notes.push('Turf cost at '+$$(tsel[1])+' per sq ft ('+Math.round(tw*td)+' sq ft): about '+$$(tw*td*tsel[1]));
if(B3){
clearGrp();
pl.position.copy(P3(W/2,(off+D)/2,H-0.6));
const tc=P3(W/2,off+D/2,0),RS=Math.max(W,D)*0.8,sc=dl.shadow.camera;
dl.target.position.copy(tc);dl.position.set(tc.x+W*0.2,H*1.5,tc.z+D*0.25);
sc.left=-RS;sc.right=RS;sc.top=RS;sc.bottom=-RS;sc.near=0.5;sc.far=H*4+W+D;sc.updateProjectionMatrix();
fill.position.copy(P3(CX,off+1.8,zb+sh/2));fill.color.set(0xd4ecc0);fill.intensity=hasS?45:0;fill.distance=20;
const fk=floorTex($('v_floor').value);fk.t.repeat.set(W/fk.s,D/fk.s);
const floor=new T.Mesh(new T.PlaneGeometry(W,D),std(0xffffff,{map:fk.t,roughness:fk.r,bumpMap:BUMP>0?fk.t:null,bumpScale:BUMP}));floor.rotation.x=-Math.PI/2;floor.position.set(W/2,0,D/2);floor.receiveShadow=true;grp.add(floor);
const ceil=new T.Mesh(new T.PlaneGeometry(W,D),std(0xf2efe9,{roughness:1}));ceil.rotation.x=Math.PI/2;ceil.position.set(W/2,H,D/2);grp.add(ceil);
const wq=(w,hh,x,y,z,ry)=>{const geo=new T.PlaneGeometry(w,hh),uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*w/6,uv.getY(i)*hh/6);
const wt=wallTex(),m=new T.Mesh(geo,std(0xc2b29a,{map:wt,roughness:0.95,bumpMap:BUMP>0?wt:null,bumpScale:BUMP*0.3}));m.position.set(x,y,z);m.rotation.y=ry;m.receiveShadow=true;grp.add(m);};
wq(W,H,W/2,H/2,0,0);wq(W,H,W/2,H/2,D,Math.PI);wq(D,H,0,H/2,D/2,Math.PI/2);wq(D,H,W,H/2,D/2,-Math.PI/2);
cornerShade(W,D,H);

decorRoom(W,D,H);
if($('v_space').value==='garage')garageShell(W,D,H);
vehiclesBuild(W,D,warns,hasH,hx0,hx1,hy0,hy1);
}
{const fcOn=$('v_fc').value==='on',flOn=$('v_fl').value==='on',frOn=$('v_fr').value==='on';
if(fcOn||flOn||frOn){
const fdr=v('v_fd'),fdwr=v('v_fdw');
const fdc=(isNaN(fdr)||fdr<=0)?8:Math.min(fdr,D),fdw=(isNaN(fdwr)||fdwr<=0)?8:Math.min(fdwr,D);
let ftr=v('v_ft');ftr=(isNaN(ftr)||ftr<=0)?2:Math.min(ftr,6);const fth=ftr/12;
const fhr=v('v_fh');
let fN=0,fCut=0,fArea=0;const gg=0.012,fo={roughness:1};
const tiles=(a0,a1,b0,b1,fn)=>{for(let a=a0;a<a1-0.001;a+=2){const aa=Math.min(a+2,a1);for(let b=b0;b<b1-0.001;b+=2){const bb=Math.min(b+2,b1);const full=(aa-a)>1.999&&(bb-b)>1.999;fN++;if(!full)fCut++;fArea+=(aa-a)*(bb-b);fn(a,aa,b,bb,full);}}};
const fcol=full=>full?0x2e3136:0x4a4f57;
const fwr=v('v_fw'),fsr=v('v_fc_sh');AUTO.v_fw=W;
const fcw=(isNaN(fwr)||fwr<=0)?W:Math.min(fwr,W);
const fu0=Math.max(0,Math.min((W-fcw)/2+(isNaN(fsr)?0:fsr),W-fcw)),fcx0=W-fu0-fcw,fcx1=W-fu0;
if(fcOn)tiles(0,fdc,fcx0,fcx1,(a,aa,b,bb,full)=>addBox(b+gg,a+gg,H-fth,bb-gg,aa-gg,H,fcol(full),fo));
const top0=fcOn?H-fth:H,hh2=(isNaN(fhr)||fhr<=0)?top0:Math.min(fhr,top0);AUTO.v_fh=top0;
const wallT=(x0,x1)=>tiles(0,fdw,0,hh2,(a,aa,b,bb,full)=>addBox(x0,a+gg,b+gg,x1,aa-gg,bb-gg,fcol(full),fo));
if(flOn)wallT(W-fth,W);
if(frOn)wallT(0,fth);
notes.push('Foam panels (2 x 2 ft): '+fN+' needed, '+fCut+' of them cut to fit, covering about '+Math.round(fArea)+' sq ft');
if((fcOn&&!isNaN(fdr)&&fdr>D)||((flOn||frOn)&&!isNaN(fdwr)&&fdwr>D))notes.push('A foam zone is longer than the room, so those panels stop at the back wall');
}}
[['v_cf','front'],['v_cl','left'],['v_cr','right'],['v_cb','back']].forEach(c=>{
if($(c[0]).value!=='on')return;
const side=c[1]==='left'||c[1]==='right',tot=side?D-0.1:W-0.1;AUTO[c[0]+'_len']=tot;AUTO[c[0]+'_dr']=H;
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
if(hasT){const t=turfTex();t.repeat.set(tw/2,td/2);const m=new T.Mesh(new T.PlaneGeometry(tw,td),std(tBad?0xff9a9a:tint,{map:t,roughness:1,bumpMap:BUMP>0?t:null,bumpScale:BUMP*1.4}));m.rotation.x=-Math.PI/2;m.position.copy(P3((tx0+tx1)/2,(ty0+ty1)/2,0.012));m.receiveShadow=true;grp.add(m);label('Turf '+tw+' x '+td+' ft',tx0+1.6,ty0+0.4,0.05);}
const mi=$('v_matp').value;
// Sample turf and mat so a new room looks finished. Picture only: no notes, warnings or costs.
const demo=!hasT&&$('v_sample').value!=='off';
if(demo){const sx=Math.min(12,W-1),a=off+0.2,b=Math.min(D-0.3,gy+4.5);if(sx>2&&b-a>2){const t=turfTex();t.repeat.set(sx/2,(b-a)/2);const m=new T.Mesh(new T.PlaneGeometry(sx,b-a),std(0xbcd2b0,{map:t,roughness:1,bumpMap:BUMP>0?t:null,bumpScale:BUMP*1.4}));m.rotation.x=-Math.PI/2;m.position.copy(P3(CX,(a+b)/2,0.012));m.receiveShadow=true;grp.add(m);}
if(mi===''){const mw=Math.min(5,W-1),md=4;if(mw>1&&gy+md/2<D){const mb=new T.Mesh(new T.BoxGeometry(mw,0.12,md),std(0x23282b,{roughness:0.9}));mb.position.copy(P3(CX,gy,0.07));mb.castShadow=true;mb.receiveShadow=true;grp.add(mb);const mt=new T.Mesh(new T.PlaneGeometry(mw-0.5,md-0.5),std(0x4a853f,{roughness:1}));mt.rotation.x=-Math.PI/2;mt.position.copy(P3(CX,gy,0.131));mt.receiveShadow=true;grp.add(mt);}}}
if(mi!==''&&MATS[+mi]){const mm=MATS[+mi],rot=$('v_matrot').value==='r',mw=rot?mm.d:mm.w,md=rot?mm.w:mm.d;
const mb=new T.Mesh(new T.BoxGeometry(mw,0.12,md),std(0x2c3a2c,{roughness:0.9}));mb.position.copy(P3(CX,gy,0.07));mb.castShadow=true;mb.receiveShadow=true;grp.add(mb);
const mt=new T.Mesh(new T.PlaneGeometry(Math.max(mw-0.12,0.1),Math.max(md-0.12,0.1)),std(0x4c8a45,{roughness:1}));mt.rotation.x=-Math.PI/2;mt.position.copy(P3(CX,gy,0.131));mt.receiveShadow=true;grp.add(mt);}
if(hasH){const m=new T.Mesh(new T.PlaneGeometry(hw,hd),new T.MeshBasicMaterial({color:hBad?0xd64545:0xe0a030,transparent:true,opacity:0.4,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.copy(P3(CX,(hy0+hy1)/2,0.025));grp.add(m);
const o=new T.LineLoop(new T.BufferGeometry().setFromPoints([P3(hx0,hy0,0.03),P3(hx1,hy0,0.03),P3(hx1,hy1,0.03),P3(hx0,hy1,0.03)]),new T.LineBasicMaterial({color:hBad?0xd64545:0xc48a0a}));grp.add(o);label('Hitting area '+hw+' x '+hd+' ft',CX,hy1+0.5,0.05);}
if(hasS&&$('v_enc').value==='on')enclosure(Math.min(Math.max(sh+0.7,top+0.35),H-0.12),sl,sw,off,zb,top,D);
const bad=top>H||sw>W;const fr=bad?0xd64545:0x15171a;
if(hasS){
const scr=new T.Mesh(new T.PlaneGeometry(sw,sh),new T.MeshBasicMaterial({map:screenTex(sw/sh),color:0xe6e6e6,toneMapped:false}));scr.position.copy(P3(CX,off+0.03,zb+sh/2));grp.add(scr);
addBox(sl-0.12,off,zb-0.12,sl,off+0.08,top+0.12,fr);addBox(sl+sw,off,zb-0.12,sl+sw+0.12,off+0.08,top+0.12,fr);addBox(sl,off,top,sl+sw,off+0.08,top+0.12,fr);addBox(sl,off,zb-0.12,sl+sw,off+0.08,zb,fr);
label('Screen '+sw+' x '+sh.toFixed(1)+' ft',CX,off+0.05,zb+sh+0.4);}}
const pTop=H-drop,pBot=pTop-0.3,py=pd!=null?off+pd:null;
if(pd!=null){const bad=py>D-0.4;
if(B3){
if(drop>0.05)addBox(CX-0.04,py-0.04,pTop,CX+0.04,py+0.04,H,0x777b82);
addBox(CX-0.6,py-0.5,pBot,CX+0.6,py+0.5,pTop,bad?0xd64545:0xe8eaee,{roughness:0.4});
const lens=new T.Mesh(new T.CylinderGeometry(0.16,0.16,0.08,20),std(0x101114,{roughness:0.2,metalness:0.5}));lens.rotation.x=Math.PI/2;lens.position.copy(P3(CX,py-0.5,pBot+0.15));grp.add(lens);
const apex=P3(CX,py-0.5,pBot+0.15),cs=[[sl,off,zb],[sl+sw,off,zb],[sl+sw,off,top],[sl,off,top]].map(q=>P3(q[0],q[1],q[2]));
const pos=[apex,cs[0],cs[1],cs[2],cs[3]];const bg=new T.BufferGeometry().setFromPoints(pos);bg.setIndex([0,1,2,0,2,3,0,3,4,0,4,1]);
const bc=bad?0xd64545:0xbcd8ff;
grp.add(new T.Mesh(bg,new T.MeshBasicMaterial({color:bc,transparent:true,opacity:0.025,side:T.DoubleSide,depthWrite:false,toneMapped:false})));
const ln=[];cs.forEach(c=>{ln.push(apex,c);});
grp.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(ln),new T.LineBasicMaterial({color:bc,transparent:true,opacity:0.18,toneMapped:false})));
label('Projector',CX,py,pBot-0.4);if($('v_pdim').checked)dimLine(CX,off,CX,py,0x3fae5a,(Math.round(pd*10)/10)+' ft from screen');}}
if(B3){const lc=lmBad?0xd64545:0x1d2024,lo={roughness:0.35,metalness:0.4};
if(lm==='behind'){addBox(CX-0.03,lyc-0.03,0,CX+0.03,lyc+0.03,0.8,0x2a2d31,lo);addBox(CX-0.4,lyc-0.2,0.8,CX+0.4,lyc+0.2,1.2,lc,lo);addBox(CX-0.3,lyc-0.21,0.9,CX+0.3,lyc-0.2,1.1,0x44566e,lo);label('Launch monitor (radar)',CX,lyc,1.6);}
else if(lm==='beside'){const bx1=CX-1.6*hs,bx2=CX-2.2*hs;addBox(Math.min(bx1,bx2),lyc-0.3,0,Math.max(bx1,bx2),lyc+0.3,0.3,lc,lo);label('Launch monitor',CX-1.9*hs,lyc,0.8);}
else if(lm==='over'){if(lmDrop>0.05)addBox(CX-0.03,lyc-0.03,lmTop,CX+0.03,lyc+0.03,H,0x777b82);addBox(CX-0.4,lyc-0.25,lmTop-0.25,CX+0.4,lyc+0.25,lmTop,lc,lo);label('Launch monitor',CX,lyc,lmTop-0.6);}
if(lm!=='off'&&Math.abs(lmOff)>0.05&&$('v_lmdim').checked)dimLine(CX,gy,CX,lyc,lmBad?0xd64545:0x4a90e2,(Math.round(Math.abs(lmOff)*10)/10)+' ft '+(lmOff>=0?'behind':'ahead of')+' ball');}
const along=(wl,slot,w)=>{if(slot>=4)return wl==='back'?[0,0,0,0,W*0.2,W*0.3,W*0.7][slot]:[0,0,0,0,D-2.5,off+1.2,gy-3][slot];if(wl==='back')return slot===0?W/2:slot===1?W-w/2-0.5:slot===2?w/2+0.5:W*0.75;return slot===0?(off+D)/2:slot===1?D-w/2-0.5:slot===2?gy:off+1.5+w/2;};
const posOf=(id,wl,slot,w)=>{const p=v(id+'_pos');if(isNaN(p)){const a=along(wl,slot,w);AUTO[id+'_pos']=wl==='back'?W-a:a;return a;}return wl==='back'?W-p:p;};
const gapOf=id=>{const q=v(id+'_gap');return isNaN(q)?0:Math.max(0,q);};
const chk=(wl,uc,w)=>{const lim=wl==='back'?W:D;return uc-w/2<-0.01||uc+w/2>lim+0.01;};
let gp=0;
const mk=(wl,uc,w,v0,v1,z0,z1,fill,o)=>{v0+=gp;v1+=gp;let x0,x1,y0,y1;if(wl==='back'){x0=uc-w/2;x1=uc+w/2;y0=D-v1;y1=D-v0;}else if(wl==='left'){x0=W-v1;x1=W-v0;y0=uc-w/2;y1=uc+w/2;}else{x0=v0;x1=v1;y0=uc-w/2;y1=uc+w/2;}addBox(x0,y0,z0,x1,y1,z1,fill,o);return[(x0+x1)/2,(y0+y1)/2,z1+0.3];};
const wp=(wl,uc,vv,z)=>{vv+=gp;return wl==='back'?[uc,D-vv,z]:wl==='left'?[W-vv,uc,z]:[vv,uc,z];};
const cylV=(wl,uc,vv,z0,z1,r,c,o)=>{if(!B3)return;const q=wp(wl,uc,vv,0);const m=new T.Mesh(new T.CylinderGeometry(r,r,Math.max(z1-z0,0.01),14),std(c,o));m.position.copy(P3(q[0],q[1],(z0+z1)/2));m.castShadow=true;m.receiveShadow=true;grp.add(m);};
const RD=0xd64545;
let wl=$('v_couch').value;
if(wl!=='off'){const w=6.5,uc=posOf('v_couch',wl,0,w),bad=chk(wl,uc,w),fc=bad?RD:0x4a5d7a,cc=bad?RD:0x5a6e8f;gp=gapOf('v_couch');
mk(wl,uc,w,0,3,0.15,1.1,fc);mk(wl,uc,w,0,0.9,1.1,3,fc);mk(wl,uc,w,0.1,0.3,0,0.15,0x222222);
mk(wl,uc-w/2+0.3,0.6,0.1,2.9,1.1,2.1,fc);mk(wl,uc+w/2-0.3,0.6,0.1,2.9,1.1,2.1,fc);
mk(wl,uc-0.95,2.5,0.95,2.9,1.1,1.5,cc,{roughness:0.9});mk(wl,uc+1.55,2.5,0.95,2.9,1.1,1.5,cc,{roughness:0.9});
const c=mk(wl,uc,w,0,0.9,3,3,fc);label('Couch',c[0],c[1],c[2]);gp=0;if(bad)warns.push('Couch runs past the end of the wall');}
wl=$('v_desk').value;
let deskUc=null,deskWl=null,deskDepth=0.5;
if(wl!=='off'){const wallM=$('v_desk_st').value==='wall',w=wallM?2.8:5,uc=posOf('v_desk',wl,1,w),bad=chk(wl,uc,w),fc=bad?RD:0x7a5230;gp=gapOf('v_desk');
deskUc=uc;deskWl=wl;deskDepth=wallM?1.0:2.5;
if(!wallM){
mk(wl,uc,w,0,2.5,2.35,2.55,fc,{roughness:0.5});mk(wl,uc-w/2+0.1,0.15,0,2.5,0,2.35,fc);mk(wl,uc+w/2-0.1,0.15,0,2.5,0,2.35,fc);
mk(wl,uc,1.8,0.3,0.45,3.1,3.6,0x101215,{emissive:0x1b3a5a,emissiveIntensity:0.6,roughness:0.3});mk(wl,uc,1.8,0.3,0.45,2.55,3.1,0x101215);
mk(wl,uc,0.3,0.3,0.7,2.55,2.7,0x2a2d31);mk(wl,uc,1.2,0.9,1.4,2.55,2.6,0x2e3238);
if(bad)warns.push('Desk runs past the end of the wall');}
else{
mk(wl,uc,2.6,0.1,0.25,3.6,5.1,0x101215,{emissive:0x1b3a5a,emissiveIntensity:0.6,roughness:0.3});
mk(wl,uc,0.3,0.03,0.12,3.8,4.9,0x2a2d31);
mk(wl,uc,2.6,0.05,1.0,2.9,2.95,fc,{roughness:0.5});
mk(wl,uc,1.3,0.4,0.85,2.95,3.0,0x2e3238);mk(wl,uc+1.0,0.2,0.5,0.7,2.95,3.0,0x2e3238);
mk(wl,uc,0.9,0.05,0.45,2.45,2.9,0x1d2024,{metalness:0.4,roughness:0.4});
notes.push('Wall-mounted computer saves about 10 sq ft of floor compared with a desk');
if(bad)warns.push('Computer setup runs past the end of the wall');}
gp=0;}
wl=$('v_chair').value;
if(wl!=='off'){const offc=$('v_chair_st').value==='desk',w=offc?1.8:2.6,pp=v('v_chair_pos');
const uc=(isNaN(pp)&&offc&&deskUc!=null&&deskWl===wl)?deskUc:posOf('v_chair',wl,4,w),bad=chk(wl,uc,w),gv=v('v_chair_gap');
gp=isNaN(gv)?(offc?(deskWl===wl?deskDepth+0.15:0.5):0):Math.max(0,gv);
if(!offc){const fc=bad?RD:0x6b4f3a,cc=bad?RD:0x7d5e46;
mk(wl,uc,w-0.3,0.15,2.3,0,0.25,0x222222);mk(wl,uc,w,0.05,2.4,0.25,1.2,fc);mk(wl,uc,w,0.05,0.7,1.2,3,fc);
mk(wl,uc-w/2+0.25,0.5,0.05,2.4,1.2,2,fc);mk(wl,uc+w/2-0.25,0.5,0.05,2.4,1.2,2,fc);
mk(wl,uc,w-1.2,0.7,2.35,1.2,1.5,cc,{roughness:0.9});}
else{const fc=bad?RD:0x2a2d31;
mk(wl,uc,1.7,0,1.7,1.55,1.8,fc);mk(wl,uc,1.6,1.5,1.75,1.8,3.2,fc);
mk(wl,uc-0.95,0.15,0.3,1.4,2.05,2.1,fc);mk(wl,uc+0.95,0.15,0.3,1.4,2.05,2.1,fc);
cylV(wl,uc,0.85,0.4,1.55,0.07,0x888b90,{metalness:0.7,roughness:0.3});
mk(wl,uc,1.8,0.8,0.9,0.3,0.4,0x222222);mk(wl,uc,0.1,0,1.7,0.3,0.4,0x222222);}
gp=0;if(bad)warns.push('Chair runs past the end of the wall');}
wl=$('v_fridge').value;
if(wl!=='off'){const w=1.7,uc=posOf('v_fridge',wl,5,w),bad=chk(wl,uc,w),fc=bad?RD:0xd5d9de;gp=gapOf('v_fridge');
mk(wl,uc,w,0,1.8,0,3,fc,{metalness:0.6,roughness:0.35});
mk(wl,uc,w,1.8,1.83,2.3,2.33,0x2a2d31);
mk(wl,uc-0.6,0.06,1.83,1.93,2.5,2.95,0x30343a);mk(wl,uc-0.6,0.06,1.83,1.93,1.7,2.15,0x30343a);
gp=0;if(bad)warns.push('Mini fridge runs past the end of the wall');}
wl=$('v_rack').value;
if(wl!=='off'){const w=1.5,uc=posOf('v_rack',wl,2,w),bad=chk(wl,uc,w),fc=bad?RD:0x4b5159;gp=gapOf('v_rack');
mk(wl,uc,w,0,1.5,0,0.2,fc,{metalness:0.5});mk(wl,uc-w/2+0.08,0.1,0.1,1.4,0,3.5,fc,{metalness:0.5});mk(wl,uc+w/2-0.08,0.1,0.1,1.4,0,3.5,fc,{metalness:0.5});
const c=mk(wl,uc,0.6,0.45,1.05,0.2,3.2,0x1c2630,{roughness:0.9});
if(B3){const cy=new T.Mesh(new T.CylinderGeometry(0.3,0.26,3,16),std(0x1c2630,{roughness:0.9}));cy.position.copy(P3(c[0],c[1],1.7));cy.castShadow=true;grp.add(cy);}
label('Bag rack',c[0],c[1],c[2]+0.4);gp=0;if(bad)warns.push('Bag rack runs past the end of the wall');}
wl=$('v_crack').value;
if(wl!=='off'){const w=3.2,uc=posOf('v_crack',wl,6,w),bad=chk(wl,uc,w),fc=bad?RD:0x7a5230;gp=0;
mk(wl,uc,w,0.02,0.2,5,5.45,fc);mk(wl,uc,w,0.02,0.16,2.25,2.5,fc);
for(let k=0;k<7;k++){const du=-1.2+k*0.4,big=k===0;
cylV(wl,uc+du,0.1,1.9,5,0.018,0x9aa0a6,{metalness:0.7,roughness:0.3});
cylV(wl,uc+du,0.1,4.1,5,0.03,0x15171a);
mk(wl,uc+du,big?0.3:0.22,0.02,big?0.42:0.3,1.65,1.95,0x30343a,{metalness:0.5});}
if(bad)warns.push('Club rack runs past the end of the wall');}
wl=$('v_door').value;
if(wl!=='off'){const uc=posOf('v_door',wl,3,3),dh=Math.min(6.7,H-0.2),bad=chk(wl,uc,3);
mk(wl,uc,3.3,0,0.08,0,dh+0.15,0xf0ede6);const c=mk(wl,uc,3,0.08,0.2,0,dh,bad?RD:0x7a5a3a,{roughness:0.6});mk(wl,uc+1.1,0.12,0.2,0.4,3.0,3.15,0xc8b068,{metalness:0.8,roughness:0.3});
label('Door',c[0],c[1],dh+0.3);if(bad)warns.push('Door runs past the end of the wall');}
{
gp=0;
const WN={left:'left wall',right:'right wall',back:'back wall'};
const TOTE=[0x2f5d9a,0xb23a30,0x8f959c,0x2e7d4f,0xd49a1c];
const SIL=0xc3c7cc,DK=0x15181b;
const ovl=(a0,a1,b0,b1)=>Math.min(a1,b1)-Math.max(a0,b0);
const stg=[];
[['L','left'],['R','right'],['B','back']].forEach(cw=>{const wl=cw[1];
for(let n=1;n<=3;n++){
const id='v_s'+cw[0]+n,key=$(id).value;if(key==='off'||!STI[key])continue;
const it=STI[key],lg=v(id+'_len'),w=(isNaN(lg)||lg<=0)?it.l:Math.min(lg,60),d=it.d,mz=v(id+'_mt');AUTO[id+'_len']=it.l;
let zb=0,z0=0,z1=it.h;
if(it.mt){zb=isNaN(mz)?(key==='rack'?H-2:it.zb):Math.max(0,mz);zb=Math.max(0,Math.min(zb,H-(key==='rack'?0.3:it.h)-0.05));z0=zb;z1=zb+it.h;AUTO[id+'_mt']=zb;}
const lo=wl==='back'?0:off,hi=wl==='back'?W:D,pa=lo+(hi-lo)*(n-0.5)/3,pp=v(id+'_pos'),p=isNaN(pp)?Math.max(lo+w/2,Math.min(pa,hi-w/2)):pp,uc=wl==='back'?W-p:p;AUTO[id+'_pos']=p;
const sl=$(id+'_sl');if(sl){sl.max=wl==='back'?W:D;sl.value=p;}
const r=wl==='left'?{x0:W-d,x1:W,y0:uc-w/2,y1:uc+w/2}:wl==='right'?{x0:0,x1:d,y0:uc-w/2,y1:uc+w/2}:{x0:uc-w/2,x1:uc+w/2,y0:D-d,y1:D};
stg.push({key:key,wl:wl,it:it,w:w,d:d,uc:uc,zb:zb,z0:z0,z1:z1,r:r,bad:false,nm:it.n+' ('+WN[wl]+', item '+n+')'});}});
stg.forEach(a=>{if(chk(a.wl,a.uc,a.w)){a.bad=true;warns.push(a.nm+' runs past the end of the wall');}
if(a.key==='rack'&&a.zb<7){a.bad=true;warns.push(a.nm+' hangs only '+(Math.round(a.zb*10)/10)+' ft off the floor. Overhead racks need about 7 ft of clearance underneath.');}});
for(let i=0;i<stg.length;i++)for(let j=i+1;j<stg.length;j++){const a=stg[i],b=stg[j];
if(ovl(a.r.x0,a.r.x1,b.r.x0,b.r.x1)>0.05&&ovl(a.r.y0,a.r.y1,b.r.y0,b.r.y1)>0.05&&ovl(a.z0,a.z1,b.z0,b.z1)>0.05){a.bad=b.bad=true;warns.push(a.nm+' and '+b.nm+' overlap');}}
VFOOT.forEach(f=>{stg.forEach(a=>{
const ox=ovl(a.r.x0,a.r.x1,f.x0,f.x1),oy=ovl(a.r.y0,a.r.y1,f.y0,f.y1);
if(a.key==='rack'){if(ox>0.05&&oy>0.05&&a.zb<f.h+1){a.bad=true;warns.push(a.nm+' is less than 1 ft above '+f.nm);}return;}
if(a.z0>=f.h)return;
if(ox>0.05&&oy>0.05&&ovl(a.z0,a.z1,0,f.h)>0.05){a.bad=true;warns.push(a.nm+' overlaps '+f.nm);return;}
if(a.z0<3){let gap=null;
if(oy>0.05)gap=Math.max(f.x0-a.r.x1,a.r.x0-f.x1);
else if(ox>0.05)gap=Math.max(f.y0-a.r.y1,a.r.y0-f.y1);
if(gap!==null&&gap>=0&&gap<2.5)notes.push('Only '+Math.round(gap*12)+' in between '+a.nm+' and '+f.nm+'. Doors may not open fully (about 30 in is comfortable).');}});});
if(hasH)stg.forEach(a=>{if(a.key!=='rack'&&a.z0<6&&ovl(a.r.x0,a.r.x1,hx0,hx1)>0.05&&ovl(a.r.y0,a.r.y1,hy0,hy1)>0.05){a.bad=true;warns.push(a.nm+' overlaps the hitting area');}});
if($('v_space').value==='garage'){const g=$('v_gsz').value,ws=g==='1'?[9]:g==='2'?[16]:[16,9],cs=g==='3'?[W*0.28,W*0.75]:[W/2],dh=Math.min(7,H-0.6);
ws.forEach((dw,i)=>{const x0=W-(cs[i]+dw/2+0.2),x1=W-(cs[i]-dw/2-0.2);
stg.forEach(a=>{if(a.wl==='back'&&a.z0<dh&&ovl(a.r.x0,a.r.x1,x0,x1)>0.05){a.bad=true;warns.push(a.nm+' blocks a garage door opening');}});});}
const stB=a=>{const wl=a.wl,uc=a.uc,w=a.w,d=a.d,key=a.key,bad=a.bad,col=c=>bad?RD:c;
const seg=(len,sz)=>Math.max(1,Math.round(len/sz));
if(key==='shelf'||key==='shallow'){const pc=col(0x7d848c),sc=col(0xb4bac1),ht=a.it.h,zs=[0.3,1.7,3.1,4.5,5.9];
[uc-w/2+0.04,uc+w/2-0.04].forEach(x=>{[0.04,d-0.04].forEach(vd=>{mk(wl,x,0.07,vd-0.035,vd+0.035,0,ht,pc,{metalness:0.5,roughness:0.5});});});
zs.forEach((z,i)=>{mk(wl,uc,w,0,d,z,z+0.04,sc,{metalness:0.4,roughness:0.5});
if(i<4){const cn=Math.max(1,Math.floor(w/1.3)),bw=(w-0.2)/cn;for(let k=0;k<cn;k++){if((i+k)%4===3)continue;const bx=uc-w/2+0.1+(k+0.5)*bw,bh=0.8+((i+k)%3)*0.12;mk(wl,bx,bw-0.08,0.08,d-0.08,z+0.04,z+0.04+bh,bad?RD:TOTE[(i*3+k)%TOTE.length],{roughness:0.7});}}});return;}
if(key==='basecab'){const cb=col(0x4a5663),ns=seg(w,2.5);
mk(wl,uc,w-0.1,0.15,d-0.15,0,0.3,0x1d2024);
mk(wl,uc,w,0,d,0.3,2.95,cb,{metalness:0.3,roughness:0.5});
mk(wl,uc,w+0.02,0,d+0.06,2.95,3.1,bad?RD:0x8a6a45,{roughness:0.6});
for(let k=0;k<=ns;k++)mk(wl,uc-w/2+k*w/ns,0.03,d,d+0.012,0.35,2.9,DK);
mk(wl,uc,w,d,d+0.012,2.3,2.32,DK);
for(let k=0;k<ns;k++){const x=uc-w/2+(k+0.5)*w/ns;mk(wl,x,0.35,d+0.012,d+0.05,2.55,2.6,SIL,{metalness:0.8,roughness:0.3});mk(wl,x,0.05,d+0.012,d+0.05,1.5,2.0,SIL,{metalness:0.8,roughness:0.3});}return;}
if(key==='tallcab'){const cb=col(0x4a5663);
mk(wl,uc,w-0.1,0.15,d-0.15,0,0.3,0x1d2024);
mk(wl,uc,w,0,d,0.3,6.7,cb,{metalness:0.3,roughness:0.5});
mk(wl,uc,0.03,d,d+0.012,0.35,6.65,DK);
[-1,1].forEach(sg=>{mk(wl,uc+sg*0.2,0.05,d+0.012,d+0.05,3.0,3.8,SIL,{metalness:0.8,roughness:0.3});});return;}
if(key==='wallcab'){const cb=col(0x5a6672),ns=seg(w,2);
mk(wl,uc,w,0,d,a.z0,a.z1,cb,{metalness:0.3,roughness:0.5});
for(let k=0;k<=ns;k++)mk(wl,uc-w/2+k*w/ns,0.03,d,d+0.012,a.z0+0.05,a.z1-0.05,DK);
for(let k=0;k<ns;k++){const x=uc-w/2+(k+0.5)*w/ns;mk(wl,x+0.35,0.05,d+0.012,d+0.04,a.z0+0.2,a.z0+0.8,SIL,{metalness:0.8,roughness:0.3});}return;}
if(key==='bench'){const lg=col(0x3d4047);
[uc-w/2+0.15,uc+w/2-0.15].forEach(x=>{[0.15,d-0.15].forEach(vd=>{mk(wl,x,0.2,vd-0.1,vd+0.1,0,3.0,lg,{metalness:0.4,roughness:0.5});});});
mk(wl,uc,w,0,d,0.5,0.58,col(0x6e747b),{metalness:0.4,roughness:0.5});
mk(wl,uc+w/5,Math.min(1.6,w/3),0.25,d-0.25,0.58,1.3,bad?RD:TOTE[1],{roughness:0.7});
mk(wl,uc,w+0.04,0,d+0.05,3.0,3.18,bad?RD:0x9a7448,{roughness:0.6});
mk(wl,uc-w/4,1.2,0.5,1.2,3.18,3.7,bad?RD:0xb8322a,{roughness:0.5});
mk(wl,uc+w/2-0.5,0.5,0.1,0.55,3.18,3.55,0x5d6269,{metalness:0.6,roughness:0.4});return;}
if(key==='slat'){mk(wl,uc,w,0,0.1,a.z0,a.z0+3.75,col(0xcfd3d8),{roughness:0.6});
for(let k=0;k<=3;k++)mk(wl,uc,w,0.1,0.112,a.z0+k*1.25,a.z0+k*1.25+0.03,0x6c7279);
const cn=Math.max(1,Math.min(3,Math.floor(w/2)));
for(let k=0;k<cn;k++){const x=uc-w/2+(k+0.5)*w/cn;mk(wl,x,0.07,0.1,0.2,a.z0+0.25,a.z0+3.2,0x8b6b43);mk(wl,x,0.8,0.1,0.22,a.z0+3.1,a.z0+3.3,0x54595f);}return;}
if(key==='tchest'){
[uc-w/2+0.2,uc+w/2-0.2].forEach(x=>{[0.3,d-0.2].forEach(vd=>{mk(wl,x,0.15,vd-0.075,vd+0.075,0,0.35,0x111111);});});
mk(wl,uc,w,0.1,d,0.35,4.1,col(0xb3261e),{metalness:0.3,roughness:0.45});
mk(wl,uc,w+0.02,0.05,d+0.03,4.1,4.2,0x2a2d31);
for(let k=0;k<6;k++){const z=0.9+k*0.6;mk(wl,uc,w,d,d+0.012,z,z+0.02,DK);mk(wl,uc,w*0.5,d+0.012,d+0.05,z+0.3,z+0.35,SIL,{metalness:0.8,roughness:0.3});}return;}
if(key==='bins'){const bw=Math.min(2.2,(w-0.2)/2);
[[-1,0x2e5d3a],[1,0x2b4f86]].forEach(b=>{const x=uc+b[0]*(bw/2+0.05);mk(wl,x,bw,0.1,d,0,3.4,bad?RD:b[1],{roughness:0.7});mk(wl,x,bw+0.04,0.06,d+0.04,3.4,3.6,bad?RD:0x2a2d31,{roughness:0.7});});return;}
if(key==='rack'){const zb=a.zb,fr=col(0x3d4249);
mk(wl,uc,w,0,d,zb,zb+0.1,col(0x7d838b),{metalness:0.5,roughness:0.5});
mk(wl,uc,w,0,0.1,zb,zb+0.25,fr);mk(wl,uc,w,d-0.1,d,zb,zb+0.25,fr);mk(wl,uc-w/2+0.05,0.1,0,d,zb,zb+0.25,fr);mk(wl,uc+w/2-0.05,0.1,0,d,zb,zb+0.25,fr);
[uc-w/2+0.05,uc+w/2-0.05].forEach(x=>{[0.05,d-0.05].forEach(vd=>{mk(wl,x,0.1,vd-0.05,vd+0.05,zb+0.25,H,fr);});});
if(H-zb>1.4){const cn=Math.max(1,Math.min(4,Math.floor((w-0.4)/2))),tw=(w-0.4)/cn;for(let k=0;k<cn;k++){mk(wl,uc-w/2+0.2+(k+0.5)*tw,tw-0.2,0.5,Math.min(d-0.3,1.9),zb+0.1,zb+1.1,bad?RD:TOTE[(k+1)%5],{roughness:0.7});}}return;}
};
stg.forEach(stB);
gp=0;
}
const gxb=CX+2.45*hs;if(gxb-2.8<0||gxb+2.8>W)warns.push('Golfer swing circle reaches a side wall');
// Garage door hardware and parking: finds what the swing, projector or a parked car would run into.
if($('v_space').value==='garage'){
const dm=$('v_gdoor').value,op=$('v_gop').value,zi=v('v_glow'),est=!(zi>0),dh=Math.min(7,H-0.6),gate=garDoors(W);
const low=est?Math.min(dh+0.5,H-0.3):Math.max(3,Math.min(zi,H-0.05)),list=[];
$('v_glow').placeholder=est?(Math.round(low*10)/10)+' (typical)':'';
// How far the club reaches from the golfer at a given height, for a circle around the shoulders.
const zs=gh*0.8,R=swing-zs,reach=z=>z>=swing?0:Math.sqrt(Math.max(0,R*R-(z-zs)*(z-zs)));
const away=q=>Math.hypot(Math.max(q[0]-gxb,0,gxb-q[1]),Math.max(q[2]-gy,0,gy-q[3]));
const hit=(q,z)=>{const r=reach(z),d=away(q);return !r?0:d<r?2:d<r+0.5?1:0;};
const RK2={ok:0,check:1,tight:2,bad:3};
const add=(k,l,t,guess)=>{list.push({k:k,l:guess&&l!=='ok'?'check':l,t:t+(guess&&l!=='ok'?' This uses a typical height, so measure yours.':'')});};
const has=typeof LM!=='undefined'&&$('c_lmsel')&&LM[+$('c_lmsel').value]&&$('c_lmsel').value!=='auto'&&$('c_lmsel').value!==''?LM[+$('c_lmsel').value]:null;
const roof=lm==='over'||(lm==='off'&&has&&/overhead|ceiling/i.test(has[1])),ry=lm==='over'?lyc:gy;
const pbx=pd!=null?[CX-0.6,CX+0.6,py,py+1]:null,meet=(a,b)=>ovl2(a[0],a[1],b[0],b[1])>0.02&&ovl2(a[2],a[3],b[2],b[3])>0.02;
let tr=0,or=0,dr2=0,trk=[],rail=[],mot=[],pan=[];
if(dm!=='fixed'){
gate.forEach(g=>{const y0=Math.max(0.1,D-dh-1.5);
trk.push([g.c-g.w/2-0.15,g.c-g.w/2+0.05,y0,D],[g.c+g.w/2-0.05,g.c+g.w/2+0.15,y0,D]);pan.push([g.c-g.w/2,g.c+g.w/2,Math.max(0.1,D-dh-0.5),D]);
if(op==='ceil'){const m1=Math.max(1.4,D-dh-3.2);rail.push([g.c-0.12,g.c+0.12,m1,D]);mot.push([g.c-0.5,g.c+0.5,m1-1.3,m1]);}});
trk.forEach(q=>{tr=Math.max(tr,hit(q,low));});
const wide=hasS&&top>low&&trk.some(q=>meet(q,[sl-0.3,sl+sw+0.3,off-0.1,off+0.3]));
if(tr===2)add('door tracks','bad','A door track at {'+low+'} is inside your driver swing. Slide the sim away from it, or ask a garage door company about higher tracks.',est);
else if(tr)add('door tracks','tight','A door track passes within 6 in of your driver swing. Slide the sim away from it a little.',est);
else if(wide)add('door tracks','bad','A door track runs through your screen. Use a narrower screen or move it forward.',est);
else add('door tracks','ok','Clear of your swing and screen.');
if(op==='ceil'){
rail.concat(mot).forEach(q=>{or=Math.max(or,hit(q,low));});
const hp=pbx&&rail.concat(mot).some(q=>meet(q,pbx)),hl=roof&&rail.concat(mot).some(q=>meet(q,[CX-0.7,CX+0.7,ry-0.6,ry+0.6]));
if(or===2)add('door opener','bad','The opener at {'+low+'} is inside your driver swing. A wall-mounted opener clears the ceiling, or slide the sim to one side.',est);
else if(hp)add('door opener','bad','The projector and the opener want the same spot. A wall-mounted opener fixes that, or pick a projector that sits closer to the screen.',est);
else if(hl)add('door opener','bad','Your overhead launch monitor and the opener want the same spot. A wall-mounted opener fixes that.',est);
else if(or)add('door opener','tight','The opener is within 6 in of your driver swing. Slide the sim to one side a little.',est);
else add('door opener','ok','Clear of your swing and projector.');}
pan.forEach(q=>{dr2=Math.max(dr2,hit(q,low));});
const cross=pbx&&pan.some(q=>meet(q,pbx));
if(cross&&pBot<low+0.3)add('open door','bad','The door would hit the projector when it opens. Hang the projector higher or closer to the screen.',est);
else if(dm==='open'&&cross)add('open door','bad','The open door sits under the projector and blocks the picture. Play with the door shut.');
else if(dm==='open'&&dr2)add('open door',dr2===2?'bad':'tight','The open door is over your swing. Play with the door shut.',est);
else if(dm==='open'||cross)add('open door','ok',cross?'Shut the door before you play. When open, it sits under the projector.':'Clear of your swing and projector.');}
// Vehicles placed in the picture count as staying put while someone plays.
let vb=0,vn='';VFOOT.forEach(f=>{const d=away([f.x0,f.x1,f.y0,f.y1]),r=reach(Math.min(f.h,zs)),path=ovl2(f.x0,f.x1,CX-2,CX+2)>0&&ovl2(f.y0,f.y1,off,gy)>0,q=path||d<r?2:d<r+1.5?1:0;if(q>vb){vb=q;vn=f.nm;}});
if(vb)add('vehicle',vb===2?'bad':'tight',vn+(vb===2?' is in the way of your swing or the ball. Move it out before you play.':' is close to your swing. Give it more room or move it out.'));
let spot=null;const pk=VT[$('v_gpark').value];
if(pk){const Lf=pk.L*VIN,Wf=pk.W*VIN;
gate.forEach(g=>{const a=g.c-g.w/2+0.4,b=g.c+g.w/2-0.4-Wf;if(b<a)return;
[a,(a+b)/2,b].forEach(x=>{const side=Math.max(x,W-x-Wf),face=hasS&&ovl2(x,x+Wf,sl-0.3,sl+sw+0.3)>0,m=D-(face?off+1:0.5)-Lf,s=Math.min(m,1.5)+(side<2.5?-1:0)+(face?0:0.5);
if(!spot||s>spot.s)spot={s:s,m:m,face:face,x0:x,x1:x+Wf,y1:D-Math.max(0.1,Math.min(1,m)),L:Lf};});});
if(!spot)add('parking','bad',pk.n+' is too wide for this garage door.');
else if(spot.m<0)add('parking','bad',pk.n+' is about {'+(-spot.m)+'} too long to park with the screen in place. A retractable screen would free that space.');
else add('parking',spot.m<1?'tight':'ok',pk.n+' fits '+(spot.face?'in front of the screen':'beside the screen')+(spot.m<1?', with less than 1 ft to spare.':'.')+' Move the mat, launch monitor and side nets clear first.');}
let wl=0;list.forEach(o=>{wl=Math.max(wl,RK2[o.l]);});
window.PMGS_LAYOUT.garage={rank:wl,items:list,low:low,est:est,trk:trk.map(q=>[W-q[1],W-q[0],q[2],q[3]]),op:rail.concat(mot).map(q=>[W-q[1],W-q[0],q[2],q[3]])};
if(B3){
const lv=k=>{const o=list.filter(i=>i.k===k)[0];return o?RK2[o.l]:0;},tint=k=>lv(k)===3?0xd64545:lv(k)?0xd99a2b:0xb4b8bc,st2={metalness:0.5,roughness:0.45};
trk.forEach(q=>{addBox(q[0],q[2]+0.3,low,q[1],q[3]-0.5,low+0.17,tint('door tracks'),st2);addBox(q[0],D-0.32,0,q[1],D-0.2,low-0.4,0xb4b8bc,st2);
addBox((q[0]+q[1])/2-0.05,q[2]+0.35,low+0.17,(q[0]+q[1])/2+0.05,q[2]+0.45,H,0x9aa0a6,st2);});
rail.forEach(q=>addBox(q[0]+0.03,q[2],low+0.1,q[1]-0.03,q[3]-0.2,low+0.25,tint('door opener'),st2));
mot.forEach(q=>{addBox(q[0],q[2],low,q[1],q[3],Math.min(H-0.02,low+0.55),tint('door opener'),{roughness:0.5});[q[0]+0.1,q[1]-0.1].forEach(x=>addBox(x-0.04,q[2]+0.6,Math.min(H-0.02,low+0.55),x+0.04,q[2]+0.68,H,0x9aa0a6,st2));
if(lv('door opener'))label('Door opener',(q[0]+q[1])/2,(q[2]+q[3])/2,low-0.35);});
if(dm==='open')pan.forEach(q=>addBox(q[0]+0.1,q[2],low+0.2,q[1]-0.1,q[3],low+0.35,0xe9e7e2,{roughness:0.55}));
if(spot&&spot.m>=0){const y0=spot.y1-spot.L,o=new T.LineLoop(new T.BufferGeometry().setFromPoints([P3(spot.x0,y0,0.16),P3(spot.x1,y0,0.16),P3(spot.x1,spot.y1,0.16),P3(spot.x0,spot.y1,0.16)]),new T.LineDashedMaterial({color:0x2f6fb5,dashSize:0.5,gapSize:0.3}));o.computeLineDistances();grp.add(o);label('Parking space',(spot.x0+spot.x1)/2,spot.y1-1.2,0.5);}
}}
if(B3){
buildGolfer(gxb,gy,hs,gh);
blob(gxb,gy,3,2.4,0.42);blob(CX,gy,0.5,0.5,0.55);
if(lm==='beside')blob(CX-1.9*hs,lyc,1.4,1.3,0.4);else if(lm==='behind')blob(CX,lyc,1.5,1,0.4);
if(hasS){blob(CX,off+0.3,sw+1.5,2,0.3,0.03);}
VFOOT.forEach(f=>blob((f.x0+f.x1)/2,(f.y0+f.y1)/2,(f.x1-f.x0)*1.35,(f.y1-f.y0)*1.2,0.5,0.03));
const bm=new T.Mesh(new T.SphereGeometry(0.08,16,12),std(0xffffff,{roughness:0.4}));bm.position.copy(P3(CX,gy,0.08));bm.castShadow=true;grp.add(bm);
const pts=[];for(let i=0;i<48;i++){const a=i/48*Math.PI*2;pts.push(new T.Vector3(WW-(gxb+2.8*Math.cos(a)),Math.min(swing,H),gy+2.8*Math.sin(a)));}
const rc=sgLvl===true?0xd64545:sgLvl==='y'?0xc48a0a:0x7a808a;
const ring=new T.LineLoop(new T.BufferGeometry().setFromPoints(pts),new T.LineDashedMaterial({color:rc,dashSize:0.3,gapSize:0.2,transparent:true,opacity:rc===0x7a808a?0.35:0.9}));ring.computeLineDistances();grp.add(ring);}
S={W:W,D:D,H:H};
const behind=D-gy,gap=H-sh,fm=(x,b)=>'<span style="color:'+(b==='y'?AMBER:b?RED:'inherit')+'">'+x+'</span>';
const usable=W*(D-off),A=hasH?hw*hd:0,Tt=hasT?tw*td:0;
const ov=(hasH&&hasT)?Math.max(0,Math.min(hx1,tx1)-Math.max(hx0,tx0))*Math.max(0,Math.min(hy1,ty1)-Math.max(hy0,ty0)):0;
const open=usable-(A+Tt-ov);
let t='<p class="note">'+fm('Space behind golfer: '+behind.toFixed(1)+' ft',behind<0)+'<br>'+(hasS?fm(Math.abs(CX-W/2)<0.05?('Space beside screen, each side: '+sl.toFixed(1)+' ft'):('Space beside screen: '+sl.toFixed(1)+' ft on the right, '+(W-sl-sw).toFixed(1)+' ft on the left'),sl<0||W-sl-sw<0)+'<br>':'')+fm('Driver swing clearance: '+(sgc*12).toFixed(0)+' in'+(sgLvl===true?' (too tight)':sgLvl==='y'?' (tight, but workable)':''),sgLvl)+'<br>'+(hasS?fm('Screen height vs ceiling: '+gap.toFixed(1)+' ft to spare',gap<0)+'<br>':'');
if(pd!=null){t+=fm(pn+' sits '+pd.toFixed(1)+' ft from the screen ('+(manual?'your setting':pcl?'zoomed to suit your room':'middle of its range')+'), hanging '+(drop*12).toFixed(0)+' in below the ceiling'+(off+pd>D-0.4?'. That is past your back wall, so pick a shorter-throw projector':''),off+pd>D-0.4);
if(pr)t+='<br>'+fm('Throw range at this screen width: '+pr[0].toFixed(1)+' to '+pr[1].toFixed(1)+' ft'+'',false);
if(lm==='over'&&Math.abs(py-lmy)<0.75&&pBot<lmTop&&pTop>lmTop-0.25)t+='<br>'+fm('Projector overlaps the overhead launch monitor: change the projector distance, or move the launch monitor',true);
const pgd=Math.hypot(py-gy,CX-gxb);
if(pBot<swing&&pgd<1.5)t+='<br>'+fm('Projector is in the driver swing path',true);
else if(pBot<swing&&pgd<2.5)t+='<br>'+fm('Projector is close to the driver swing path','y');}
else t+=hasS?'Projector distance is not available for this projector. Type a distance to place it.':'Enter a screen width to place the screen and projector.';
if(lm!=='off')t+='<br>'+fm('Launch monitor is '+Math.abs(lmOff).toFixed(1)+' ft '+(lmOff>=0?'behind':'in front of')+' the ball',false);
if(swIsAuto)notes.push('Showing the biggest screen that fits ('+sw.toFixed(1)+' ft wide). Type a screen width on the Plan tab to change it.');
notes.forEach(s=>{t+='<br>'+s;});
warns.forEach(s=>{t+='<br>'+fm(s,true);});
if(hasH)t+='<br>'+fm('Hitting area: '+Math.round(A)+' sq ft'+(hBad?' (does not fit the room as placed)':''),hBad);
if(hasT)t+='<br>'+fm('Turf: '+Math.round(Tt)+' sq ft'+(tBad?' (does not fit the room as placed)':''),tBad);
if(hasH||hasT)t+='<br>Open floor after hitting area and turf: '+Math.round(Math.max(open,0))+' of '+Math.round(usable)+' sq ft';
t+='</p>';
const rows=t.replace(/^<p class="note">/,'').replace(/<\/p>$/,'').split('<br>');
const keep=x=>/color:(?!inherit)/.test(x)||/ sits |Throw range|Launch monitor is|Projector distance|Enter a screen/.test(x);
const shown=rows.filter(keep),rest=rows.filter(x=>!keep(x)),was=out.querySelector('details');
out.innerHTML=(err?'<p class="note" style="color:#d64545">'+err+'</p>':'')+'<p class="note">'+shown.join('<br>')+'</p>'+(rest.length?'<details'+(was&&was.open?' open':'')+'><summary>Room details</summary><p class="note">'+rest.join('<br>')+'</p></details>':'');render();}
const setV=(y,p,z)=>{yaw=y;pitch=p;zoom=z;render();};
const nudge=(dx,dy)=>{const W=v('W'),D=v('D'),B=v('B'),s=v('sw'),sv=(isNaN(s)||s<=0)?0:s,base=(v('off')||0)/12;
let sh=parseFloat($('v_shift').value)||0,fw=parseFloat($('v_fwd').value)||0;
const mx=Math.max(0,W/2-Math.max(sv/2,1)-0.1);
sh=Math.max(-mx,Math.min(mx,sh+dx));
fw=Math.max(-base,Math.min(Math.max(-base,D-1-B-base),fw+dy));
$('v_shift').value=Math.abs(sh)<0.01?'':String(sh);$('v_fwd').value=Math.abs(fw)<0.01?'':String(fw);draw();};
const hold=(id,dx,dy)=>{const b=$(id);let t=null,iv=null;const stop=()=>{clearTimeout(t);clearInterval(iv);t=iv=null;};
b.addEventListener('pointerdown',e=>{e.preventDefault();nudge(dx,dy);t=setTimeout(()=>{iv=setInterval(()=>nudge(dx,dy),90);},350);});
['pointerup','pointerleave','pointercancel'].forEach(n=>b.addEventListener(n,stop));b.addEventListener('contextmenu',e=>e.preventDefault());};
hold('v_mv_l',-0.25,0);hold('v_mv_r',0.25,0);hold('v_mv_u',0,-0.25);hold('v_mv_d',0,0.25);
$('v_mv_c').onclick=()=>{$('v_shift').value='';$('v_fwd').value='';draw();};
$('v_b1').onclick=()=>(FIT=null,setV(0,0.12,1));
$('v_b2').onclick=()=>(FIT=null,setV(0.7,0.45,1));
$('v_b3').onclick=()=>(FIT=null,setV(0,1.5,1));
$('v_b4').onclick=()=>(FIT=null,setV(Math.PI/2,0.08,1));
$('v_b5').onclick=()=>setV(yaw,pitch,Math.min(2.2,zoom*1.2));
$('v_b6').onclick=()=>setV(yaw,pitch,Math.max(0.6,zoom/1.2));
const cv=$('v_cv');const ptr=new Map();let pinch0=0,zoom0=1,raf=0;
const soon=()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;render();});};
cv.addEventListener('pointerdown',e=>{e.preventDefault();ptr.set(e.pointerId,[e.clientX,e.clientY]);try{cv.setPointerCapture(e.pointerId);}catch(x){}cv.style.cursor='grabbing';if(ptr.size===2){const a=Array.from(ptr.values());pinch0=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]);zoom0=zoom;}});
cv.addEventListener('pointermove',e=>{const p=ptr.get(e.pointerId);if(!p)return;
if(ptr.size>=2){ptr.set(e.pointerId,[e.clientX,e.clientY]);const a=Array.from(ptr.values()),d=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]);if(pinch0>0)zoom=Math.max(0.6,Math.min(2.2,zoom0*d/pinch0));soon();return;}
yaw-=(e.clientX-p[0])*0.01;pitch=Math.max(0.02,Math.min(1.55,pitch+(e.clientY-p[1])*0.01));ptr.set(e.pointerId,[e.clientX,e.clientY]);soon();});
const endDrag=e=>{ptr.delete(e.pointerId);if(!ptr.size){cv.style.cursor='grab';}pinch0=0;};
cv.addEventListener('pointerup',endDrag);cv.addEventListener('pointercancel',endDrag);
cv.addEventListener('wheel',e=>{e.preventDefault();zoom=Math.max(0.6,Math.min(2.2,zoom*Math.exp(-e.deltaY*0.001)));render();},{passive:false});
window.addEventListener('resize',render);
document.querySelectorAll('input,select').forEach(e=>{e.addEventListener('input',draw);e.addEventListener('change',draw);});
const GAR={1:[12,24],2:[24,24],3:[36,24]};
let HOME=null;
function setVal(id,v){const e=$(id);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));}
function setSpace(ev){
const g=$('v_space').value==='garage';
$('v_gszw').style.display=g?'':'none';$('v_garbox').style.display=g?'':'none';
if(g){
if(!HOME)HOME={W:$('W').value,D:$('D').value,H:$('H').value,fl:$('v_floor').value,tr:$('v_trim').value,sw:$('sw').value};
// Fill in garage sizes only when the visitor picks it, not when a saved plan or preset is restored.
if(ev&&!ev.isTrusted){draw();return;}
const q=GAR[$('v_gsz').value];setVal('W',q[0]);setVal('D',q[1]);setVal('H',10);setVal('sw','');$('v_floor').value='concrete';$('v_trim').value='off';
}else if(HOME){
setVal('W',HOME.W);setVal('D',HOME.D);setVal('H',HOME.H);setVal('sw',HOME.sw);$('v_floor').value=HOME.fl;$('v_trim').value=HOME.tr;HOME=null;[1,2,3,4].forEach(i=>{$('v_vh'+i).value='off';});
}
draw();}
$('v_space').addEventListener('change',setSpace);
$('v_gsz').addEventListener('change',setSpace);
const _u=useSize;useSize=function(k,w){_u(k,w);draw();};
// picture and trim starting values are set once here, before a saved plan is restored
$('v_trim').value='off';$('v_acc').value='off';[['v_a1','off','0','m'],['v_a2','off','1','m'],['v_a3','off','2','l']].forEach(a=>{$(a[0]).value=a[1];$(a[0]+'_img').value=a[2];$(a[0]+'_sz').value=a[3];});
// ---- Add to your room: one menu that fills the detailed settings below ----
(function addPanel(){
const vr=card.querySelector('.vr');
const WN={left:'Left wall',right:'Right wall',back:'Back wall',front:'Screen wall'};
const SIDE=[['L','left'],['R','right'],['B','back']];
const FURN={couch:['Couch','v_couch',6.5],chair:['Chair','v_chair',2.6],desk:['Computer and desk','v_desk',5],fridge:['Mini fridge','v_fridge',1.7],rack:['Bag rack','v_rack',1.5],crack:['Club rack','v_crack',3.2],door:['Door','v_door',3.3]};
const VEH={sc:'Small car',mc:'Mid-size car',ms:'Mid-size SUV',fs:'Full-size SUV',ct:'Crew cab truck',mb:'Motorcycle',at:'ATV',sx:'Side-by-side'};
const WALLITEM={curtain:'Blackout curtain',foam:'Foam wall panels',ceil:'Foam ceiling panels'};
const CUR={front:'v_cf',left:'v_cl',right:'v_cr',back:'v_cb'};
// move every detailed section into one closed drawer
const fine=document.createElement('details');fine.id='v_fine';fine.innerHTML='<summary>Exact sizes: furniture, vehicles, storage and walls</summary>';
const sections=Array.from(vr.children).filter(d=>d.tagName==='DETAILS');
const byName=n=>sections.find(d=>d.querySelector('summary').textContent===n);
const floor=byName('Flooring'),decor=byName('Wall decor');
if(floor&&decor){floor.querySelector('summary').textContent='Floor and wall finish';floor.appendChild($('v_trim').closest('.r2'));}
['Furniture','Vehicles (garage or room)','Garage storage','Wall decor','Foam protection panels','Blackout curtains'].forEach(n=>{const d=byName(n);if(d)fine.appendChild(d);});
const box=document.createElement('div');box.id='v_add';
const group=(label,o)=>'<optgroup label="'+label+'">'+o.map(a=>'<option value="'+a[0]+'">'+a[1]+'</option>').join('')+'</optgroup>';
box.innerHTML='<b>Add to your room</b><div class="r2"><div><label>Wall</label><select data-w><option value="best">Best spot</option><option value="left">Left wall</option><option value="right">Right wall</option><option value="back">Back wall</option><option value="front">Screen wall (curtain only)</option></select></div><div><label>Item</label><select data-i><option value="">Choose to add...</option>'
+group('Furniture',Object.keys(FURN).map(k=>['f:'+k,FURN[k][0]]))
+group('Storage',Object.keys(STI).map(k=>['s:'+k,STI[k].n]))
+group('Vehicles',Object.keys(VEH).map(k=>['v:'+k,VEH[k]]))
+group('Walls and ceiling',[['p:pic','Picture']].concat(Object.keys(WALLITEM).map(k=>['w:'+k,WALLITEM[k]])))
+'</select></div></div><p class="note" data-msg aria-live="polite"></p><div data-list></div>';
vr.insertBefore(box,vr.firstChild);vr.appendChild(fine);
const css=document.createElement('style');css.textContent='#v_add{border:1px solid var(--line,#ddd);border-radius:12px;padding:10px;margin:0 0 6px}#v_add [data-msg]:empty{display:none}#v_add .it{display:flex;flex-wrap:wrap;gap:6px;align-items:center;border-top:1px solid var(--line,#ddd);padding:6px 0}#v_add .it span{flex:1 1 100%;font-weight:600;font-size:.88rem}#v_add .it select{width:auto;flex:1 1 90px;padding:4px 6px!important}#v_add .it button{min-width:38px}';document.head.appendChild(css);
const wallSel=box.querySelector('[data-w]'),itemSel=box.querySelector('[data-i]'),list=box.querySelector('[data-list]'),msg=box.querySelector('[data-msg]');
const set=(id,val)=>{const e=$(id);if(!e)return;e.value=val;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));};
const on=id=>$(id)&&$(id).value!=='off';
const room=()=>{const W=v('W'),D=v('D'),off=v('off')/12+(isNaN(v('v_fwd'))?0:v('v_fwd'));return{W:W,D:D,off:isNaN(off)?1:off};};
const span=wl=>{const r=room();return wl==='back'?[0,r.W]:[r.off,r.D];};
// everything currently in the room
function items(){
const a=[];
Object.keys(FURN).forEach(k=>{const f=FURN[k],id=f[1];if(on(id))a.push({kind:'f',key:k,id:id,wall:$(id).value,name:f[0],w:f[2]});});
SIDE.forEach(s=>{for(let n=1;n<=3;n++){const id='v_s'+s[0]+n,k=$(id).value;if(k!=='off'&&STI[k]){const l=v(id+'_len');a.push({kind:'s',key:k,id:id,wall:s[1],name:STI[k].n,w:l>0?l:STI[k].l});}}});
for(let i=1;i<=3;i++){const id='v_a'+i;if(on(id))a.push({kind:'p',id:id,wall:$(id).value,name:'Picture',w:2.6});}
for(let i=1;i<=4;i++){const id='v_vh'+i;if(on(id))a.push({kind:'v',key:$(id).value,id:id,name:VEH[$(id).value]});}
Object.keys(CUR).forEach(w=>{if(on(CUR[w]))a.push({kind:'w',key:'curtain',id:CUR[w],wall:w,name:WALLITEM.curtain});});
[['left','v_fl'],['right','v_fr']].forEach(p=>{if(on(p[1]))a.push({kind:'w',key:'foam',id:p[1],wall:p[0],name:WALLITEM.foam});});
if(on('v_fc'))a.push({kind:'w',key:'ceil',id:'v_fc',name:WALLITEM.ceil});
return a;}
const posOfItem=it=>{const p=v(it.id+'_pos');return isNaN(p)?AUTO[it.id+'_pos']:p;};
// widest free stretch on a wall, and where an item of width w fits in it (side walls fill from the back)
function spot(wl,w){
const s=span(wl),used=items().filter(it=>it.wall===wl&&(it.kind==='f'||it.kind==='s'||it.kind==='p'))
.map(it=>{let p=posOfItem(it);if(p==null)p=(s[0]+s[1])/2;else if(wl==='back'&&isNaN(v(it.id+'_pos'))&&it.kind!=='s')p=room().W-p;return[p-it.w/2,p+it.w/2];}).sort((a,b)=>a[0]-b[0]);
const free=[];let x=s[0];used.forEach(u=>{if(u[0]>x)free.push([x,Math.min(u[0],s[1])]);x=Math.max(x,u[1]);});if(x<s[1])free.push([x,s[1]]);
const fits=free.filter(f=>f[1]-f[0]>=w);
if(!fits.length)return{fit:false,room:0,p:Math.min(Math.max((s[0]+s[1])/2,s[0]+w/2),s[1]-w/2)};
const f=wl==='back'?fits[0]:fits[fits.length-1];
const p=wl==='back'?f[0]+w/2+0.25:f[1]-w/2-0.25;
return{fit:true,room:Math.max.apply(null,fits.map(q=>q[1]-q[0])),p:Math.round(Math.min(Math.max(p,f[0]+w/2),f[1]-w/2)*100)/100};}
function best(w){
const gar=$('v_space').value==='garage',walls=gar?['left','right']:['back','left','right'];
let pick=walls[0],top=-1;walls.forEach(wl=>{const s=spot(wl,w);if(s.fit&&s.room>top){top=s.room;pick=wl;}});return pick;}
const slotFor=(kind,wl)=>{
if(kind==='s'){const L=wl[0].toUpperCase();for(let n=1;n<=3;n++)if(!on('v_s'+L+n))return 'v_s'+L+n;return null;}
const pre=kind==='p'?'v_a':'v_vh',max=kind==='p'?3:4;for(let i=1;i<=max;i++)if(!on(pre+i))return pre+i;return null;};
function add(kind,key,wall){
let id,w,wl=wall;
if(kind==='v'){id=slotFor('v');if(!id)return 'Four vehicles is the most the view can show.';set(id+'_pos','');set(id+'_gap','');set(id,key);return '';}
if(kind==='w'){
if(key==='ceil'){set('v_fc','on');return '';}
if(key==='curtain'){if(wl==='best')wl='front';set(CUR[wl],'on');return '';}
if(wl==='best')wl=on('v_fl')?'right':'left';
if(wl!=='left'&&wl!=='right')return 'Foam wall panels go on the left or right wall.';
set(wl==='left'?'v_fl':'v_fr','on');return '';}
if(wl==='front')return 'Only a curtain can go on the screen wall.';
w=kind==='f'?FURN[key][2]:kind==='s'?STI[key].l:2.6;
if(wl==='best')wl=best(w);
if(kind==='f')id=FURN[key][1];else id=slotFor(kind,wl);
if(!id)return kind==='s'?'That wall already has three storage items. Try another wall.':'Three pictures is the most the view can show.';
if(on(id)&&kind==='f')return FURN[key][0]+' is already in the room. Change its wall in the list below.';
const s=spot(wl,w);
if(kind==='s'){set(id+'_len','');set(id+'_mt','');}
if(kind==='p'){set(id+'_img',String((+id.slice(-1))-1));}
set(id+'_pos',s.p);if($(id+'_gap'))set(id+'_gap','');set(id,kind==='s'?key:wl);
return s.fit?'':'That wall is full, so this may overlap something. Move it or pick another wall.';}
const remove=it=>{set(it.id,'off');if($(it.id+'_pos'))set(it.id+'_pos','');};
function move(it,axis,d){
if(axis==='gap'){const c=v(it.id+'_gap');set(it.id+'_gap',Math.max(0,Math.round(((isNaN(c)?AUTO[it.id+'_gap']||1.5:c)+d)*100)/100));return;}
let p=posOfItem(it);if(p==null)p=0;else if(it.kind!=='v'&&it.kind!=='s'&&it.wall==='back'&&isNaN(v(it.id+'_pos')))p=room().W-p;
const lim=it.kind==='v'?[0,room().W]:span(it.wall);
set(it.id+'_pos',Math.round(Math.min(lim[1],Math.max(lim[0],p+d))*100)/100);}
let sig=null;
function sync(){
const a=items(),s=a.map(it=>it.id+':'+(it.key||'')+':'+(it.wall||'')+':'+(it.kind==='v'?$(it.id+'_col').value:'')).join('|');
if(s===sig)return;sig=s;list.textContent='';
a.forEach(it=>{
const row=document.createElement('div');row.className='it';
const nm=document.createElement('span');nm.textContent=it.name+(it.kind==='w'&&it.wall?' - '+WN[it.wall]:'');row.appendChild(nm);
const btn=(txt,tip,fn,hold)=>{const b=document.createElement('button');b.type='button';b.textContent=txt;b.title=tip;b.setAttribute('aria-label',tip+' '+it.name);
if(hold){let t=null,iv=null;const stop=()=>{clearTimeout(t);clearInterval(iv);};b.addEventListener('pointerdown',e=>{e.preventDefault();stop();fn();t=setTimeout(()=>{iv=setInterval(fn,100);},350);});['pointerup','pointerleave','pointercancel'].forEach(n=>b.addEventListener(n,stop));b.addEventListener('click',e=>{if(!e.detail)fn();});b.addEventListener('contextmenu',e=>e.preventDefault());}
else b.addEventListener('click',fn);row.appendChild(b);return b;};
if(it.kind==='f'||it.kind==='s'||it.kind==='p'){
const sel=document.createElement('select');sel.setAttribute('aria-label',it.name+' wall');['left','right','back'].forEach(w=>sel.add(new Option(WN[w],w)));sel.value=it.wall;
sel.addEventListener('change',()=>{if(it.kind==='s'){if(!slotFor('s',sel.value)){msg.textContent=add('s',it.key,sel.value);sel.value=it.wall;return;}remove(it);msg.textContent=add('s',it.key,sel.value);}
else{const sp=spot(sel.value,it.w);set(it.id+'_pos',sp.p);set(it.id,sel.value);msg.textContent=sp.fit?'':'That wall is full, so this may overlap something.';}});
row.appendChild(sel);
const side=it.wall!=='back';
btn(side?'\u25B2':'\u25C0',side?'Move toward the screen':'Move left',()=>move(it,'pos',-0.5),true);
btn(side?'\u25BC':'\u25B6',side?'Move toward the back':'Move right',()=>move(it,'pos',0.5),true);}
if(it.kind==='v'){
const col=$(it.id+'_col').cloneNode(true);col.removeAttribute('id');col.value=$(it.id+'_col').value;col.setAttribute('aria-label',it.name+' color');col.addEventListener('change',()=>set(it.id+'_col',col.value));row.appendChild(col);
btn('\u25C0','Move left',()=>move(it,'pos',-0.5),true);btn('\u25B6','Move right',()=>move(it,'pos',0.5),true);
btn('\u25B2','Move toward the screen',()=>move(it,'gap',0.5),true);btn('\u25BC','Move toward the door wall',()=>move(it,'gap',-0.5),true);}
btn('\u2715','Remove',()=>{msg.textContent='';remove(it);});
list.appendChild(row);});}
itemSel.addEventListener('change',()=>{const c=itemSel.value;if(!c)return;itemSel.value='';const p=c.split(':');msg.textContent=add(p[0],p[1],wallSel.value);sync();});
const later=()=>setTimeout(sync,0);
// when the room changes size, slide items back inside their wall
let fitT=null;
const fit=()=>{const r=room();if(!(r.W>=8&&r.D>=8))return;items().forEach(it=>{if(it.kind!=='f'&&it.kind!=='s'&&it.kind!=='p')return;const p=v(it.id+'_pos');if(isNaN(p))return;const sp=span(it.wall),q=Math.round(Math.max(sp[0]+it.w/2,Math.min(sp[1]-it.w/2,p))*100)/100;if(Math.abs(q-p)>0.02)set(it.id+'_pos',q);});};
['input','change'].forEach(n=>document.addEventListener(n,e=>{if(['W','D','v_space','v_gsz'].indexOf(e.target.id)<0)return;clearTimeout(fitT);fitT=setTimeout(fit,900);}));
document.addEventListener('input',later);document.addEventListener('change',later);
// A garage preset keeps the garage look: concrete floor, no trim.
document.addEventListener('change',e=>{if(e.target&&e.target.id==='preset_sel')setTimeout(()=>{if($('v_space').value!=='garage')return;$('v_floor').value='concrete';$('v_trim').value='off';$('v_floor').dispatchEvent(new Event('change',{bubbles:true}));},0);});
setTimeout(sync,0);setTimeout(sync,1500);
})();
draw();
})();
