(function(){
const card=document.createElement('div');card.className='card';card.id='visual';
card.innerHTML='<h2>Room view</h2><p class="note">Drawn to scale from your numbers. Add your hitting area and turf below (leave blank to hide them).</p><div class="r2"><div><label>Hitting area width (ft)</label><input id="v_hw" type="number" step="0.5" placeholder="ft"></div><div><label>Hitting area depth (ft)</label><input id="v_hd" type="number" step="0.5" placeholder="ft"></div></div><div class="r2"><div><label>Turf width (ft)</label><input id="v_tw" type="number" step="0.5" placeholder="ft"></div><div><label>Turf depth (ft)</label><input id="v_td" type="number" step="0.5" placeholder="ft"></div></div><label>Turf position</label><select id="v_tp"><option value="front">Front, by the screen</option><option value="center">Centered in room</option><option value="back">Back, by the rear wall</option></select><div id="v_out"></div>';
$('sizes').insertAdjacentElement('afterend',card);
function draw(){
const out=$('v_out');
const W=v('W'),D=v('D'),H=v('H'),off=v('off')/12,sw=v('sw'),gh=v('gh')/12,B=v('B'),rs=RT[$('sr').value];
if([W,D,H,off,sw,gh,B].some(isNaN)||W<=0||D<=0||H<=0){out.innerHTML='';return;}
const sh=sw/rs;
let pn=null,pd=null;const ps=$('c_pjsel')?$('c_pjsel').value:'auto';
if(ps!=='auto'){const p=PJ[+ps];pn=p[0];if(p[2]!=null)pd=(p[2]+p[3])/2*sw;}
else if(BALP&&BALP.p){pn=BALP.p.n;if(BALP.p.dist)pd=(BALP.p.dist[0]+BALP.p.dist[1])/2;}
const RED='#d64545',OK='var(--acc)',INK='var(--ink)',MUTE='var(--mute)',AMB='#c48a0a',pad=34;
const tx=(x,y,s,a)=>'<text x="'+x+'" y="'+y+'"'+(a?' text-anchor="'+a+'"':'')+' style="font-size:11px;fill:'+MUTE+'">'+s+'</text>';
const gy=off+B,hw=v('v_hw'),hd=v('v_hd'),tw=v('v_tw'),td=v('v_td'),tp=$('v_tp').value;
const hasH=hw>0&&hd>0,hasT=tw>0&&td>0;
const hx0=W/2-hw/2,hx1=W/2+hw/2,hy0=gy-hd/2,hy1=gy+hd/2;
const tx0=W/2-tw/2,tx1=W/2+tw/2,ty0=tp==='front'?off:tp==='back'?D-td:off+(D-off-td)/2,ty1=ty0+td;
const hBad=hasH&&(hw>W||hy1>D||hy0<off),tBad=hasT&&(tw>W||ty1>D||ty0<off);
const sc=Math.min(560/W,300/D),w1=W*sc+2*pad,h1=D*sc+2*pad;
const X=x=>pad+x*sc,Y=y=>pad+y*sc;
const sl=(W-sw)/2,sx0=X(sl),sx1=X(sl+sw),sy=Y(off);
let t='<p class="note">Top view</p><svg viewBox="0 0 '+w1+' '+h1+'" style="width:100%;height:auto;max-width:640px">';
t+='<rect x="'+X(0)+'" y="'+Y(0)+'" width="'+W*sc+'" height="'+D*sc+'" style="fill:none;stroke:'+INK+';stroke-width:2"/>';
if(hasT)t+='<rect x="'+X(tx0)+'" y="'+Y(ty0)+'" width="'+tw*sc+'" height="'+td*sc+'" style="fill:'+(tBad?RED:OK)+';fill-opacity:.22;stroke:'+(tBad?RED:OK)+';stroke-width:2;stroke-dasharray:6 4"/>'+tx(X(tx0)+6,Y(ty0)+14,'Turf '+tw+' x '+td+' ft ('+Math.round(tw*td)+' sq ft)');
if(hasH)t+='<rect x="'+X(hx0)+'" y="'+Y(hy0)+'" width="'+hw*sc+'" height="'+hd*sc+'" style="fill:'+(hBad?RED:AMB)+';fill-opacity:.35;stroke:'+(hBad?RED:AMB)+';stroke-width:2"/>'+tx(X(W/2),Y(hy1)-6,'Hitting area '+hw+' x '+hd+' ft ('+Math.round(hw*hd)+' sq ft)','middle');
if(pd!=null){const py=off+pd,bad=py>D;
t+='<polygon points="'+X(W/2)+','+Y(py)+' '+sx0+','+sy+' '+sx1+','+sy+'" style="fill:'+(bad?RED:OK)+';opacity:.15"/><circle cx="'+X(W/2)+'" cy="'+Y(py)+'" r="6" style="fill:'+(bad?RED:INK)+'"/>'+tx(X(W/2)+10,Y(py)+4,'Projector');}
t+='<line x1="'+sx0+'" y1="'+sy+'" x2="'+sx1+'" y2="'+sy+'" style="stroke:'+(sw>W?RED:OK)+';stroke-width:6"/>';
t+=tx(X(W/2),pad-10,'Front wall: screen '+sw+' ft wide','middle');
t+='<circle cx="'+X(W/2)+'" cy="'+Y(gy)+'" r="10" style="fill:none;stroke:'+(gy>D?RED:INK)+';stroke-width:2"/><circle cx="'+X(W/2)+'" cy="'+Y(gy)+'" r="3" style="fill:'+(gy>D?RED:INK)+'"/>'+tx(X(W/2)+16,Y(gy)+4,'Golfer and ball');
t+=tx(X(W/2),h1-10,'Back wall','middle')+'</svg>';
const sc2=Math.min(560/D,260/H),w2=D*sc2+2*pad,h2=H*sc2+2*pad;
const X2=y=>pad+y*sc2,Y2=z=>pad+(H-z)*sc2;
const zb=Math.min(0.5,Math.max(0,H-sh)),top=zb+sh,swing=gh+3.5,gx=X2(gy);
t+='<p class="note">Side view</p><svg viewBox="0 0 '+w2+' '+h2+'" style="width:100%;height:auto;max-width:640px">';
t+='<rect x="'+X2(0)+'" y="'+Y2(H)+'" width="'+D*sc2+'" height="'+H*sc2+'" style="fill:none;stroke:'+INK+';stroke-width:2"/>';
if(hasH)t+='<line x1="'+X2(Math.max(hy0,0))+'" y1="'+Y2(0)+'" x2="'+X2(Math.min(hy1,D))+'" y2="'+Y2(0)+'" style="stroke:'+(hBad?RED:AMB)+';stroke-width:7"/>';
if(pd!=null){const px=off+pd,pz=H-0.4,bad=px>D;
t+='<polygon points="'+X2(px)+','+Y2(pz)+' '+X2(off)+','+Y2(zb)+' '+X2(off)+','+Y2(Math.min(top,H+0.8))+'" style="fill:'+(bad?RED:OK)+';opacity:.15"/><rect x="'+(X2(px)-7)+'" y="'+(Y2(pz)-4)+'" width="14" height="8" style="fill:'+(bad?RED:INK)+'"/>'+tx(X2(px),Y2(pz)-9,'Projector','middle');}
t+='<line x1="'+X2(off)+'" y1="'+Y2(zb)+'" x2="'+X2(off)+'" y2="'+Y2(Math.min(top,H+0.8))+'" style="stroke:'+(top>H?RED:OK)+';stroke-width:6"/>'+tx(X2(off)+8,Y2(zb)-4,'Screen '+sh.toFixed(1)+' ft tall');
t+='<line x1="'+gx+'" y1="'+Y2(0)+'" x2="'+gx+'" y2="'+Y2(gh)+'" style="stroke:'+INK+';stroke-width:3"/><circle cx="'+gx+'" cy="'+(Y2(gh)-6)+'" r="6" style="fill:none;stroke:'+INK+';stroke-width:2"/>';
const sz=Math.min(swing,H+0.8);
t+='<line x1="'+X2(gy-3)+'" y1="'+Y2(sz)+'" x2="'+X2(gy+3)+'" y2="'+Y2(sz)+'" style="stroke:'+(swing>H?RED:MUTE)+';stroke-width:2;stroke-dasharray:5 4"/>'+tx(gx,Y2(sz)-6,'Driver swing top','middle');
t+='<circle cx="'+gx+'" cy="'+Y2(0)+'" r="4" style="fill:'+INK+'"/>'+tx(X2(D),Y2(H)-8,H+' ft ceiling','end')+'</svg>';
const behind=D-gy,gap=H-sh,sg=H-swing,f=(x,b)=>'<span style="color:'+(b?RED:'inherit')+'">'+x+'</span>';
const usable=W*(D-off),A=hasH?hw*hd:0,Tt=hasT?tw*td:0;
const ov=(hasH&&hasT)?Math.max(0,Math.min(hx1,tx1)-Math.max(hx0,tx0))*Math.max(0,Math.min(hy1,ty1)-Math.max(hy0,ty0)):0;
const open=usable-(A+Tt-ov);
t+='<p class="note">'+f('Space behind golfer: '+behind.toFixed(1)+' ft',behind<0)+'<br>'+f('Space beside screen, each side: '+sl.toFixed(1)+' ft',sl<0)+'<br>'+f('Driver swing clearance: '+sg.toFixed(1)+' ft',sg<0)+'<br>'+f('Screen height vs ceiling: '+gap.toFixed(1)+' ft to spare',gap<0)+'<br>'+(pd!=null?f(pn+' sits about '+pd.toFixed(1)+' ft from the screen (middle of its range)',off+pd>D):'Projector distance is not available for this projector.');
if(hasH)t+='<br>'+f('Hitting area: '+Math.round(A)+' sq ft'+(hBad?' (does not fit the room as placed)':''),hBad);
if(hasT)t+='<br>'+f('Turf: '+Math.round(Tt)+' sq ft'+(tBad?' (does not fit the room as placed)':''),tBad);
if(hasH||hasT)t+='<br>Open floor after hitting area and turf: '+Math.round(Math.max(open,0))+' of '+Math.round(usable)+' sq ft';
t+='</p>';
out.innerHTML=t;}
document.querySelectorAll('input,select').forEach(e=>{e.addEventListener('input',draw);e.addEventListener('change',draw);});
const _u=useSize;useSize=function(k,w){_u(k,w);draw();};
draw();
})();
