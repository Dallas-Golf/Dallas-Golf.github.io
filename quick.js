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
+'#setup svg{display:block;width:100%;height:auto;max-height:520px;margin:8px 0}'
+'#setup ol{margin:8px 0;padding:0;list-style:none}#setup li{border-top:1px solid #ddd;padding:7px 0 7px 32px;position:relative;break-inside:avoid;color:#111}'
+'#setup li i{position:absolute;left:0;top:7px;width:22px;height:22px;border-radius:50%;background:#14532d;color:#fff;font:700 12px/22px sans-serif;text-align:center;font-style:normal;-webkit-print-color-adjust:exact;print-color-adjust:exact}'
+'@media print{@page{margin:12mm}html,body{background:#fff!important;height:auto!important}body.sheet-open>*:not(#setup){display:none!important}#setup{position:static;overflow:visible;padding:0;font-size:11.5pt}#setup .bar{display:none}#setup svg{max-height:115mm}}';
document.head.appendChild(st);
var btn=document.createElement('button');btn.type='button';btn.id='sheetbtn';btn.textContent='Printable setup sheet';box.appendChild(btn);
function metric(){return window.PMGSUnits&&window.PMGSUnits.get()==='metric';}
function len(ft){
if(metric())return (ft*0.3048).toFixed(2)+' m';
var t=Math.round(Math.abs(ft)*12),f=Math.floor(t/12),i=t%12;
return (ft<0&&t?'-':'')+(f?f+' ft':'')+(f&&i?' ':'')+(i||!f?i+' in':'');}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function plan(L){
var S=40,W=L.W*S,D=L.D*S,u=Math.max(W,D)/100,pad=u*9,o='';
// Screen wall is at the top; left of the drawing is your left as you face the screen.
function X(l){return l*S;}function Y(y){return y*S;}
function rect(l,y,w,d,fill,extra){return '<rect x="'+X(l)+'" y="'+Y(y)+'" width="'+w*S+'" height="'+d*S+'" fill="'+fill+'" '+(extra||'')+'/>';}
function text(x,y,t,a){return '<text x="'+x+'" y="'+y+'" font-size="'+u*3.2+'" text-anchor="'+(a||'middle')+'" font-family="sans-serif" fill="#222">'+t+'</text>';}
function pin(n,l,y){return '<circle cx="'+X(l)+'" cy="'+Y(y)+'" r="'+u*2.6+'" fill="#14532d"/><text x="'+X(l)+'" y="'+(Y(y)+u*1.1)+'" font-size="'+u*3.1+'" font-weight="700" text-anchor="middle" font-family="sans-serif" fill="#fff">'+n+'</text>';}
o+=rect(0,0,L.W,L.D,'#fafaf7','stroke="#333" stroke-width="'+u*0.6+'"');
o+=text(W/2,-u*2.5,'Screen wall &#183; '+len(L.W)+' wide');
o+='<g transform="translate('+(-u*2.5)+' '+D/2+') rotate(-90)">'+text(0,0,len(L.D)+' deep')+'</g>';
o+=rect(L.ball.left-L.mat.w/2,L.ball.y-L.mat.d/2,L.mat.w,L.mat.d,'#cfe6c6','stroke="#3d7a35" stroke-width="'+u*0.4+'"');
o+='<line x1="'+X(L.ball.left)+'" y1="'+Y(L.screen?L.screen.y:0)+'" x2="'+X(L.ball.left)+'" y2="'+Y(L.ball.y)+'" stroke="#888" stroke-width="'+u*0.3+'" stroke-dasharray="'+u*1.5+' '+u+'"/>';
var gl=L.ball.left-2*L.hand;
o+='<circle cx="'+X(gl)+'" cy="'+Y(L.ball.y)+'" r="'+u*2+'" fill="none" stroke="#333" stroke-width="'+u*0.4+'"/>'+text(X(gl),Y(L.ball.y)+u*6,'You');
var n=1,pins='';
if(L.screen){o+=rect(L.screen.left,L.screen.y,L.screen.w,0.2,'#111');pins+=pin(n++,L.screen.left+L.screen.w/2,L.screen.y+u*4/S);}
pins+=pin(n++,L.ball.left,L.ball.y);
pins+=pin(n++,L.ball.left-L.mat.w/2,L.ball.y+L.mat.d/2);
if(L.projector){o+=rect(L.projector.left-0.6,L.projector.y-0.5,1.2,1,'#ddd','stroke="#333" stroke-width="'+u*0.3+'"');pins+=pin(n++,L.projector.left,L.projector.y);}
if(L.monitor){o+=rect(L.monitor.left-0.4,L.monitor.y-0.3,0.8,0.6,'#333');
var close=L.projector&&Math.abs(L.projector.y-L.monitor.y)*S<u*6&&Math.abs(L.projector.left-L.monitor.left)*S<u*6;
pins+=pin(n++,L.monitor.left+(close?u*6/S:0),L.monitor.y);}
return '<svg viewBox="'+(-pad)+' '+(-pad)+' '+(W+pad*2)+' '+(D+pad*1.4)+'" role="img" aria-label="Top-down plan of your room">'+o+pins+'</svg>';}
function sheet(L){
var items=[],at=function(y,l){return '<b>'+len(y)+'</b> from the screen wall, <b>'+len(l)+'</b> from the left wall';};
function add(t,d){items.push('<li><i>'+(items.length+1)+'</i><b>'+t+'</b><br>'+d+'</li>');}
var s=L.screen;
if(s)add('Screen, '+len(s.w)+' wide x '+len(s.h)+' tall','Face of screen <b>'+len(s.y)+'</b> off the wall. Left edge <b>'+len(s.left)+'</b> from the left wall. Bottom <b>'+len(s.bottom)+'</b> above the floor, top <b>'+len(s.bottom+s.h)+'</b>.');
add('Ball',at(L.ball.y,L.ball.left)+'.');
add('Hitting mat, '+len(L.mat.w)+' x '+len(L.mat.d)+(L.mat.picked?'':' (sample size)'),'Front left corner '+at(L.ball.y-L.mat.d/2,L.ball.left-L.mat.w/2)+'. Back left corner <b>'+len(L.ball.y+L.mat.d/2)+'</b> from the screen wall.');
var p=L.projector;
if(p)add('Projector'+(p.name?': '+esc(p.name):''),'Lens '+at(p.y,p.left)+', hanging <b>'+len(p.drop)+'</b> below the ceiling.'+(p.range?' Works between '+len(s.y+p.range[0])+' and '+len(s.y+p.range[1])+' from the screen wall.':''));
var m=L.monitor;
if(m)add('Launch monitor'+(m.name?': '+esc(m.name):'')+' ('+(m.type==='behind'?'behind the ball':m.type==='over'?'overhead':'beside the ball')+')',at(m.y,m.left)+(m.type==='over'?', on the ceiling':'')+'. '+(m.short?'The room may be too shallow for this spot. ':'')+'Confirm the exact spot in its manual.');
var v=document.querySelector('#verdict b'),bad=document.querySelector('#verdict.bad,#verdict.tight');
return '<div class="in"><div class="bar"><button type="button" data-a="print">Print or save PDF</button><button type="button" data-a="close">Close</button></div>'
+'<h2>PlanMyGolfSim setup sheet</h2><p>Room: '+len(L.W)+' wide x '+len(L.D)+' deep x '+len(L.H)+' ceiling. "Left" means your left as you face the screen.</p>'
+(bad&&v?'<p><b>'+esc(v.textContent)+'.</b> Fix this in the planner before buying.</p>':'')
+plan(L)+'<ol>'+items.join('')+'</ol>'
+'<p><b>Before you buy:</b> tape these spots on the floor, stand at the ball and make a few slow swings with your longest club. Check for garage door tracks, openers, lights and beams.</p>'
+'<p>These are planning estimates. Check each maker\'s install guide before drilling or ordering.</p></div>';}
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
