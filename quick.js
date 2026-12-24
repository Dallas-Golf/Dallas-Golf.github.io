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
+'@media(max-width:850px){#visual:not(.closed) .phonehide{display:none!important}}@media print{#quick{display:none}}';
document.head.appendChild(st);
var hint=card.querySelector('h2 + p.note');if(hint)hint.classList.add('phonehide');
if(window.matchMedia('(pointer:coarse)').matches)Array.prototype.forEach.call(card.querySelectorAll('button'),function(b){if(/^Zoom/.test(b.textContent.trim()))b.classList.add('phonehide');});
var box=document.createElement('div');box.id='quick';
var fields=document.createElement('div');fields.id='qfields';
var v=document.createElement('button');v.type='button';v.id='verdict';v.setAttribute('aria-live','polite');
box.appendChild(fields);box.appendChild(v);
pic.parentNode.insertBefore(box,pic.nextSibling);
// On a phone the width, depth and ceiling boxes move here; on a computer they stay in the left panel.
var slots=['W','D','H'].map(function(id){var w=$(id).parentNode,m=document.createComment(id);w.parentNode.insertBefore(m,w);return{w:w,m:m};});
var rows=slots.map(function(s){return s.m.parentNode;});
var mq=window.matchMedia('(max-width:850px)');
function place(){
var here=mq.matches&&!card.classList.contains('closed');
slots.forEach(function(s){
if(here){if(s.w.parentNode!==fields)fields.appendChild(s.w);}
else if(s.w.parentNode===fields)s.m.parentNode.insertBefore(s.w,s.m.nextSibling);});
rows.forEach(function(r){r.style.display=r.children.length?'':'none';});}
function status(){
var badges=room.querySelectorAll('span.b'),names=['Driver ceiling','Screen height','Screen width'],worst={rank:0,what:''};
Array.prototype.forEach.call(badges,function(b,i){
var t=b.textContent.trim(),rank=t==='Problem'?3:t==='Tight'?2:t==='Unknown'?1:0;
if(rank>worst.rank)worst={rank:rank,what:names[i]||''};});
return worst;}
function paint(){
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
