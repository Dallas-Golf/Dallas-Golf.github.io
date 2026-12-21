(function(){
var nav=document.getElementById('sidenav');
if(!nav)return;
nav.addEventListener('click',function(e){
var t=e.target.closest&&e.target.closest('.tab');
if(!t||!nav.scrollTo)return;
setTimeout(function(){
try{t.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'});}catch(x){}
},60);});
})();
