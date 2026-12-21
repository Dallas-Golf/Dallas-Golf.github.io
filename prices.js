(function(){
var g=function(i){return document.getElementById(i);};
var CHECKED='2026-12-16',STALE=45;
var NOT_RECHECKED={'Rapsodo MLM2PRO':1,'BenQ AH500ST':1,'BenQ AH700ST':1};
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1);}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function clean(n){return String(n).replace(/\s*\(.*$/,'').replace(/,\s*(from|per sq ft|clearance|custom size, from|smallest size|largest size).*$/i,'').replace(/\s+/g,' ').trim();}
function urlFor(retailer,name){
var q=clean(name),r=String(retailer||'').replace(/\s*\(.*$/,'').trim();
if(/^amazon$/i.test(r))return 'https://www.amazon.com/s?k='+encodeURIComponent(q);
if(/^home depot$/i.test(r))return 'https://www.homedepot.com/s/'+encodeURIComponent(q);
if(/^lowe/i.test(r))return 'https://www.lowes.com/search?searchTerm='+encodeURIComponent(q);
return 'https://www.google.com/search?q='+encodeURIComponent(q+(r?' '+r:''));}
function ageNote(){
var d=new Date(CHECKED+'T12:00:00'),days=Math.floor((Date.now()-d.getTime())/86400000);
return days>STALE?' These prices are '+days+' days old and may have changed.':'';}
function dateFor(name,retailer){
var s=name+' '+retailer;
if(/older|2025|forum/i.test(s))return{text:'older listing, price may be out of date',old:true};
var m=String(name).match(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* (20\d\d)\b/);
if(m)return{text:'price listed '+m[1]+' '+m[2],old:false};
return{text:'price checked '+CHECKED,old:false};}
function info(name,price,retailer){
var d=dateFor(name,retailer||'');
return{product:name,price:price,retailer:retailer||'',checked:d.text,url:urlFor(retailer,name)};}
function lineHtml(i,label){
return '<span class="pnote" style="display:block;font-size:.74rem;opacity:.8;margin-top:3px">'+esc(cap(i.checked))+(i.retailer?' ('+esc(i.retailer)+')':'')+' &middot; <a href="'+esc(i.url)+'" target="_blank" rel="noopener">'+(label||'Search for it')+'</a>'+esc(ageNote())+'</span>';}

var rows={};
function rowList(k){
if(typeof CMAP!=='undefined'&&CMAP[k]&&typeof CATALOG!=='undefined')return CATALOG[CMAP[k]];
if(typeof CMAP2!=='undefined'&&CMAP2[k]&&typeof CAT2!=='undefined')return CAT2[CMAP2[k]];
return null;}
function wire(k){
var q=g('b_'+k+'_q');if(!q)return;
var td=q.closest('tr').firstElementChild,s=td&&td.querySelector('select'),list=rowList(k);
if(!s||!list)return;
var n=document.createElement('span');n.className='pnote-wrap';td.appendChild(n);
function upd(){var x=s.value!==''?list[+s.value]:null;n.innerHTML=x?lineHtml(info(x[0],x[1],x[2])):'';}
s.addEventListener('change',upd);upd();
rows[k]=function(){return s.value!==''&&list[+s.value]?info(list[+s.value][0],list[+s.value][1],list[+s.value][2]):null;};}
var keys=[];
if(typeof CMAP!=='undefined')keys=keys.concat(Object.keys(CMAP));
if(typeof CMAP2!=='undefined')keys=keys.concat(Object.keys(CMAP2));
keys.forEach(wire);

var kitInfo=function(){return null;};
var ks=g('b_kitsel');
if(ks&&typeof KITS!=='undefined'){
var kn=document.createElement('div'),after=ks.nextElementSibling&&ks.nextElementSibling.tagName==='BUTTON'?ks.nextElementSibling:ks;
after.insertAdjacentElement('afterend',kn);
kitInfo=function(){var k=ks.value!==''?KITS[+ks.value]:null;return k?info(k[0],k[1],k[2]):null;};
var updK=function(){var i=kitInfo();kn.innerHTML=i?lineHtml(i):'';};
ks.addEventListener('change',updK);updK();}

function gearInfo(selId,ovId,list,balKey){
var s=g(selId),ov=g(ovId),i=s&&s.value!=='auto'&&s.value!==''?+s.value:-1;
if(ov&&ov.value.trim()!=='')return null;
var row=null;
if(i>=0)row=list[i];
else if(typeof BALP!=='undefined'&&BALP&&BALP[balKey]){for(var k=0;k<list.length;k++)if(list[k][0]===BALP[balKey].n)row=list[k];}
if(!row)return null;
var nr=NOT_RECHECKED[row[0]];
return{product:row[0],retailer:'',checked:nr?'price not re-checked since the earlier guide':'price checked '+CHECKED,url:'https://www.google.com/search?q='+encodeURIComponent(row[0]+' buy')};}
var lmI=function(){return typeof LM!=='undefined'?gearInfo('c_lmsel','c_lm',LM,'m'):null;};
var pjI=function(){return typeof PJ!=='undefined'?gearInfo('c_pjsel','c_pj',PJ,'p'):null;};
function addGear(selId,fn){
var s=g(selId);if(!s)return;
var w=document.createElement('div');w.id=selId+'_pn';
var anchor=s.parentNode.querySelector('input');
s.insertAdjacentElement('afterend',w);
function upd(){var i=fn();w.innerHTML=i?'<span class="pnote" style="display:block;font-size:.74rem;opacity:.8;margin:3px 0">'+esc(cap(i.checked))+' &middot; <a href="'+esc(i.url)+'" target="_blank" rel="noopener">Search for it</a>'+esc(ageNote())+'</span>':'';}
s.addEventListener('change',upd);
var co=g('costout');if(co&&window.MutationObserver)new MutationObserver(function(){setTimeout(upd,0);}).observe(co,{childList:true,subtree:true});
upd();}
addGear('c_lmsel',lmI);addGear('c_pjsel',pjI);

window.PMGS_PRICES={row:function(k){return rows[k]?rows[k]():null;},lm:lmI,pj:pjI,kit:kitInfo,checked:CHECKED};
})();
