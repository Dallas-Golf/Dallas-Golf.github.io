(function(){
var KEY='pmgs_open_v1',st={};
try{st=JSON.parse(localStorage.getItem(KEY)||'{}');}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(st));}catch(e){}}
function wire(id){
var el=document.getElementById(id),card=el&&el.closest?el.closest('.card'):null;
if(!card||card.classList.contains('cc'))return;
var h=card.firstElementChild;if(!h||h.tagName!=='H2')return;
card.classList.add('cc');
if(!st[id])card.classList.add('closed');
h.addEventListener('click',function(){
card.classList.toggle('closed');
st[id]=card.classList.contains('closed')?0:1;save();});}
function run(){['lm','pj'].forEach(wire);}
run();setTimeout(run,300);setTimeout(run,1200);
})();
