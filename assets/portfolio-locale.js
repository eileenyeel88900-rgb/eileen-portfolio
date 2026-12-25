(()=>{
  const root=document.documentElement;
  const translations={
    zh:{
      place:'中国',work:'作品',about:'关于',contact:'联系',home:'首页',
      role:'品牌设计师 · 现任澳洲星科米兰',
      intro:'我专注品牌视觉与平面设计，致力于将品牌定位转化为清晰、有辨识度的视觉表达。作品涵盖品牌形象、包装、海报、画册与数字视觉。',
      profile:'设计方向',current:'现任',company:'澳洲星科米兰 · 品牌设计师',
      specialty:'设计方向',specialtyText:'品牌策划、Logo / VI、包装与视觉传播',
      services:'项目服务',servicesText:'海报、画册排版、数字视觉与展陈设计',
      collaboration:'合作联系',welcome:'欢迎品牌设计与平面视觉项目合作。',
      add:'添加微信',dialogTitle:'添加微信',dialogText:'复制微信号，在微信中搜索添加。',
      id:'微信号',copy:'复制微信号',copied:'微信号已复制',fallback:'请长按或选中微信号复制',close:'关闭'
    },
    en:{
      place:'China',work:'Work',about:'About',contact:'Contact',home:'Home',
      role:'Brand Designer · Australia Star KMILAN',
      intro:'I focus on brand identity and graphic design, translating brand positioning into clear, distinctive visual experiences across identity, packaging, posters, editorial and digital work.',
      profile:'Design focus',current:'Currently',company:'Brand Designer · Australia Star KMILAN',
      specialty:'Specialties',specialtyText:'Brand strategy, Logo / VI, packaging and visual communication',
      services:'Services',servicesText:'Posters, editorial layout, digital visuals and exhibition design',
      collaboration:'Contact',welcome:'Available for brand identity and graphic design projects.',
      add:'Add on WeChat',dialogTitle:'Add on WeChat',dialogText:'Copy the WeChat ID and search for it in WeChat.',
      id:'WeChat ID',copy:'Copy WeChat ID',copied:'WeChat ID copied',fallback:'Select the WeChat ID to copy it',close:'Close'
    }
  };
  let language='zh';
  const setText=(selector,text)=>{const el=document.querySelector(selector);if(el)el.textContent=text};
  function apply(lang){
    language=lang;const t=translations[lang];root.lang=lang==='zh'?'zh-CN':'en';
    setText('.locale-place-label',t.place);
    const nav=document.querySelector('.nav nav');
    if(nav){const links=nav.querySelectorAll('a');[t.work,t.about,t.contact].forEach((v,i)=>{if(links[i]){links[i].textContent=v;links[i].setAttribute('aria-label',v)}})}
    const tabs=document.querySelectorAll('.mobile-tabbar a');
    [t.home,t.work,t.about].forEach((v,i)=>{if(tabs[i])tabs[i].textContent=v});
    setText('.archive-person p',t.role);setText('.archive-intro',t.intro);
    const profile=document.querySelector('.archive-copy h4');
    if(profile){profile.replaceChildren(document.createTextNode('DESIGN PROFILE '));const small=document.createElement('small');small.textContent=t.profile;profile.append(small)}
    const points=document.querySelectorAll('.archive-timeline .time');
    [[t.current,t.company],[t.specialty,t.specialtyText],[t.services,t.servicesText]].forEach(([a,b],i)=>{
      if(points[i]){points[i].querySelector('b').textContent=a;points[i].querySelector('span').textContent=b}
    });
    setText('.archive-contact h4',t.collaboration);setText('.archive-contact p',t.welcome);
    const entry=document.querySelector('#openWechat');if(entry){entry.replaceChildren(document.createTextNode(t.add+' '));const arrow=document.createElement('span');arrow.setAttribute('aria-hidden','true');arrow.textContent='↗';entry.append(arrow)}
    setText('#wechatTitle',t.dialogTitle);setText('.wechat-dialog p',t.dialogText);
    setText('.wechat-id small',t.id);setText('#copyWechat',t.copy);
    document.querySelector('#closeWechat')?.setAttribute('aria-label',t.close);
    document.querySelectorAll('[data-set-language]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.setLanguage===lang)));
    setText('#wechatStatus','');
  }
  window.portfolioLanguage=()=>language;
  document.querySelectorAll('[data-set-language]').forEach(b=>b.addEventListener('click',()=>apply(b.dataset.setLanguage)));
  apply('zh');
})();
