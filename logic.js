const C={ideal:'#1f8a3d',doable:'#6aa84f',tight:'#c48a0a',bad:'#d64545',unk:'#7a7a7a'},LB={ideal:'Ideal',doable:'Doable',tight:'Tight',bad:'Problem',unk:'Unknown'},RK={ideal:0,doable:1,tight:2,bad:3,unk:1};
const RT={'16:10':1.6,'16:9':16/9,'4:3':4/3,'1:1':1};
let BALP=null;
const T=(x,i,d,t)=>x>=i?'ideal':x>=d?'doable':x>=t?'tight':'bad';
const worst=(...a)=>a.reduce((m,x)=>RK[x]>RK[m]?x:m,'ideal');
const $=i=>document.getElementById(i),v=i=>parseFloat($(i).value),bd=t=>'<span class="b" style="background:'+C[t]+'">'+LB[t]+'</span>',$$=n=>n==null?'n/a':'$'+Math.round(n).toLocaleString();
function useSize(k,w){$('sr').value=k;$('sw').value=w;run();}
function maxScreen(W,H,r){const mw=W-3,mh=H-1,w=Math.max(0,Math.min(mw,mh*r));return{w:Math.floor(w*10)/10,h:w/r,diag:Math.sqrt(w*w+(w/r)*(w/r))*12,lim:mw<=mh*r?'room width':'ceiling height'};}
function cost(){
const n=id=>{const x=parseFloat($(id).value);return isNaN(x)?0:x;},bl=id=>$(id).value.trim()==='';
const full=$('c_type').value==='full';
$('c_full').style.display=full?'':'none';
const lmAuto=bl('c_lm'),pjAuto=bl('c_pj');
const lmP=lmAuto?(BALP?BALP.m.price:0):n('c_lm'),pjP=pjAuto?(BALP?BALP.p.price:0):n('c_pj');
const rows=[['Launch monitor'+(lmAuto&&BALP?' (Balanced pick: '+BALP.m.n+')':''),lmP],['Projector'+(pjAuto&&BALP?' (Balanced pick: '+BALP.p.n+')':''),pjP],['PC',n('c_pc')],['Screen / enclosure',n('c_scr')],['Turf / putting green',n('c_turf')],['Hitting mat',n('c_mat')]];
if(full)rows.push(['Flooring and padding',n('c_floor')],['Wall protection',n('c_wall')]);
rows.push(['Software, first year',n('c_soft')],['Other',n('c_other')]);
const sub=rows.reduce((s,r)=>s+r[1],0),pct=n('c_pct'),extra=sub*pct/100;
$('costout').innerHTML='<table>'+rows.map(r=>'<tr><td>'+r[0]+'</td><td style="text-align:right">'+$$(r[1])+'</td></tr>').join('')+'<tr><td><b>Subtotal</b></td><td style="text-align:right"><b>'+$$(sub)+'</b></td></tr><tr><td>Small items and cables ('+pct+'%)</td><td style="text-align:right">'+$$(extra)+'</td></tr></table><p class="big">Total: '+$$(sub+extra)+'</p>';
}
function run(){
const W=v('W'),D=v('D'),H=v('H'),off=v('off')/12,gh=v('gh')/12,B=v('B'),lt=+$('lt').value;
const sr=$('sr').value,rs=RT[sr];
if([W,D,H,off,gh,B].some(isNaN)){$('room').innerHTML='Fill in room width, depth, ceiling height, offset, grip height and ball distance.';return;}
let sw=v('sw'),bud=v('bud');
if(isNaN(sw))sw=maxScreen(W,H,rs).w;
if(isNaN(bud))bud=Infinity;
const use=D-off,gap=H-(gh+2.75),ceil=T(gap,0.5,0.5,1/3),wid=T((W-sw)/2,1.5,.75,.25),sh=sw/rs,hgt=T(H-sh,1,.5,.2);
$('room').innerHTML='<h2>Your room</h2><div class="r2"><div>Usable depth: <b>'+use.toFixed(1)+' ft</b><br>Screen size: <b>'+sw+' x '+sh.toFixed(1)+' ft ('+sr+')</b></div><div>Driver ceiling: '+bd(ceil)+'<br>Screen vs ceiling: '+bd(hgt)+'<br>Screen vs side walls: '+bd(wid)+'</div></div>';
$('sizes').innerHTML='<h2>Biggest screen that fits</h2><p class="note">Leaves 1.5 ft on each side and 1 ft above the screen.</p><table><tr><th>Shape</th><th>Size (ft)</th><th>Diagonal</th><th>Limited by</th><th></th></tr>'+Object.keys(RT).map(k=>{const m=maxScreen(W,H,RT[k]);return'<tr><td><b>'+k+'</b></td><td>'+m.w.toFixed(1)+' x '+m.h.toFixed(1)+'</td><td>'+Math.round(m.diag)+' in</td><td>'+m.lim+'</td><td><button onclick="useSize(\''+k+'\','+m.w+')">Use this</button></td></tr>';}).join('')+'</table>';
const pr=+$('pr').value,mt=$('mt').value,sp=+$('sp').value,gp=+$('gp').value;
const L=LM.map(m=>{const[n,ty,dl,dh,pl,ph,sub,gs,nt,mount,port,spin,mc]=m;let dep='unk';if(dl!=null){dep=use>=dh+1?'ideal':use>=dl?'doable':use>=dl-1?'tight':'bad';}
let ce='ideal';if(mc!=null)ce=T(H-mc,0.5,0,-0.25);
const why=[];if(ce==='bad')why.push('needs '+mc+' ft ceiling');if(dep==='bad')why.push('needs more room depth');
if(pr===2&&!port)why.push('not portable');if(mt!=='any'&&mount!==mt)why.push(mount+' mount');
if(sp===2&&spin!=='measured')why.push(spin==='est'?'spin is estimated':'needs marked balls');if(gp&&gs.indexOf('Yes')!==0)why.push('no GSPro');
const tags=[];if(port)tags.push('portable');if(pr===1&&port)tags.push('range-ready');if(sp===1&&spin==='measured')tags.push('measured spin');
return{n,ty,dep:worst(dep==='unk'?'ideal':dep,ce),depRaw:dep,price:(pl+ph)/2,sub,gs,nt,mount,port,spin,why,tags,need:(dl==null?'':(dl===dh?dl:dl+'-'+dh)+' ft')+(mc!=null?(dl==null?'':' / ')+mc+' ft ceiling':'')||'n/a'};});
const need=[3000,4000,5000][lt]+(sw>12?500:0);
const P=PJ.map(p=>{const[n,lm,tl,th,rw,rl,pl,ph,nr,selv]=p;const rn=RT[nr];
const br=lm==null?'unk':T(lm/need,1.2,1,.85);
let shp;if(Math.abs(rs-rn)<.02)shp='ideal';else if(rs<rn)shp=selv==null?'unk':selv.indexOf(sr)>=0?'doable':'tight';else shp='tight';
const hpx=rw/rn,effw=rs<rn-.02?hpx*rs:rw,ppf=effw/sw,shr=T(ppf,140,110,80);
const mx=maxScreen(W,H,rn);
const dist=tl==null?null:[tl*sw,th*sw];const fit=dist&&dist[0]+1>use?'bad':'ideal';
return{n,long:tl>=1.2,lm,rl,br,sp:shr,ppf,dist,fit,nr,shp,mx,overall:worst(br,shr,fit,shp),price:pl==null?null:(pl+ph)/2};});
const okL=L.filter(m=>m.dep!=='bad'&&!m.why.length),okP=P.filter(p=>p.overall!=='bad'&&p.price!=null&&!p.long);
const pairs=[];okL.forEach(m=>okP.forEach(p=>{if(m.price+p.price<=bud)pairs.push({m,p,t:m.price+p.price,q:worst(m.dep,p.overall)});}));
pairs.sort((a,b)=>a.t-b.t);
let h='';
if(!pairs.length){BALP=null;h='<div class="card"><h2>Recommended setups</h2>No monitor + projector pair fits this room and budget. Raise the budget or reduce the screen width.</div>';}
else{const good=pairs.filter(x=>RK[x.q]<=1),G=good.length?good:pairs,val=G[0],best=G[G.length-1],tg=isFinite(bud)?bud*.7:Math.min(Math.max(6000,val.t),best.t),near=G.reduce((a,b)=>Math.abs(b.t-tg)<Math.abs(a.t-tg)?b:a),
// Balanced pick: among pairs priced within 12% of the target, prefer a monitor that runs GSPro, then an even split between monitor and projector.
bs=x=>Math.abs(x.m.price/x.t-.5)+(x.m.gs.indexOf('Yes')===0?0:1),bal=G.filter(x=>Math.abs(x.t-tg)<=tg*.12).reduce((a,b)=>bs(b)<bs(a)?b:a,near);
BALP=bal;
const card=(t,x)=>'<div class="card"><h2>'+t+'</h2><div class="big">'+$$(x.t)+'</div>'+bd(x.q)+'<p><b>'+x.m.n+'</b><br><span class="note">'+x.m.ty+'</span></p><p><b>'+x.p.n+'</b><br><span class="note">'+x.p.lm+' lm, '+x.p.rl+', '+x.p.nr+' native</span></p><p class="note">Add about 10% for cables, mounts and small items: '+$$(x.t*1.1)+'.</p></div>';
h='<div class="pick">'+card('Value',val)+card('Balanced',bal)+card('Best in budget',best)+'</div><p class="note">Picks exclude the PC, screen, turf, enclosure and room work.</p>';}
$('picks').innerHTML=h;
$('lm').innerHTML='<table><tr><th>Model</th><th>Fit</th><th>Needs</th><th>Price</th><th>Yearly cost</th><th>GSPro</th></tr>'+L.sort((a,b)=>(a.why.length?1:0)-(b.why.length?1:0)||a.price-b.price).map(m=>'<tr style="opacity:'+(m.why.length||m.dep==='bad'?.5:1)+'"><td><b>'+m.n+'</b><br><span class="note">'+m.ty+(m.nt?' - '+m.nt:'')+'</span>'+(m.tags.length?'<br><span class="note">'+m.tags.join(', ')+'</span>':'')+(m.why.length?'<br><span class="note" style="color:#d64545">Excluded: '+m.why.join(', ')+'</span>':'')+'</td><td>'+bd(m.dep)+'</td><td>'+m.need+'</td><td>'+$$(m.price)+'</td><td>'+m.sub+'</td><td>'+m.gs+'</td></tr>').join('')+'</table>';
$('pj').innerHTML='<p class="note">Brightness target for your light level: about '+need+' lm.</p><table><tr><th>Model</th><th>Overall</th><th>Brightness</th><th>Sharpness</th><th>Screen shape</th><th>Distance from screen</th><th>Price</th></tr>'+P.sort((a,b)=>RK[a.overall]-RK[b.overall]||(a.price||1e9)-(b.price||1e9)).map(p=>'<tr><td><b>'+p.n+'</b><br><span class="note">'+(p.lm||'?')+' lm, '+p.rl+'</span></td><td>'+bd(p.overall)+'</td><td>'+bd(p.br)+'</td><td>'+bd(p.sp)+'<br><span class="note">'+p.ppf.toFixed(0)+' px/ft</span></td><td>'+bd(p.shp)+'<br><span class="note">'+p.nr+' native. Fills up to '+p.mx.w.toFixed(1)+' x '+p.mx.h.toFixed(1)+' ft here</span></td><td>'+(p.dist?(p.dist[0]===p.dist[1]?p.dist[0].toFixed(1):p.dist[0].toFixed(1)+'-'+p.dist[1].toFixed(1))+' ft':'n/a')+'</td><td>'+$$(p.price)+'</td></tr>').join('')+'</table>';
cost();
}
if(!Array.from($('sr').options).some(o=>o.value==='1:1'))$('sr').add(new Option('1:1','1:1'));
document.querySelectorAll('input,select').forEach(e=>e.addEventListener('input',run));run();
