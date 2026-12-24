(function(){
var g=function(i){return document.getElementById(i);};
var nav=g('sidenav'),wrap=document.querySelector('.wrap');
if(!nav||!wrap)return;
var mq=window.matchMedia('(max-width:800px)');
var SH=[[/^plan/i,'Plan'],[/^build/i,'Build'],[/^costs/i,'Costs'],[/^hardware/i,'Hardware'],[/^bill/i,'Bill'],[/^decorate/i,'Decorate'],[/^space/i,'Space']];
function labels(){
Array.prototype.forEach.call(nav.querySelectorAll('.tab'),function(t){
if(t.getAttribute('data-short'))return;
var tx=t.textContent.trim(),s=tx.split(' ')[0];
for(var i=0;i<SH.length;i++){if(SH[i][0].test(tx)){s=SH[i][1];break;}}
t.setAttribute('data-short',s);});}
function pair(a,b){
var A=g(a),B=g(b);
if(!A||!B||A.closest('.r2')||B.closest('.r2'))return;
var la=A.previousElementSibling,lb=B.previousElementSibling;
if(!la||la.tagName!=='LABEL'||!lb||lb.tagName!=='LABEL')return;
var r=document.createElement('div');r.className='r2';
var da=document.createElement('div'),db=document.createElement('div');
A.parentNode.insertBefore(r,la);
da.appendChild(la);da.appendChild(A);db.appendChild(lb);db.appendChild(B);
r.appendChild(da);r.appendChild(db);}
var head=document.createElement('div');head.id='phonehead';
var foot=document.createElement('div');foot.id='phonefoot';
function place(){
var h1=document.querySelector('#phonehead h1')||nav.querySelector('h1')||document.querySelector('.wrap>h1');
var sb=g('sharebox');
if(mq.matches){
if(!head.parentNode)wrap.insertBefore(head,wrap.firstChild);
if(!foot.parentNode)wrap.appendChild(foot);
if(h1&&h1.parentNode!==head)head.appendChild(h1);
if(sb&&sb.parentNode!==foot)foot.appendChild(sb);
}else{
if(h1&&h1.parentNode===head)nav.insertBefore(h1,nav.firstChild);
if(sb&&sb.parentNode===foot)nav.appendChild(sb);
if(head.parentNode)head.parentNode.removeChild(head);
if(foot.parentNode)foot.parentNode.removeChild(foot);}}
labels();pair('pr','mt');pair('sp','gp');place();
setTimeout(function(){labels();place();},400);
setTimeout(function(){labels();place();},1500);
if(mq.addEventListener)mq.addEventListener('change',place);else if(mq.addListener)mq.addListener(place);
try{
if(window.matchMedia('(max-width:600px)').matches&&!localStorage.getItem('pmgs_phone_v1')){
localStorage.setItem('pmgs_phone_v1','1');
setTimeout(function(){var c=g('costcard');if(c&&!c.classList.contains('closed')&&c.firstElementChild)c.firstElementChild.click();},700);}
}catch(e){}
})();

// Keep a single page scroll. Only pin the room panel when it fits.
(function(){
  const get=id=>document.getElementById(id);
  const panel=get('bud')?.closest('.card');
  if(!panel||panel.classList.contains('roomCompact'))return;
  const pair=id=>get(id)?.closest('.r2');
  const headings=panel.querySelectorAll(':scope > h2');
  const note=panel.querySelector(':scope > p.note');
  if(!pair('pr')||!pair('sp')||!pair('gh')||!pair('sw')||!get('lt'))return;
  panel.classList.add('roomCompact');
  const css=document.createElement('style');
  css.textContent=`
  .grid>.card.roomCompact:first-child{max-height:none!important;overflow:visible!important;align-self:start;min-width:0}
  .grid>.card.roomCompact.roomTall:first-child{position:static!important}
  .roomCompact #presetbox .note{font-size:.79rem;line-height:1.3;margin:4px 0 7px}
  .roomCompact #presetbox select,.roomCompact select{width:100%;min-width:0;max-width:100%;box-sizing:border-box}
  .roomCompact .r2>div{min-width:0}
  .roomCompact .r2{align-items:end}
  .roomCompact #bud{margin-bottom:10px}
  .roomCompact .roomDrawer{padding:0!important;border:0!important;border-top:1px solid var(--line,#ccd6d3)!important;border-radius:0!important;margin:0!important;background:transparent!important}
  .roomCompact .roomDrawer>summary{cursor:pointer;box-sizing:border-box;padding:12px 1px;min-height:44px;line-height:1.4;font-size:.88rem;font-weight:650}
  .roomCompact .roomDrawer>summary:focus-visible{outline:2px solid var(--acc);outline-offset:-2px}
  .roomCompact .roomDrawer[open]{padding-bottom:10px!important}
  .roomCompact .roomPrefs .r2{grid-template-columns:minmax(0,1fr);gap:0}
  .roomCompact .roomPrefs .note{margin:9px 0 0}
  .roomCompact #measure summary{padding:8px 0}
  @media(max-width:850px){.grid>.card.roomCompact:first-child{position:static!important}}
  `;
  document.head.append(css);
  const preset=panel.querySelector('#presetbox .note');
  if(preset)preset.textContent='A preset replaces your current plan.';
  headings[1]?.remove();headings[2]?.remove();
  const light=get('lt'),label=light.previousElementSibling;
  function drawer(title,children){
    const d=document.createElement('details'),s=document.createElement('summary');
    d.className='roomDrawer';s.textContent=title;d.append(s,...children.filter(Boolean));panel.append(d);
    return d;
  }
  const screen=drawer('Golfer & screen',[pair('gh'),pair('sw'),label,light]);
  const prefs=drawer('Equipment preferences',[pair('pr'),pair('sp'),note]);
  prefs.classList.add('roomPrefs');
  const measure=get('measure');
  for(const d of [screen,prefs,measure]){
    if(!d)continue;
    d.addEventListener('toggle',()=>{
      if(!d.open||!panel.contains(d))return;
      for(const other of [screen,prefs,measure]){
        if(other&&other!==d&&panel.contains(other))other.open=false;
      }
    });
  }
  function fit(){
    panel.classList.toggle('roomTall',panel.offsetHeight+16>window.innerHeight);
  }
  new ResizeObserver(fit).observe(panel);
  window.addEventListener('resize',fit);
  fit();
})();

// Links to FAQ answers beside the inputs they explain. Each id matches a question in faq.html.
// They open in a new tab so visitors keep their place in the planner.
(function(){
  const get=id=>document.getElementById(id);
  const css=document.createElement('style');
  css.textContent='.faqHelp{margin:8px 0;font-size:.86rem;line-height:1.4}.faqHelp a{display:inline-block;padding:5px 0;margin-right:12px;color:var(--acc);text-decoration:underline;text-underline-offset:3px}#costcard>.faqHelp{grid-column:1/-1;order:99;margin:8px 0 0}.faqHelp[hidden]{display:none!important}@media(max-width:850px){.faqHelp a{padding:11px 0}}@media print{.faqHelp{display:none}}';
  document.head.append(css);
  function help(links){
    const box=document.createElement('div');
    box.className='faqHelp';
    for(const [id,text] of links){
      const a=document.createElement('a');
      a.href='faq.html#'+id;a.target='_blank';a.rel='noopener';a.textContent=text;
      box.append(a);
    }
    return box;
  }
  get('lm')?.before(help([['subscription','Do I need a subscription?'],['launch-monitor','Which fits a small room?']]));
  get('pj')?.before(help([['projector-place','Where should I mount it?'],['brightness','How bright should it be?']]));
  get('measure')?.append(help([['low-ceiling','What if my ceiling is low?'],['left-right','Can lefties and righties share?']]));
  get('costcard')?.append(help([['hidden-costs','What costs do people forget?'],['save-money','How can I save money?']]));
  const space=get('v_space'),drawer=space?.closest('details');
  if(drawer){
    const garage=help([['garage-opener','Will my door opener get in the way?'],['cold','Can I use it in the cold?']]);
    drawer.append(garage);
    const show=()=>{garage.hidden=space.value!=='garage';};
    space.addEventListener('change',show);
    // Presets and shared plans can set the value without a change event.
    document.addEventListener('change',()=>setTimeout(show,50));
    show();setTimeout(show,1500);
  }
})();
