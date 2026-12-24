(()=>{
  const catalog=window.PORTFOLIO_CATALOG, content=document.querySelector('#content');
  const back=document.querySelector('#back'), viewer=document.querySelector('#viewer');
  const cache=new Map();
  let current=0, limit=24, serial=0;
  function el(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;}
  function go(c,i){location.hash=i===undefined?'c='+c:'c='+c+'&p='+i;}
  function openImage(src){document.querySelector('#large-image').src=src;viewer.showModal();}
  document.querySelector('#close-viewer').onclick=()=>viewer.close();
  viewer.addEventListener('close',()=>document.querySelector('#large-image').removeAttribute('src'));
  back.onclick=()=>{const p=new URLSearchParams(location.hash.slice(1));if(p.has('p'))go(current);else location.hash='';};
  document.querySelector('#brand').onclick=e=>{e.preventDefault();location.hash='';};
  function categories(active){
    const row=el('nav','categories');
    catalog.forEach((c,i)=>{const b=el('button','',c.name);b.setAttribute('aria-current',String(i===active));b.onclick=()=>go(i);row.append(b);});
    return row;
  }
  function cards(c){
    const grid=el('div','grid');
    const order=c===0?[6,7,9,10,3,2,5,...catalog[c].items.map((_,i)=>i).filter(i=>![6,7,9,10,3,2,5].includes(i))]:catalog[c].items.map((_,i)=>i);
    order.slice(0,limit).forEach((id,i)=>{
      const p=catalog[c].items[id];
      const b=el('button','card'), img=el('img');
      img.src=p.thumb;img.alt=p.title;img.loading=i<4?'eager':'lazy';img.decoding='async';
      b.append(img,el('strong','',p.title),el('small','',p.year));b.onclick=()=>go(c,id);grid.append(b);
    });
    content.append(grid);
    if(limit<catalog[c].items.length){const b=el('button','more','显示更多');b.onclick=()=>{limit+=24;grid.remove();b.remove();cards(c);};content.append(b);}
  }
  async function detail(c,i,token){
    if(!catalog[c].items[i])return;
    const item=catalog[c].items[i];
    content.append(el('h1','',item.title),el('p','',item.year));
    const cover=el('img');cover.src=item.thumb;cover.alt=item.title;cover.style.width='100%';content.append(cover);
    try{
      if(!cache.has(c))cache.set(c,fetch(catalog[c].file,{cache:'no-store'}).then(r=>{if(!r.ok)throw Error();return r.json();}).catch(e=>{cache.delete(c);throw e;}));
      const p=(await cache.get(c))[i];if(token!==serial)return;
      cover.remove();
      const gallery=el('div','gallery');content.append(gallery);
      let shown=0;
      function append(){
        const end=Math.min(shown+4,p.images.length);
        for(;shown<end;shown++){
          const src=p.images[shown].split('/').map(encodeURIComponent).join('/');
          const b=el('button'),img=el('img');img.src=src;img.alt=p.title+' '+(shown+1);img.loading=shown===0?'eager':'lazy';img.decoding='async';
          b.append(img);b.onclick=()=>openImage(src);gallery.append(b);
        }
        if(shown<p.images.length){const b=el('button','more','加载更多高清图片');b.onclick=()=>{b.remove();append();};gallery.append(b);}
      }
      append();
      content.append(el('h2','','设计需求'),el('p','',p.brief),el('h2','','设计思路'),el('p','',p.approach));
    }catch(e){if(token===serial){const b=el('button','more','加载失败，点击重试');b.onclick=()=>{b.remove();detail(c,i,token);};content.append(b);}}
  }
  function render(){
    const token=++serial, q=new URLSearchParams(location.hash.slice(1)), c=Number(q.get('c')||0);
    current=Number.isInteger(c)&&catalog[c]?c:0;limit=24;
    content.replaceChildren();window.scrollTo(0,0);back.hidden=!q.has('c');
    if(q.has('p')){detail(current,Number(q.get('p')),token);return;}
    content.append(el('div','mobile-eyebrow','PERSONAL PORTFOLIO'),el('h1','mobile-title','BRAND DESIGN'),el('p','','品牌、海报与视觉设计作品'),categories(current),el('h2','',catalog[current].name));
    cards(current);
  }
  window.addEventListener('hashchange',render);render();
})();
