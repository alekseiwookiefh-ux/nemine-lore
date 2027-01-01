// Load the observer only on the secret page. Keep the controls out of its hit area.
(()=>{
 const page=document.getElementById('void');
 const back=document.getElementById('void-back');
 const preferences=document.getElementById('appearance');
 const question=page.querySelector('#signal');
 question.dataset.echo=question.textContent;
 let lastPage='home',hide,eyeSession;
 async function startEye(signal){
   try{
     const {mountEye}=await import('./assets/void-eye.js?v=1');
     if(!signal.aborted)await mountEye(page,signal);
   }catch(error){
     if(!signal.aborted)console.error('Не удалось показать Наблюдателя',error);
   }
 }
 function routeChanged(){
   clearTimeout(hide);
   page.classList.remove('show-controls');
   const id=document.querySelector('.page.active')?.id;
   if(id==='void'){
     back.hash=lastPage;
     if(!eyeSession){
       eyeSession=new AbortController();
       startEye(eyeSession.signal);
     }
   }else{
     eyeSession?.abort();
     eyeSession=null;
     if(id)lastPage=id;
   }
 }
 function reveal(){
   page.classList.add('show-controls');
   clearTimeout(hide);
   hide=setTimeout(()=>page.classList.remove('show-controls'),2600);
 }
 page.addEventListener('pointermove',reveal);
 page.addEventListener('pointerdown',reveal);
 document.getElementById('void-mixer').onclick=()=>{
   preferences.showModal();
   document.getElementById('sound-enabled').focus();
 };
 document.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&!e.defaultPrevented&&page.classList.contains('active')&&!document.querySelector('dialog[open]')){
     e.preventDefault();
     back.click();
   }
 });
 window.addEventListener('hashchange',routeChanged);
 routeChanged();
})();

// The first journal card is the publication source for both themes.
(()=>{
 const toggle=document.querySelector('#post-toggle'),info=document.querySelector('#post-info');
 const key='nemine.posts.enabled',last='nemine.posts.latest';
 const supported=window.isSecureContext && 'Notification' in window && 'serviceWorker' in navigator;
 const enabled=()=>supported && Notification.permission==='granted' && localStorage.getItem(key)==='1';
 const getPost=doc=>{
   const a=doc.querySelector('.updates-latest-card[data-updates-target]');
   if(!a)return;
   return {id:a.dataset.updatesTarget+':'+(a.dataset.updatesRevision||''),title:a.querySelector('h3')?.textContent.trim(),body:a.querySelector('p')?.textContent.trim()};
 };
 const current=getPost(document);
 function state(message){
   let on=false;
   try{on=enabled()}catch{message='Для работы уведомлений разреши хранение данных сайта.'}
   toggle.setAttribute('aria-checked',String(on));
   toggle.disabled=!supported;
   info.textContent=message||(!supported?'Этот браузер не поддерживает уведомления сайта. Новые посты доступны в журнале.':Notification.permission==='denied'?'Уведомления заблокированы. Разреши их в настройках браузера для этого сайта.':(on?'Включено. ':'')+'Уведомления браузера приходят, пока сайт открыт. После закрытия пропущенные посты можно найти в журнале.');
 }
 async function worker(){
   await navigator.serviceWorker.register('./notify-sw.js');
   return navigator.serviceWorker.ready;
 }
 toggle.onclick=async()=>{
   toggle.disabled=true;
   try{
     if(enabled()){localStorage.removeItem(key);state();return}
     if(await Notification.requestPermission()!=='granted'){state();return}
     await worker();localStorage.setItem(last,current.id);localStorage.setItem(key,'1');state();
   }catch{state('Не удалось включить уведомления. Проверь разрешения сайта и повтори попытку.')}
   finally{toggle.disabled=!supported}
 };
 let busy=false,etag;
 async function poll(){
   if(busy)return;
   try{
     if(!enabled())return;
     busy=true;
     const response=await fetch('./index.html',{cache:'no-cache',headers:etag?{'If-None-Match':etag}:{},signal:AbortSignal.timeout(20000)});
     if(!response.ok)return;
     const tag=response.headers.get('etag');
     if(tag && tag===etag)return;
     const html=await response.text();
     const start=html.indexOf('id="updates-panel"');
     if(start<0)return;
     const fragment=document.createElement('template');
     fragment.innerHTML=html.slice(start,html.indexOf('</a>',start)+4);
     const post=getPost(fragment.content);
     if(!post?.title)return;
     if(current.id!==post.id){
       const link=document.getElementById('news-live');
       if(link.dataset.postId!==post.id)link.dataset.postId=post.id;
       link.hidden=false;link.textContent='Новая публикация · '+post.title;
     }
     const notify=async()=>{
       if(!enabled()||localStorage.getItem(last)===post.id)return;
       if(current.id!==post.id){
         const sw=await worker();
         if(!enabled())return;
         await sw.showNotification('Nemine · '+post.title,{body:post.body,icon:'assets/nemine-heart.webp',tag:'nemine-'+post.id});
       }
       localStorage.setItem(last,post.id);
     };
     if(navigator.locks)await navigator.locks.request('nemine-journal',notify);else await notify();
     etag=tag;
   }catch{ /* Retry on the next check after network interruptions. */ }
   finally{busy=false}
 }
 const link=document.createElement('button');link.id='news-live';link.hidden=true;
 link.onclick=()=>location.assign('./?journal='+Date.now()+location.hash);
 document.body.append(link);
 if(new URLSearchParams(location.search).has('journal')){
   history.replaceState(null,'',location.pathname+location.hash);
   document.querySelector('#updates-trigger').click();
 }
 state();setInterval(poll,90000);
 window.addEventListener('storage',e=>{if(e.key===key)state()});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){state();poll()}});
})();
