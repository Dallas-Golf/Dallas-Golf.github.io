const BC=[
{id:'enc',name:'Enclosure and screen',to:'c_scr',items:[['EMT conduit, 1-inch, 10 ft sticks','sticks','frame'],['Fittings and corner connectors','set','frame'],['Impact screen','each','screen'],['Side netting or black cloth','each','nets'],['Foam pipe padding','each','frame'],['Mounting hardware and bungees','set','frame']]},
{id:'flr',name:'Flooring and padding',to:'c_floor',items:[['Plywood subfloor','sheets',''],['Foam underlayment or interlocking tiles','sq ft',''],['Insulation board','sheets',''],['Carpet or outdoor carpet','sq ft',''],['Edge trim and transitions','each','']]},
{id:'mat',name:'Hitting and stance mats',to:'c_mat',items:[['Hitting mat','each','hitmat'],['Stance mat','each',''],['Replacement hitting insert','each','']]},
{id:'trf',name:'Turf and putting',to:'c_turf',items:[['Putting turf','sq ft','turf'],['Turf padding','sq ft',''],['Seam tape and adhesive','each','']]},
{id:'wal',name:'Wall protection',to:'c_wall',items:[['Wall padding or panels','each',''],['Ceiling protection','each',''],['Room darkening','each','']]},
{id:'msc',name:'Mounts, power and cables',to:'c_other',items:[['Projector mount','each',''],['HDMI, USB and power cables','each',''],['Cable management','each',''],['Surge protector or power strips','each',''],['Lighting','each','']]}];
const KI=[['frame','Frame / enclosure'],['screen','Impact screen'],['nets','Side netting'],['hitmat','Hitting mat'],['turf','Putting turf']];
function bhtml(){
const num=(id,ph)=>'<input id="'+id+'" type="number" placeholder="'+ph+'" style="min-width:64px">';
let h='<div style="max-width:780px"><div class="card"><h2>Build materials</h2><p class="note">Enter your own prices. Pick one total for a category, or itemize it.</p>';
h+='<label>How are you building?</label><select id="b_mode"><option value="parts">From parts</option><option value="kit">Sim-in-a-box kit</option></select>';
h+='<div id="b_kit" style="display:none"><label>Kit price ($)</label>'+num('b_kitp','0')+'<label>What does the kit include?</label>'+KI.map(k=>'<label style="display:flex;gap:8px;align-items:center;margin:4px 0;color:inherit"><input type="checkbox" id="b_k_'+k[0]+'" style="width:auto"> '+k[1]+'</label>').join('')+'</div>';
h+='<p class="big" id="b_grand" style="margin-top:12px"></p><label style="display:flex;gap:8px;align-items:center;color:inherit"><input type="checkbox" id="b_push" checked style="width:auto"> Send these totals to the Total build cost card on the Plan tab</label></div>';
BC.forEach(c=>{
let r=c.items.map((it,i)=>{const p='b_'+c.id+'_'+i;return'<tr><td>'+it[0]+'</td><td>'+num(p+'_q','0')+'</td><td>'+it[1]+'</td><td>'+num(p+'_p','0')+'</td><td id="'+p+'_l"></td></tr>';}).join('');
for(let j=0;j<2;j++){const p='b_'+c.id+'_c'+j;r+='<tr><td><input id="'+p+'_n" type="text" placeholder="Your own item"></td><td>'+num(p+'_q','0')+'</td><td></td><td>'+num(p+'_p','0')+'</td><td id="'+p+'_l"></td></tr>';}
h+='<div class="card"><h2>'+c.name+'</h2><div class="note" id="b_'+c.id+'_note"></div><label>Enter as</label><select id="b_'+c.id+'_m"><option value="one">One total</option><option value="item">Itemized</option></select>';
h+='<div id="b_'+c.id+'_one"><label>Total ($)</label>'+num('b_'+c.id+'_t','0')+'</div>';
h+='<div id="b_'+c.id+'_it" style="display:none;overflow-x:auto"><table><tr><th>Item</th><th>Qty</th><th>Unit</th><th>Price each ($)</th><th>Line</th></tr>'+r+'</table></div>';
h+='<p class="big" id="b_'+c.id+'_s"></p></div>';});
return h+'</div>';}
function bcalc(){
const n=id=>{const x=parseFloat($(id).value);return isNaN(x)?0:x;};
const kit=$('b_mode').value==='kit';
$('b_kit').style.display=kit?'':'none';
const inc={};KI.forEach(k=>{inc[k[0]]=kit&&$('b_k_'+k[0]).checked;});
const tot={};let grand=0;
BC.forEach(c=>{
const item=$('b_'+c.id+'_m').value==='item';
$('b_'+c.id+'_one').style.display=item?'none':'';
$('b_'+c.id+'_it').style.display=item?'':'none';
let s=0,cov=0;
c.items.forEach((it,i)=>{const p='b_'+c.id+'_'+i,k=!!(it[2]&&inc[it[2]]);if(k)cov++;
const l=k?0:n(p+'_q')*n(p+'_p');
$(p+'_q').disabled=k;$(p+'_p').disabled=k;
$(p+'_l').textContent=k?'in kit':$$(l);s+=l;});
for(let j=0;j<2;j++){const p='b_'+c.id+'_c'+j,l=n(p+'_q')*n(p+'_p');$(p+'_l').textContent=$$(l);s+=l;}
let sum=item?s:n('b_'+c.id+'_t');
if(c.id==='enc'&&kit)sum+=n('b_kitp');
$('b_'+c.id+'_note').textContent=cov?'Your kit covers '+cov+' item'+(cov>1?'s':'')+' here. '+(item?'They are skipped below.':'Enter only extras the kit does not include.'):'';
tot[c.id]=sum;grand+=sum;
$('b_'+c.id+'_s').textContent='Category total: '+$$(sum);});
$('b_grand').textContent='Build materials total: '+$$(grand);
if($('b_push').checked){BC.forEach(c=>{$(c.to).value=tot[c.id]?Math.round(tot[c.id]*100)/100:'';});cost();}
}
const pb=document.createElement('div');pb.id='pane_build';pb.style.display='none';pb.innerHTML=bhtml();
document.querySelector('.wrap').appendChild(pb);
pb.addEventListener('input',bcalc);pb.addEventListener('change',bcalc);
const tabs=document.querySelectorAll('.tab');
function showTab(b){document.querySelector('.grid').style.display=b?'none':'';pb.style.display=b?'':'none';tabs[0].className='tab'+(b?'':' on');tabs[1].className='tab'+(b?' on':'');}
[tabs[0],tabs[1]].forEach((t,i)=>{t.style.cursor='pointer';t.addEventListener('click',()=>showTab(i===1));});
tabs[0].className='tab on';tabs[1].className='tab';
bcalc();
