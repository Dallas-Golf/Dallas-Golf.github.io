(function(){
var g=function(i){return document.getElementById(i);};
var KEY='simplanner_v1';
var IDS=['W','D','H','off','gh','B','sw','sr','lt','bud','pr','mt','sp','gp','c_type','c_pct','c_lmsel','c_pjsel','c_lm','c_pj','c_pc','c_scr','c_turf','c_mat','c_floor','c_wall','c_soft','c_other'];

var sw=g('sw'),bud=g('bud');
if(sw)sw.placeholder='Auto: biggest that fits';
if(bud)bud.placeholder='No limit';

var HELP={
'Screen off wall (in)':'Gap between the screen and the wall behind it, for netting and impact room.',
'Ball to screen (ft)':'Distance from where the ball sits to the screen.',
'Room light':'Brighter rooms need a brighter projector.',
'Golfer height (in)':'Used for swing clearance and the ceiling check.',
'Mount type':'Floor units sit beside the ball. Overhead units hang from the ceiling.',
'Spin data':'Measured spin comes from radar or cameras. Estimated spin is calculated.'
};
document.querySelectorAll('label').forEach(function(l){
var t=l.textContent.trim();
if(HELP[t]){var s=document.createElement('span');s.textContent=' (?)';s.title=HELP[t];s.style.cursor='help';s.style.opacity='.7';l.appendChild(s);}
});

try{
var saved=JSON.parse(localStorage.getItem(KEY)||'{}');
IDS.forEach(function(id){var e=g(id);if(e&&saved[id]!==undefined)e.value=saved[id];});
}catch(x){}

function save(){
var o={};
IDS.forEach(function(id){var e=g(id);if(e)o[id]=e.value;});
try{localStorage.setItem(KEY,JSON.stringify(o));}catch(x){}
}

var box=document.createElement('div');
box.className='note';
box.style.cssText='grid-column:1/-1;padding:6px 2px';
var room=g('room');
if(room&&room.parentNode)room.parentNode.insertBefore(box,room.parentNode.firstChild);

function opt(id){var e=g(id);return e&&e.options&&e.selectedIndex>=0?e.options[e.selectedIndex].text:'';}
function upd(){
if(!box)return;
box.textContent='Based on: '+g('W').value+' x '+g('D').value+' ft room, '+g('H').value+' ft ceiling. Screen: '+(g('sw').value?g('sw').value+' ft wide':'auto-sized to fit')+' ('+g('sr').value+'). Budget: '+(g('bud').value?'$'+Number(g('bud').value).toLocaleString():'no limit')+'. Light: '+opt('lt')+'.';
}

document.addEventListener('input',function(){save();upd();});
document.addEventListener('change',function(){save();upd();});

var card=document.querySelector('.grid>.card');
if(card){
var b=document.createElement('button');
b.textContent='Reset all inputs';
b.style.cssText='margin-top:10px;padding:6px 12px;cursor:pointer';
b.onclick=function(){
try{localStorage.removeItem(KEY);}catch(x){}
location.reload();
};
card.appendChild(b);
}

upd();
var first=g('W');
if(first)first.dispatchEvent(new Event('input',{bubbles:true}));
})();
