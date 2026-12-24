// collapse2.js owns the outer Plan cards and restores their saved state.
// Only group the comparison rows here. Move rows so Use this stays wired.
(function(){
  const style=document.createElement('style');
  style.textContent='.planBrand{margin:5px 0;min-width:0;border:1px solid #879b953f;border-radius:9px;padding:0!important}.planBrand>summary{cursor:pointer;padding:11px 12px;line-height:1.4;font-weight:600;min-height:44px;box-sizing:border-box}.planBrand>summary:focus-visible{outline:2px solid var(--acc);outline-offset:-3px}.planBrand>summary span{float:right;font-weight:400;font-size:.9em}.planModels{overflow-x:auto;max-width:100%}.planModels table{width:100%}';
  document.head.appendChild(style);
  function setup(id,data,col){
    const box=document.getElementById(id);
    if(!box)return;
    const models=new Map(data.map(x=>[x[0],x[col]==null?Infinity:(x[col]+x[col+1])/2]));
    let current='';
    function group(){
      const table=box.querySelector(':scope > table');
      if(!table||!table.rows.length)return;
      const [head,...rows]=Array.from(table.rows);
      const brands=new Map();
      for(const row of rows){
        const name=row.querySelector('td b')?.textContent.trim();
        if(!name)return;
        const brand=(name.match(/^(Blue Tees|Full Swing|Shot Scope|Square Golf)\b/)||name.split(' '))[0];
        if(!brands.has(brand))brands.set(brand,[]);
        brands.get(brand).push({row,name,price:models.get(name)??Infinity});
      }
      const list=document.createDocumentFragment();
      for(const brand of Array.from(brands.keys()).sort((a,b)=>a.localeCompare(b,'en'))){
        const items=brands.get(brand);
        items.sort((a,b)=>a.price-b.price||a.name.localeCompare(b.name));
        const detail=document.createElement('details'),summary=document.createElement('summary');
        detail.className='planBrand';
        summary.textContent=brand;
        const count=document.createElement('span');
        count.textContent=items.length+(items.length===1?' model':' models');
        summary.append(count);
        const scroll=document.createElement('div'),copy=table.cloneNode(false);
        scroll.className='planModels';
        const body=copy.createTBody();
        body.append(head.cloneNode(true));
        items.forEach(x=>body.append(x.row));
        scroll.append(copy);
        detail.append(summary,scroll);
        detail.open=current===brand;
        new MutationObserver(()=>{
          if(!box.contains(detail))return;
          if(detail.open){
            current=brand;
            box.querySelectorAll('.planBrand[open]').forEach(other=>{if(other!==detail)other.open=false;});
          }else if(current===brand)current='';
        }).observe(detail,{attributes:true,attributeFilter:['open']});
        list.append(detail);
      }
      if(brands.size)table.replaceWith(list);
    }
    new MutationObserver(group).observe(box,{childList:true});
    group();
  }
  setup('lm',LM,4);
  setup('pj',PJ,6);
})();
