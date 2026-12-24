(function(){
var g=function(i){return document.getElementById(i);};
var CHECKED='2026-12-16',STALE=45;
var NOT_RECHECKED={'Rapsodo MLM2PRO':1,'BenQ AH500ST':1};
// Items added to the lists later carry their own check date.
var ADDED='2026-12-24',NEW={'BenQ AH700ST':1};
function after(list,name){var hit=false;(list||[]).forEach(function(x){if(hit)NEW[x[0]]=1;if(x[0]===name)hit=true;});}
if(typeof LM!=='undefined')after(LM,'TrackMan iO');
if(typeof PJ!=='undefined')after(PJ,'BenQ LK936ST');
[typeof CATALOG!=='undefined'?CATALOG:{},typeof CAT2!=='undefined'?CAT2:{}].forEach(function(c){Object.keys(c).forEach(function(k){c[k].forEach(function(x){if(x[3]===1)NEW[x[0]]=1;});});});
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
return{text:'price checked '+(NEW[name]?ADDED:CHECKED),old:false};}
function info(name,price,retailer){
var d=dateFor(name,retailer||'');
return{product:name,price:price,retailer:retailer||'',checked:d.text,url:urlFor(retailer,name),maker:makerFor(name)};}
function lineHtml(i,label){
return '<span class="pnote" style="display:block;font-size:.74rem;opacity:.8;margin-top:3px">'+esc(cap(i.checked))+(i.retailer?' ('+esc(i.retailer)+')':'')+(i.maker?' &middot; <a href="'+esc(i.maker)+'" target="_blank" rel="noopener">Product page</a>':'')+' &middot; <a href="'+esc(i.url)+'" target="_blank" rel="noopener">'+(label||'Search for it')+'</a>'+esc(ageNote())+'</span>';}

var MAKER=[
[/Holy Grail Hitting Strip V2/i,'https://gunghogolf.com/products/holy-grail-hitting-strip-v2'],
[/Holy Grail Hitting Strip PLUS/i,'https://gunghogolf.com/products/holy-grail-hitting-strip-plus'],
[/Holy Grail Hitting Strip, custom/i,'https://gunghogolf.com/products/holy-grail-hitting-strip-custom-size'],
[/Holy Grail/i,'https://gunghogolf.com/collections/holy-grail-mats'],
[/SwingTurf/i,'https://rainorshinegolf.com/products/swingturf-golf-mat'],
[/Rain or Shine/i,'https://rainorshinegolf.com/'],
[/Ace HiQ/i,'https://aceindoorgolf.com/products/custom-size-hiq-screen'],
[/Carl.s Place Standard/i,'https://shop.carlofet.com/standard-golf-impact-screens'],
[/Carl.s Place/i,'https://shop.carlofet.com/'],
[/Fiberbuilt/i,'https://fiberbuiltgolf.com/collections/hitting-mats'],
[/Real Feel/i,'https://www.realfeelgolfmats.com/product/country-club-elite-real-feel-golf-mat/'],
[/BeaverTail|Beaver Tail/i,'https://truebirdie.com/'],
[/TrueStrike/i,'https://truestrike.com/'],
[/GrassTex|Money Putt/i,'https://grass-tex.com/product/money-putt/'],
[/SYNLawn/i,'https://www.synlawn.com/'],
[/SIGPRO/i,'https://shopindoorgolf.com/collections/golf-impact-screens'],
[/Foresight GC3|GC3/i,'https://www.foresightsports.com/products/gc3'],
[/Foresight/i,'https://www.foresightsports.com/'],
[/SkyTrak/i,'https://www.skytrakgolf.com/products/stmax'],
[/Rapsodo/i,'https://rapsodo.com/products/mlm2pro-mobile-launch-monitor-golf-simulator'],
[/Square Golf/i,'https://squaregolf.com/'],
[/Uneekor/i,'https://uneekor.com/en-us'],
[/ProTee/i,'https://shopindoorgolf.com/products/protee-vx-launch-monitor'],
[/TruGolf|APOGEE/i,'https://trugolf.com/launch-monitors/apogee/'],
[/Garmin/i,'https://www.garmin.com/en-US/c/golf/'],
[/FlightScope/i,'https://flightscope.com/'],
[/TrackMan/i,'https://www.trackman.com/'],
[/BenQ/i,'https://www.benq.com/en-us/'],
[/Optoma/i,'https://www.optomausa.com/'],
[/Epson/i,'https://epson.com/For-Work/Projectors/Classroom/PowerLite-L790U-7,300-Lumen-WUXGA-3LCD-Laser-Projector/p/V11HB28020'],
[/VTrack/i,'https://rainorshinegolf.com/products/vtrack-overhead-launch-monitor'],
[/GolfIn/i,'https://shopindoorgolf.com/products/golfin-idra-ii-golf-launch-monitor'],
[/GolfJoy/i,'https://golfjoy.com/products/gr2-pro'],
[/ViewSonic/i,'https://www.viewsonic.com/us/'],
[/VIVO/i,'https://vivo-us.com/']];
function makerFor(name){for(var i=0;i<MAKER.length;i++)if(MAKER[i][0].test(name))return MAKER[i][1];return '';}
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
return{product:row[0],retailer:'',checked:nr?'price not re-checked since the earlier guide':'price checked '+(NEW[row[0]]?ADDED:CHECKED),url:'https://www.google.com/search?q='+encodeURIComponent(row[0]+' buy'),maker:makerFor(row[0])};}
var lmI=function(){return typeof LM!=='undefined'?gearInfo('c_lmsel','c_lm',LM,'m'):null;};
var pjI=function(){return typeof PJ!=='undefined'?gearInfo('c_pjsel','c_pj',PJ,'p'):null;};
function addGear(selId,fn){
var s=g(selId);if(!s)return;
var w=document.createElement('div');w.id=selId+'_pn';
var anchor=s.parentNode.querySelector('input');
s.insertAdjacentElement('afterend',w);
function upd(){var i=fn();w.innerHTML=i?'<span class="pnote" style="display:block;font-size:.74rem;opacity:.8;margin:3px 0">'+esc(cap(i.checked))+(i.maker?' &middot; <a href="'+esc(i.maker)+'" target="_blank" rel="noopener">Product page</a>':'')+' &middot; <a href="'+esc(i.url)+'" target="_blank" rel="noopener">Search for it</a>'+esc(ageNote())+'</span>':'';}
s.addEventListener('change',upd);
var co=g('costout');if(co&&window.MutationObserver)new MutationObserver(function(){setTimeout(upd,0);}).observe(co,{childList:true,subtree:true});
upd();}
addGear('c_lmsel',lmI);addGear('c_pjsel',pjI);

window.PMGS_PRICES={row:function(k){return rows[k]?rows[k]():null;},lm:lmI,pj:pjI,kit:kitInfo,checked:CHECKED};
})();
