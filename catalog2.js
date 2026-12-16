const CAT2={
wall:[["SIGPRO 3 in memory foam wall pad (listed price, tile size varies)",104.99,"Scratch Golf"]],
cable:[
["Tripp Lite HDMI cable 25 ft",19.99,"Staples"],
["Staples TECH HDMI cable 25 ft",21.99,"Staples"],
["Commercial Electric HDMI cable 15 ft (older listing)",24.98,"Home Depot"],
["Commercial Electric Deluxe HDMI cable 25 ft (older listing)",39.98,"Home Depot"]],
insert:[
["Holy Grail Hitting Strip V2, from",179.99,"Gungho Golf"],
["Holy Grail Hitting Strip PLUS, from",199,"Gungho Golf"],
["Holy Grail Hitting Strip, custom size, from",375.99,"Gungho Golf"]]};
const CMAP2={wal_0:'wall',msc_1:'cable',mat_2:'insert'};
Object.keys(CMAP2).forEach(k=>{
const q=$('b_'+k+'_q'),td=q.closest('tr').firstElementChild,list=CAT2[CMAP2[k]],cid=k.split('_')[0];
const s=document.createElement('select');s.style.cssText='margin-top:4px;font-size:.78rem';
s.innerHTML='<option value="">Pick a product to fill the price...</option>'+list.map((x,i)=>'<option value="'+i+'">'+x[0]+' - '+$$(x[1])+' ('+x[2]+')</option>').join('');
s.addEventListener('change',()=>{if(s.value==='')return;const x=list[+s.value];$('b_'+cid+'_m').value='item';$('b_'+k+'_p').value=x[1];if(!$('b_'+k+'_q').value)$('b_'+k+'_q').value=1;});
td.appendChild(s);});
bcalc();
