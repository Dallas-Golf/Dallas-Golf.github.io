(function(){
var KEY='simplanner_collapsed_v1',st={};
try{st=JSON.parse(localStorage.getItem(KEY)||'{}');}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(st));}catch(e){}}
function wire(card,id,startClosed){
if(!card||card.classList.contains('cc'))return;
var h=card.firstElementChild;if(!h||h.tagName!=='H2')return;
card.classList.add('cc');
if(st[id]===undefined?startClosed:st[id])card.classList.add('closed');
h.addEventListener('click',function(){
card.classList.toggle('closed');
st[id]=card.classList.contains('closed')?1:0;save();});}
function costs(){
var pane=document.getElementById('pane_costs');if(!pane)return;
var first=pane.querySelector('.card');if(!first)return;
var box=first.parentElement;box.classList.add('cgrid');first.classList.add('cfirst');
Array.prototype.forEach.call(box.children,function(c,i){
if(!c.classList||!c.classList.contains('card')||c===first)return;
var h=c.firstElementChild;if(!h||h.tagName!=='H2')return;
Array.prototype.forEach.call(c.querySelectorAll('[id^="cm_s"]'),function(e){var t=e;while(t.parentElement&&t.parentElement!==c)t=t.parentElement;t.classList.add('sect-total');});
wire(c,'costs:'+h.textContent.trim());});}
// DIY page: every box opens and closes; totals stay visible while closed
function build(){
var pane=document.getElementById('pane_build');if(!pane)return;
['d_loop','d_auto'].forEach(function(id){var i=document.getElementById(id);if(!i||!i.parentNode)return;i.parentNode.style.cssText='display:flex;gap:8px;align-items:center;margin:6px 0';i.style.width='auto';i.style.flex='none';});
Array.prototype.forEach.call(pane.querySelectorAll('.card'),function(c){
var h=c.firstElementChild;if(!h||h.tagName!=='H2'||c.classList.contains('cc'))return;
Array.prototype.forEach.call(c.children,function(e){if(e.id==='b_grand'||/^b_[a-z]+_s$/.test(e.id))e.classList.add('sect-total');});
wire(c,'build:'+h.textContent.trim(),c.id!=='diycard');});}
// Hardware guide: the lists open and close. The top box and single-product pages stay as they are.
function hardware(){
var pane=document.getElementById('pane_hw');if(!pane||pane.querySelector(':scope>.card>[data-back]'))return;
var on=pane.querySelector('[data-sec].on'),sec=on?on.getAttribute('data-sec'):'';
var first=true;
Array.prototype.forEach.call(pane.children,function(c){
var h=c.firstElementChild;if(!h||h.tagName!=='H2'||c.classList.contains('cc')||c.querySelector('[data-sec]'))return;
var title=h.textContent.trim().replace(/\s*\(\d+\)$/,''),n=c.querySelectorAll('[data-open]').length,open=false;
if(title==='Projector fit for your room'||title==='Fits your room'){open=true;first=false;}
else if(n&&first){open=true;first=false;}
if(n&&!/\(\d+\)$/.test(h.textContent.trim()))h.textContent=title+' ('+n+')';
wire(c,'hw:'+sec+':'+title,!open);});}
function watchHw(){var p=document.getElementById('pane_hw');if(!p){setTimeout(watchHw,500);return;}
new MutationObserver(hardware).observe(p,{childList:true});hardware();}
// Bill of materials: each list opens and closes, with its subtotal always showing
function bill(){
var pane=document.getElementById('pane_bom');if(!pane)return;
Array.prototype.forEach.call(pane.querySelectorAll('.card.bomg'),function(c){
var h=c.firstElementChild;if(!h||h.tagName!=='H2'||c.classList.contains('cc'))return;
var title=h.firstChild.textContent.trim(),n=c.querySelectorAll('[data-bk]').length,sub=h.querySelector('span');
h.firstChild.textContent=title+' ('+n+') ';if(sub)sub.style.marginRight='auto';
h.style.justifyContent='flex-start';
wire(c,'bom:'+title,title!=='Gear');});}
function watchBom(){var p=document.getElementById('pane_bom');if(!p){setTimeout(watchBom,500);return;}
new MutationObserver(bill).observe(p,{childList:true});bill();}
// printing always shows every line
var shut=[];
window.addEventListener('beforeprint',function(){shut=Array.prototype.slice.call(document.querySelectorAll('#pane_bom .card.closed'));shut.forEach(function(c){c.classList.remove('closed');});});
window.addEventListener('afterprint',function(){shut.forEach(function(c){c.classList.add('closed');});shut=[];});
function logo(){
var nav=document.getElementById('sidenav'),h=document.querySelector('.wrap>h1');
if(!nav||!h||h.parentNode===nav)return;
nav.insertBefore(h,nav.firstChild);}
function run(){
wire(document.getElementById('costcard'),'cost');
costs();build();logo();}
run();setTimeout(run,300);setTimeout(run,1200);
var tm=null;
function watch(){var p=document.getElementById('pane_costs');if(!p){setTimeout(watch,500);return;}
new MutationObserver(function(){clearTimeout(tm);tm=setTimeout(costs,120);}).observe(p,{childList:true,subtree:true});}
watch();
watchHw();
watchBom();
})();
