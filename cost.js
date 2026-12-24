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
$('costout').dataset.gear=lm[0]+pj[0];
$('costout').dataset.room=rows.slice(2).reduce((s,r)=>s+r[1],0);
$('costout').innerHTML='<table>'+rows.map(r=>'<tr><td>'+r[0]+'</td><td style="text-align:right">'+$$(r[1])+'</td></tr>').join('')+'<tr><td><b>Subtotal</b></td><td style="text-align:right"><b>'+$$(sub)+'</b></td></tr><tr><td>Small items and cables ('+pct+'%)</td><td style="text-align:right">'+$$(extra)+'</td></tr></table><p class="big">Total: '+$$(sub+extra)+'</p>';
}
run();

// Keep the original fields and table intact for saved plans, DIY, and the bill.
function compactEstimate(){
  const card=$('costcard'),out=$('costout');
  if(!card||!out||card.querySelector('.estimateRow'))return;
  const header=card.querySelector('h2'),note=card.querySelector(':scope > p.note');
  const pair=id=>$(id).closest('.r2');
  const style=document.createElement('style');
  style.textContent=`
  #costcard .estimateTotal{margin-left:auto;color:var(--acc);font-size:1.22rem;letter-spacing:-.025em;font-weight:750;font-variant-numeric:tabular-nums;white-space:nowrap}
  #costcard .estimateRow{grid-column:1/-1;min-width:0;margin:0!important;padding:0!important;background:transparent!important;border:0!important;border-top:1px solid rgba(132,151,148,.32)!important;border-radius:0!important}
  #costcard .estimateRow>summary{display:flex;align-items:center;gap:12px;min-height:48px;padding:11px 3px;list-style:none;cursor:pointer;font-size:.92rem;line-height:1.35;font-weight:650;border:0;background:transparent}
  #costcard .estimateRow>summary::-webkit-details-marker{display:none}
  #costcard .estimateRow>summary:before{display:none}
  #costcard .estimateRow>summary:after{content:"";width:7px;height:7px;flex:none;border-right:2px solid var(--mute);border-bottom:2px solid var(--mute);transform:rotate(-45deg);margin:0 5px 0 0}
  #costcard .estimateRow[open]>summary:after{transform:rotate(45deg)}
  #costcard .estimateRow>summary:focus-visible{outline:2px solid var(--acc);outline-offset:-2px}
  #costcard .estimateRow>summary small{display:block;font-weight:400;font-size:.8rem;color:var(--mute);margin-top:2px;overflow-wrap:anywhere}
  #costcard .estimateValue{margin-left:auto;font-size:.94rem;white-space:nowrap;font-variant-numeric:tabular-nums}
  #costcard .estimateFields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 15px;padding:3px 3px 14px}
  #costcard .estimateFields>*,#costcard .estimateFields .r2>div{min-width:0}
  #costcard .estimateFields .note,#costcard #costout{grid-column:1/-1;margin:0!important}
  #costcard .estimateFields label{display:block;margin:3px 0 5px}
  #costcard .estimateFields input,#costcard .estimateFields select{width:100%;box-sizing:border-box;min-width:0}
  #costcard .bpick button{white-space:normal;overflow-wrap:anywhere}
  #costcard #costout .big{text-align:right;margin:8px 0 0}
  @media(max-width:600px){#costcard .gearFields{grid-template-columns:minmax(0,1fr)}#costcard .estimateRow>summary{gap:8px}#costcard .estimateFields .r2>div{display:flex;flex-direction:column;justify-content:end}#costcard .gearFields .r2>div{display:block}#costcard .estimateTotal{font-size:1.06rem}}
  @media print{#costcard .estimateRow:not(:last-child){display:none!important}#costcard .estimateRow:last-child>.estimateFields{display:block!important}}
  `;
  document.head.append(style);
  const total=document.createElement('span');
  total.className='estimateTotal';
  header.append(total);
  function section(title,fields,cls=''){
    const d=document.createElement('details'),s=document.createElement('summary');
    const label=document.createElement('span'),hint=document.createElement('small'),value=document.createElement('span');
    const body=document.createElement('div');
    d.className='estimateRow';body.className='estimateFields '+cls;
    label.textContent=title;label.append(hint);value.className='estimateValue';
    s.append(label,value);body.append(...fields);d.append(s,body);card.append(d);
    return {hint,value};
  }
  note.textContent='Automatic picks use the midpoint of each price range. Enter your own price to override it, or 0 for gear you already own.';
  const gear=section('Launch monitor & projector',[note,pair('c_lmsel')],'gearFields');
  const room=section('Room & extras',[pair('c_type'),pair('c_pc'),pair('c_turf'),$('c_full'),pair('c_soft')]);
  const bill=section('Itemized breakdown',[out]);
  function set(el,text){if(el.textContent!==text)el.textContent=text;}
  function update(){
    const rows=out.querySelectorAll('tr'),sum=out.querySelector('.big');
    if(!sum||rows.length<4)return;
    set(total,sum.textContent.replace(/^Total:\s*/,''));
    set(gear.value,$$(+out.dataset.gear));
    set(gear.hint,[0,1].map(i=>rows[i].cells[0].textContent.replace(/^[^(]+\((?:Balanced pick: )?/,'').replace(/\)$/,'')).join(' · '));
    set(room.value,$$(+out.dataset.room));
    const full=$('c_type').value==='full';
    const empty=['pc','scr','turf','mat','soft','other',...(full?['floor','wall']:[])].filter(id=>$('c_'+id).value==='').length;
    set(room.hint,(full?'Full room':'Enclosure only')+' · '+(empty?empty+' blank '+(empty===1?'cost counts':'costs count')+' as $0':'All costs entered'));
    const allowance=rows[rows.length-1];
    set(bill.hint,'Includes '+allowance.cells[1].textContent+' for small items and cables ('+($('c_pct').value||0)+'%)');
  }
  new MutationObserver(update).observe(out,{childList:true});
  update();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',compactEstimate);
else compactEstimate();
