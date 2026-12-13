(() => {
  const kit=document.querySelector('.atlas-kit');
  const field=selector=>kit.querySelector(selector);
  function preview(){
    const size=Number(field('[data-size]')?.value||26);
    if(field('[data-px]'))field('[data-px]').textContent=size+' px';
    for(const target of kit.querySelectorAll('.type-sample')){
      target.textContent=field('[data-text]')?.value||field('.imprint').textContent;
      target.style.fontSize=size*(target.closest('dialog')?1.42:1)+'px';
      target.style.fontWeight=field('[data-weight]')?.value||'400';
      target.style.textAlign=field('[name=align]:checked')?.value||'start';
      target.style.textDecoration=field('[data-under]')?.checked?'underline':'none';
    }
  }
  function sync(){
    for(const slider of document.querySelectorAll('input[type=range]')){
      const min=Number(slider.min||0), max=Number(slider.max||100);
      slider.style.setProperty('--progress',100*(slider.valueAsNumber-min)/(max-min||1)+'%');
    }
  }
  document.addEventListener('input',sync);
  document.addEventListener('click',()=>requestAnimationFrame(sync));
  window.addEventListener('pageshow',sync);
  const reset=field('.reset-sample');
  if(reset){
    const fields=[...kit.querySelectorAll('input,select')];
    const value=el=>el.matches('[type=checkbox],[type=radio]')?el.checked:el.value;
    const initial=fields.map(value);
    kit.addEventListener('input',()=>{
      reset.disabled=fields.every((el,i)=>value(el)===initial[i]);
      preview();
    });
    reset.onclick=()=>{
      fields.forEach((el,i)=>{
        if(typeof initial[i]==='boolean')el.checked=initial[i];
        else el.value=initial[i];
      });
      reset.disabled=true;sync();preview();
    };
  }
  field('[data-dialog]')?.addEventListener('click',()=>field('dialog').showModal());
  for(const dialog of document.querySelectorAll('dialog')){
    dialog.addEventListener('click',event=>{
      if(event.target!==dialog)return;
      const r=dialog.getBoundingClientRect();
      if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();
    });
  }
  preview();
  sync();
  if(window.parent!==window && location.origin!=='null'){
    let lastHeight=0;
    function notifyHeight(){
      const height=Math.ceil(document.body.getBoundingClientRect().height);
      if(height!==lastHeight){lastHeight=height;parent.postMessage({kind:'atlas-resize',height},location.origin)}
    }
    new ResizeObserver(notifyHeight).observe(document.body);
    window.addEventListener('load',notifyHeight);
  }
})();
