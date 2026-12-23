(function(){
var KEY='pmgs_units',metric=false;
try{metric=localStorage.getItem(KEY)==='metric';}catch(e){}
var DESC=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value');
var K={ft:{f:0.3048,d:2,u:'m'},inch:{f:2.54,d:1,u:'cm'},sqft:{f:0.092903,d:2,u:'sq m'}};
var reg=[],seen=new WeakSet(),applying=false,timer=null;
function r(n,d){return parseFloat(n.toFixed(d));}
function snap(x,k){
if(k==='ft'){var q=Math.round(x*4)/4;return Math.abs(x-q)<0.02?q:r(x,2);}
if(k==='inch'){var i=Math.round(x);return Math.abs(x-i)<0.06?i:r(x,1);}
var a=Math.round(x);return Math.abs(x-a)<0.06?a:r(x,1);}
function labelOf(el){
var p=el.previousElementSibling;
if(p&&p.tagName==='LABEL')return p;
var par=el.parentElement;
if(par&&par.previousElementSibling&&par.previousElementSibling.tagName==='LABEL'&&par.querySelector('input[type=number],input[type=range]')===el)return par.previousElementSibling;
if(el.id){var l=document.querySelector('label[for="'+el.id+'"]');if(l)return l;}
return null;}
function kindOf(txt){
if(/\(sq\.? ?ft\)/i.test(txt))return 'sqft';
if(/\(ft\)/i.test(txt))return 'ft';
if(/\(in\)/i.test(txt))return 'inch';
return null;}
function scanInputs(){
var all=document.querySelectorAll('input[type=number],input[type=range]');
Array.prototype.forEach.call(all,function(el){
if(seen.has(el))return;
var lb=labelOf(el);if(!lb)return;
var k=kindOf(lb.textContent);if(!k)return;
seen.add(el);
var rec={el:el,k:k,lb:lb,orig:lb.textContent,step:el.getAttribute('step'),ph:el.getAttribute('placeholder')};
if(el.type==='number'){
var f=K[k].f,d=K[k].d;
Object.defineProperty(el,'value',{configurable:true,
get:function(){var n=DESC.get.call(el);if(!metric||n===''||isNaN(parseFloat(n)))return n;return String(parseFloat(n)/f);},
set:function(v){if(!metric||v===''||v==null||isNaN(parseFloat(v)))return DESC.set.call(el,v);DESC.set.call(el,String(r(parseFloat(v)*f,d)));}});
if(metric){var cur=parseFloat(DESC.get.call(el));if(!isNaN(cur))DESC.set.call(el,String(r(cur*f,d)));el.setAttribute('step','any');}
rec.num=true;}
reg.push(rec);
if(metric)setLabel(rec);});}
function setLabel(rec){
var u=K[rec.k].u;
var walker=document.createTreeWalker(rec.lb,NodeFilter.SHOW_TEXT,null);var n;
while((n=walker.nextNode())){
if(metric)n.data=n.data.replace(/\(sq\.? ?ft\)/i,'('+u+')').replace(/\(ft\)/i,'('+u+')').replace(/\(in\)/i,'('+u+')');
else n.data=n.data.replace(/\(sq m\)/,'(sq ft)').replace(/\(m\)/,'(ft)').replace(/\(cm\)/,'(in)');}}
var NUM='(?:\\d{1,3}(?:,\\d{3})+|\\d+)(?:\\.\\d+)?';
var SEP='(?:\\s*(?:x|\\u00d7|to|-|\\u2013)\\s*'+NUM+')*';
var RSQ=new RegExp('('+NUM+')(\\s*sq\\.?\\s*ft)\\b','gi');
var RFT=new RegExp('('+NUM+SEP+')\\s*(?:ft|feet)\\b','gi');
var FRAC='\\d+\\/\\d+';
var RIN=new RegExp('((?:'+FRAC+'|'+NUM+')(?:\\s*(?:x|\\u00d7|to|-|\\u2013)\\s*(?:'+FRAC+'|'+NUM+'))*)(?:-|\\s*)(?:inches|inch|in)\\b','g');
var RYD=new RegExp('('+NUM+SEP+')\\s*(?:yards?|yd)\\b','g');
var RFI=/(\d+)'\s*(\d+)(?:\.\d+)?"/g;
function pn(s){return parseFloat(s.replace(/,/g,''));}
function mapNums(s,fn){return s.replace(new RegExp(FRAC+'|'+NUM,'g'),function(m){var q=m.split('/');return fn(q.length===2?pn(q[0])/pn(q[1]):pn(m));});}
function fm(x){return r(x,2).toLocaleString('en-US',{maximumFractionDigits:2});}
function fc(x){return (x>=10?r(x,0):r(x,1)).toLocaleString('en-US',{maximumFractionDigits:1});}
function conv(s){
if(!/\d/.test(s))return s;
s=s.replace(RFI,function(m,a,b){return fm((pn(a)*12+pn(b))*0.0254)+' m';});
s=s.replace(/\b([12]x(?:2|3|4|6|8|10|12))( x )/g,'$1\u0002$2');
s=s.replace(RSQ,function(m,a){return fm(pn(a)*0.092903)+' sq m';});
s=s.replace(RFT,function(m,a){return mapNums(a,function(x){return fm(x*0.3048);})+' m';});
s=s.replace(RYD,function(m,a){return mapNums(a,function(x){return fm(x*0.9144);})+' m';});
s=s.replace(RIN,function(m,a){return mapNums(a,function(x){return fc(x*2.54);})+' cm';});
return s.replace(/\u0002/g,'');}
var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,NOSCRIPT:1,TITLE:1};
var recs=new WeakMap();
function eachText(fn){
var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
var p=n.parentNode;
while(p&&p!==document.body){if(SKIP[p.tagName]||p.id==='unitbar')return NodeFilter.FILTER_REJECT;p=p.parentNode;}
return NodeFilter.FILTER_ACCEPT;}});
var n;while((n=w.nextNode()))fn(n);}
function colUnit(n){
var el=n.parentNode;if(!el||!el.closest)return false;
var cell=el.closest('td,th');if(!cell||cell.cellIndex==null)return false;
var tb=cell.closest('table');if(!tb||!tb.rows||!tb.rows[0]||!tb.rows[0].cells[cell.cellIndex])return false;
return /\((?:ft|m)\)/i.test(tb.rows[0].cells[cell.cellIndex].textContent)?cell.tagName:false;}
function colConv(n,src){
var t=colUnit(n);
if(t==='TH')return src.replace(/\(ft\)/i,'(m)');
if(t==='TD'&&/^\s*[\d.,]+(?:\s*x\s*[\d.,]+)*\s*$/.test(src)){var c=conv(src.trim()+' ft');return c.replace(/ m$/,'');}
return conv(src);}
function phs(){
reg.forEach(function(x){
if(!x.num)return;
var ph=x.el.getAttribute('placeholder');
if(metric){
if(ph!==null&&ph!==x.phc){x.pho=ph;if(/^\s*(ft|in)\s*$/i.test(ph)){x.phc=K[x.k].u;x.el.setAttribute('placeholder',x.phc);return;}var m=/^(\s*)(\d+(?:\.\d+)?)(.*)$/.exec(ph);
if(m){x.phc=m[1]+fm(parseFloat(m[2])*K[x.k].f)+m[3];x.el.setAttribute('placeholder',x.phc);}else x.phc=null;}}
else if(x.phc&&ph===x.phc){x.el.setAttribute('placeholder',x.pho);x.phc=null;}});}
function apply(){
applying=true;if(obs)obs.disconnect();
try{
scanInputs();phs();
eachText(function(n){
var rec=recs.get(n),src=n.data;
if(rec&&n.data===rec.c)src=rec.o;
if(metric){var c=colConv(n,src);
if(c!==src){recs.set(n,{o:src,c:c});if(n.data!==c)n.data=c;}else if(rec){recs.delete(n);}}
else if(rec&&n.data===rec.c){n.data=rec.o;recs.delete(n);}});
}finally{applying=false;if(obs)obs.observe(document.body,OBS);}}
function later(){clearTimeout(timer);timer=setTimeout(apply,100);}
var OBS={childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['placeholder']};
var obs=window.MutationObserver?new MutationObserver(function(){if(!applying)later();}):null;
function setMode(m,fire){
if(m===metric){return;}
var vals=reg.map(function(x){return x.num?parseFloat(x.el.value):NaN;});
metric=m;
reg.forEach(function(x,i){
if(x.num){
var v=vals[i],cur=DESC.get.call(x.el);
if(!isNaN(v)){DESC.set.call(x.el,String(metric?r(v*K[x.k].f,K[x.k].d):snap(v,x.k)));}
if(metric)x.el.setAttribute('step','any');else if(x.step!==null)x.el.setAttribute('step',x.step);else x.el.removeAttribute('step');}
setLabel(x);});
try{localStorage.setItem(KEY,metric?'metric':'imperial');}catch(e){}
document.documentElement.setAttribute('data-units',metric?'metric':'imperial');
apply();paint();
if(fire!==false){var W=document.getElementById('W');if(W){W.dispatchEvent(new Event('input',{bubbles:true}));W.dispatchEvent(new Event('change',{bubbles:true}));}}}
var bar=null;
function paint(){if(!bar)return;Array.prototype.forEach.call(bar.querySelectorAll('button'),function(b){b.className='ubtn'+((b.getAttribute('data-u')==='metric')===metric?' on':'');b.setAttribute('aria-pressed',((b.getAttribute('data-u')==='metric')===metric)?'true':'false');});}
function build(){
var st=document.createElement('style');
st.textContent='#unitbar{display:inline-flex;margin:2px 0 10px;border:1px solid var(--line,#cfd8d0);border-radius:999px;overflow:hidden}#unitbar .ubtn{margin:0;border:0;border-radius:0;background:transparent;color:inherit;font-size:.8rem;font-weight:600;padding:6px 14px;cursor:pointer;box-shadow:none}#unitbar .ubtn.on{background:var(--acc,#1f8a3d);color:#fff}';
document.head.appendChild(st);
bar=document.createElement('div');bar.id='unitbar';bar.setAttribute('role','group');bar.setAttribute('aria-label','Units');
bar.innerHTML='<button type="button" class="ubtn" data-u="imperial">Feet / inches</button><button type="button" class="ubtn" data-u="metric">Meters / cm</button>';
var h=document.querySelector('.grid>.card>h2');
if(h&&h.parentNode)h.parentNode.insertBefore(bar,h.nextSibling);else document.body.insertBefore(bar,document.body.firstChild);
bar.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button');if(!b)return;setMode(b.getAttribute('data-u')==='metric');});}
build();
var want=metric;metric=false;
scanInputs();
if(want){metric=false;setMode(true,true);}else{apply();paint();}
if(obs)obs.observe(document.body,OBS);
window.PMGSUnits={set:function(m){setMode(m==='metric');},get:function(){return metric?'metric':'imperial';}};
})();
