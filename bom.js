(function(){
var g=function(i){return document.getElementById(i);};
var nav=g('sidenav')||document.querySelector('.tabs'),wrap=document.querySelector('.wrap');
if(!nav||!wrap)return;
var KEY='bom_owned_v1',owned={};
try{owned=JSON.parse(localStorage.getItem(KEY)||'{}');}catch(e){}
function saveOwned(){try{localStorage.setItem(KEY,JSON.stringify(owned));}catch(e){}}
var money=function(n){return '$'+Math.round(n).toLocaleString();};
var money2=function(n){return '$'+(Math.round(n*100)/100).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});};
var num=function(s){var x=parseFloat(String(s==null?'':s).replace(/[^0-9.\-]/g,''));return isNaN(x)?0:x;};
var val=function(id){var e=g(id);return e?num(e.value):0;};
var esc=function(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');};

var CAT={'Screen / enclosure':'enc','Turf / putting green':'trf','Hitting mat':'mat','Flooring and padding':'flr','Wall protection':'wal','Other':'msc'};

function buildLines(cid,label,amount){
var out=[],mEl=g('b_'+cid+'_m');
if(mEl&&mEl.value==='one'&&window.DIY&&window.DIY.auto){
var dst={enc:'scr',flr:'floor',wal:'wall'}[cid];
if(dst){var dl=window.DIY.rows.filter(function(r){return r.dest===dst&&r.total>0;}).map(function(r){return{name:r.item,qty:r.qty,unit:r.unit,price:r.price,line:r.total};});
var ds=0;dl.forEach(function(l){ds+=l.line;});
if(dl.length&&Math.abs(ds-amount)<=2)return dl;}}
if(!mEl||mEl.value!=='item')return null;
var k=0;
for(var i=0;g('b_'+cid+'_'+i+'_q');i++){
var p='b_'+cid+'_'+i,row=g(p+'_q').closest('tr'),q=val(p+'_q'),pr=val(p+'_p');
if(g(p+'_q').disabled||q*pr<=0)continue;
var cells=row.children;
var lc=cells[0].cloneNode(true);Array.prototype.forEach.call(lc.querySelectorAll('select,button,.pnote,.pnote-wrap'),function(x){x.remove();});
out.push({name:lc.textContent.trim(),qty:q,unit:cells[2]?cells[2].textContent.trim():'',price:pr,line:q*pr,info:window.PMGS_PRICES?window.PMGS_PRICES.row(cid+'_'+i):null});}
for(var j=0;j<2;j++){var c='b_'+cid+'_c'+j;if(!g(c+'_q'))continue;var q2=val(c+'_q'),p2=val(c+'_p');
if(q2*p2<=0)continue;var nm=g(c+'_n')?g(c+'_n').value.trim():'';out.push({name:nm||'Your own item',qty:q2,unit:'',price:p2,line:q2*p2});}
if(cid==='enc'&&g('b_mode')&&g('b_mode').value==='kit'&&val('b_kitp')>0){
var ks=g('b_kitsel'),kn=ks&&ks.value!==''?ks.options[ks.selectedIndex].text.replace(/\s+-\s+\$[\d,\.]+.*$/,''):'Sim-in-a-box kit';
out.unshift({name:'Kit: '+kn,qty:1,unit:'each',price:val('b_kitp'),line:val('b_kitp'),info:window.PMGS_PRICES?window.PMGS_PRICES.kit():null});}
var s=0;out.forEach(function(l){s+=l.line;});
if(!out.length||Math.abs(s-amount)>1)return null;
return out;}

function collect(){
var groups=[],tbl=g('costout'),rows=[],totalTxt='';
if(tbl){
Array.prototype.forEach.call(tbl.querySelectorAll('tr'),function(tr){
var c=tr.children;if(c.length<2)return;rows.push([c[0].textContent.trim(),num(c[1].textContent),c[1].textContent.trim()]);});
var big=tbl.querySelector('.big');totalTxt=big?big.textContent:'';}
var gear={name:'Gear',lines:[]},room={name:'Room build',lines:[]},soft={name:'Software and extras',lines:[]};
var buildTotal=num(totalTxt);
rows.forEach(function(r){
var lab=r[0],amt=r[1];
if(/^Subtotal/i.test(lab))return;
if(/^Small items/i.test(lab)){if(amt>0)soft.lines.push({name:lab,qty:1,unit:'',price:amt,line:amt});return;}
if(/^(Launch monitor|Projector|PC)/i.test(lab)){
if(amt>0||/included/i.test(lab)){var gi=null;if(window.PMGS_PRICES&&!/your price/i.test(lab)&&amt>0){gi=/^Launch/i.test(lab)?window.PMGS_PRICES.lm():(/^Projector/i.test(lab)?window.PMGS_PRICES.pj():null);}gear.lines.push({name:lab,qty:1,unit:'each',price:amt,line:amt,note:amt>0?'':'in kit',info:gi});}return;}
if(/^Software/i.test(lab)){if(amt>0)soft.lines.push({name:lab,qty:1,unit:'',price:amt,line:amt});return;}
if(amt<=0)return;
var cid=CAT[lab],ex=cid&&g('b_push')&&g('b_push').checked?buildLines(cid,lab,amt):null;
if(ex)ex.forEach(function(l){l.name=lab+': '+l.name;room.lines.push(l);});
else room.lines.push({name:lab,qty:1,unit:'',price:amt,line:amt});});
var miss={name:'Often-missed costs',lines:[]};
for(var i=0;g('cm_p'+i);i++){
var cb=g('cm_c'+i),pv=val('cm_p'+i);
if(!cb||!cb.checked||pv<=0)continue;
var tr=g('cm_p'+i).closest('tr');
miss.lines.push({name:tr&&tr.children[1]?tr.children[1].textContent.trim():'Item '+(i+1),qty:1,unit:'',price:pv,line:pv});}
[gear,room,soft,miss].forEach(function(gp){if(gp.lines.length)groups.push(gp);});
return{groups:groups,buildTotal:buildTotal,missedTotal:miss.lines.reduce(function(s,l){return s+l.line;},0)};}

var pane=document.createElement('div');pane.id='pane_bom';pane.style.cssText='display:none;max-width:980px';
wrap.appendChild(pane);
var last=null;
function render(){
var d=collect(),h='';last=d;
var grand=d.buildTotal+d.missedTotal,ownedSum=0;
d.groups.forEach(function(gp){gp.lines.forEach(function(l){l.key=gp.name+'|'+l.name;if(owned[l.key])ownedSum+=l.line;});});
h+='<div class="card" id="bom_head" style="position:sticky;top:8px;z-index:6"><div style="display:flex;flex-wrap:wrap;gap:8px 24px;align-items:center;justify-content:space-between"><div><h2 style="margin:0 0 2px">Bill of materials</h2><span class="note">Built from your Plan, Build and Costs tabs. Prices are your inputs and list estimates.</span></div><div style="display:flex;gap:8px"><button type="button" id="bom_print">Print</button><button type="button" id="bom_csv">Download CSV</button></div></div>';
h+='<div style="display:flex;flex-wrap:wrap;gap:4px 28px;margin-top:8px"><span>Build total: <b>'+money(d.buildTotal)+'</b></span><span>Often-missed costs: <b>'+money(d.missedTotal)+'</b></span><span>Grand total: <b>'+money(grand)+'</b></span><span>Still to buy: <b>'+money(grand-ownedSum)+'</b></span></div></div>';
if(!d.groups.length)h+='<div class="card"><p class="note">Nothing to list yet. Pick a launch monitor and projector on the Plan tab, and add prices in the Build tab.</p></div>';
d.groups.forEach(function(gp){
var sub=gp.lines.reduce(function(s,l){return s+l.line;},0);
h+='<div class="card bomg" style="overflow-x:auto"><h2>'+esc(gp.name)+' <span class="note" style="font-weight:400">'+money(sub)+'</span></h2><table><tr><th>Item</th><th>Qty</th><th style="text-align:right">Each</th><th style="text-align:right">Line</th><th>I own this</th></tr>';
gp.lines.forEach(function(l){
var own=!!owned[l.key];
var inf=l.info?'<br><span style="font-size:.74rem;opacity:.8">'+esc(l.info.product)+(l.info.retailer?' ('+esc(l.info.retailer)+')':'')+', '+esc(l.info.checked)+(l.info.maker?' &middot; <a href="'+esc(l.info.maker)+'" target="_blank" rel="noopener">Manufacturer</a>':'')+' &middot; <a href="'+esc(l.info.url)+'" target="_blank" rel="noopener">Search</a></span>':'';
h+='<tr'+(own?' style="opacity:.5"':'')+'><td>'+esc(l.name)+inf+'</td><td>'+(l.qty%1?l.qty.toFixed(1):l.qty)+(l.unit&&l.unit!=='each'?' '+esc(l.unit):'')+'</td><td style="text-align:right">'+(l.note||money2(l.price))+'</td><td style="text-align:right">'+(l.note||money2(l.line))+'</td><td><input type="checkbox" data-bk="'+esc(l.key)+'"'+(own?' checked':'')+' style="width:auto"></td></tr>';});
h+='</table></div>';});
pane.innerHTML=h;}

function csv(){
var d=last||collect(),rows=[['Group','Item','Qty','Unit','Price each','Line total','Own already','Product','Retailer','Price checked','Manufacturer link','Search link']];
d.groups.forEach(function(gp){gp.lines.forEach(function(l){rows.push([gp.name,l.name,l.qty,l.unit,(Math.round(l.price*100)/100),(Math.round(l.line*100)/100),owned[gp.name+'|'+l.name]?'Yes':'No',l.info?l.info.product:'',l.info?l.info.retailer:'',l.info?l.info.checked:'',l.info?l.info.maker:'',l.info?l.info.url:'']);});});
rows.push([]);rows.push(['','Build total','','','',d.buildTotal]);rows.push(['','Often-missed costs','','','',d.missedTotal]);rows.push(['','Grand total','','','',d.buildTotal+d.missedTotal]);
var t=rows.map(function(r){return r.map(function(x){x=String(x==null?'':x);return /[",\n]/.test(x)?'"'+x.replace(/"/g,'""')+'"':x;}).join(',');}).join('\r\n');
var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/csv'}));a.download='planmygolfsim-bill-of-materials.csv';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);}

pane.addEventListener('click',function(e){
if(e.target.id==='bom_csv'){csv();return;}
if(e.target.id==='bom_print'){document.body.classList.add('printbom');window.print();return;}});
pane.addEventListener('change',function(e){
var k=e.target.getAttribute&&e.target.getAttribute('data-bk');
if(k){if(e.target.checked)owned[k]=1;else delete owned[k];saveOwned();render();}});
window.addEventListener('afterprint',function(){document.body.classList.remove('printbom');});

var st=document.createElement('style');
st.textContent='@media print{body.printbom{padding-left:0 !important;background:#fff !important;color:#000 !important}body.printbom #sidenav,body.printbom .wrap>*:not(#pane_bom){display:none !important}body.printbom #pane_bom{display:block !important;max-width:none !important}body.printbom #pane_bom .card{box-shadow:none;border:1px solid #bbb;background:#fff;color:#000;break-inside:avoid;position:static !important}body.printbom #pane_bom button,body.printbom #pane_bom input[type=checkbox]{display:none}}';
document.head.appendChild(st);

var tab=document.createElement('span');tab.className='tab';tab.textContent='Bill of materials';tab.style.cursor='pointer';
nav.appendChild(tab);
function show(){
var gr=document.querySelector('.grid');if(gr)gr.style.display='none';
Array.prototype.forEach.call(document.querySelectorAll('[id^="pane_"]'),function(p){if(p!==pane)p.style.display='none';});
Array.prototype.forEach.call(nav.querySelectorAll('.tab'),function(x){x.className='tab';});
tab.className='tab on';pane.style.display='';render();window.scrollTo(0,0);}
tab.addEventListener('click',show);
nav.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('.tab');if(t&&t!==tab){pane.style.display='none';tab.className='tab';}});
var tm=null;
function again(e){if(pane.style.display==='none'||pane.contains(e.target))return;clearTimeout(tm);tm=setTimeout(render,120);}
document.addEventListener('input',again);document.addEventListener('change',again);
})();
