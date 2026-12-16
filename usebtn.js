(function(){
const fire=e=>{e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));};
const toast=document.createElement('div');
toast.style.cssText='position:fixed;bottom:16px;right:16px;background:#222;color:#fff;padding:10px 14px;border-radius:8px;font-size:14px;display:none;z-index:99;max-width:320px';
document.body.appendChild(toast);
let tt=null;
const say=s=>{toast.textContent=s;toast.style.display='block';clearTimeout(tt);tt=setTimeout(()=>{toast.style.display='none';},3500);};
function pickSel(id,name){
const s=$(id);if(!s)return false;
const opts=Array.from(s.options);
const o=opts.find(x=>x.text.trim()===name)||opts.find(x=>x.text.trim().indexOf(name)===0)||opts.find(x=>x.text.indexOf(name)>=0);
if(!o)return false;s.value=o.value;fire(s);return true;}
function setVal(id,val){const e=$(id);if(!e)return;e.value=val;fire(e);}
function useProj(name){
if(typeof PJ==='undefined')return false;
const i=PJ.findIndex(p=>p[0]===name);
let ok=pickSel('c_pjsel',name);
if(!ok&&i>=0&&$('c_pjsel')){$('c_pjsel').value=String(i);fire($('c_pjsel'));ok=$('c_pjsel').value===String(i);}
if(!ok&&i>=0&&$('c_pj')&&PJ[i][6]!=null){setVal('c_pj',Math.round((PJ[i][6]+PJ[i][7])/2));ok=true;}
setVal('v_pdist','');
return ok;}
function useLM(name){
if(typeof LM==='undefined')return false;
const m=LM.find(x=>x[0]===name);if(!m)return false;
const type=m[9]==='overhead'?'over':/radar/i.test(m[1])?'behind':'beside';
setVal('v_lm',type);setVal('v_lmoff','');
if(!pickSel('c_lmsel',name)&&$('c_lm'))setVal('c_lm',Math.round((m[4]+m[5])/2));
return true;}
const mk=(label,fn)=>{const b=document.createElement('button');b.type='button';b.className='ub';b.textContent=label;b.style.marginTop='6px';b.onclick=fn;return b;};
const mo=new MutationObserver(()=>decorate());
const watch=()=>['lm','pj','picks'].forEach(id=>{const e=$(id);if(e)mo.observe(e,{childList:true,subtree:true});});
function decorate(){
mo.disconnect();
try{
document.querySelectorAll('#lm table tr').forEach(tr=>{
if(tr.querySelector('.ub'))return;const b=tr.querySelector('td b');if(!b)return;
const name=b.textContent.trim(),td=b.parentNode;
td.appendChild(document.createElement('br'));
td.appendChild(mk('Use this',()=>{say(useLM(name)?'Added '+name+' to the Room view and costs':'Could not add '+name);}));});
document.querySelectorAll('#pj table tr').forEach(tr=>{
if(tr.querySelector('.ub'))return;const b=tr.querySelector('td b');if(!b)return;
const name=b.textContent.trim(),td=b.parentNode;
td.appendChild(document.createElement('br'));
td.appendChild(mk('Use this',()=>{say(useProj(name)?'Added '+name+' to the Room view and costs':'Could not add '+name);}));});
document.querySelectorAll('#picks .card').forEach(card=>{
if(card.querySelector('.ub'))return;const bs=card.querySelectorAll('p b');if(bs.length<2)return;
const ln=bs[0].textContent.trim(),pn=bs[1].textContent.trim();
card.appendChild(mk('Use this setup',()=>{const a=useLM(ln),b=useProj(pn);say(a&&b?'Added '+ln+' and '+pn:'Added what I could of this setup');}));});
}finally{watch();}
}
decorate();
})();
