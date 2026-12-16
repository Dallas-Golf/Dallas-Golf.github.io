(function(){
const tabs=Array.from(document.querySelectorAll('.tab'));
if(!tabs.length)return;
const old=tabs[0].parentNode;
const st=document.createElement('style');
st.textContent='body{padding-left:190px}#sidenav{position:fixed;left:0;top:0;bottom:0;width:180px;padding:14px 10px;box-sizing:border-box;display:flex;flex-direction:column;gap:6px;overflow-y:auto;background:var(--card,var(--bg,#fff));border-right:1px solid #ddd;z-index:20}#sidenav .tab{display:block;width:100%;box-sizing:border-box;text-align:left;padding:10px 12px;margin:0;border:1px solid transparent;border-radius:8px;cursor:pointer;line-height:1.25;color:inherit;background:transparent}#sidenav .tab:hover{background:rgba(0,0,0,.06)}#sidenav .tab.on{background:var(--acc,#1f8a3d);color:#fff}@media(max-width:800px){body{padding-left:0}#sidenav{position:static;width:auto;flex-direction:row;overflow-x:auto;overflow-y:hidden;padding:8px;border-right:0;border-bottom:1px solid #ddd}#sidenav .tab{width:auto;white-space:nowrap}}';
document.head.appendChild(st);
const nav=document.createElement('nav');nav.id='sidenav';
tabs.forEach(t=>nav.appendChild(t));
document.body.insertBefore(nav,document.body.firstChild);
if(old&&old!==document.body&&!old.children.length)old.style.display='none';
})();
