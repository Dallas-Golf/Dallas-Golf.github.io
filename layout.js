(function(){
['lm','pj'].forEach(id=>{
const box=$(id);if(!box)return;
const card=box.parentNode,h=card.querySelector('h2');
if(!h)return;
const t=h.textContent;
h.style.cursor='pointer';
const set=o=>{box.style.display=o?'':'none';h.textContent=t+(o?'  (click to hide)':'  (click to show)');};
set(false);
h.onclick=()=>set(box.style.display==='none');});
})();
