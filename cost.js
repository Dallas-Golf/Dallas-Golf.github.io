const LMP=LM.map(m=>(m[4]+m[5])/2),PJP=PJ.map(p=>p[6]==null?null:(p[6]+p[7])/2);
function fillSel(id,names,prices){$(id).innerHTML='<option value="auto">Balanced pick (automatic)</option>'+names.map((n,i)=>'<option value="'+i+'">'+n+' - '+(prices[i]==null?'price not listed':$$(prices[i]))+'</option>').join('');}
fillSel('c_lmsel',LM.map(m=>m[0]),LMP);fillSel('c_pjsel',PJ.map(p=>p[0]),PJP);
function cost(){
const n=id=>{const x=parseFloat($(id).value);return isNaN(x)?0:x;};
const inKit=id=>!!($('b_mode')&&$('b_mode').value==='kit'&&$(id)&&$(id).checked);
const pick=(selId,ovId,names,prices,bal,kitId)=>{if(inKit(kitId))return[0,'included in your kit'];
const s=$(selId).value,ov=$(ovId).value.trim(),i=s==='auto'?-1:+s;
if(ov!=='')return[parseFloat(ov)||0,(i>=0?names[i]+', ':'')+'your price'];
if(i>=0)return[prices[i]||0,names[i]+(prices[i]==null?' (price not listed)':'')];
return bal?[bal.price,'Balanced pick: '+bal.n]:[0,'no pick fits'];};
const full=$('c_type').value==='full';
$('c_full').style.display=full?'':'none';
const lm=pick('c_lmsel','c_lm',LM.map(m=>m[0]),LMP,BALP?{price:BALP.m.price,n:BALP.m.n}:null,'b_k_lm');
const pj=pick('c_pjsel','c_pj',PJ.map(p=>p[0]),PJP,BALP?{price:BALP.p.price,n:BALP.p.n}:null,'b_k_pj');
const rows=[['Launch monitor ('+lm[1]+')',lm[0]],['Projector ('+pj[1]+')',pj[0]],['PC',n('c_pc')],['Screen / enclosure',n('c_scr')],['Turf / putting green',n('c_turf')],['Hitting mat',n('c_mat')]];
if(full)rows.push(['Flooring and padding',n('c_floor')],['Wall protection',n('c_wall')]);
rows.push(['Software, first year',n('c_soft')],['Other',n('c_other')]);
const sub=rows.reduce((s,r)=>s+r[1],0),pct=n('c_pct'),extra=sub*pct/100;
$('costout').innerHTML='<table>'+rows.map(r=>'<tr><td>'+r[0]+'</td><td style="text-align:right">'+$$(r[1])+'</td></tr>').join('')+'<tr><td><b>Subtotal</b></td><td style="text-align:right"><b>'+$$(sub)+'</b></td></tr><tr><td>Small items and cables ('+pct+'%)</td><td style="text-align:right">'+$$(extra)+'</td></tr></table><p class="big">Total: '+$$(sub+extra)+'</p>';
}
run();
