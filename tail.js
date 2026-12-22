(function(){
function fix(){
var b=document.getElementById('feedbackbtn');
if(!b||!b.parentNode)return false;
var p=b.parentNode;
if(p.lastElementChild!==b)p.appendChild(b);
b.style.setProperty('margin-top','24px','important');
b.style.setProperty('order','99','important');
return true;
}
fix();
window.addEventListener('load',function(){fix();setTimeout(fix,300);setTimeout(fix,1000);});
try{
var host=document.getElementById('sharebox')||document.body;
new MutationObserver(function(){fix();}).observe(host,{childList:true});
}catch(e){}
})();
