(function(){
var STOCK=[8,10,12,16];
var DEF={
p8:4.5,p10:6.5,p12:8.5,p16:13,angle:63,hook:60,loop:60,foam1:105,foam34:95,foamH:40,
hwWall:110,hwFloor:130,hwRear:150,hwWallRate:0.25,hwFloorRate:0.10
};
function pickStock(L){for(var i=0;i<STOCK.length;i++){if(STOCK[i]>=L-0.001)return STOCK[i];}return 16;}
function money(n){return '$'+Math.round(n).toLocaleString();}
function calc(o){
var P=o.P,rw=o.rw,rh=o.rh,sw=o.sw;
if(!(sw>0)){sw=Math.min(o.W-2.5,(o.H-1.5)*rw/rh);sw=Math.max(4,Math.floor(sw*2)/2);}
var sh=sw*rh/rw,open=sw+1;
var L=o.style==='rear'?Math.min(o.H-0.125,sh+1):o.H-0.125;
var perim=2*L+open;
var rows=[];
function add(dept,item,qty,unit,price,dest,note){rows.push({dept:dept,item:item,qty:qty,unit:unit,price:price,total:qty*price,dest:dest,note:note||''});}
var cnt={};
[L,L,open].forEach(function(x){var s=pickStock(x);cnt[s]=(cnt[s]||0)+1;});
var nb=0;
if(o.style==='rear'){nb=6;var bl=Math.max(0.5,o.off/12),per=Math.floor(8/(bl+0.01));cnt[8]=(cnt[8]||0)+Math.ceil(nb/per);}
STOCK.forEach(function(s){if(cnt[s])add('Lumber','2x4 x '+s+' ft (frame)',cnt[s],'pcs',P['p'+s],'scr',s===8&&nb?'Includes wall support blocks':'');});
var angFt=perim*1.1,angN=Math.ceil(angFt/10);
add('Metal','Slotted angle iron 1-1/2 in x 10 ft, 14 ga',angN,'sticks',P.angle,'scr','About '+Math.round(angFt)+' ft around the front of the frame');
var vft=perim*1.15,rolls=Math.max(1,Math.ceil(vft/75));
add('Hook and loop','Self-adhesive HOOK tape, 2 in x 25 yd',rolls,'rolls',P.hook,'scr','About '+Math.round(vft)+' ft on the frame front');
if(o.loopOn)add('Hook and loop','Self-adhesive LOOP tape, 2 in x 25 yd',rolls,'rolls',P.loop,'scr','Goes on the back of the foam pads');
var hw=o.style==='wall'?P.hwWall:o.style==='floor'?P.hwFloor:P.hwRear;
add('Hardware','Frame hardware allowance',1,'lot',hw,'scr','Structural screws, toggle bolts, L-brackets, roofing screws with washers, cable ties, stretch cords, eyelets');
var TP={'1':P.foam1,'3':P.foam34,'H':P.foamH},TL={'1':'1 in','3':'3/4 in','H':'1/2 in'};
var fPrice=TP[o.foam]/48;
var padSf=0.667*perim*1.0;
var wallSf=0;
if(o.cover==='rear'||o.cover==='sides')wallSf+=(open+1)*Math.min(o.H,sh+1);
if(o.cover==='sides')wallSf+=2*(o.B+o.off/12)*Math.min(o.H,6);
var mk=function(sf,price){return Math.ceil(sf*1.15/48);};
var padPk=mk(padSf);
add('EVA foam','EVA foam strips for the wood frame ('+TL[o.foam]+', 24x24 tiles, 12 per pack)',padPk,'packs',48*fPrice,'scr','Strips for the 2x4 frame only, not for EMT pipe. About '+Math.round(padSf)+' sq ft of 8 in strips, plus 15% waste');
var dWall=o.encl?'scr':'wall';
if(wallSf>0){add('EVA foam','EVA foam wall tiles, light protection ('+TL[o.foam]+')',mk(wallSf),'packs',48*fPrice,dWall,'Light protection only, not a rated wall pad. About '+Math.round(wallSf)+' sq ft of wall');
add('Hardware','Wall panel hardware allowance',1,'lot',Math.max(15,wallSf*P.hwWallRate),dWall,'Construction adhesive, screws and washers, trim');}
var fl=0;
if(o.floorOn&&!o.encl&&o.floorSf>0){fl=o.floorSf;
add('EVA foam','EVA foam floor tiles ('+TL[o.fthk]+', 24x24, 12 per pack)',mk(fl),'packs',TP[o.fthk],'floor','About '+Math.round(fl)+' sq ft under the hitting area');
add('Hardware','Floor edge and tape allowance',1,'lot',Math.max(10,fl*P.hwFloorRate),'floor','Edge ramps, double-sided carpet tape');}
if(o.screenCost>0)rows.push({dept:'Screen',item:'Impact screen (purchased)',qty:1,unit:'ea',price:o.screenCost,total:o.screenCost,dest:'scr',note:''});
var tot={scr:0,wall:0,floor:0};
rows.forEach(function(r){tot[r.dest]+=r.total;});
return {rows:rows,tot:tot,sw:sw,sh:sh,open:open,L:L,perim:perim};
}
if(typeof module!=='undefined')module.exports={calc:calc,DEF:DEF};
if(typeof document==='undefined')return;

var g=function(i){return document.getElementById(i);};
var KEY='simplanner_diy_v2';
var costcard=g('costcard'),host=g('pane_build');
if(!costcard&&!host)return;
var card=document.createElement('div');
card.className='card';card.id='diycard';
var priceDefs=[['p8','2x4 x 8 ft ($)'],['p10','2x4 x 10 ft ($)'],['p12','2x4 x 12 ft ($)'],['p16','2x4 x 16 ft ($)'],['angle','Angle iron 10 ft stick ($)'],['hook','Hook tape 25 yd roll ($)'],['loop','Loop tape 25 yd roll ($)'],['foam1','1 in EVA foam, 48 sq ft pack ($)'],['foam34','3/4 in EVA foam, 48 sq ft pack ($)'],['foamH','1/2 in EVA foam, 48 sq ft pack ($)'],['hwWall','Frame hardware, wall and ceiling anchors ($)'],['hwFloor','Frame hardware, floor and ceiling anchors ($)'],['hwRear','Frame hardware, floor and rear wall ($)'],['hwWallRate','Wall hardware ($ per sq ft)'],['hwFloorRate','Floor hardware ($ per sq ft)']];
var h='<h2>DIY materials</h2><p class="note">Raw materials for a 2x4 screen frame with slotted angle iron, hook and loop tape and EVA foam pads. Quantities come from your Plan inputs. Foam prices are Amazon-based estimates, other prices are rough estimates you can edit, and the totals feed the Enclosure, Wall protection and Flooring categories below.</p>';
h+='<div class="r2"><div><label>Screen width (ft)</label><input id="d_sw" type="number" step="0.5" placeholder="From Plan or estimated"></div><div><label>Frame anchoring</label><select id="d_style"><option value="wall">Side walls and ceiling</option><option value="floor">Ceiling and floor</option><option value="rear">Floor and rear wall only</option></select></div></div>';
h+='<div class="r2"><div><label>Foam thickness</label><select id="d_foam"><option value="1">1 in</option><option value="3">3/4 in</option><option value="H">1/2 in</option></select></div><div><label>Foam coverage</label><select id="d_cover"><option value="frame">Frame pads only</option><option value="rear">Frame pads and rear wall</option><option value="sides">Plus side walls (lower 6 ft)</option></select></div></div>';
h+='<div class="r2"><div><label>Floor foam (sq ft)</label><input id="d_floor" type="number" step="1" placeholder="0"></div><div><label>Floor foam thickness</label><select id="d_fthk"><option value="1">1 in</option><option value="3">3/4 in</option><option value="H">1/2 in</option></select></div></div><div class="r2"><div><label>Impact screen you buy ($)</label><input id="d_scrn" type="number" placeholder="0"></div></div>';
h+='<label><input id="d_loop" type="checkbox" checked> Buy loop tape for the foam pads</label><br><label><input id="d_auto" type="checkbox" checked> Send totals to the Build categories below (switches them to One total)</label>';
h+='<details style="margin-top:8px"><summary>Edit prices</summary><div class="r2">';
priceDefs.forEach(function(p){h+='<div><label>'+p[1]+'</label><input id="dp_'+p[0]+'" type="number" step="0.01" value="'+DEF[p[0]]+'"></div>';});
h+='</div></details><div id="d_out" style="margin-top:10px"></div><button id="d_copy" style="margin-top:8px;padding:6px 12px;cursor:pointer">Copy shopping list</button>';
card.innerHTML=h;
var wr=host&&host.firstElementChild,fc=wr&&wr.querySelector('.card');
if(wr&&fc){card.style.gridColumn='1/-1';wr.insertBefore(card,fc.nextSibling);}else costcard.parentNode.insertBefore(card,costcard.nextSibling);

var FIELDS=['d_sw','d_style','d_foam','d_cover','d_floor','d_fthk','d_scrn'].concat(priceDefs.map(function(p){return 'dp_'+p[0];}));
var CHECKS=['d_loop','d_auto'];
try{var sv=JSON.parse(localStorage.getItem(KEY)||'{}');
FIELDS.forEach(function(id){if(sv[id]!==undefined&&g(id))g(id).value=sv[id];});
CHECKS.forEach(function(id){if(sv[id]!==undefined&&g(id))g(id).checked=sv[id];});}catch(e){}
function saveMine(){var o={};FIELDS.forEach(function(id){o[id]=g(id).value;});CHECKS.forEach(function(id){o[id]=g(id).checked;});try{localStorage.setItem(KEY,JSON.stringify(o));}catch(e){}}
var num=function(id,d){var v=parseFloat((g(id)||{}).value);return isNaN(v)?d:v;};
var last=null,busy=false;
function setCat(cid,v){var m=g('b_'+cid+'_m'),t=g('b_'+cid+'_t');if(!m||!t)return;
if(m.value!=='one'){m.value='one';m.dispatchEvent(new Event('change',{bubbles:true}));}
var nv=String(Math.round(v));if(t.value===nv)return;t.value=nv;t.dispatchEvent(new Event('input',{bubbles:true}));}
function run(){
var P={};priceDefs.forEach(function(p){P[p[0]]=num('dp_'+p[0],DEF[p[0]]);});
var ra=(g('sr')?g('sr').value:'16:10').split(':');
var planSw=num('sw',0),mySw=num('d_sw',0);
var encl=g('c_type')&&g('c_type').value==='encl';
var r=calc({W:num('W',24),D:num('D',24),H:num('H',10),off:num('off',12),B:num('B',10),sw:mySw>0?mySw:planSw,rw:+ra[0]||16,rh:+ra[1]||10,style:g('d_style').value,foam:g('d_foam').value,fthk:g('d_fthk').value,cover:g('d_cover').value,floorSf:num('d_floor',0),floorOn:true,screenCost:num('d_scrn',0),loopOn:g('d_loop').checked,encl:encl,P:P});
last=r;window.DIY={rows:r.rows,tot:r.tot,auto:g('d_auto').checked};
var s='<p class="note">Screen '+r.sw.toFixed(1)+' ft wide by '+r.sh.toFixed(1)+' ft tall. Frame opening '+r.open.toFixed(1)+' ft wide, side posts '+r.L.toFixed(1)+' ft.'+(num('sw',0)>0||num('d_sw',0)>0?'':' Screen width is estimated because the Plan width is on auto.')+'</p>';
s+='<table style="width:100%;border-collapse:collapse;font-size:13px"><tr style="text-align:left"><th>Item</th><th>Qty</th><th>Each</th><th>Total</th></tr>';
var dept='';
r.rows.forEach(function(x){
if(x.dept!==dept){dept=x.dept;s+='<tr><td colspan="4" style="padding-top:8px"><b>'+dept+'</b></td></tr>';}
s+='<tr style="border-top:1px solid #ddd"><td>'+x.item+(x.note?'<br><span style="opacity:.7">'+x.note+'</span>':'')+'</td><td>'+x.qty+' '+x.unit+'</td><td>'+money(x.price)+'</td><td>'+money(x.total)+'</td></tr>';});
s+='</table>';
var all=r.tot.scr+r.tot.wall+r.tot.floor;
s+='<p style="margin-top:8px"><b>Total: '+money(all)+'</b><br>Screen / enclosure: '+money(r.tot.scr)+(encl?'':'<br>Wall protection: '+money(r.tot.wall)+'<br>Flooring and padding: '+money(r.tot.floor))+'</p>';
g('d_out').innerHTML=s;
if(g('d_auto').checked){busy=true;setCat('enc',(g('b_mode')&&g('b_mode').value==='kit'&&g('b_k_frame')&&(g('b_k_frame').checked||g('b_k_screen').checked))?0:r.tot.scr);if(!encl){setCat('wal',r.tot.wall);setCat('flr',r.tot.floor);}busy=false;}
}
function onEv(e){
if(busy)return;
var id=e.target&&e.target.id;
if(id==='c_scr'||id==='c_wall'||id==='c_floor')return;
if(id&&id.indexOf('b_')===0&&!/^b_(mode|kitsel|k_)/.test(id))return;
if(id&&id.indexOf('d')===0&&(id.indexOf('d_')===0||id.indexOf('dp_')===0))saveMine();
run();
}
document.addEventListener('input',onEv);
document.addEventListener('change',onEv);
g('d_copy').onclick=function(){
if(!last)return;
var t='Golf sim DIY shopping list\n';
last.rows.forEach(function(x){t+=x.qty+' '+x.unit+'  '+x.item+'  '+money(x.total)+'\n';});
t+='Total '+money(last.tot.scr+last.tot.wall+last.tot.floor);
if(navigator.clipboard)navigator.clipboard.writeText(t);
g('d_copy').textContent='Copied';setTimeout(function(){g('d_copy').textContent='Copy shopping list';},1500);
};
run();
})();
