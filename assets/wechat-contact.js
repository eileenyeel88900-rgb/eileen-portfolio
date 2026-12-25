(()=>{
  const dialog=document.getElementById('wechatDialog');
  const open=document.getElementById('openWechat');
  const status=document.getElementById('wechatStatus');
  open.addEventListener('click',()=>{status.textContent='';dialog.showModal()});
  document.getElementById('closeWechat').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close()}});
  document.getElementById('copyWechat').addEventListener('click',async()=>{
    const id=document.getElementById('wechatId').textContent;
    const english=()=>window.portfolioLanguage?.()==='en';
    try{await navigator.clipboard.writeText(id);status.textContent=english()?'WeChat ID copied':'微信号已复制'}
    catch(error){
      const field=document.createElement('textarea');field.value=id;field.style.position='fixed';field.style.opacity='0';dialog.append(field);field.select();
      let copied=false;try{copied=document.execCommand('copy')}catch(e){}field.remove();
      if(!copied){const range=document.createRange();range.selectNodeContents(document.getElementById('wechatId'));const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range)}
      status.textContent=copied?(english()?'WeChat ID copied':'微信号已复制'):(english()?'Select the WeChat ID to copy it':'请长按或选中微信号复制');
    }
  });
})();
