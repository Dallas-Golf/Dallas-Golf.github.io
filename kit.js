const KALL=['frame','screen','nets','hitmat','turf','lm','pj'];
const KITS=[
["Foresight Play 10' Enclosure Kit (no launch monitor)",4999,"Foresight",['frame','screen','hitmat','pj'],"Foresight Play 10'"],
["Foresight Play 10' GC2 package",4499,"Foresight",['frame','screen','nets','hitmat','pj','lm'],"Foresight Play 10'"],
["Foresight Play 10' GC3 package (Foresight page, Jun 2026)",6499,"Foresight",['frame','screen','nets','hitmat','pj','lm'],"Foresight Play 10'"],
["Foresight Play 10' GC3 package (Foresight page, Jul 2026)",6999,"Foresight",['frame','screen','nets','hitmat','pj','lm'],"Foresight Play 10'"],
["Foresight Play 10' GCQuad package",12999,"Foresight",['frame','screen','nets','hitmat','pj','lm'],"Foresight Play 10'"],
["Foresight Play 10' QuadMAX package",15999,"Foresight",['frame','screen','nets','hitmat','pj','lm'],"Foresight Play 10'"]];
[['GC2, 11-13 ft wide frame',9999,12999],['GC3, 11-13 ft wide frame',11999,14999],['GCQuad, 11-13 ft wide frame',15999,18999],['QuadMAX, 11-13 ft wide frame',19999,22999],['Falcon, 12-13 ft wide frame',21999,23499]].forEach(f=>{
KITS.push(["Foresight Custom "+f[0],f[1],"Foresight",['frame','screen','hitmat','turf','pj','lm'],"Foresight Custom"]);
KITS.push(["Foresight Custom "+f[0]+" with frame extension",f[2],"Foresight",['frame','screen','hitmat','turf','pj','lm'],"Foresight Custom"]);});
[["SIG8 enclosure, 8'4\" wide (1:1)",1349.99],["SIG10 enclosure, 10'10\" wide (4:3)",1499.99],["SIG12 enclosure, 12'2\" wide (4:3)",1874.99]].forEach(s=>KITS.push([s[0],s[1],"Top Shelf Golf",['frame','screen'],"SIG enclosures (contents not fully confirmed)"]));
KITS.push(["Square Golf SIG DIY studio package, sale price from (ten sizes)",1499.98,"Shop.com",['frame','screen'],"SIG enclosures (contents not fully confirmed)"]);
[["8 ft wide (8W x 8H x 5D)",3543.95],["10 ft wide (10W x 7.7H x 5D)",3693.95],["10.5 ft wide (10.5W x 8H x 5D)",3718.95],["11.5 ft wide (11.5W x 8.5H x 5D)",3768.95],["12 ft wide (12W x 9H x 5D)",3803.95],["13 ft wide (13W x 7.7H x 5D)",3783.95]].forEach(s=>KITS.push(["SkyTrak ST MAX DIY enclosure package, "+s[0],s[1],"Top Shelf Golf",['screen','pj','lm'],"SkyTrak ST MAX packages (frame, mat, mount are add-ons)"]));
KITS.push(["Rain or Shine SwingBay enclosure only, from",2999,"HomeGolfSimulatorReview",['frame','screen','nets'],"Other"]);
KITS.push(["Shop Indoor Golf GC3 SIG10 (contents not confirmed)",7099.99,"Shop Indoor Golf",['lm'],"Other"]);
KITS.push(["Rain or Shine GC3 SwingBay (contents not confirmed)",7498,"Rain or Shine",['lm'],"Other"]);
let ko='<option value="">Choose a kit...</option>',kg='';
KITS.forEach((k,i)=>{if(k[4]!==kg){if(kg)ko+='</optgroup>';ko+='<optgroup label="'+k[4]+'">';kg=k[4];}ko+='<option value="'+i+'">'+k[0]+' - '+$$(k[1])+' ('+k[2]+')</option>';});
ko+='</optgroup>';
const kb=$('b_kit');
kb.insertAdjacentHTML('afterbegin','<label>Pick a kit to fill the price and what it includes</label><select id="b_kitsel">'+ko+'</select>');
kb.insertAdjacentHTML('beforeend','<label style="display:flex;gap:8px;align-items:center;margin:4px 0;color:inherit"><input type="checkbox" id="b_k_lm" style="width:auto"> Launch monitor</label><label style="display:flex;gap:8px;align-items:center;margin:4px 0;color:inherit"><input type="checkbox" id="b_k_pj" style="width:auto"> Projector</label><p class="note">Most kits do not include a PC. Add yours in the cost card.</p>');
$('b_kitsel').addEventListener('change',()=>{const s=$('b_kitsel').value;if(s==='')return;const k=KITS[+s];
$('b_kitp').value=k[1];KALL.forEach(x=>{$('b_k_'+x).checked=k[3].indexOf(x)>=0;});});
pb.addEventListener('change',cost);pb.addEventListener('input',cost);
bcalc();cost();
