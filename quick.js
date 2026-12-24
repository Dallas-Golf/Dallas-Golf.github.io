// Room size and a one-line answer right under the 3D picture.
(function(){
var $=function(i){return document.getElementById(i);};
var cv=$('v_cv'),room=$('room');
if(!cv||!room||!$('W')||!$('D')||!$('H'))return;
var card=cv.closest('.card'),pic=cv.closest('.vcv')||cv.parentNode;
var st=document.createElement('style');
st.textContent='#quick{margin:8px 0 2px}#qfields{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-bottom:8px}#qfields:empty{display:none}#qfields label{margin:0 0 3px}#qfields input{width:100%;box-sizing:border-box;font-size:16px}'
+'#quick #verdict{display:block!important;width:100%!important;box-sizing:border-box;text-align:left!important;margin:0!important;padding:9px 12px!important;border:1px solid #9fcdb0!important;border-radius:10px!important;font:inherit;font-size:.9rem!important;font-weight:400!important;line-height:1.35!important;cursor:pointer;background:#eef7f0!important;color:#14532d!important;box-shadow:none!important}#quick #verdict b{display:block}#quick #verdict.tight{background:#fff6e0!important;color:#6b4700!important;border-color:#e3bc62!important}#quick #verdict.bad{background:#fdecec!important;color:#8c1d1d!important;border-color:#e5a3a3!important}#quick #verdict.wait{background:#f1f3f2!important;color:#333!important;border-color:#cfd5d2!important}'
// On phones, drop the hint and zoom buttons (pinch zooms) so the answer fits on the first screen.
+'@media(max-width:850px){#visual:not(.closed) .phonehide{display:none!important}}@media print{#quick{display:none}}'
+'#quick #swingfix{width:100%!important;margin:8px 0!important;min-height:44px;white-space:normal!important;line-height:1.35}#swingnote{margin:6px 0 0}';
document.head.appendChild(st);
var hint=card.querySelector('h2 + p.note');if(hint)hint.classList.add('phonehide');
if(window.matchMedia('(pointer:coarse)').matches)Array.prototype.forEach.call(card.querySelectorAll('button'),function(b){if(/^Zoom/.test(b.textContent.trim()))b.classList.add('phonehide');});
var box=document.createElement('div');box.id='quick';
var fields=document.createElement('div');fields.id='qfields';
var v=document.createElement('button');v.type='button';v.id='verdict';v.setAttribute('aria-live','polite');
box.appendChild(fields);box.appendChild(v);
pic.parentNode.insertBefore(box,pic.nextSibling);
// Short help for measuring the room. Under the answer on a phone, under the size boxes on a computer.
var tip=document.createElement('details');tip.id='measure';
tip.innerHTML='<summary>How to measure your room</summary><ul>'
+'<li><b>Width:</b> wall to wall at the narrowest spot. Shelves, cabinets and door swings count.</li>'
+'<li><b>Depth:</b> from the wall behind the screen to the back wall, or to whatever sticks out first.</li>'
+'<li><b>Ceiling:</b> floor to the lowest thing over your swing: beams, lights, a fan, or garage door tracks and opener.</li>'
+'<li><b>Check it:</b> stand where you would hit and make slow swings with your driver. A hitting mat lifts you 1 to 2 in, so leave that much spare.</li></ul>';
st.textContent+='#measure{margin:6px 0 4px;font-size:.88rem;line-height:1.4}#measure summary{cursor:pointer;padding:5px 0;text-decoration:underline}#measure ul{margin:4px 0 4px;padding-left:18px}#measure li{margin:0 0 5px}@media print{#measure{display:none}}';
// On a phone the width, depth and ceiling boxes move here; on a computer they stay in the left panel.
var slots=['W','D','H'].map(function(id){var w=$(id).parentNode,m=document.createComment(id);w.parentNode.insertBefore(m,w);return{w:w,m:m};});
var rows=slots.map(function(s){return s.m.parentNode;});
var mq=window.matchMedia('(max-width:850px)');
function place(){
var here=mq.matches&&!card.classList.contains('closed');
slots.forEach(function(s){
if(here){if(s.w.parentNode!==fields)fields.appendChild(s.w);}
else if(s.w.parentNode===fields)s.m.parentNode.insertBefore(s.w,s.m.nextSibling);});
rows.forEach(function(r){r.style.display=r.children.length?'':'none';});
if(here){if(tip.parentNode!==box)box.appendChild(tip);}
else if(tip.previousElementSibling!==rows[2])rows[2].parentNode.insertBefore(tip,rows[2].nextSibling);}
// Swing room, measured from the ball. Planning estimates at 5 ft 10 in, scaled to the golfer's height:
// 7 ft behind the golfer and behind the tee is comfortable, under about 5.25 ft the club can reach the wall.
// v_shift is positive toward the right wall, facing the screen.
function swingFit(){
var L=window.PMGS_LAYOUT,gh=parseFloat($('gh')&&$('gh').value);
if(!L||!L.ball||!(gh>0)||typeof bd!=='function')return null;
var k=gh/70,rh=L.hand===1,side=rh?L.ball.left:L.W-L.ball.left,front=L.W-side,back=L.D-L.ball.y;
function rate(x){x+=0.01;return x>=7*k?'ideal':x>=6.5*k?'doable':x>=5.25*k?'tight':'bad';}
var a=rate(side),f=front>=2.99?'ideal':front>=2?'tight':'bad',b=rate(back);
var o={k:k,rh:rh,sideFt:side,backFt:back,side:RK[f]>RK[a]?f:a,back:b,shift:0,ball:0};
// What the one-tap fix can change: slide the setup away from the golfer's wall, then move the ball closer to the screen (8 ft at the least).
if(RK[a]>1){
var s=L.screen,edge=s?(rh?L.W-s.left-s.w:s.left):99;
var m=Math.floor(Math.min(Math.ceil((7*k-side)*4)/4,edge-0.75,front-3)*4+0.01)/4;
if(m>=0.25)o.shift=m;}
if(RK[b]>1){
var B=parseFloat($('B').value),n=Math.max(8,Math.floor((B-(6.5*k-back))*4+0.01)/4);
if(B-n>=0.25)o.ball=n;}
return o;}
var SW=null,fix=document.createElement('button');
fix.type='button';fix.id='swingfix';fix.style.display='none';box.appendChild(fix);
function swingRows(){
var col=room.querySelectorAll('.r2>div')[1],row=room.querySelector('#swingrow');
SW=col?swingFit():null;
if(!SW){if(row)row.remove();var old=room.querySelector('#swingnote');if(old)old.remove();fix.style.display='none';return;}
var key=[SW.side,SW.back,SW.sideFt.toFixed(1),SW.backFt.toFixed(1)].join('|');
if(!row){row=document.createElement('div');row.id='swingrow';col.appendChild(row);}
if(row.getAttribute('data-k')!==key){row.setAttribute('data-k',key);
row.innerHTML='Swing vs side walls: '+bd(SW.side)+'<br>Swing vs back wall: '+bd(SW.back);
var nt=room.querySelector('#swingnote');
if(!nt){nt=document.createElement('p');nt.id='swingnote';nt.className='note';col.parentNode.insertAdjacentElement('afterend',nt);}
nt.textContent='Ball to the wall behind you: '+SW.sideFt.toFixed(1)+' ft. Ball to the back wall: '+SW.backFt.toFixed(1)+' ft. About 7 ft is comfortable for most golfers.';}
var does=[];
if(SW.shift)does.push('move the setup '+SW.shift+' ft '+(SW.rh?'right':'left'));
if(SW.ball)does.push('put the ball '+SW.ball+' ft from the screen');
fix.style.display=does.length?'':'none';
var t='Make more swing room: '+does.join(' and ');
if(fix.getAttribute('data-k')!==t){fix.setAttribute('data-k',t);fix.textContent=t;}}
fix.addEventListener('click',function(){
if(!SW)return;
var x=$('v_shift'),o=SW;
if(o.shift&&x){x.value=String(Math.round(((parseFloat(x.value)||0)+(o.rh?1:-1)*o.shift)*100)/100);x.dispatchEvent(new Event('input',{bubbles:true}));x.dispatchEvent(new Event('change',{bubbles:true}));}
if(o.ball)$('B').value=String(o.ball);
$('B').dispatchEvent(new Event('input',{bubbles:true}));$('B').dispatchEvent(new Event('change',{bubbles:true}));
soon();});
// Presets: switching from a garage back to a home room restores the old sizes, so apply twice to keep the preset's own.
var SH=window.PMGS_SHARE;
if(SH&&SH.apply){var ap=SH.apply;SH.apply=function(x){ap(x);ap(x);};}
// A narrower room or wider screen must not leave a moved setup poking through a wall.
document.addEventListener('change',function(e){
if(!e.target||['W','sw','preset_sel'].indexOf(e.target.id)<0)return;
setTimeout(function(){
var x=$('v_shift'),W=parseFloat($('W').value),w=parseFloat($('sw')&&$('sw').value)||0,n=x&&parseFloat(x.value);
if(!n||!(W>0))return;
var m=Math.max(0,W/2-Math.max(w/2,1)-0.1);
if(Math.abs(n)<=m+0.005)return;
m=Math.floor(m*4)/4;x.value=m?String(n<0?-m:m):'';
x.dispatchEvent(new Event('input',{bubbles:true}));x.dispatchEvent(new Event('change',{bubbles:true}));
$('W').dispatchEvent(new Event('input',{bubbles:true}));},0);});
function status(){
var badges=room.querySelectorAll('span.b'),names=['Driver ceiling','Screen height','Screen width','Swing room beside you','Swing room behind you'],worst={rank:0,what:''},list=[];
Array.prototype.forEach.call(badges,function(b,i){
var t=b.textContent.trim(),rank=t==='Problem'?3:t==='Tight'?2:t==='Unknown'?1:0;
if(rank>worst.rank){worst.rank=rank;list=[];}
if(rank&&rank===worst.rank&&names[i])list.push(names[i].toLowerCase());});
var sw=list.filter(function(x){return x.indexOf('swing')===0;});
if(list.length>1&&sw.length)list=list.filter(function(x){return sw.indexOf(x)<0;}).concat('swing room');
// Garage door hardware and parking join the answer when they are the biggest concern.
var g=window.PMGS_LAYOUT&&window.PMGS_LAYOUT.garage;
if(g&&g.rank&&g.rank>=worst.rank){if(g.rank>worst.rank)list=[];worst.rank=g.rank;
g.items.forEach(function(o){if({ok:0,check:1,tight:2,bad:3}[o.l]===g.rank)list.push(o.k);});}
worst.what=list.length>1?list.slice(0,-1).join(', ')+' and '+list[list.length-1]:list[0]||'';
return worst;}
function paint(){
swingRows();
var size=room.querySelectorAll('b')[1],tot=document.querySelector('#costout .big'),head,line,cls='';
if(!room.querySelector('span.b')||!size){head='Enter your room size';line='Add width, depth and ceiling height to check the fit.';cls='wait';}
else{
var s=status();
head=s.rank===3?'Problem: check '+s.what.toLowerCase():s.rank===2?'Tight fit: '+s.what.toLowerCase():s.rank===1?'Check '+s.what.toLowerCase():'Your room works';
cls=s.rank===3?'bad':s.rank>0?'tight':'';
line=size.textContent.replace(/\s*\(.*\)\s*$/,'').replace(' x ',' \u00d7 ')+' screen';
var m=tot&&/[$][\d,]+/.exec(tot.textContent);if(m)line+=', about '+m[0]+' estimated total';}
var html='<b></b><span></span>';
if(v.getAttribute('data-k')===head+'|'+line+'|'+cls)return;
v.setAttribute('data-k',head+'|'+line+'|'+cls);v.className=cls;v.innerHTML=html;
v.firstChild.textContent=head;v.lastChild.textContent=line+' \u203a';}
var t=null;function soon(){clearTimeout(t);t=setTimeout(paint,200);}
// The arrows and the left or right-handed choice move the ball without changing the room card.
['input','change','click','pointerup','keyup'].forEach(function(n){document.addEventListener(n,soon);});
var vo=$('v_out');if(vo)new MutationObserver(soon).observe(vo,{childList:true});
var obs=new MutationObserver(soon),o={childList:true,subtree:true,characterData:true};
obs.observe(room,o);var co=$('costout');if(co)obs.observe(co,o);
v.addEventListener('click',function(){room.scrollIntoView({behavior:'smooth',block:'center'});});
new MutationObserver(place).observe(card,{attributes:true,attributeFilter:['class']});
if(mq.addEventListener)mq.addEventListener('change',place);else if(mq.addListener)mq.addListener(place);
window.addEventListener('resize',place);
place();paint();setTimeout(function(){place();paint();},1300);
})();

// Small tidy-ups: one working reset button, no cut-off text, margins for the questions box.
(function(){
var st=document.createElement('style');
st.textContent='@media(max-width:850px){#faq{margin:12px 10px!important}}#v_pdist,#v_lmoff{min-width:92px}';
document.head.appendChild(st);
Array.prototype.forEach.call(document.querySelectorAll('button'),function(b){if(b.textContent.trim()==='Reset all inputs')b.remove();});
// Reset plan has to clear every saved copy of the plan, or the old numbers come back.
document.addEventListener('click',function(e){
var b=e.target.closest&&e.target.closest('button');
if(!b||b.textContent.trim()!=='Reset plan')return;
e.preventDefault();e.stopPropagation();
if(!window.confirm('Clear your saved plan and start over?'))return;
['pmgs_plan_v1','simplanner_v1','simplanner_diy_v2','bom_owned_v1'].forEach(function(k){try{localStorage.removeItem(k);}catch(x){}});
location.href=location.pathname;},true);
var ctx=document.createElement('canvas').getContext('2d');
function fit(){
var sw=document.getElementById('sw'),d=document.getElementById('d_sw');
if(sw&&/^Auto/.test(sw.placeholder))sw.placeholder='Auto fit';
if(d&&/^From Plan/.test(d.placeholder))d.placeholder='Auto';
// A drop-down whose choice doesn't fit beside its neighbour gets the whole row.
Array.prototype.forEach.call(document.querySelectorAll('.r2 > div > select'),function(s){
if(!s.getClientRects().length||s.selectedIndex<0)return;
var cell=s.parentNode;if(cell.style.gridColumn)return;
var c=getComputedStyle(s);ctx.font=c.fontWeight+' '+c.fontSize+' '+c.fontFamily;
if(ctx.measureText(s.options[s.selectedIndex].text).width>s.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight)-28)cell.style.gridColumn='1 / -1';});}
var t=null;function soon(){clearTimeout(t);t=setTimeout(fit,150);}
['click','change','toggle','resize'].forEach(function(n){window.addEventListener(n,soon,true);});
fit();setTimeout(fit,1500);
})();

// Printable setup sheet: a top-down plan with the distances needed to tape out the room.
(function(){
var box=document.getElementById('quick');
if(!box)return;
var st=document.createElement('style');
st.textContent='#quick #sheetbtn{width:100%!important;margin:8px 0 0!important;min-height:40px}'
+'#setup{position:fixed;inset:0;z-index:99999;overflow:auto;background:#fff;color:#111;padding:16px;-webkit-overflow-scrolling:touch;font-size:14px;line-height:1.4}'
+'#setup .in{max-width:720px;margin:0 auto}#setup h2{margin:0 0 4px;color:#111;font-size:1.3rem}#setup p{margin:6px 0;color:#222}'
+'#setup .bar{display:flex;gap:8px;margin:0 0 12px}#setup .bar button{margin:0!important;flex:1;min-height:40px}'
+'#setup h3{margin:12px 0 4px;color:#111;font-size:1rem}#setup .hd{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:0 12px;border-bottom:2px solid #14532d}#setup .hd span{color:#444;font-size:.85rem}'
+'#setup svg{display:block;width:100%;height:auto;max-height:520px;margin:4px 0}#setup .cap{font-size:.85rem}#setup .key{display:inline-block;width:20px;border-top:2px dashed #b45309;vertical-align:middle;margin-right:6px}'
+'#setup .warn{border:1px solid #b45309;border-left-width:5px;border-radius:4px;padding:6px 10px}'
+'#setup .draw{display:grid;gap:0 20px}#setup .draw>div{min-width:0}#setup ul{margin:4px 0;padding:0;list-style:none}#setup ul li{position:relative;padding:3px 0 3px 24px;color:#111}#setup ul li:before{content:"";position:absolute;left:0;top:6px;width:12px;height:12px;border:1.5px solid #333;border-radius:2px}'
+'#setup table{display:table;width:100%;min-width:0;border-collapse:collapse;color:#111;font-size:13px;table-layout:auto}#setup th,#setup td{border:0;border-bottom:1px solid #ccc;padding:7px 5px;text-align:left;vertical-align:top;background:none;color:#111;white-space:normal}#setup th{font-size:12px;text-transform:none;letter-spacing:0;border-bottom:1.5px solid #333}#setup small{display:block;color:#444;font-size:12px}'
+'#setup td i{display:block;width:20px;height:20px;border-radius:50%;background:#14532d;color:#fff;font:700 12px/20px sans-serif;text-align:center;-webkit-print-color-adjust:exact;print-color-adjust:exact}#setup .meas{display:none}#setup td:nth-child(3),#setup td:nth-child(4),#setup .cap b{white-space:nowrap}'
+'@media(min-width:620px){#setup .draw{grid-template-columns:1fr 1fr}}'
+'@media print{@page{margin:11mm}html,body{background:#fff!important;height:auto!important;padding:0!important;margin:0!important}body.sheet-open>*:not(#setup){display:none!important}#setup{position:static;overflow:visible;padding:0;font-size:10pt;-webkit-print-color-adjust:exact;print-color-adjust:exact}#setup .in{max-width:none}#setup .bar{display:none}#setup .draw{grid-template-columns:1fr 1fr}#setup svg{max-height:98mm}#setup table{font-size:9.5pt}#setup th,#setup small{font-size:8.5pt}#setup th,#setup td{padding:4px 5px}#setup tr{break-inside:avoid}#setup .meas{display:table-cell;width:22mm;border-left:1px solid #ccc}#setup h3{margin-top:7px}#setup p{margin:4px 0}#setup ul li{padding-top:1px;padding-bottom:1px}#setup ul li:before{top:3px}}';
document.head.appendChild(st);
var btn=document.createElement('button');btn.type='button';btn.id='sheetbtn';btn.textContent='Printable setup sheet';box.appendChild(btn);
function metric(){return window.PMGSUnits&&window.PMGSUnits.get()==='metric';}
function len(ft){
if(metric())return (ft*0.3048).toFixed(2)+' m';
var t=Math.round(Math.abs(ft)*12),f=Math.floor(t/12),i=t%12;
return (ft<0&&t?'-':'')+(f?f+' ft':'')+(f&&i?' ':'')+(i||!f?i+' in':'');}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
// Text is drawn large and scaled down, because browsers space very small lettering badly.
function txt(x,y,t,f,a,rot,e){return '<text transform="translate('+x+' '+y+')'+(rot?' rotate(-90)':'')+' scale('+f/20+')" font-size="20" text-anchor="'+(a||'middle')+'" '+(e||'fill="#222"')+'>'+t+'</text>';}
function num(n,x,y,f){return '<circle cx="'+x+'" cy="'+y+'" r="'+f*0.8+'" fill="#14532d"/>'+txt(x,y+f*0.33,n,f*0.95,'middle',0,'font-weight="700" fill="#fff"');}
// Keep labels in order without letting them overlap.
function spread(a,gap,lo,hi){
a.sort(function(p,q){return p.y-q.y;});
var last=lo-gap;a.forEach(function(o){o.ly=Math.max(o.y,last+gap);last=o.ly;});
var next=hi+gap;for(var i=a.length-1;i>=0;i--){a[i].ly=Math.min(a[i].ly,next-gap);next=a[i].ly;}}
function svg(vb,label,body){return '<svg viewBox="'+vb.join(' ')+'" font-family="sans-serif" role="img" aria-label="'+label+'">'+body+'</svg>';}
// Top view. Screen wall at the top; the left of the drawing is your left as you face the screen. Units are feet.
function plan(L){
var W=L.W,D=L.D,f=Math.max(W/52,D/88)*3.3,s=L.screen,m=L.mat,b=L.ball,o='',a=[],line='stroke="#333" stroke-width="'+f*0.12+'"';
function rect(x,y,w,d,fill,e){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+d+'" fill="'+fill+'" '+(e||'')+'/>';}
o+=rect(0,0,W,D,'#fafaf7',line);
o+=txt(W/2,-f*0.8,'Screen wall, '+len(W)+' wide',f);
o+=txt(-f*0.7,D/2,len(D)+' deep',f,'middle',1);
if(L.garage)L.garage.trk.concat(L.garage.op).forEach(function(q){o+=rect(q[0],q[2],q[1]-q[0],q[3]-q[2],'#c3c8cd');});
o+=rect(b.left-m.w/2,b.y-m.d/2,m.w,m.d,'#cfe6c6','stroke="#3d7a35" stroke-width="'+f*0.1+'"');
o+='<path d="M'+b.left+' '+(s?s.y:0)+'V'+D+'" stroke="#888" stroke-width="'+f*0.08+'" stroke-dasharray="'+f*0.4+' '+f*0.3+'"/>';
if(s){o+=rect(s.left,s.y-0.1,s.w,0.2,'#111');a.push({n:1,x:s.left+s.w,y:s.y});}
var n=s?2:1;
a.push({n:n++,x:b.left,y:b.y});
a.push({n:n++,x:b.left+m.w/2,y:b.y-m.d/2});
if(L.projector){var p=L.projector;o+=rect(p.left-0.6,p.y,1.2,1,'#d5d9de','stroke="#333" stroke-width="'+f*0.08+'"');a.push({n:n++,x:p.left+0.6,y:p.y});}
if(L.monitor){var q=L.monitor;o+=rect(q.left-0.4,q.y-0.3,0.8,0.6,'#333');a.push({n:n++,x:q.left+0.4,y:q.y});}
var gx=b.left-2*L.hand;
o+='<circle cx="'+gx+'" cy="'+b.y+'" r="'+f*0.5+'" fill="#fff" stroke="#333" stroke-width="'+f*0.12+'"/>'+txt(gx,b.y+f*1.5,'You',f*0.9);
o+='<circle cx="'+b.left+'" cy="'+b.y+'" r="'+f*0.28+'" fill="#fff" stroke="#111" stroke-width="'+f*0.12+'"/>';
spread(a,f*1.8,f*0.5,D-f*0.5);
a.forEach(function(e){
o+='<path d="M'+e.x+' '+e.y+'H'+W+'L'+(W+f*0.9)+' '+e.ly+'" fill="none" stroke="#14532d" stroke-width="'+f*0.08+'"/>'+num(e.n,W+f*1.7,e.ly,f)+txt(W+f*2.8,e.ly+f*0.35,len(e.y),f,'start');});
var dy=Math.max(D,L.projector?L.projector.y+1:0)+f*0.9;
o+='<path d="M0 '+dy+'H'+b.left+'M0 '+(dy-f*0.4)+'v'+f*0.8+'M'+b.left+' '+(dy-f*0.4)+'v'+f*0.8+'" stroke="#333" stroke-width="'+f*0.1+'"/>'+txt(b.left/2,dy+f*1.4,len(b.left)+' to ball line',f);
return svg([-f*2,-f*2.2,W+f*10.5,dy+f*4.1],'Top view of your room with distances from the screen wall',o);}
// Side view, looking from the right wall: screen on the left, floor at the bottom.
function side(L){
var D=L.D,H=L.H,f=Math.max(D/76,H/42)*3.3,s=L.screen,b=L.ball,o='',ln='stroke="#333" stroke-width="'+f*0.12+'"';
function Y(z){return H-z;}
o+='<rect x="0" y="0" width="'+D+'" height="'+H+'" fill="#fafaf7" '+ln+'/>';
if(L.garage)L.garage.trk.concat(L.garage.op).forEach(function(q){o+='<rect x="'+q[2]+'" y="'+Y(L.garage.low+0.2)+'" width="'+(q[3]-q[2])+'" height="0.2" fill="#a5abb1"/>';});
var gh=L.gh>0?L.gh:0,top=gh?gh+2.75:0,p=L.projector,q=L.monitor;
if(s&&p){var z=H-p.drop-0.15;o+='<path d="M'+p.y+' '+Y(z)+'L'+s.y+' '+Y(s.bottom)+'V'+Y(s.bottom+s.h)+'Z" fill="#bcd8ff" fill-opacity=".4"/>';}
o+='<rect x="'+(b.y-L.mat.d/2)+'" y="'+Y(0.12)+'" width="'+L.mat.d+'" height="0.12" fill="#3d7a35"/>';
if(gh){
o+='<circle cx="'+b.y+'" cy="'+Y(gh-0.4)+'" r="0.4" fill="none" '+ln+'/><path d="M'+b.y+' '+Y(gh-0.8)+'V'+Y(2.8)+'M'+b.y+' '+Y(2.8)+'L'+(b.y-0.7)+' '+Y(0.1)+'M'+b.y+' '+Y(2.8)+'L'+(b.y+0.7)+' '+Y(0.1)+'M'+b.y+' '+Y(gh-1.3)+'L'+(b.y-0.5)+' '+Y(3)+'M'+b.y+' '+Y(gh-1.3)+'L'+(b.y+0.5)+' '+Y(3)+'" fill="none" '+ln+'/>';
o+='<path d="M'+(b.y-2.5)+' '+Y(top)+'h5" stroke="#b45309" stroke-width="'+f*0.14+'" stroke-dasharray="'+f*0.4+' '+f*0.25+'"/>';}
var n=1;
if(s){o+='<rect x="'+(s.y-0.1)+'" y="'+Y(s.bottom+s.h)+'" width="0.2" height="'+s.h+'" fill="#111"/>'+num(n++,s.y+f*1.2,Y(s.bottom+s.h/2),f);}
n+=2;
if(p){var pz=H-p.drop;o+='<path d="M'+(p.y+0.5)+' 0V'+Y(pz)+'" '+ln+'/><rect x="'+p.y+'" y="'+Y(pz)+'" width="1" height="0.3" fill="#d5d9de" stroke="#333" stroke-width="'+f*0.08+'"/>'+num(n++,p.y+0.5,Y(pz-0.3)+f*1,f);}
if(q){o+=q.type==='over'?'<rect x="'+(q.y-0.3)+'" y="0" width="0.6" height="0.35" fill="#333"/>'+num(n,q.y+0.3+f,0.35+f*0.6,f):'<rect x="'+(q.y-0.3)+'" y="'+Y(0.5)+'" width="0.6" height="0.5" fill="#333"/>'+num(n,q.y+(q.type==='beside'?f*1.6:0),Y(0.6)-f,f);}
o+=txt(0,-f*0.7,'Ceiling '+len(H),f,'start')+txt(0,H+f*1.4,'Screen wall',f,'start')+txt(D,H+f*1.4,'Back wall',f,'end');
var foot='';
if(gh)foot='<p class="cap"><span class="key"></span>Estimated top of a driver swing: <b>'+len(top)+'</b>'+(top>H?', higher than your ceiling.':', leaving <b>'+len(H-top)+'</b> to the ceiling.')+'</p>';
return svg([-f*0.4,-f*2,Math.max(D,p?p.y+1:0)+f*0.8,H+f*4],'Side view of your room',o)+foot;}
function sheet(L){
var rows=[],s=L.screen,p=L.projector,m=L.monitor;
function add(t,sub,y,l,h){rows.push('<tr><td><i>'+(rows.length+1)+'</i></td><td><b>'+t+'</b>'+(sub?'<small>'+sub+'</small>':'')+'</td><td>'+y+'</td><td>'+l+'</td><td>'+h+'</td><td class="meas"></td></tr>');}
if(s)add('Screen',len(s.w)+' wide x '+len(s.h)+' tall. Measured to its face and left edge.',len(s.y),len(s.left),len(s.bottom)+' to '+len(s.bottom+s.h));
add('Ball','',len(L.ball.y),len(L.ball.left),'Floor');
add('Hitting mat',len(L.mat.w)+' wide x '+len(L.mat.d)+' deep'+(L.mat.picked?'':' (sample size)')+'. Measured to its front left corner.',len(L.ball.y-L.mat.d/2),len(L.ball.left-L.mat.w/2),'Floor');
if(p){var out=p.y>L.D-0.4;add('Projector',(p.name?esc(p.name)+'. ':'')+'Measured to the lens.'+(!out&&p.range&&Math.abs(p.range[1]-p.range[0])>0.05?' Works from '+len(s?s.y+p.range[0]:p.range[0])+' to '+len(Math.min(L.D-0.5,s?s.y+p.range[1]:p.range[1]))+'.':'')+(out?' <b>Does not fit this room depth.</b>':''),len(p.y),len(p.left),len(p.drop)+' below ceiling');}
if(m)add('Launch monitor',(m.name?esc(m.name)+', ':'')+(m.type==='behind'?'behind the ball':m.type==='over'?'overhead':'beside the ball')+'. '+(m.short?'The room may be too shallow. ':'')+'Confirm the spot in its manual.',len(m.y),len(m.left),m.type==='over'?'Ceiling':'Floor');
var v=document.querySelector('#verdict b'),bad=document.querySelector('#verdict.bad,#verdict.tight'),d=new Date();
return '<div class="in"><div class="bar"><button type="button" data-a="print">Print or save PDF</button><button type="button" data-a="close">Close</button></div>'
+'<div class="hd"><h2>Golf simulator setup sheet</h2><span>planmygolfsim.com, '+d.toLocaleDateString()+'</span></div>'
+'<p>Room: <b>'+len(L.W)+'</b> wide x <b>'+len(L.D)+'</b> deep x <b>'+len(L.H)+'</b> ceiling. Left means your left as you face the screen. Distances are planning estimates.</p>'
+(bad&&v?'<p class="warn"><b>'+esc(v.textContent)+'.</b> Sort this out in the planner before you buy.</p>':'')
+(L.garage?'<p>'+(L.garage.trk.length?'<b>Garage door (gray in the drawings):</b> lowest part '+len(L.garage.low)+(L.garage.est?' (typical, measure yours)':'')+'. ':'')+L.garage.items.filter(function(i){return i.l!=='ok'||i.k==='parking';}).map(function(i){return i.t.replace(/ This uses a typical height, so measure yours\./,'').replace(/\{([\d.]+)\}/g,function(m,n){return len(+n);});}).join(' ')+'</p>':'')
+'<div class="draw"><div><h3>Top view</h3>'+plan(L)+'<p class="cap">Green numbers show the distance from the screen wall.</p></div><div><h3>Side view</h3>'+side(L)
+'<h3 class="chk">Before you buy or drill</h3><ul><li>Tape these spots on the floor.</li><li>Make slow swings with your longest club.</li><li>Look for door tracks, lights and beams.</li><li>Check power and HDMI reach the projector.</li><li>Follow each maker\'s install guide.</li></ul></div></div>'
+'<h3>Measurements</h3><table><thead><tr><th></th><th>Item</th><th>From screen wall</th><th>From left wall</th><th>Height</th><th class="meas">Actual</th></tr></thead><tbody>'+rows.join('')+'</tbody></table>'
+'</div>';}
// When the 3D view's launch monitor is off, place the one chosen or recommended in the cost list.
function picked(L){
if(typeof LM==='undefined')return null;
var sel=document.getElementById('c_lmsel'),row=sel&&sel.value!=='auto'&&sel.value!==''?LM[+sel.value]:null;
if(!row&&typeof BALP!=='undefined'&&BALP&&BALP.m)row=LM.filter(function(r){return r[0]===BALP.m.n;})[0];
if(!row)return null;
var type=/behind/i.test(row[1])?'behind':/overhead|ceiling/i.test(row[1])?'over':'beside',y=L.ball.y,left=L.ball.left;
if(type==='behind')y+=7;
if(type==='beside')left+=1.9*L.hand;
return{type:type,name:row[0],y:Math.min(y,L.D-0.3),left:left,short:y>L.D-0.3};}
var el=null;
function close(){if(el){el.remove();el=null;document.body.classList.remove('sheet-open');document.documentElement.style.overflow='';btn.focus();}}
btn.addEventListener('click',function(){
var L=window.PMGS_LAYOUT;
if(!L){window.alert('Enter your room width, depth and ceiling height first.');return;}
if(!L.monitor)L=Object.assign({},L,{monitor:picked(L)});
close();el=document.createElement('div');el.id='setup';el.setAttribute('role','dialog');el.setAttribute('aria-label','Setup sheet');
el.innerHTML=sheet(L);document.body.appendChild(el);document.body.classList.add('sheet-open');document.documentElement.style.overflow='hidden';
el.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.getAttribute('data-a')==='print')window.print();else close();});
el.querySelector('button').focus();});
document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
})();

// Garage check: door tracks, opener and parking, right under the answer.
(function(){
var $=function(i){return document.getElementById(i);},ctl=$('v_garbox'),v=$('verdict'),sp=$('v_space');
if(!ctl||!v||!sp)return;
var st=document.createElement('style');
st.textContent='#quick #garq{margin:10px 0!important;border:1px solid var(--color-border,#d9e0e4);border-radius:10px;padding:0 12px;font-size:.9rem;line-height:1.4}#garq[hidden]{display:none!important}#garq>summary{cursor:pointer;padding:11px 0;font-weight:600}#garq ul{list-style:none;margin:0 0 12px;padding:0}#garq li{padding:7px 0;border-top:1px solid #e3e7ea}#garq li b{display:inline-block;margin-right:6px}#garq li b:first-letter{text-transform:uppercase}'
+'#garq i{font-style:normal;font-size:.78rem;font-weight:700;padding:1px 8px;border-radius:99px;background:#e6f4ea;color:#14532d;margin-right:6px}#garq i.check,#garq i.tight{background:#fff0cc;color:#6b4700}#garq i.bad{background:#fdecec;color:#8c1d1d}#garq #v_garbox{margin:0 0 10px}#garq #v_glow{width:100%;box-sizing:border-box;font-size:16px;min-height:44px}@media print{#garq{display:none}}';
document.head.appendChild(st);
var box=document.createElement('details');box.id='garq';box.innerHTML='<summary></summary>';
var ul=document.createElement('ul');ul.setAttribute('aria-live','polite');box.appendChild(ctl);box.appendChild(ul);
v.insertAdjacentElement('afterend',box);
var WORD={ok:'Clear',check:'Measure',tight:'Tight',bad:'Problem'},old='';
function paint(){
var L=window.PMGS_LAYOUT,g=L&&L.garage;box.hidden=sp.value!=='garage'||!g;if(!g||box.hidden)return;
var R={ok:0,check:1,tight:2,bad:3},w=g.items.filter(function(o){return R[o.l]===g.rank&&g.rank;}).map(function(o){return o.k;});
var names=w.length>1?w.slice(0,-1).join(', ')+' and '+w[w.length-1]:w[0];
var head='Garage check: '+(!g.rank?'all clear':(g.rank===1?'measure your ':g.rank===2?'tight at the ':'problem with the ')+names);
var html=g.items.map(function(o){return '<li><b>'+o.k+'</b><i class="'+o.l+'">'+WORD[o.l]+'</i><br>'+o.t.replace(/\{([\d.]+)\}/g,function(m,n){return (Math.round(n*10)/10)+' ft';})+'</li>';}).join('');
if(old===head+html)return;old=head+html;box.firstChild.textContent=head;ul.innerHTML=html;}
var t=null;function soon(){clearTimeout(t);t=setTimeout(paint,120);}
['input','change','click','pointerup','keyup'].forEach(function(n){document.addEventListener(n,soon);});
var out=$('v_out');if(out)new MutationObserver(soon).observe(out,{childList:true,subtree:true});
paint();setTimeout(paint,1500);
})();
