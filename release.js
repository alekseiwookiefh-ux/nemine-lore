(()=>{
 const cipher=document.querySelector('#cipher'),signal=document.querySelector('#signal');
 const canvas=document.querySelector('#rupture'),ctx=canvas.getContext('2d');
 const low=matchMedia('(prefers-reduced-motion: reduce)');
 const words=['ДЖЕК','КРАМПУС','ТРИ ПЕТЛИ','ЦЕПИ','ИЗГНАННИК','НОРВИН','ТЫКВА II','ХРАНИТЕЛЬ','ЖЕРТВА','ГРЕЙТОН','АРХОНТЫ','РАЗЛОМ','РИТУАЛ','ДЕД МОРОЗ'];
 const pick=s=>s[Math.floor(Math.random()*s.length)];
 function code(n){
   const chars=Array.from({length:n},(_,i)=>pick(i%2?'0145789236':'ZKJTXRMEFAWQ'));
   for(let i=n-1;i;i--){const j=Math.floor(Math.random()*(i+1));[chars[i],chars[j]]=[chars[j],chars[i]]}
   return chars.join('');
 }
 const clues=['Он','Идет','Рядом','Невидимка','Смотрящий','Скованный','Высшие?','Знает?','Не обычный','Скоро?','Скоро'];
 const echoes=['Отголосок','Бездна','Забвение','Предатель','Заточение','Запечатанный','Пробудившийся','Восьмой','Единство','Раскол','Шепот','Освобождение','Отклонение','Начало'];
 const winterClues=['Опустошение','Утрата','Сирота','Безмолвие','Сломленный','Запоздалый','Выжившая?','Пленница','Родная','Клетка','Ключи','Оковы','Послушание','Чужой голос','Марионетки','Кукловод','Ложь','Он слышит','Последний звон','Расплата'];
 const whispers=['Кто отдаёт приказы?','Цепи станут громче.','Вера угасает.','Ещё одна жертва?','Конец зимы - лишь начало.','Ты опоздал','Она жива?','Он ещё не знает.','Белые волосы...','Зелёная кожа...'];
 const whisperChance=0.005;
 const sequence=[...clues.slice(0,3)];
 words.forEach((old,i)=>{
   sequence.push(old,echoes[i]);
   if(i<clues.length-3)sequence.push(clues[i+3]);
 });
 // Interleave winter clues without changing the order of earlier hints.
 winterClues.forEach((word,i)=>sequence.splice(2+3*i,0,word));
 let cursor=0,timer,ticker;
 const visible=()=>location.hash==='#void'&&!document.hidden;
 function change(){
   clearTimeout(ticker);
   if(document.hidden)return;
   const until=performance.now()+1200+Math.random()*800;
   cipher.classList.remove('word');
   signal.classList.remove('word');
   signal.style.fontSize='';
   function scramble(){
     if(document.hidden)return;
     const remaining=until-performance.now();
     if(remaining>0){
       cipher.textContent=code(5);
       if(visible())signal.dataset.echo=signal.textContent=code(7);
       ticker=setTimeout(scramble,Math.min(remaining,low.matches?1000:60));
       return;
     }
     const clue=sequence[cursor++%sequence.length];
     if(clue.length>10){
       // Fit long words inside the existing 10ch slot without moving the navigation.
       const label=document.createElement('span');
       label.textContent=clue;
       label.style.display='inline-block';
       label.style.width=clue.length+'ch';
       label.style.transformOrigin='left center';
       label.style.transform='scaleX('+(10/clue.length)+')';
       cipher.replaceChildren(label);
     }else cipher.textContent=clue;
     cipher.classList.add('word');
     if(visible()){
       const message=Math.random()<whisperChance?pick(whispers):clue;
       if(message.length>10)signal.style.fontSize='min('+Math.min(5.5,110/message.length)+'vw,109px)';
       signal.dataset.echo=signal.textContent=message;
       signal.classList.add('word');
       document.dispatchEvent(new Event('nemine:signal'));
     }
     ticker=setTimeout(change,1800);
   }
   scramble();
 }
 const motes=Array.from({length:520},()=>[Math.random(),Math.random(),Math.random()]);
 function draw(){
   if(!visible()||!ctx)return;
   const w=canvas.width,h=canvas.height,t=performance.now()/1400,r=Math.min(w*.4,h*.33);
   ctx.clearRect(0,0,w,h);ctx.save();ctx.translate(w/2,h/2);
   ctx.globalCompositeOperation='lighter';
   const glow=ctx.createRadialGradient(0,0,0,0,0,r*1.7);
   for(const [off,col] of [[0,'#10000000'],[.43,'#4b000428'],[.59,'#aa00054d'],[1,'#10000000']])glow.addColorStop(off,col);
   ctx.fillStyle=glow;ctx.fillRect(-w/2,-h/2,w,h);
   for(let k=0;k<58;k++){
     ctx.beginPath();
     for(let i=0;i<=280;i++){
       const a=i*Math.PI/140,b=k*.11;
       const d=r*(.94+.002*k+.064*Math.sin(a*3+t+b)+.04*Math.sin(7*a-t*.6+b*.4)+.015*Math.sin(27*a+t*2+b)+.007*Math.sin(i*4+b));
       ctx.lineTo(d*Math.cos(a),d*Math.sin(a));
     }
     ctx.strokeStyle=k%17===0?'#ff1a2447':'#e306150d';ctx.stroke();
   }
   for(const [x,y,z] of motes){
     ctx.fillStyle='rgba(236,21,37,'+(.1+z*.65)+')';
     ctx.fillRect((x-.5)*w+14*Math.sin(t+y*17),h*(.5-(y+t*(.005+.02*z))%1),1+z*1.5,1+z*2);
   }
   ctx.restore();
 }
 function reset(){
   clearInterval(timer);if(!visible())return;
   const ratio=Math.min(1.5,1800/innerWidth,devicePixelRatio);
   canvas.width=innerWidth*ratio;canvas.height=innerHeight*ratio;draw();
   if(!low.matches)timer=setInterval(draw,50);
 }
 function enter(){change();reset()}
 window.addEventListener('resize',reset);low.addEventListener('change',enter);
 window.addEventListener('hashchange',enter);document.addEventListener('visibilitychange',enter);
 enter();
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
