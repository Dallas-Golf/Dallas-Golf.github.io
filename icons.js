(function(){
var P={
plan:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
build:'<path d="M21 8l-9-5-9 5v8l9 5 9-5V8z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
costs:'<circle cx="12" cy="12" r="9"/><path d="M14.8 9.2c-.5-.9-1.5-1.4-2.8-1.4-1.6 0-2.8.8-2.8 2s1 1.7 2.8 2.1c1.8.4 2.8.9 2.8 2.1s-1.2 2-2.8 2c-1.3 0-2.4-.5-2.9-1.5M12 6v1.8M12 16.2V18"/>',
hardware:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
bom:'<path d="M9 4h6a1 1 0 011 1v1H8V5a1 1 0 011-1z"/><rect x="5" y="6" width="14" height="15" rx="2"/><path d="M9 12h6M9 16h6"/>',
dot:'<circle cx="12" cy="12" r="3"/>'};
function key(t){t=t.toLowerCase();return t.indexOf('plan')===0?'plan':t.indexOf('build')===0?'build':t.indexOf('costs')===0?'costs':t.indexOf('hardware')===0?'hardware':t.indexOf('bill')===0?'bom':'dot';}
function add(){
var tabs=document.querySelectorAll('#sidenav .tab');
Array.prototype.forEach.call(tabs,function(tb){
if(tb.querySelector('.ic'))return;
var s=document.createElement('span');s.className='ic';s.setAttribute('aria-hidden','true');
s.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+P[key(tb.textContent.trim())]+'</svg>';
tb.insertBefore(s,tb.firstChild);});}
add();
var nav=document.getElementById('sidenav');
if(nav&&window.MutationObserver)new MutationObserver(function(){add();}).observe(nav,{childList:true,subtree:true});
setTimeout(add,500);
})();
