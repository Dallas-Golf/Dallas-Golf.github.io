(function(){
if(!window.PMGS_SHARE)return;
var PRESETS=[
['Single-car garage bay',{W:'12',D:'20',H:'9',off:'12',B:'10',sw:'9',lt:'2',v_space:'garage',v_gsz:'1'}],
['Two-car garage',{W:'20',D:'20',H:'9',off:'12',B:'10',sw:'12',lt:'2',v_space:'garage',v_gsz:'2'}],
['Spare bedroom',{W:'12',D:'14',H:'8',off:'4',B:'8',sw:'8',lt:'1',mt:'floor'}],
['Basement room',{W:'15',D:'25',H:'8.5',off:'12',B:'10',sw:'11',lt:'0'}],
['Dedicated sim room',{W:'14',D:'18',H:'10',off:'12',B:'10',sw:'12',lt:'0'}]];
var first=document.querySelector('.grid .card h2');
if(!first)return;
var box=document.createElement('div');box.id='presetbox';
box.innerHTML='<label>Start from a preset</label><select id="preset_sel"><option value="">Choose a starting point...</option>'+PRESETS.map(function(p,i){return '<option value="'+i+'">'+p[0]+' ('+p[1].W+' x '+p[1].D+' x '+p[1].H+' ft)</option>';}).join('')+'</select><p class="note">Fills in a typical room. Change anything afterward. Choosing a preset replaces your current plan.</p>';
first.insertAdjacentElement('afterend',box);
var sel=document.getElementById('preset_sel');
sel.addEventListener('change',function(){
if(sel.value==='')return;
var p=PRESETS[+sel.value];
var changed=Object.keys(window.PMGS_SHARE.snap()).length>0;
if(changed&&!window.confirm('Replace your current plan with the "'+p[0]+'" preset?')){sel.value='';return;}
var o={};Object.keys(p[1]).forEach(function(k){o[k]=p[1][k];});
window.PMGS_SHARE.apply(o);
if(o.v_space==='garage')window.PMGS_SHARE.apply(o);
sel.value='';
window.scrollTo(0,0);});
})();
