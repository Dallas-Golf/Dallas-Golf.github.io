(function(){
// Paste your Tally form link between the quotes, for example https://tally.so/r/abc123
var FORM_URL='https://tally.so/r/TEST';
if(!FORM_URL)return;
var host=document.getElementById('sharebox');
var b=document.createElement('button');b.type='button';b.textContent='Send feedback';b.id='feedbackbtn';
b.style.cssText='cursor:pointer;padding:6px 10px';
if(host)host.appendChild(b);
else{b.style.cssText+=';position:fixed;left:12px;bottom:12px;z-index:50';document.body.appendChild(b);}
b.addEventListener('click',function(){
var plan='';
try{if(window.PMGS_SHARE)plan=location.origin+location.pathname+'?plan='+window.PMGS_SHARE.enc(window.PMGS_SHARE.snap());}catch(e){}
var dev=window.innerWidth+'x'+window.innerHeight+' @'+(window.devicePixelRatio||1)+'x; '+(navigator.userAgent||'').slice(0,160);
var tab='';var on=document.querySelector('.tab.on');if(on)tab=on.textContent.trim();
var u=FORM_URL+(FORM_URL.indexOf('?')>=0?'&':'?')+'plan='+encodeURIComponent(plan)+'&device='+encodeURIComponent(dev)+'&tab='+encodeURIComponent(tab);
window.open(u,'_blank','noopener');});
})();
