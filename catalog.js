// NOTE: the foam list is for FLOOR tiles only (24x24 EVA/interlocking). Pipe padding uses CAT2.pipe in catalog2.js, and wall padding uses CAT2.wall.
// GUIDE ONLY: prices and specs below are approximate, taken from retailer pages and buying guides on 2026-12-16 (newer mats added 2026-12-24). They may be out of date or inaccurate. Check the retailer or manufacturer before buying.
const CATALOG={
screen:[
["Carl's Place Standard 7.7x7.7 ft (1:1)",179.95,"Carl's Place"],
["Carl's Place Standard 8x8 ft (1:1)",227.95,"PlayBetter"],
["Carl's Place Standard 10x12 ft, clearance",195.95,"MySimSetup"],
["Carl's Place Standard 10x13 ft, clearance",209.95,"MySimSetup"],
["Carl's Place Preferred 8x8 ft (1:1)",358.95,"PlayBetter"],
["Carl's Place Premium 7.7x7.7 ft (1:1)",439.95,"BuildaGolfSim"],
["Carl's Place Premium 8x8 ft (1:1)",459.95,"BuildaGolfSim"],
["Carl's Place Premium 8.5x8.5 ft (1:1)",489.95,"BuildaGolfSim"],
["Carl's Place Premium 8x10.5 ft (4:3) with flaps",654.95,"BuildaGolfSim"],
["Carl's Place Premium 7.7x11.5 ft (16:10)",659.95,"BuildaGolfSim"],
["Carl's Place Premium 8.5x11.5 ft (4:3)",659.95,"BuildaGolfSim"],
["Rain or Shine custom screen, from",289,"Rain or Shine"],
["simDIY Premium, from (7.7x10 ft up to 9x16 ft)",399,"HomeGolfSimulatorReview"],
["Ace HiQ custom size, from",315,"Ace Indoor Golf"],
["Ace HiQ 9x6.75 ft (4:3)",567,"Ace Indoor Golf"],
["Ace HiQ 10x7.5 ft (4:3)",630,"Ace Indoor Golf"],
["Ace HiQ 10x10 ft (1:1)",630,"Ace Indoor Golf"],
["Ace HiQ 11x8.25 ft (4:3)",693,"Ace Indoor Golf"],
["Ace HiQ 12x9 ft (4:3)",756,"Ace Indoor Golf"],
["Ace HiQ 12x7.5 ft (16:10)",756,"Ace Indoor Golf"],
["Ace HiQ 13x9.75 ft (4:3)",819,"Ace Indoor Golf"],
["Ace HiQ 13x8.2 ft (16:10)",819,"Ace Indoor Golf"],
["Ace HiQ 14x8.75 ft (16:10)",882,"Ace Indoor Golf"],
["Ace HiQ 15x9.4 ft (16:10)",945,"Ace Indoor Golf"],
["Ace HiQ 16x10 ft (16:10)",1008,"Ace Indoor Golf"],
["SIGPRO Premium 7.6x7.6 ft (1:1), smallest size",460,"Shop Indoor Golf"],
["SIGPRO Premium 10x17.5 ft (16:9), largest size",1060,"Shop Indoor Golf"]],
emt:[["EMT conduit 1 in x 10 ft",24.98,"Lowe's"]],
ply:[["OSB sheathing 1/2 in, 4x8 ft sheet",13.59,"Lowe's"]],
foam:[
["Amazon EVA foam tiles 24x24, 1/2 in, per sq ft (12-pack $39.95)",0.83,"Amazon"],
["Amazon EVA foam tiles 24x24, 3/4 in, per sq ft (ProsourceFit 12-pack $94.99)",1.98,"Amazon"],
["Amazon EVA foam tiles 24x24, 1 in, per sq ft (12-pack $104.95)",2.19,"Amazon"],
["Home Depot EVA foam tiles 24x24, 0.47 in, per sq ft",1.22,"Home Depot"]],
hit:[
["Fiberbuilt Flight Deck hitting insert 21x13 in",99,"Fiberbuilt"],
["Fiberbuilt Grass Series Practice Station",249,"Fiberbuilt"],
["Rain or Shine SwingTurf 4x4 ft",399,"Rain or Shine"],
["Real Feel Country Club Elite 4x5 ft",480,"LocalGolfSims"],
["Spornia ProStrike 5x5 ft",389.99,"Spornia",1],
["Ace Pro Impact 4x6 ft",400,"Ace Indoor Golf",1],
["Ace Pro Impact 5x5 ft",400,"Ace Indoor Golf",1],
["Rain or Shine SwingTurf 5x5 ft",499,"Rain or Shine"],
["Carl's Place HotShot 4x5 ft, standard strip, from",499.95,"My Golf Direct"],
["Ace Pro Impact 4x9 ft",525,"Ace Indoor Golf",1],
["BeaverTail Pro simulator mat 4x5.3 ft",599.97,"TrueBirdie"],
["Real Feel Country Club Elite 5x5 ft",600,"LocalGolfSims"],
["Rain or Shine SwingTurf 4x7 ft",699,"Rain or Shine"],
["SIGPRO Softy LITE 4x5 ft full mat",739.99,"Shop Indoor Golf"],
["Ace Pro Impact 5x10 ft",750,"Ace Indoor Golf",1],
["Gungho Holy Grail 4x5 ft folding stance + hitting strip",749.99,"Gungho Golf"],
["Rain or Shine SwingTurf 4x9 ft",799,"Rain or Shine"],
["BeaverTail Double Wide 4x8 ft",799.97,"TrueBirdie"],
["SIGPRO Softy LITE 4x7 ft full mat",839.99,"Shop Indoor Golf",1],
["Bullseye Soft Strike mat 59x59 in",849,"Bullseye"],
["Real Feel Country Club Elite 5x8 ft",960,"LocalGolfSims"],
["SIGPRO Softy 4x7 ft",999.99,"Shop Indoor Golf",1],
["Gungho Holy Grail 4x9 ft folding stance + hitting strip",999.99,"Gungho Golf"],
["Carl's Place HotShot 6x10 ft, from",1059.95,"My Golf Direct"],
["SIGPRO Softy LITE 4x10 ft full mat",1049.99,"Shop Indoor Golf",1],
["TrueStrike Single 52x77 in, gel hitting section",1098,"TrueStrike dealers"],
["SIGPRO Super Softy 4x6 ft",1159.99,"Shop Indoor Golf",1],
["Fiberbuilt Grass Series 5x4 ft",1199,"Fiberbuilt"],
["SIGPRO Softy with Teeline strip 4x10 ft",1199.99,"Shop Indoor Golf"],
["Real Feel Country Club Elite 5x10 ft",1200,"LocalGolfSims"],
["Fiberbuilt Studio 7x4 ft single hitting",1249,"Fiberbuilt"],
["SIGPRO Super Softy 4x9 ft",1369.99,"Shop Indoor Golf",1],
["Fiberbuilt Player Preferred 8x4 ft single hitting",1499,"Top Shelf Golf"],
["Fiberbuilt Player Preferred 10x4 ft center hitting",1699,"Fiberbuilt"],
["Fiberbuilt Studio 10x4 ft double hitting",1949,"Fiberbuilt"],
["Fiberbuilt Studio 10x6 ft double hitting",2750,"Fiberbuilt"]],
stance:[
["Fiberbuilt Performance Turf tee box 4x4 ft, from",499,"Gungho Golf"],
["BeaverTail stance mat add-on 4x2.65 ft",229.97,"TrueBirdie",1],
["Real Feel Country Club Elite stance mat 3x4 ft, from",258.3,"Par2Pro",1],
["Rain or Shine SwingTurf stance mat 4x4 ft",399,"Par2Pro",1],
["Real Feel Duffer stance mat 5x5 ft",405,"Par2Pro",1]],
turf:[
["SYNLawn SYNPutt putting turf, per sq ft (Lowe's, 15 ft wide, 0.63 in pile)",1.99,"Lowe's (2025 forum price)"],
["GrassTex Money Putt, per sq ft",4.39,"Greatmats (older page)"],
["GrassTex Money Putt, per sq ft",4.46,"Turf Supply Company"],
["GrassTex Money Putt, per sq ft",4.55,"Garage Golf"],
["GrassTex Money Putt, per sq ft",4.66,"Gungho Golf"],
["Other putting turf, low estimate per sq ft",10,"GOLF.com rule of thumb"],
["Other putting turf, high estimate per sq ft",20,"GOLF.com rule of thumb"]],
mount:[
["VIVO adjustable ceiling mount, 30 lb (VP01W)",19.99,"Amazon"],
["WINRIOO universal ceiling mount",22.99,"Amazon"],
["VIVO extending ceiling mount, 44 lb (VP06W)",29.99,"Amazon"],
["ProMounts universal overhead mount, 44 lb",39.99,"Home Depot"],
["SCREEN PRO ceiling mount, 33 lb",69.99,"Amazon"]]};
const CMAP={enc_0:'emt',enc_2:'screen',flr_0:'ply',flr_1:'foam',mat_0:'hit',mat_1:'stance',trf_0:'turf',msc_0:'mount'};
const attach=(k,list)=>{
const q=$('b_'+k+'_q');if(!q)return;
const td=q.closest('tr').firstElementChild;if(td.querySelector('select'))return;
const cid=k.split('_')[0];
const s=document.createElement('select');s.style.cssText='margin-top:4px;font-size:.78rem';
s.innerHTML='<option value="">Pick a product to fill the price...</option>'+list.map((x,i)=>'<option value="'+i+'">'+x[0]+' - '+(x[1]<20?'$'+x[1].toFixed(2):$$(x[1]))+' ('+x[2]+')</option>').join('');
s.addEventListener('change',()=>{if(s.value==='')return;const x=list[+s.value];const m=$('b_'+cid+'_m');if(m)m.value='item';$('b_'+k+'_p').value=x[1];if(!$('b_'+k+'_q').value)$('b_'+k+'_q').value=1;});
td.appendChild(s);};
Object.keys(CMAP).forEach(k=>attach(k,CATALOG[CMAP[k]]));
pb.querySelector('.card .note').insertAdjacentHTML('afterend','<p class="note"><b>Guide only.</b> Product prices were collected from retailer and buying-guide pages in December 2026. They may be out of date or inaccurate, so check the retailer before buying.</p>');
bcalc();
