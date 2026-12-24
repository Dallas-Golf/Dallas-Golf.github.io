(function(){
var g=function(i){return document.getElementById(i);};
if(typeof LM==='undefined'||!g('v_lm')||!g('v_lmoff'))return;
var BEHIND={'Garmin Approach R10':[6,8],'Rapsodo MLM2PRO':[6.5,8.5],'FlightScope Mevo Gen2':[7,9],'Shot Scope LM1':[4,5],'Blue Tees Rainmaker':[5,5],'Rapsodo MLM2XPRO':[7.5,7.5],'Full Swing KIT':[8,10]};
var rowEl=g('v_lmoff').closest('.r2');
if(!rowEl)return;
var box=document.createElement('div');box.id='lmnote';box.style.cssText='margin:6px 0';
rowEl.insertAdjacentElement('afterend',box);
function rng(a,b){if(a==null)return null;return a===b?String(a):a+' to '+b;}
function pickModel(){
var s=g('c_lmsel'),i=s&&s.value!=='auto'&&s.value!==''?+s.value:-1;
if(i>=0&&LM[i])return LM[i];
if(typeof BALP!=='undefined'&&BALP&&BALP.m){for(var k=0;k<LM.length;k++)if(LM[k][0]===BALP.m.n)return LM[k];}
return null;}
var cur=null;
function render(){
var m=pickModel();cur=m;
if(!m){box.innerHTML='';return;}
var name=m[0],overhead=m[9]==='overhead',behind=!overhead&&m[10]===1,bd=BEHIND[name];
var depth=rng(m[2],m[3]),t=[];
if(overhead){t.push('Ceiling mounted.');}
else if(behind){t.push(bd?'Published placement: about '+rng(bd[0],bd[1])+' ft behind the ball.':'Sits behind the ball.');}
else t.push('Sits beside the ball.');
t.push(depth?'Published room depth: '+depth+' ft.':'The manufacturer does not list a room depth.');
var h='<p class="note" style="margin:0 0 4px"><b>'+name+'.</b> '+t.join(' ')+' <span style="opacity:.7">From retailer and manufacturer guides, checked 2026-12-16.</span></p>';
h+='<button type="button" id="lmnote_btn" style="font-size:.78rem">Place in Room view'+(behind&&bd?' at published distance':'')+'</button>';
box.innerHTML=h;}
function fire(e){e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));}
box.addEventListener('click',function(e){
if(e.target.id!=='lmnote_btn'||!cur)return;
var m=cur,overhead=m[9]==='overhead',behind=!overhead&&m[10]===1,bd=BEHIND[m[0]];
var sel=g('v_lm'),off=g('v_lmoff');
sel.value=overhead?'over':(behind?'behind':'beside');
if(behind&&bd)off.value=Math.round((bd[0]+bd[1])/2*4)/4;else off.value='';
fire(sel);fire(off);});
var tm=null;function soon(){clearTimeout(tm);tm=setTimeout(render,60);}
document.addEventListener('input',soon);document.addEventListener('change',soon);
var co=g('costout');if(co&&window.MutationObserver)new MutationObserver(soon).observe(co,{childList:true,subtree:true});
render();
})();
