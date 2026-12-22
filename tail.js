(function(){
function byText(t){
var all=document.querySelectorAll('button,a,span,div');
for(var i=0;i<all.length;i++){
var e=all[i];
if(e.children.length===0&&e.textContent.trim()===t)return e;
}
return null;
}
var busy=false;
function fix(){
if(busy)return;
var fb=document.getElementById('feedbackbtn')||byText('Send feedback');
var rs=byText('Reset plan');
if(!fb||!rs||!rs.parentNode)return;
busy=true;
if(rs.nextElementSibling!==fb){rs.parentNode.insertBefore(fb,rs.nextSibling);}
fb.style.setProperty('margin-top','24px','important');
fb.style.setProperty('display','block','important');
fb.style.setProperty('order','99','important');
fb.style.setProperty('flex','0 0 100%','important');
busy=false;
}
fix();
window.addEventListener('load',function(){fix();setTimeout(fix,300);setTimeout(fix,1000);setTimeout(fix,2500);});
try{new MutationObserver(function(){fix();}).observe(document.body,{childList:true,subtree:true});}catch(e){}
})();
