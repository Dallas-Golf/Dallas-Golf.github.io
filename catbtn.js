(function(){
const fire=e=>{e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));};
const toast=document.createElement('div');
toast.style.cssText='position:fixed;bottom:16px;right:16px;background:#222;color:#fff;padding:10px 14px;border-radius:8px;font-size:14px;display:none;z-index:99;max-width:340px';
document.body.appendChild(toast);
let tt=null;
const say=s=>{toast.textContent=s;toast.style.display='block';clearTimeout(tt);tt=setTimeout(()=>{toast.style.display='none';},4000);};
const dims=s=>{const m=s.match(/(\d+(?:\.\d+)?)\s*x\s*(\d+(?:\.\d+)?)\s*ft/i);return m?[parseFloat(m[1]),parseFloat(m[2])]:null;};
const num=id=>{const e=$(id);const x=e?parseFloat(e.value):NaN;return isNaN(x)?0:x;};
const setv=(id,val)=>{const e=$(id);if(!e)return;e.value=val;fire(e);};
const btn=()=>{const b=document.createElement('button');b.type='button';b.textContent='Use this';b.style.cssText='margin:4px 0 0 6px;font-size:.78rem';return b;};
const all=[];
Object.keys(CMAP).forEach(k=>all.push([k,CMAP[k],CATALOG[CMAP[k]]]));
Object.keys(CMAP2).forEach(k=>all.push([k,CMAP2[k],CAT2[CMAP2[k]]]));
all.forEach(a=>{
const k=a[0],cat=a[1],list=a[2];
const q=$('b_'+k+'_q'),td=q.closest('tr').firstElementChild,s=td.querySelector('select');
if(!s)return;
const b=btn();
b.onclick=()=>{
if(s.value===''){say('Pick a product from the list first');return;}
const x=list[+s.value],cid=k.split('_')[0],d=dims(x[0]);
let note='Added '+x[0]+' to your build costs';
$('b_'+cid+'_m').value='item';
if(!q.value)q.value=1;
if(cat==='turf'){const area=num('v_tw')*num('v_td');if(area>0){q.value=area;note+=' (quantity set to your '+area+' sq ft turf)';}}
if(cat==='foam'){const area=num('v_hw')*num('v_hd');if(area>0){q.value=area;note+=' (quantity set to your '+area+' sq ft hitting area)';}}
$('b_'+k+'_p').value=x[1];
fire($('b_'+k+'_p'));
if(cat==='screen'&&d){
const w=Math.max(d[0],d[1]),ra=w/Math.min(d[0],d[1]),r=x[0].match(/\((\d+):(\d+)\)/),sr=$('sr');
let key=r?r[1]+':'+r[2]:null;
if(!key){let best=null,gap=0.1;Object.keys(RT).forEach(k2=>{const df=Math.abs(RT[k2]-ra);if(df<gap){gap=df;best=k2;}});key=best;}
const shaped=!!key&&Array.from(sr.options).some(o=>o.value===key);
if(shaped)sr.value=key;
setv('sw',w);
note+=' and set the screen to '+w+' ft wide'+(shaped?' ('+key+')':'');}
if(cat==='hit'&&d){setv('v_hw',d[0]);setv('v_hd',d[1]);note+=' and set the hitting area to '+d[0]+' x '+d[1]+' ft';}
say(note);};
s.insertAdjacentElement('afterend',b);});
const ks=$('b_kitsel');
if(ks){const b=btn();b.textContent='Use this kit';
b.onclick=()=>{
if(ks.value===''){say('Pick a kit from the list first');return;}
const kit=KITS[+ks.value];let note='Applied '+kit[0];
if(kit[3].indexOf('frame')>=0||kit[3].indexOf('screen')>=0){setv('v_enc','on');note+=' and turned on the enclosure in the Room view';}
fire(ks);say(note);};
ks.insertAdjacentElement('afterend',b);}
})();
