(()=>{
 const root=document.documentElement, dialog=document.querySelector('#appearance');
 const glass=()=>root.dataset.skin==='glass';
 const panels='.card,.eventtile,.mat-card,.updates-entry';
 const selector=panels+',.btn,.updates-trigger,#preferences,.backlink,.mat-characters-back,.choice,.mat-words-toggle,.mat-word,.newyear-copy-command,.updates-done';
 let hold,block;
 function stop(e){
   if(!hold || (e?.pointerId!=null && hold.id!==e.pointerId))return;
   const {el,timer,frame,moved}=hold;
   clearTimeout(timer);cancelAnimationFrame(frame);
   el.classList.remove('lg-held');
   if(moved && e?.type==='pointerup')block=el;
   hold=null;
 }
 function render(){
   stop();
   for(const el of document.querySelectorAll(selector)){
     el.classList.toggle('lg-surface',glass());
     el.classList.toggle('lg-panel',glass()&&el.matches(panels));
     const light=el.querySelector(':scope > .lg-light');
     if(!glass()){light?.remove();continue}
     if(!light){
       const fx=document.createElement('span');
       fx.className='lg-light';fx.ariaHidden='true';el.append(fx);
     }
   }
   dialog.querySelector('[value="'+root.dataset.skin+'"]').checked=true;
 }
 render();
 document.querySelector('#preferences').onclick=()=>dialog.showModal();
 dialog.onchange=e=>{if(e.target.name!=="skin")return;
   root.dataset.skin=e.target.value;
   try{localStorage.setItem('nemine.skin',root.dataset.skin)}catch{}
   render();
 };
 dialog.onclick=e=>{
   const r=dialog.getBoundingClientRect();
   if(e.target===dialog && (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom))dialog.close();
 };
 const clamp=n=>Math.min(1,Math.max(0,n));
 function paint(el,r,x,y){
   const u=clamp((x-r.left)/r.width),v=clamp((y-r.top)/r.height);
   el.style.setProperty('--x',u*100+'%');
   el.style.setProperty('--y',v*100+'%');
   el.style.setProperty('--a',90+110*u+45*v+'deg');
 }
 function tick(){
   const p=hold;
   p.x+=(p.tx-p.x)*.18;p.y+=(p.ty-p.y)*.18;
   paint(p.el,p.r,p.x,p.y);
   for(const [axis,distance] of [['x',p.x-p.x0],['y',p.y-p.y0]]){
     p.el.style.setProperty('--d'+axis,Math.tanh(distance/65)*(p.r.width>200?15:9)+'px');
   }
   p.frame=requestAnimationFrame(tick);
 }
 document.addEventListener('pointerdown',e=>{
   if(!e.isPrimary || e.button!==0)return;
   block=null;stop();
   const el=e.target.closest('.lg-surface');
   if(!el)return;
   const x=e.clientX,y=e.clientY;
   hold={el,id:e.pointerId,x,y,x0:x,y0:y,tx:x,ty:y,r:el.getBoundingClientRect()};
   paint(el,hold.r,x,y);
   hold.timer=setTimeout(()=>{
     tick();el.classList.add('lg-held');
   },135);
 },true);
 window.addEventListener('pointermove',e=>{
   if(!hold){
     const el=e.target.closest('.lg-surface');
     if(el)paint(el,el.getBoundingClientRect(),e.clientX,e.clientY);
   }else if(hold.id===e.pointerId){
     hold.tx=e.clientX;hold.ty=e.clientY;
     if(Math.hypot(hold.tx-hold.x0,hold.ty-hold.y0)>8)hold.moved=true;
   }
 },{passive:true});
 document.addEventListener('dragstart',e=>{if(hold)e.preventDefault()});
 for(const type of ['pointerup','pointercancel','blur','hashchange'])window.addEventListener(type,stop);
 document.addEventListener('click',e=>{
   if(block && e.detail && block.contains(e.target)){e.preventDefault();e.stopImmediatePropagation()}
   block=null;
 },true);
})();


(()=>{
 const up=document.createElement('button');
 up.id='page-up';
 up.type='button';
 up.title='Наверх';
 up.setAttribute('aria-label','Наверх');
 up.innerHTML='<svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="24" r="20" pathLength="100" transform="rotate(-90 24 24)" stroke-width="1.6"/><path d="M16 24l8-8 8 8M24 16v16" stroke-width="2.5"/></svg>';
 document.body.append(up);
 const root=document.documentElement;
 let pending=false;
 function update(){
   pending=false;
   const max=root.scrollHeight-root.clientHeight;
   const y=Math.max(0,window.scrollY);
   up.classList.toggle('shown',max>0 && y>=Math.min(320,root.clientHeight*.5,max*.65));
   up.style.setProperty('--left',max>0?100*(1-Math.min(1,y/max)):100);
 }
 function schedule(){
   if(!pending){pending=true;requestAnimationFrame(update)}
 }
 up.addEventListener('click',()=>{
   document.querySelector('header .brand')?.focus({preventScroll:true});
   window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 });
 for(const event of ['scroll','resize','hashchange','pageshow','load'])window.addEventListener(event,schedule,{passive:true});
 const layout=()=>{
   let offset=0;
   for(const note of document.querySelectorAll('#updates-toast:not([hidden]),#news-live:not([hidden])')){
     const box=note.getBoundingClientRect();
     if(box.height)offset=Math.max(offset,innerHeight-box.top+12);
   }
   up.style.bottom=offset?offset+'px':'';
   schedule();
 };
 const observer=new ResizeObserver(layout);
 observer.observe(document.body);
 function observeNotes(){for(const note of document.querySelectorAll('#updates-toast,#news-live')){
   observer.observe(note);
   note.addEventListener('transitionend',layout);
 }
 }
 observeNotes();
 document.addEventListener('DOMContentLoaded',observeNotes,{once:true});
 window.addEventListener('resize',layout);
 layout();
})();
