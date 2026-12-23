(function(){
var uid=0,timer=null;
var st=document.createElement('style');
st.textContent='#sidenav .tab:focus-visible,.cc>h2:first-child:focus-visible,[data-open]:focus-visible,#sidenav button:focus-visible{outline:3px solid var(--acc,#087f4a);outline-offset:2px;border-radius:12px}';
document.head.appendChild(st);
var wrap=document.querySelector('.wrap');if(wrap&&!wrap.getAttribute('role'))wrap.setAttribute('role','main');
var nav=document.getElementById('sidenav');
if(nav){nav.setAttribute('role','navigation');nav.setAttribute('aria-label','Sections');}
function visibleTabs(){return Array.prototype.filter.call(document.querySelectorAll('#sidenav .tab'),function(t){return getComputedStyle(t).display!=='none';});}
function asButton(el,label){
if(el.getAttribute('data-a11y'))return;
el.setAttribute('data-a11y','1');
el.setAttribute('role','button');
el.setAttribute('tabindex','0');
if(label)el.setAttribute('aria-label',label);
el.addEventListener('keydown',function(e){
if(e.target!==el)return;
if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click();}});}
function tabs(){
visibleTabs().forEach(function(t){
asButton(t);
t.setAttribute('aria-current',t.classList.contains('on')?'page':'false');
if(!t.getAttribute('data-arrows')){
t.setAttribute('data-arrows','1');
t.addEventListener('keydown',function(e){
var k=e.key;if(k!=='ArrowLeft'&&k!=='ArrowRight'&&k!=='ArrowUp'&&k!=='ArrowDown'&&k!=='Home'&&k!=='End')return;
var list=visibleTabs(),i=list.indexOf(t);
if(k==='ArrowLeft'||k==='ArrowUp')i=(i-1+list.length)%list.length;
else if(k==='ArrowRight'||k==='ArrowDown')i=(i+1)%list.length;
else if(k==='Home')i=0;else i=list.length-1;
e.preventDefault();list[i].focus();});}});
Array.prototype.forEach.call(document.querySelectorAll('.tab'),function(t){if(getComputedStyle(t).display==='none'){t.setAttribute('aria-hidden','true');t.setAttribute('tabindex','-1');}});}
function cards(){
Array.prototype.forEach.call(document.querySelectorAll('.card.cc'),function(c){
var h=c.firstElementChild;if(!h||h.tagName!=='H2')return;
asButton(h);
h.setAttribute('aria-expanded',c.classList.contains('closed')?'false':'true');});
Array.prototype.forEach.call(document.querySelectorAll('[data-open]'),function(c){
var b=c.querySelector('b');asButton(c,b?'Open details for '+b.textContent.trim():'Open details');});}
function labelOf(el){
var p=el.previousElementSibling;
if(p&&p.tagName==='LABEL')return p;
var par=el.parentElement;
if(par&&par.previousElementSibling&&par.previousElementSibling.tagName==='LABEL')return par.previousElementSibling;
var lw=el.closest&&el.closest('label');return lw||null;}
function fields(){
Array.prototype.forEach.call(document.querySelectorAll('input,select,textarea'),function(el){
if(el.type==='hidden'||el.getAttribute('aria-label')||el.getAttribute('aria-labelledby'))return;
if(el.id&&document.querySelector('label[for="'+el.id+'"]'))return;
if(el.closest&&el.closest('label'))return;
var lb=labelOf(el);
if(lb){if(!lb.id)lb.id='a11y_l'+(++uid);el.setAttribute('aria-labelledby',lb.id);return;}
var td=el.closest&&el.closest('td');
if(td&&td.parentElement){
var tr=td.parentElement,tb=tr.closest('table'),cells=tr.cells,ix=td.cellIndex;
var txt=function(c){if(!c)return '';var s='';for(var i=0;i<c.childNodes.length;i++){if(c.childNodes[i].nodeType===3)s+=c.childNodes[i].textContent;else if(/^(B|STRONG|SPAN|A)$/.test(c.childNodes[i].tagName))s+=c.childNodes[i].textContent;}return s.replace(/\s+/g,' ').trim();};
var item=ix===0&&el.type==='checkbox'?txt(cells[1]):txt(cells[0]);
var head='';if(tb&&tb.rows[0]&&tb.rows[0].cells[ix]&&tb.rows[0].cells[ix].tagName==='TH')head=tb.rows[0].cells[ix].textContent.replace(/\s+/g,' ').trim();
var nm=el.type==='checkbox'?'Include '+item:el.tagName==='SELECT'?'Pick a product for '+(item||'this row'):(item?item+(head?', '+head:''):head);
if(!nm&&el.type==='text')nm='Your own item';
if(nm){el.setAttribute('aria-label',nm);return;}}
var t=el.getAttribute('title')||el.getAttribute('placeholder');
if(t&&!/^\d/.test(t))el.setAttribute('aria-label',t);});
Array.prototype.forEach.call(document.querySelectorAll('button[title]'),function(b){
if(!b.getAttribute('aria-label')&&(b.textContent.trim().length<=2))b.setAttribute('aria-label',b.getAttribute('title'));});}
function all(){tabs();cards();fields();}
function later(){clearTimeout(timer);timer=setTimeout(all,150);}
all();setTimeout(all,500);setTimeout(all,1500);
if(window.MutationObserver)new MutationObserver(later).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class','style']});
})();
