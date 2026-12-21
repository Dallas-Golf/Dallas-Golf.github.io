(function(){
var KEY='pmgs_plan_v1',PARAM='plan';
var els=Array.prototype.slice.call(document.querySelectorAll('input[id],select[id],textarea[id]')).filter(function(e){
return !/^(button|submit|file|reset|image)$/.test(e.type);});
function defOf(e){
if(e.type==='checkbox'||e.type==='radio')return e.defaultChecked;
if(e.tagName==='SELECT'){var o=e.options,k=0;for(var i=0;i<o.length;i++){if(o[i].defaultSelected){k=i;break;}}return o[k]?o[k].value:'';}
return e.defaultValue;}
var DEF={};els.forEach(function(e){DEF[e.id]=defOf(e);});
function snap(){var o={};
els.forEach(function(e){var cur=(e.type==='checkbox'||e.type==='radio')?e.checked:e.value;
if(cur!==DEF[e.id])o[e.id]=cur;});return o;}
function enc(o){var j=JSON.stringify(o);return btoa(unescape(encodeURIComponent(j))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
function dec(s){s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return JSON.parse(decodeURIComponent(escape(atob(s))));}
function apply(o){
var changed=[];
els.forEach(function(e){
var has=Object.prototype.hasOwnProperty.call(o,e.id),want=has?o[e.id]:DEF[e.id];
if(e.type==='checkbox'||e.type==='radio'){if(e.checked!==!!want){e.checked=!!want;changed.push(e);}return;}
want=String(want);
if(e.tagName==='SELECT'){var ok=false;for(var i=0;i<e.options.length;i++)if(e.options[i].value===want)ok=true;if(!ok)return;}
if(e.value!==want){e.value=want;changed.push(e);}});
changed.forEach(function(e){try{e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));}catch(x){}});}
var saved=null;
try{var m=location.search.match(/[?&]plan=([^&]+)/);if(m)saved=dec(m[1]);}catch(e){saved=null;}
if(!saved){try{var ls=localStorage.getItem(KEY);if(ls)saved=JSON.parse(ls);}catch(e){}}
if(saved)apply(saved);
var tm=null;
function save(){try{localStorage.setItem(KEY,JSON.stringify(snap()));}catch(e){}}
function later(){clearTimeout(tm);tm=setTimeout(save,400);}
document.addEventListener('input',later);document.addEventListener('change',later);
var nav=document.getElementById('sidenav')||document.querySelector('.tabs');
var box=document.createElement('div');box.id='sharebox';box.style.cssText='display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 0';
function mk(t,f){var b=document.createElement('button');b.type='button';b.textContent=t;b.style.cssText='cursor:pointer;padding:6px 10px';b.addEventListener('click',function(){f(b);});box.appendChild(b);return b;}
mk('Copy share link',function(b){
var url=location.origin+location.pathname+'?'+PARAM+'='+enc(snap()),old=b.textContent;
function done(){b.textContent='Link copied';setTimeout(function(){b.textContent=old;},1800);}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url).then(done,function(){window.prompt('Copy this link:',url);});}
else window.prompt('Copy this link:',url);});
mk('Reset plan',function(){
if(!window.confirm('Clear your saved plan and start over?'))return;
try{localStorage.removeItem(KEY);}catch(e){}
location.href=location.pathname;});
if(nav)nav.appendChild(box);else document.body.appendChild(box);
window.PMGS_SHARE={snap:snap,enc:enc,dec:dec,apply:apply};
})();
