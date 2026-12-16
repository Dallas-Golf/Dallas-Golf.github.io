// GUIDE ONLY: prices are typical ranges from buying guides (Dec 2026) and rough estimates. They may be out of date or inaccurate. Check before buying.
(function(){
const tabs=document.querySelectorAll('.tab'),t=tabs[4];
if(!t)return;
const G=[
['Software and subscriptions',[
['Course software, first year (GSPro, E6 or similar)',200,750,250,'GSPro is about $250 a year; E6 runs $300 to $600'],
['Launch monitor plan, first year',0,500,200,'Rapsodo MLM2PRO Premium is about $200 a year; Garmin R10 about $99; Bushnell $199 to $499']]],
['Install and hardware',[
['Projector ceiling mount hardware',50,200,100,'Often included with the projector, but confirm'],
['Cable management (HDMI runs, conduit)',30,150,75,'Clean installs need more than one cable'],
['HDMI cables and mounts',30,50,40,'25 ft HDMI cables run about $20 to $40'],
['Long-run HDMI or USB extender',40,150,80,'Rough estimate; needed for runs over about 15 to 25 ft'],
['Electrical outlet or circuit work',150,600,300,'Rough estimate; depends on your electrician and wiring']]],
['Room protection and comfort',[
['Acoustic foam or noise control',50,100,75,'Helpful if family or neighbors complain'],
['Rubber stall mat or floor protection',40,100,40,'A stall mat is about $40'],
['Enclosure frame, if you want a clean look',200,400,300,'Frame kits run about $200 to $400'],
['Curtains, lighting and small accessories',100,400,200,'Adds up to several hundred dollars'],
['Fan or dehumidifier',50,250,100,'Rough estimate; helps in a closed, warm room']]],
['Supplies',[
['Practice balls or launch monitor balls',30,80,50,'Rough estimate; Rapsodo spin needs RPT balls'],
['Tees, towels and cleaning supplies',15,50,25,'Rough estimate'],
['Sales tax and shipping on big items',0,500,150,'Rough estimate; screens, turf and mats ship heavy']]]];
const pc=document.createElement('div');pc.id='pane_costs';pc.style.cssText='display:none;max-width:980px';
let h='<div class="card"><h2>Costs people miss</h2><p class="note"><b>Guide only.</b> Prices are typical ranges and rough estimates from buying guides in December 2026. They may be out of date or inaccurate. Uncheck what you do not need and edit any price.</p><p class="big" id="cm_total"></p></div>';
let n=0;
G.forEach(g=>{
h+='<div class="card" style="overflow-x:auto"><h2>'+g[0]+'</h2><table><tr><th></th><th>Item</th><th>Typical range</th><th>Your price ($)</th><th>Notes</th></tr>';
g[1].forEach(it=>{h+='<tr><td><input type="checkbox" id="cm_c'+n+'" checked style="width:auto"></td><td>'+it[0]+'</td><td>$'+it[1]+' to $'+it[2]+'</td><td><input type="number" id="cm_p'+n+'" value="'+it[3]+'" style="min-width:80px"></td><td class="note">'+it[4]+'</td></tr>';n++;});
h+='</table><p class="big" id="cm_s'+G.indexOf(g)+'"></p></div>';});
pc.innerHTML=h;
document.querySelector('.wrap').appendChild(pc);
function calc(){
let i=0,all=0;
G.forEach((g,gi)=>{let s=0;g[1].forEach(()=>{const c=$('cm_c'+i).checked,v=parseFloat($('cm_p'+i).value);if(c&&!isNaN(v))s+=v;i++;});
$('cm_s'+gi).textContent='Section total: '+$$(s);all+=s;});
$('cm_total').textContent='Total of costs people miss: '+$$(all);}
pc.addEventListener('input',calc);pc.addEventListener('change',calc);
calc();
t.className='tab';t.style.cursor='pointer';
t.addEventListener('click',()=>{
document.querySelector('.grid').style.display='none';
const pb=$('pane_build');if(pb)pb.style.display='none';
pc.style.display='';
tabs[0].className='tab';tabs[1].className='tab';t.className='tab on';});
[tabs[0],tabs[1]].forEach(x=>x.addEventListener('click',()=>{pc.style.display='none';t.className='tab';}));
})();
