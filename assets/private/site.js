(() => {
  const menu=document.querySelector('.menu');
  const nav=document.querySelector('#mobile-nav');
  if (menu && nav) {
    const show = state => {
      menu.setAttribute('aria-expanded',String(state));
      menu.setAttribute('aria-label',state ? 'Закрыть меню' : 'Открыть меню');
      nav.classList.toggle('open',state);
    };
    menu.addEventListener('click',()=>show(!nav.classList.contains('open')));
    document.addEventListener('click',e=>{if(!menu.contains(e.target))show(false)});
    document.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&nav.classList.contains('open')){show(false);menu.focus()}
    });
    document.addEventListener('focusin',e=>{if(!e.target.closest('header'))show(false)});
  }
  function reveal(){
    const target=document.getElementById(location.hash.slice(1));
    if(!target)return;
    if(['services','education','media'].includes(target.id)){
      const box=target.querySelector('details');
      if(box)box.open=true;
    }
    if(target.id.startsWith('story-')){
      const id=target.getAttribute('data-pair'), radio=document.getElementById('pick-'+id);
      if(radio)radio.checked=true;
    }
    let section=target;
    while(section) {
      if(section.tagName==='DETAILS')section.open=true;
      section=section.parentElement;
    }
    requestAnimationFrame(()=>target.scrollIntoView({block:'start'}));
  }
  window.addEventListener('hashchange',reveal);
  reveal();
  const qr=document.getElementById('qr-dialog');
  if (qr && qr.showModal) {
    const btn=document.getElementById('show-qr');
    btn.setAttribute('aria-haspopup','dialog');
    btn.addEventListener('click',e=>{e.preventDefault();qr.showModal()});
    document.getElementById('close-qr').addEventListener('click',()=>qr.close());
    qr.addEventListener('click',e=>{if(e.target===qr){
      const r=qr.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)qr.close();
    }});
  }
})();

