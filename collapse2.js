(function(){
var KEY='pmgs_open_v1',st={};
try{st=JSON.parse(localStorage.getItem(KEY)||'{}');}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(st));}catch(e){}}
var phone=window.matchMedia&&window.matchMedia('(max-width:600px)').matches;
function wire(id,defOpen){
var el=document.getElementById(id),card=el&&el.closest?el.closest('.card'):null;
if(!card||card.classList.contains('cc'))return;
var h=card.firstElementChild;if(!h||h.tagName!=='H2')return;
card.classList.add('cc');
var open=st[id]===undefined?defOpen:!!st[id];
if(!open)card.classList.add('closed');
h.addEventListener('click',function(){
card.classList.toggle('closed');
var isOpen=!card.classList.contains('closed');
st[id]=isOpen?1:0;save();
if(isOpen&&id==='visual'){
setTimeout(function(){try{window.dispatchEvent(new Event('resize'));}catch(e){}},60);
setTimeout(function(){try{window.dispatchEvent(new Event('resize'));}catch(e){}},400);}});}
function run(){wire('lm',false);wire('pj',false);wire('visual',!phone);}
run();setTimeout(run,300);setTimeout(run,1200);
})();
