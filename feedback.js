(function(){
var FORM_URL='https://tally.so/r/DqeKlN';
if(!FORM_URL)return;

function findShareBtn(){
var bs=document.querySelectorAll('button');
for(var i=0;i<bs.length;i++){if(/copy share link/i.test(bs[i].textContent))return bs[i];}
return null;
}

// Get the plan link by letting the existing "Copy share link" button build it, then capturing what it copies.
function getPlanLink(cb){
var btn=findShareBtn(),done=false;
function finish(v){if(done)return;done=true;cb(v||location.href);}
if(!btn){finish();return;}
var cb0=navigator.clipboard,orig=cb0&&cb0.writeText,origExec=document.execCommand;
function restore(){
try{if(orig)cb0.writeText=orig;}catch(e){}
try{document.execCommand=origExec;}catch(e){}
}
try{
if(orig){cb0.writeText=function(t){restore();finish(String(t));return Promise.resolve();};}
document.execCommand=function(c){
if(c==='copy'){
var el=document.activeElement,t='';
try{t=el&&el.value?el.value:String(window.getSelection());}catch(e){}
restore();finish(t);return true;}
return origExec.apply(document,arguments);};
btn.click();
}catch(e){restore();finish();return;}
setTimeout(function(){restore();finish();},600);
}

function tabName(){
var on=document.querySelector('.tab.on');
return on?on.textContent.trim():'';
}
function device(){
return (/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)?'Phone/tablet':'Computer')+', '+screen.width+'x'+screen.height+', '+navigator.userAgent;
}

var b=document.createElement('button');
b.type='button';
b.textContent='Send feedback';
b.style.cssText='width:100%;margin-top:6px';
b.addEventListener('click',function(){
getPlanLink(function(plan){
var q='plan='+encodeURIComponent(plan)+'&device='+encodeURIComponent(device())+'&tab='+encodeURIComponent(tabName());
window.open(FORM_URL+'?'+q,'_blank','noopener');
});
});

var share=findShareBtn();
if(share&&share.parentNode){share.parentNode.insertBefore(b,share.nextSibling);}
else{
var nav=document.getElementById('sidenav');
if(nav)nav.appendChild(b);
else{b.style.cssText='position:fixed;bottom:12px;right:12px;z-index:50';document.body.appendChild(b);}
}
})();
