(function(){
var KEY='simplanner_collapsed_v1',st={};
try{st=JSON.parse(localStorage.getItem(KEY)||'{}');}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(st));}catch(e){}}
function wire(card,id){
if(!card||card.classList.contains('cc'))return;
var h=card.firstElementChild;if(!h||h.tagName!=='H2')return;
card.classList.add('cc');
if(st[id])card.classList.add('closed');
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
function logo(){
var nav=document.getElementById('sidenav'),h=document.querySelector('.wrap>h1');
if(!nav||!h||h.parentNode===nav)return;
nav.insertBefore(h,nav.firstChild);}
function run(){
wire(document.getElementById('costcard'),'cost');
costs();logo();}
run();setTimeout(run,300);setTimeout(run,1200);
var tm=null;
function watch(){var p=document.getElementById('pane_costs');if(!p){setTimeout(watch,500);return;}
new MutationObserver(function(){clearTimeout(tm);tm=setTimeout(costs,120);}).observe(p,{childList:true,subtree:true});}
watch();
})();
