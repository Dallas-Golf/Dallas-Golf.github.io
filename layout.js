// collapse2.js owns the outer Plan cards and restores their saved state.
// Only group the comparison rows here. Move rows so Use this stays wired.
(function(){
  const style=document.createElement('style');
  style.textContent='.planBrand{margin:5px 0;min-width:0;border:1px solid #879b953f;border-radius:9px;padding:0!important}.planBrand>summary{cursor:pointer;padding:11px 12px;line-height:1.4;font-weight:600;min-height:44px;box-sizing:border-box}.planBrand>summary:focus-visible{outline:2px solid var(--acc);outline-offset:-3px}.planBrand>summary span{float:right;font-weight:400;font-size:.9em}.planModels{overflow-x:auto;max-width:100%}.planModels table{width:100%}';
  style.textContent+='.planType{margin:8px 0;border:0!important;padding:0!important;background:transparent!important}.planType>summary,.planTypeTitle{display:list-item;cursor:pointer;padding:11px 10px;border-radius:8px;background:rgba(25,155,112,.10);font-weight:700;line-height:1.45}.planTypeTitle{display:block;cursor:default}.planType>summary:focus-visible{outline:2px solid var(--acc);outline-offset:-2px}.planType>.planBrand{margin-left:8px}';
  document.head.appendChild(style);
  // Use catalog designations, not a 0.5 cutoff: the 0.496 models are short throw.
  const throws=new Map([
    ['Short throw',['BenQ TH671ST','Optoma ZW350ST','Optoma GT2400HDR','Optoma UHD35STx',
      'ViewSonic LS711HD','BenQ AH500ST','BenQ AH700ST','BenQ AK700ST','Optoma GT3900UHD',
      'BenQ LK936ST','Optoma GT2300HDR','BenQ AH30ST','BenQ TK710STi','BenQ LK830ST',
      'BenQ AK800ST','BenQ AK900ST']],
    ['Ultra short throw',[]],['Long throw',[]]
  ]);
  function typeOf(id,x){
    if(id==='lm')return x[9]==='floor'?'Ground units':x[9]==='overhead'?'Overhead units':'Other';
    if(x[10])return x[10];
    for(const [type,names] of throws)if(names.includes(x[0]))return type;
    return 'Other';
  }
  function setup(id,data,col){
    const box=document.getElementById(id);
    if(!box)return;
    const models=new Map(data.map(x=>[x[0],{type:typeOf(id,x),price:x[col]==null?Infinity:(x[col]+x[col+1])/2}]));
    const order=id==='lm'?['Ground units','Overhead units']:[...throws.keys()];
    let current='',active='';
    function group(){
      const table=box.querySelector(':scope > table');
      if(!table||!table.rows.length)return;
      const [head,...rows]=Array.from(table.rows);
      const groups=new Map();
      for(const row of rows){
        const name=row.querySelector('td b')?.textContent.trim();
        if(!name)return;
        const brand=(name.match(/^(Blue Tees|Full Swing|Shot Scope|Square Golf)\b/)||name.split(' '))[0];
        const {type,price}=models.get(name)||{type:'Other',price:Infinity};
        if(!groups.has(type))groups.set(type,new Map());
        const brands=groups.get(type);
        if(!brands.has(brand))brands.set(brand,[]);
        brands.get(brand).push({row,name,price});
      }
      const list=document.createDocumentFragment();
      for(const type of new Set([...order,...groups.keys()])){
        if(!groups.has(type))continue;
        const brands=groups.get(type),multi=groups.size>1;
        const section=document.createElement(multi?'details':'div');
        section.className='planType';
        const title=document.createElement(multi?'summary':'div');
        if(!multi)title.className='planTypeTitle';
        title.textContent=type+' ('+Array.from(brands.values()).reduce((n,a)=>n+a.length,0)+')';
        section.append(title);
        if(multi){
          section.open=active===type;
          new MutationObserver(()=>{
            if(!box.contains(section))return;
            if(section.open){
              active=type;
              box.querySelectorAll('.planType[open]').forEach(other=>{if(other!==section){other.open=false;other.querySelectorAll('.planBrand[open]').forEach(b=>b.open=false);}});
            }else if(active===type)active='';
          }).observe(section,{attributes:true,attributeFilter:['open']});
        }
        list.append(section);
      for(const brand of Array.from(brands.keys()).sort((a,b)=>a.localeCompare(b,'en'))){
        const key=type+':'+brand;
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
        detail.open=current===key;
        new MutationObserver(()=>{
          if(!box.contains(detail))return;
          if(detail.open){
            current=key;
            box.querySelectorAll('.planBrand[open]').forEach(other=>{if(other!==detail)other.open=false;});
          }else if(current===key)current='';
        }).observe(detail,{attributes:true,attributeFilter:['open']});
        section.append(detail);
      }
      }
      if(groups.size)table.replaceWith(list);
    }
    new MutationObserver(group).observe(box,{childList:true});
    group();
  }
  setup('lm',LM,4);
  setup('pj',PJ,6);
})();
