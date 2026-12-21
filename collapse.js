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
function run(){
wire(document.getElementById('costcard'),'cost');
var lm=document.getElementById('lm'),pj=document.getElementById('pj');
wire(lm&&lm.parentNode,'lm');wire(pj&&pj.parentNode,'pj');}
run();setTimeout(run,300);setTimeout(run,1200);
})();
