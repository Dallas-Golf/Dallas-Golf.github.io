const KITS=[
["Foresight Play 10' Enclosure Kit (no launch monitor)",4999,"Foresight",['frame','screen','hitmat','pj']],
["Foresight Play 10' GC2 package",4499,"Foresight",['frame','screen','nets','hitmat','pj','lm']],
["Foresight Play 10' GC3 package (Foresight page, Jun 2026)",6499,"Foresight",['frame','screen','nets','hitmat','pj','lm']],
["Foresight Play 10' GC3 package (Foresight page, Jul 2026)",6999,"Foresight",['frame','screen','nets','hitmat','pj','lm']],
["Foresight Play 10' GCQuad package",12999,"Foresight",['frame','screen','nets','hitmat','pj','lm']],
["Foresight Play 10' QuadMAX package",15999,"Foresight",['frame','screen','nets','hitmat','pj','lm']],
["Foresight Custom GC3, 11 ft enclosure",11999,"Ace Indoor Golf",['frame','screen','hitmat','turf','pj','lm']],
["Foresight Custom GC3, 11 ft with frame extension",14999,"Ace Indoor Golf",['frame','screen','hitmat','turf','pj','lm']],
["Rain or Shine SwingBay enclosure only, from",2999,"HomeGolfSimulatorReview",['frame','screen','nets']],
["Shop Indoor Golf GC3 SIG10 (contents not confirmed)",7099.99,"Shop Indoor Golf",['lm']],
["Rain or Shine GC3 SwingBay (contents not confirmed)",7498,"Rain or Shine",['lm']]];
const KALL=['frame','screen','nets','hitmat','turf','lm','pj'];
const kb=$('b_kit');
kb.insertAdjacentHTML('afterbegin','<label>Pick a kit to fill the price and what it includes</label><select id="b_kitsel"><option value="">Choose a kit...</option>'+KITS.map((k,i)=>'<option value="'+i+'">'+k[0]+' - '+$$(k[1])+' ('+k[2]+')</option>').join('')+'</select>');
kb.insertAdjacentHTML('beforeend','<label style="display:flex;gap:8px;align-items:center;margin:4px 0;color:inherit"><input type="checkbox" id="b_k_lm" style="width:auto"> Launch monitor</label><label style="display:flex;gap:8px;align-items:center;margin:4px 0;color:inherit"><input type="checkbox" id="b_k_pj" style="width:auto"> Projector</label><p class="note">Most kits do not include a PC. Add yours in the cost card.</p>');
$('b_kitsel').addEventListener('change',()=>{const s=$('b_kitsel').value;if(s==='')return;const k=KITS[+s];
$('b_kitp').value=k[1];KALL.forEach(x=>{$('b_k_'+x).checked=k[3].indexOf(x)>=0;});});
pb.addEventListener('change',cost);pb.addEventListener('input',cost);
bcalc();cost();
