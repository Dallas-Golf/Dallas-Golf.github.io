(function(){
// GUIDE ONLY: write-ups summarize published reviews and retailer pages from 2025 to 2026. Specs and prices change, so check the maker before buying.
var HW={};
HW.lm={title:'Launch monitors',intro:'The launch monitor reads the ball and club, so it drives how accurate your sim feels and how much room you need.',
guide:[
'Radar units that sit behind the ball (Garmin R10, Rapsodo MLM2PRO, FlightScope Mevo Gen2) cost the least, but need about 14 to 21 ft of room depth and usually estimate or need special balls for indoor spin.',
'Camera units that sit beside the ball (SkyTrak ST MAX, Uneekor EYE MINI LITE, Foresight GC3) measure spin directly and fit in rooms about 13 ft deep.',
'Overhead units (ProTee VX, Uneekor EYE XR and XO2, Foresight Falcon, TrackMan iO) are permanent ceiling installs that need roughly 9 to 10 ft of ceiling and cost $5,500 and up.',
'Lefty and righty golfers: a unit beside the ball has to be moved to the other side, while overhead and behind-the-ball units do not.'],
items:[
{id:'garmin-r10',lm:'Garmin Approach R10',tier:'main',tag:'Budget pick',
short:'Cheapest way to start, with simulator play and range use.',
overview:'A compact Doppler radar that sits behind the ball. It directly measures ball speed, club speed, launch angle and launch direction, and calculates the rest, including spin.',
best:'Beginners and budget builders who want a simulator for home plus a unit for the range, and who have at least 15 ft of depth.',
skip:'Rooms under about 15 ft deep, anyone who needs dependable spin indoors without special balls, or club fitting where every number has to be exact.',
pros:['Lowest price of the units here, at about $500 to $600.','Works indoors and outdoors, and plays most courses through the Garmin Golf app and third-party sim software.','Garmin quotes carry within about 5 yards and ball speed within 1 mph, and independent testing broadly agrees when setup is right.'],
cons:['Indoors, spin is calculated from club data instead of measured, and spin axis suffers most when the ball only flies a few feet into a net.','Titleist RCT balls (with a radar marker) are the usual fix and give the biggest indoor accuracy gain.','Outdoor tests show it a bit less accurate than premium units: 5.1 yards off on a 6-iron carry compared with 2.3 yards for a high-end camera unit.'],
vs:['Versus the MLM2PRO: the MLM2PRO measures more directly (spin with RPT balls, club path, angle of attack), but it costs more to run.','Versus the Mevo Gen2: the Mevo costs about twice as much but has no subscription and tracks more data. Choose the R10 if budget matters most.','Versus a camera unit like the SkyTrak ST MAX: camera units measure spin directly and need less depth, for roughly $1,200 more.'],
src:[['Golfbays review','https://golfbays.com/blogs/news/garmin-r10-launch-monitor-review'],['My Golf Obsession review','https://mygolfobsession.com/blog/garmin-r10-review'],['Golf to Go Events accuracy comparison','https://www.golftogoevents.com/blog/how-accurate-is-a-golf-simulator']]},
{id:'rapsodo-mlm2pro',lm:'Rapsodo MLM2PRO',tier:'main',tag:'Best budget accuracy',
short:'Radar plus cameras, with measured spin indoors on RPT balls.',
overview:'A radar-and-camera unit that sits behind the ball. A dedicated high-speed camera reads spin when you use Rapsodo RPT balls, and it records swing and impact video.',
best:'Budget sim builders who want measured spin and club path, with a recorded video of each swing, and who can give it 14 to 15.5 ft of depth.',
skip:'People who want no subscription (most features sit behind Premium), want indoor putting, or want spin outdoors.',
pros:['In one indoor test against a TrackMan, carry on gap wedge and 7 iron averaged less than 2 yards off and driver about 5 yards off.','With RPT balls, one head-to-head test had ball speed within 1 mph and carry within 3 yards of a Foresight GCQuad.','Built-in video replay works well, and setup is quick.'],
cons:['Spin is only measured indoors with RPT balls, and those balls are not very durable.','Premium costs $199.99 a year or $599.99 for lifetime, and it is close to a necessity.','Battery lasts only about 4 to 6 hours, and it does not putt.'],
vs:['Versus the R10: more directly measured data and video, but a higher subscription.','Versus the Mevo Gen2: the MLM2PRO needs less depth and costs less up front, but the Mevo has no subscription.','Versus the SkyTrak ST MAX: the ST MAX measures spin with any ball and needs 13 ft, but costs about $1,100 to $1,300 more.'],
src:[['Breaking Eighty review','https://breakingeighty.com/rapsodo-mlm-2-pro-review'],['Golf Simulator Videos review','https://golfsimulatorvideos.com/rapsodo-mlm2pro-review/'],['PlayBetter review','https://www.playbetter.com/blogs/golf-simulator-reviews/rapsodo-mlm2pro-review-should-you-buy-this-golf-launch-monitor'],['Plugged In Golf review','https://pluggedingolf.com/rapsodo-mlm2pro-launch-monitor-review/']]},
{id:'flightscope-mevo-gen2',lm:'FlightScope Mevo Gen2',tier:'main',tag:'No subscription',
short:'Radar-and-camera fusion with no yearly fee, if you have the depth.',
overview:'A compact radar that sits behind the ball and combines 3D Doppler radar with camera image processing. It measures 18 ball and club parameters.',
best:'Golfers who hate subscriptions, split time between a sim and the range, and have about 16 ft or more of room depth.',
skip:'Tight rooms, since depth needs run from 16 to 21 ft depending on the source, or anyone who needs reliable indoor putting.',
pros:['No subscription, and it includes an 8-course E6 Connect bundle.','Indoors against a TrackMan, about 7 of 10 shots landed within 1 to 2 yards, with spin less than 200 rpm off.','Works with many third-party sim programs.'],
cons:['Indoor putting needs careful setup and very short chips can be missed.','Lighting matters for face impact location, and spin axis indoors may not be accurate enough for better players.','Stickers or marked balls are suggested indoors, and it needs more room than camera units.'],
vs:['Versus the MLM2PRO: the Mevo costs roughly $550 to $750 more up front but has no subscription, so it pays back over a few years of use.','Versus the SkyTrak ST MAX: the Mevo needs more depth and uses radar, while the ST MAX measures spin with cameras at 13 ft.','Versus the Foresight GC3: the GC3 is more accurate and needs less depth, but costs about $2,700 more at the $3,999 sale price.'],
src:[['Breaking Eighty review','https://breakingeighty.com/flightscope-mevo-gen-2'],['PlayBetter review','https://www.playbetter.com/blogs/golf-simulator-reviews/flightscope-mevo-gen2-review'],['Friendly Golfer review','https://friendlygolfer.com/flightscope-mevo-gen-2-review/'],['Plugged In Golf review','https://pluggedingolf.com/flightscope-mevo-gen2-launch-monitor-review/']]},
{id:'skytrak-st-max',lm:'SkyTrak ST MAX',tier:'main',tag:'Best fit for tight rooms',
short:'Camera plus radar beside the ball, with measured spin at 13 ft.',
overview:'A launch monitor that sits on the floor beside the ball and combines cameras with radar. It measures spin directly, so any ball works.',
best:'Simulator builders in rooms around 13 ft deep who want measured spin and a quick setup under $2,000.',
skip:'Anyone who wants GSPro support, which the ST MAX does not offer.',
pros:['Quick setup and a wide range of practice modes, such as range, wedge matrix, bag mapping and skills assessment.','Color-coded feedback and numbers that match on-course results, according to one reviewer.','Needs only 13 ft of depth.'],
cons:['It needs an external device such as a laptop.','Bright or inconsistent lighting can throw off some readings.','Subscription plans range from $99.99 to $599.99 a year, and features beyond basic need a subscription. It does not putt.'],
vs:['Versus the MLM2PRO or Mevo: it costs $500 to $1,100 more but needs less depth and measures spin on any ball.','Versus the Uneekor EYE MINI LITE: similar price and floor placement, but the EYE MINI LITE is a dedicated indoor, PC-only unit.','Versus the Foresight GC3: about $2,300 less at sale prices, but the GC3 is on the GSPro list and is reported to be a little more accurate.'],
src:[['GolfLink review','https://www.golflink.com/equipment/skytrak-st-max-review-3579027'],['SimBay Verdict GC3 comparison','https://simbayverdict.com/reviews/foresight-gc3-review/']]},
{id:'uneekor-eye-mini-lite',lm:'Uneekor EYE MINI LITE',tier:'main',tag:'Best for a dedicated sim room',
short:'Dual high-speed cameras, indoor only, built for a PC-based sim.',
overview:'A camera-based, indoor-only unit that sits on the floor beside the ball. It uses the same dual-camera tracking as the larger EYE MINI and captures 19 ball and club metrics.',
best:'A permanent home simulator on a Windows gaming PC where you want accurate ball and club data.',
skip:'Anyone who wants to use it outdoors, with an iPad or phone, or on a Mac, or who wants a battery or built-in screen.',
pros:['Reviewers report accurate, fast, and reliable readings, and spin works with regular balls.','Impact pictures and video, with a very quick graphics response.','Built like a tank, per one reviewer.'],
cons:['Needs a Windows PC and a wired power and network connection at all times, with no battery, screen, wireless, or phone use.','Setup can be harder than other units, and some owners report connection hiccups.','Occasional impossible smash factors, swing path numbers that do not match the shot, and rare missed wedge reads.'],
vs:['Versus the SkyTrak ST MAX: both sit beside the ball and cost about the same; the EYE MINI LITE is indoor-only and PC-based, with dual high-speed cameras.','Versus the Foresight GC3: about $2,300 less, but no outdoor use and no portability.','Versus the full EYE MINI: the LITE drops the screen, battery and outdoor use to cut the price.'],
src:[['Breaking Eighty review','https://breakingeighty.com/uneekor-eye-mini-lite'],['PlayBetter review','https://www.playbetter.com/blogs/golf-simulator-reviews/uneekor-eye-mini-lite-review'],['Golf Monthly review','https://www.golfmonthly.com/reviews/golf-tech-and-training-aids/uneekor-eye-mini-lite-launch-monitor-review'],['Swingyard review','https://swingyard.com/uneekor-eye-mini-lite-launch-monitor-review/']]},
{id:'square-golf-omni',lm:'Square Golf Omni',tier:'main',tag:'No-subscription camera unit',
short:'Four-camera unit beside the ball, indoors or outdoors, with no subscription.',
overview:'A camera-based launch monitor that sits on the floor beside the ball. It uses four high-speed infrared cameras, has a built-in display, and tracks the ball and club without marked balls.',
best:'Builders who want camera-based accuracy and club data around $1,600, with no subscription, mostly for an indoor sim and some range use.',
skip:'Households with both left and right-handed golfers who do not want to switch the unit, and anyone who wants polished first-party software.',
pros:['Reviewers report accuracy that rivals units costing two or three times as much, and one tester found it almost identical to a Foresight GC3 on many shots.','No subscription, and a free link to GSPro (GSPro itself is about $250 a year).','Works without marked balls, and works outdoors on grass, with a built-in screen.','Face impact location and full club data, with shaft and face stickers applied.'],
cons:['The Square software is the weak spot, and the usual workaround is GSPro.','Left and right-handed switching is an issue for a unit that sits beside the ball.','One reviewer would recommend it mainly to indoor-only users, and found it a bit bulky for the range.','Some owners report shorter driver reads and weaker wedge spin, and it is a newer product with less long-term testing than the older units.'],
vs:['Versus the Square Golf Home Edition: about $900 more adds full club data, impact location, outdoor use and a built-in screen. If you only need indoor ball data, the Home Edition is the better buy.','Versus the SkyTrak ST MAX or EYE MINI LITE: about the same price, but no subscription, and it works outdoors. The EYE MINI LITE is indoor-only, and the ST MAX needs a subscription for more than basic features.','Versus the Foresight GC3: about $2,400 less at the GC3 sale price, with similar results in the few head-to-head tests so far.'],
src:[['Breaking Eighty review','https://breakingeighty.com/square-omni-launch-monitor'],['PlayBetter review','https://www.playbetter.com/blogs/golf-simulator-reviews/square-omni-indoor-outdoor-launch-monitor-review'],['Golf Monthly review','https://www.golfmonthly.com/reviews/golf-tech-and-training-aids/square-golf-omni-launch-monitor-review'],['The Golf Wire','https://thegolfwire.com/square-golf-launch-monitor/'],['SimLab Omni vs Home','https://simlab.golf/compare/square-golf-omni-vs-square-golf-home/']]},
{id:'foresight-gc3',lm:'Foresight GC3',tier:'main',tag:'Premium pick',
short:'Near-GCQuad accuracy in a portable unit that fits a 13 ft room.',
overview:'A camera-based, portable launch monitor that sits beside the ball. It reads shots on artificial or natural grass and works indoors, outdoors with a net, and on the range.',
best:'Serious players, instructors, and builders who want the best accuracy for rooms that are only about 13 ft deep.',
skip:'Budget builds, households with both left and right-handed golfers who do not want to move the unit, and anyone without a Windows gaming PC for the simulator software.',
pros:['Ball data within 0 to 3% of a GCQuad in one test.','Plays on grass or turf without trouble.','FSX Play is regarded as the best first-party simulator software among these units, and the GC3 is on the GSPro list.'],
cons:['Full club data needs a subscription ($494 a year, per the planner data).','Needs a Windows gaming PC for simulator software, and has no putting analysis.','Lefty and righty golfers need the unit moved from one side to the other.'],
vs:['Versus the SkyTrak ST MAX or EYE MINI LITE: about $2,300 more at sale prices for higher accuracy and portability.','Versus overhead units (EYE XR, ProTee VX): the GC3 costs $1,500 to $2,500 less, and works outdoors, but needs a side clearance and a lefty/righty move.','Versus the Mevo Gen2: more accurate and 3 ft less depth, but about $2,500 more.'],
src:[['PlayBetter review','https://www.playbetter.com/blogs/golf-simulator-reviews/foresight-sports-gc3-review'],['Golf Simulator Advisor review','https://golfsimulatoradvisor.com/foresight-sports-gc3-launch-monitor-review/'],['Breaking Eighty review','https://breakingeighty.com/foresight-gc3-review'],['SimBay Verdict review','https://simbayverdict.com/reviews/foresight-gc3-review/']]}
]};
HW.pj={title:'Projectors',intro:'Projector write-ups are next. The cards below show each model\'s specs from the planner.',guide:['Short-throw projectors (throw ratio about 0.5 to 0.9) fit in a typical garage or spare room.','Higher lumens help in rooms with light, and 4K shows sharper detail on a large screen.'],items:[]};
HW.tf={title:'Turf and mats',intro:'Turf and hitting mat write-ups are coming after projectors.',guide:[],items:[]};
var g=function(i){return document.getElementById(i);};
var money=function(n){return '$'+Math.round(n).toLocaleString();};
function tierOf(name,def){return(typeof TIER!=='undefined'&&TIER[name])?TIER[name][0]:def;}
function tagOf(name,def){return(typeof TIER!=='undefined'&&TIER[name]&&TIER[name][1])?TIER[name][1]:def;}
function lmData(name){if(typeof LM==='undefined')return null;for(var i=0;i<LM.length;i++){if(LM[i][0]===name)return LM[i];}return null;}
function range(a,b,u){if(a==null)return 'Not listed';if(a===b)return money(a)+(u||'');return money(a)+' to '+money(b)+(u||'');}
function lmItems(){
var out=HW.lm.items.map(function(x){x.tier=tierOf(x.lm,x.tier);x.tag=tagOf(x.lm,x.tag);return x;}),have={};
out.forEach(function(x){have[x.lm]=1;});
if(typeof LM!=='undefined')LM.forEach(function(m){if(have[m[0]])return;
var over=m[9]==='overhead';
out.push({id:m[0].toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''),lm:m[0],tier:tierOf(m[0],'more'),tag:tagOf(m[0],over?'Overhead, permanent':m[4]>=3000?'Premium':'More options'),
short:m[1]+'. '+range(m[4],m[5])+'.',
overview:m[0]+' is a '+m[1].toLowerCase()+' launch monitor.'+(m[8]?' Notes: '+m[8]+'.':''),
best:over?'A permanent sim room with about '+(m[12]||9)+' ft of ceiling, where you want the unit out of the way.':'Builders who want this style of unit in the '+range(m[4],m[5])+' range.',
skip:'',pros:[],cons:[],vs:[],src:[],auto:true});});
return out;}
function specTable(m){
if(!m)return '';
var spin={est:'Estimated',marked:'Measured with marked balls',measured:'Measured'}[m[11]]||'';
var rows=[['Type',m[1]],['Price',range(m[4],m[5])],['Subscription',m[6]],['Room depth',m[2]==null?'Not listed':(m[2]===m[3]?m[2]+' ft':m[2]+' to '+m[3]+' ft')],['Mounting',m[9]==='overhead'?'Overhead (ceiling)':'Floor'],['Spin',spin],['GSPro',m[7]],['Notes',m[8]||'']];
if(m[12])rows.push(['Ceiling needed','About '+m[12]+' ft']);
return '<table style="width:100%;border-collapse:collapse;font-size:14px">'+rows.filter(function(r){return r[1];}).map(function(r){return '<tr style="border-top:1px solid #ddd"><td style="padding:4px 8px 4px 0;opacity:.7;white-space:nowrap">'+r[0]+'</td><td>'+r[1]+'</td></tr>';}).join('')+'</table>';}
function list(a){return '<ul style="margin:4px 0 8px 18px">'+a.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul>';}
function img(id){return '<img src="images/hardware/'+id+'.jpg" alt="" onerror="this.style.display=\'none\'" style="max-width:100%;max-height:220px;display:block;margin:0 0 8px;border-radius:8px">';}
var pane=document.createElement('div');pane.id='pane_hw';pane.style.cssText='display:none;max-width:980px';
var wrap=document.querySelector('.wrap');if(!wrap)return;wrap.appendChild(pane);
var state={sec:'lm',id:null};
function cardHTML(x,sec){return '<div class="card" style="cursor:pointer;margin:0" data-open="'+x.id+'">'+img(x.id)+'<b>'+(x.name||x.lm)+'</b><br><span class="note">'+x.tag+'</span><p style="margin:6px 0">'+x.short+'</p><span class="note">Open details</span></div>';}
function pjCards(){
if(typeof PJ==='undefined')return '';
var out='';
[['main','Most common picks'],['budget','Budget picks'],['premium','Premium units'],['more','More options']].forEach(function(gp){
var arr=PJ.filter(function(p){return tierOf(p[0],'more')===gp[0];});if(!arr.length)return;
out+='<h2 style="margin-top:12px">'+gp[1]+'</h2><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px">'+arr.map(function(p){return '<div class="card" style="margin:0"><b>'+p[0]+'</b><br><span class="note">'+tagOf(p[0],'')+'</span><br><span class="note">'+p[1]+' lumens, '+p[5]+', throw ratio '+(p[2]===p[3]?p[2]:p[2]+' to '+p[3])+'</span><p style="margin:6px 0">'+(p[6]==null?'Price not listed':range(p[6],p[7]))+'</p></div>';}).join('')+'</div>';});
return out;}
function render(){
var s=state.sec,h='<div class="card"><h2>Hardware guide</h2><p class="note"><b>Guide only.</b> Write-ups summarize published reviews from 2025 to 2026. Specs and prices change, so check the maker before buying. Add your own photos in the images/hardware folder, named after each product (for example garmin-r10.jpg).</p><div style="display:flex;gap:8px;flex-wrap:wrap">';
[['lm','Launch monitors'],['pj','Projectors'],['tf','Turf and mats']].forEach(function(t){h+='<button data-sec="'+t[0]+'" style="padding:6px 12px;cursor:pointer;'+(s===t[0]?'font-weight:700;border:2px solid #1f8a3d':'')+'">'+t[1]+'</button>';});
h+='</div></div>';
if(s==='lm'&&state.id){var x=lmItems().filter(function(q){return q.id===state.id;})[0];
if(x){var m=lmData(x.lm);
h+='<div class="card"><button data-back="1" style="padding:4px 10px;cursor:pointer">Back to launch monitors</button><h2 style="margin-top:10px">'+x.lm+'</h2><span class="note">'+x.tag+'</span>'+img(x.id)+'<p>'+x.overview+'</p>'+specTable(m)+'</div>';
h+='<div class="card"><h2>Best suited for</h2><p>'+x.best+'</p>'+(x.skip?'<h2>Skip it if</h2><p>'+x.skip+'</p>':'')+'</div>';
if(x.pros.length)h+='<div class="card"><h2>Strengths</h2>'+list(x.pros)+'<h2>Limits</h2>'+list(x.cons)+'</div>';
if(x.vs.length)h+='<div class="card"><h2>When to choose it over others</h2>'+list(x.vs)+'</div>';
if(x.auto)h+='<div class="card"><p class="note">A detailed write-up for this model is not done yet. The specs above come from the planner.</p></div>';
if(x.src.length)h+='<div class="card"><h2>Sources</h2>'+list(x.src.map(function(r){return '<a href="'+r[1]+'" target="_blank" rel="noopener">'+r[0]+'</a>';}))+'</div>';
pane.innerHTML=h;return;}}
if(s==='lm'){var it=lmItems();
h+='<div class="card"><h2>How to choose</h2>'+list(HW.lm.guide)+'</div>';
[['main','Most common picks'],['budget','Budget picks'],['premium','Premium and overhead units'],['more','More options']].forEach(function(gp){var arr=it.filter(function(q){return q.tier===gp[0];});if(!arr.length)return;
h+='<div class="card"><h2>'+gp[1]+'</h2><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px">'+arr.map(function(q){return cardHTML(q);}).join('')+'</div></div>';});}
else if(s==='pj'){h+='<div class="card"><h2>Projectors</h2><p class="note">'+HW.pj.intro+'</p>'+list(HW.pj.guide)+pjCards()+'</div>';}
else{h+='<div class="card"><h2>Turf and mats</h2><p class="note">'+HW.tf.intro+'</p></div>';}
pane.innerHTML=h;}
pane.addEventListener('click',function(e){
var t=e.target;
var sec=t.closest('[data-sec]');if(sec){state.sec=sec.getAttribute('data-sec');state.id=null;render();return;}
if(t.closest('[data-back]')){state.id=null;render();return;}
var op=t.closest('[data-open]');if(op){state.id=op.getAttribute('data-open');try{location.hash='hw/'+state.id;}catch(x){}render();window.scrollTo(0,0);}});
var nav=g('sidenav')||document.querySelector('.tabs');
var tabs=Array.prototype.slice.call(document.querySelectorAll('.tab'));
var tab=document.createElement('span');tab.className='tab';tab.textContent='Hardware guide';tab.style.cursor='pointer';
if(nav)nav.appendChild(tab);
function show(){
var gr=document.querySelector('.grid');if(gr)gr.style.display='none';
['pane_build','pane_costs'].forEach(function(i){var p=g(i);if(p)p.style.display='none';});
tabs.forEach(function(x){x.className='tab';});tab.className='tab on';
pane.style.display='';render();}
tab.addEventListener('click',function(){state.id=null;show();});
tabs.forEach(function(x){x.addEventListener('click',function(){pane.style.display='none';tab.className='tab';});});
if(/^#hw\//.test(location.hash)){state.id=location.hash.slice(4);show();}
})();
