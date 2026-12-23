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
