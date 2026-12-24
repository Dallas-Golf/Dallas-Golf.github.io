const CAT2={
pipe:[
["Frost King foam pipe insulation, 1 in x 6 ft stick (Ace listing, 2024)",3.99,"Ace Hardware"],
["Everbilt foam pipe insulation, 1 in x 6 ft stick (listing 2024)",4.26,"Home Depot"],
["Everbilt self-seal foam pipe insulation, 1 in x 6 ft stick (listing 2024)",4.98,"Home Depot"],
["Frost King thick-wall foam pipe insulation, 1 in x 6 ft stick (Sep 2026)",8.68,"Lowe's"]],
wall:[["SIGPRO 3 in memory foam wall pad (listed price, tile size varies)",104.99,"Scratch Golf"]],
cable:[
["Tripp Lite HDMI cable 25 ft",19.99,"Staples"],
["Staples TECH HDMI cable 25 ft",21.99,"Staples"],
["Commercial Electric HDMI cable 15 ft (older listing)",24.98,"Home Depot"],
["Commercial Electric Deluxe HDMI cable 25 ft (older listing)",39.98,"Home Depot"]],
insert:[
["Holy Grail Hitting Strip V2, from",179.99,"Gungho Golf"],
["Holy Grail Hitting Strip PLUS, from",199,"Gungho Golf"],
["Holy Grail Hitting Strip, custom size, from",375.99,"Gungho Golf"],
["SIGPRO Softy LITE hitting strip 12x28 in",219.99,"Shop Indoor Golf",1]]};
const CMAP2={enc_4:'pipe',wal_0:'wall',msc_1:'cable',mat_2:'insert'};
Object.keys(CMAP2).forEach(k=>{
const q=$('b_'+k+'_q'),td=q.closest('tr').firstElementChild,list=CAT2[CMAP2[k]],cid=k.split('_')[0];
const s=document.createElement('select');s.style.cssText='margin-top:4px;font-size:.78rem';
s.innerHTML='<option value="">Pick a product to fill the price...</option>'+list.map((x,i)=>'<option value="'+i+'">'+x[0]+' - '+(x[1]<20?'$'+x[1].toFixed(2):$$(x[1]))+' ('+x[2]+')</option>').join('');
s.addEventListener('change',()=>{if(s.value==='')return;const x=list[+s.value];$('b_'+cid+'_m').value='item';$('b_'+k+'_p').value=x[1];if(!$('b_'+k+'_q').value)$('b_'+k+'_q').value=1;});
td.appendChild(s);});

(function(){
const n=id=>{const e=$(id);const x=e?parseFloat(e.value):NaN;return isNaN(x)?0:x;};
const en=$('b_enc_note');
if(en)en.insertAdjacentHTML('afterend','<p class="note" id="b_pipe_note">Foam pipe padding means slit tubular pipe insulation (about 1 in x 6 ft sticks) that slips over the EMT. Builders put it on the uprights next to the golfer to cut ricochet. Check the fit on 1 in EMT, and do not use EVA floor tiles for this.</p>');
const tc=$('b_trf_s'),fn=document.createElement('p');
fn.className='note';fn.id='b_dupnote';fn.style.display='none';
fn.textContent='Foam tiles are listed under both Flooring and Turf padding. If the same tiles sit under the turf, count them once.';
if(tc)tc.insertAdjacentElement('beforebegin',fn);
function guard(){const dup=n('b_flr_1_q')>0&&n('b_trf_1_q')>0;fn.style.display=dup?'':'none';}
pb.addEventListener('input',guard);pb.addEventListener('change',guard);guard();
})();
bcalc();
