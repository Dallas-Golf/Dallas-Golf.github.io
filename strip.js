(function(){
var ASP={'16:10':1.6,'16:9':16/9,'4:3':4/3};
function g(i){return document.getElementById(i);}
function nv(i){var e=g(i);return e?parseFloat(e.value):NaN;}
function pick(i){var e=g(i);if(!e||e.selectedIndex<0)return '';var o=e.options[e.selectedIndex];if(!o||!o.value)return '';var t=o.textContent.trim().replace(/\s*[-\u2013\u2014(].*\$.*$/,'');if(!t||/^(none|choose|pick|select|\u2014|-)/i.test(t))return '';return t;}
function f1(n){return (Math.round(n*10)/10).toFixed(1);}
var room=g('room');if(!room||!room.parentNode)return;
var strip=document.createElement('div');strip.className='nstrip';
room.parentNode.insertBefore(strip,room);
function tile(k,v,s,cls,small){
var d=document.createElement('div');d.className='nt'+(cls?' '+cls:'');
var a=document.createElement('div');a.className='k';a.textContent=k;
var b=document.createElement('div');b.className='v'+(small?' sm':'');b.textContent=v;
var c=document.createElement('div');c.className='s';c.textContent=s||'\u00a0';
d.appendChild(a);d.appendChild(b);d.appendChild(c);return d;}
function build(){
var D=nv('D'),B=nv('B'),W=nv('W'),H=nv('H'),off=nv('off');if(isNaN(off))off=12;
var sr=g('sr'),sname=sr?sr.value:'16:10',sa=ASP[sname]||1.6,sw=nv('sw'),auto=false;
if(!(sw>0)&&W>0&&H>0){sw=Math.max(0,Math.floor(Math.min(W-3,(H-1)*sa)*10)/10);auto=true;}
var t1,t2,t3,t4;
if(sw>0){t1=tile('Screen',f1(sw)+' \u00d7 '+f1(sw/sa)+' ft',sname+(auto?' \u00b7 auto size for your room':' \u00b7 your size'));}
else t1=tile('Screen','\u2014','Enter room size');
var cat='\u2014',sub='Enter room depth and ball distance';
if(sw>0&&D>0&&B>0){
var depth=D-off/12,dhi=Math.max(1.5,Math.min(B+3,depth-1)),tr=dhi/((sw/sa)*16/9);
cat=tr<0.55?'Ultra-short throw':tr<0.9?'Short throw':'Short or standard';
sub='Throw ratio '+(Math.round(tr*100)/100)+' or lower';}
var pj=pick('c_pjsel');
t2=tile('Projector type',cat,pj?'Your pick: '+pj:sub,'',cat.length>14);
var lm=pick('c_lmsel');
t3=tile('Launch monitor',lm||'Not picked',lm?'Chosen in Total build cost':'Choose in Total build cost','',true);
var big=document.querySelector('#costout .big'),tot=big?big.textContent.trim():'',ty=g('c_type'),tyt=ty&&ty.selectedIndex>=0?ty.options[ty.selectedIndex].textContent.trim():'';
t4=tile('Estimated total',tot||'\u2014',tyt||'Fill in Total build cost','pri');
strip.innerHTML='';[t1,t2,t3,t4].forEach(function(x){strip.appendChild(x);});}
var tm=null;function soon(){clearTimeout(tm);tm=setTimeout(build,80);}
document.addEventListener('input',soon);document.addEventListener('change',soon);
var co=g('costout');if(co&&window.MutationObserver)new MutationObserver(soon).observe(co,{childList:true,subtree:true});
build();setTimeout(build,600);
})();
