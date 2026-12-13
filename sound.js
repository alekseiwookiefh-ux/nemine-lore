/* Procedural soundscapes. All times are AudioContext seconds. */
(()=>{
 'use strict';
 const $=s=>document.querySelector(s);
 const toggle=$('#sound-enabled'),storageKey='nemine.sound',bellKey='nemine.chimed';
 const Audio=window.AudioContext||window.webkitAudioContext;
 const read=k=>{try{return localStorage.getItem(k)}catch{return null}};
 const save=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
 toggle.checked=!!Audio&&read(storageKey)!=='off';
 toggle.disabled=!Audio;
 $('#sound-settings').onclick=()=>{
   $('#updates-close').click();
   $('#appearance').showModal();
   toggle.focus();
 };
 if(!Audio)return;
 const random=(min,max)=>min+Math.random()*(max-min);
 let ctx,master,noise,scene,pending='',lastKey=-1;
 const newest=$('.updates-latest-card[data-updates-target]');
 if($('#updates-trigger').classList.contains('unread')&&newest)
   pending=newest.dataset.updatesTarget+':'+(newest.dataset.updatesRevision||'');
 const live=$('#news-live');
 if(live)new MutationObserver(()=>{
   if(live.dataset.postId){pending=live.dataset.postId;chime()}
 }).observe(live,{attributes:true,attributeFilter:['data-post-id']});

 function makeGain(out,value){
   const g=ctx.createGain();g.gain.value=value;g.connect(out);return g;
 }
 function init(){
   ctx=new Audio();
   const limiter=ctx.createDynamicsCompressor();
   limiter.threshold.value=-12;limiter.knee.value=6;limiter.ratio.value=10;
   limiter.connect(ctx.destination);master=makeGain(limiter,.64);
   noise=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate);
   const samples=noise.getChannelData(0);
   for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
   ctx.onstatechange=()=>{sync();chime()};
 }
 function source(s,node,out,at,end){
   node.connect(out);
   s.nodes.add(node);
   node.onended=()=>{s.nodes.delete(node);node.disconnect()};
   if(node.buffer)node.start(at,random(0,3));else node.start(at);
   if(end)node.stop(end);
 }
 function envelope(s,at,len,amp,rise){
   const g=makeGain(s.bus,0);
   g.gain.setValueAtTime(0,at);
   g.gain.linearRampToValueAtTime(amp,at+rise);
   g.gain.exponentialRampToValueAtTime(.00001,at+len);
   return g;
 }
 function note(s,at,hz,len,amp,rise=.008,to=hz,wave='sine'){
   const osc=ctx.createOscillator();osc.type=wave;
   osc.frequency.setValueAtTime(hz,at);
   if(to!==hz)osc.frequency.exponentialRampToValueAtTime(to,at+len*.7);
   source(s,osc,envelope(s,at,len,amp,rise),at,at+len+.01);
 }
 function hiss(s,at,freq,q,amp,len=0,drift=0,rise=.004){
   const src=ctx.createBufferSource();src.buffer=noise;src.loop=true;
   const f=ctx.createBiquadFilter();f.type='bandpass';f.Q.value=q;f.frequency.value=freq;
   f.connect(len?envelope(s,at,len,amp,rise):makeGain(s.bus,amp));
   if(drift){
     const lfo=ctx.createOscillator();lfo.frequency.value=drift;
     source(s,lfo,makeGain(f.frequency,freq*.57),at);
   }
   source(s,src,f,at,len?at+len:0);
 }
 function repeat(s,fn,delay=0){
   function step(){
     if(s!==scene)return;
     schedule(fn(ctx.currentTime+.025));
   }
   function schedule(seconds){
     const id=setTimeout(()=>{s.jobs.delete(id);step()},seconds*1000);
     s.jobs.add(id);
   }
   if(delay)schedule(delay);else step();
 }
 function bell(s,t,hz,amp,len){
   [1,2.01,2.73,4.08].forEach((ratio,i)=>note(s,t,hz*ratio,len/(1+i*.32),amp/(1+i*1.6)));
 }
 function chime(){
   if(!pending||!ctx||ctx.state!=='running'||!toggle.checked||document.hidden)return;
   const id=pending;pending='';
   if(read(bellKey)===id)return;
   save(bellKey,id);
   const s={bus:master,nodes:new Set()},t=ctx.currentTime+.025;
   bell(s,t,784,.105,1.7);bell(s,t+.14,1174.66,.06,2.1);
 }
 // Formant sequences give the wind a breathy whisper and the rift a broken voice.
 function voice(s,t,distorted){
   const vowels=[[320,2190,3010],[740,1190,2460],[430,870,2310],[480,1780,2450]];
   const shift=distorted ? .73 : 1;
   for(let n=0;n<5;n++){
     const v=vowels[(n+s.syllable)%4];
     const len=random(.21,.46);
     hiss(s,t,random(3800,6200),2,.045,.2,0,.055);
     v.forEach((freq,i)=>hiss(s,t+.05,freq*shift,6+i*2,.32/(1+i),len+.18,0,.09));
     if(distorted){
       const base=random(65,101);
       for(let j=1;j<13;j++){
         const hz=base*j;
         const strength=v.reduce((a,f)=>a+Math.exp(-(((hz-f*shift)/125)**2)),0);
         note(s,t+.03,hz,len+.22,.023*(strength+.17),.055,hz*random(.64,1.18));
       }
       note(s,t+.21,base,.45,.045,.03,base*.52,'triangle');
     }
     t+=len;
   }
   s.syllable++;
 }
 const play={
   nemine(s){
     // The visual pulse in nemine.js peaks at sin(performance.now() * .0037) = 1.
     const period=2*Math.PI/3.7;
     let last=-Infinity;
     repeat(s,()=>{
       const now=performance.now()/1000;
       const peak=period*(Math.ceil((now+.03)/period-.25)+.25);
       if(peak-last>.5&&peak-now<.6){
         const t=ctx.currentTime+peak-now;
         note(s,t-.018,86,.66,.32,.018,37);
         note(s,t,46,1.06,.115,.03,32);
         note(s,t+.185,97,.43,.17,.013,46);
         last=peak;
       }
       return .24;
     });
   },
   lore(s){
     const harmony=[[38,45,53,60],[34,41,50,57],[36,43,52,55],[33,40,49,55]];
     const melody=[[74,69,65,64],[65,69,72,70],[67,64,62,60],[61,64,69,73]];
     const hz=n=>440*2**((n-69)/12);
     let i=0;
     repeat(s,t=>{
       harmony[i].forEach((n,j)=>{
         note(s,t,hz(n),11,.068/(1+j*.35),1.65);
         note(s,t,hz(n)*1.003,10,.031,2.1);
       });
       melody[i].forEach((n,j)=>{
         const at=t+[.12,1.75,2.65,4.45][j];
         note(s,at,hz(n),4,.071,.065);
         note(s,at,hz(n)*2,2.3,.012,.018);
         note(s,at+.39,hz(n)*.998,4.6,.021,.12);
       });
       i=(i+1)%4;return 6.6;
     });
   },
   chapter2(s){
     hiss(s,ctx.currentTime,320,1.2,.27,0,.083);
     hiss(s,ctx.currentTime,110,.7,.24,0,.052);
     repeat(s,t=>{
       hiss(s,t,random(670,3400),1.4,random(.03,.14),random(.04,.22));
       return random(.08,.61);
     });
     repeat(s,t=>{voice(s,t,false);return random(10,17)},3.6);
   },
   winter(s){
     hiss(s,ctx.currentTime,450,1,.25,0,.074);
     hiss(s,ctx.currentTime,1270,3,.13,0,.117);
     hiss(s,ctx.currentTime,175,.8,.28,0,.041);
     repeat(s,t=>{
       for(let i=0;i<5;i++){
         const at=t+i*.16+random(0,.09);
         bell(s,at,random(1340,2180),random(.012,.032),.39);
         hiss(s,at,4600,2,.046,.14);
       }
       return random(8,14);
     },2.5);
     repeat(s,t=>{bell(s,t,196,.054,7);bell(s,t+.46,197,.022,6);return random(17,27)},5);
   },
   void(s){
     hiss(s,ctx.currentTime,3400,1.6,.052,0,.13);
     repeat(s,t=>{
       note(s,t,42,6,.12,.45,76);
       note(s,t+.3,163,3,.04,.18,39,'triangle');
       for(let i=0;i<5;i++)hiss(s,t+random(.3,2),random(800,4700),1,.12,.09);
       return random(4,7);
     });
     repeat(s,t=>{voice(s,t,true);return random(6,11)},1.7);
   },
   console(s){
     for(const [hz,volume] of [[55,.047],[110.4,.022],[221,.007]]){
       const hum=ctx.createOscillator();hum.frequency.value=hz;
       source(s,hum,makeGain(s.bus,volume),ctx.currentTime);
     }
   }
 };
 function stop(){
   if(!scene)return;
   const old=scene;scene=null;
   old.jobs.forEach(id=>clearTimeout(id));
   old.bus.gain.cancelScheduledValues(ctx.currentTime);
   old.bus.gain.setTargetAtTime(0,ctx.currentTime,.085);
   for(const node of old.nodes)node.stop(ctx.currentTime+.4);
   setTimeout(()=>old.bus.disconnect(),450);
 }
 function sync(){
   if(!ctx)return;
   const page=$('.page.active')?.id;
   const name=page==='home'?document.documentElement.dataset.front:
     ['winter-nemine','winter-lore','winter-mechanics'].includes(page)?'winter':page;
   const paused=document.hidden||!toggle.checked||ctx.state!=='running'||
     [...document.querySelectorAll('.page.active video')].some(v=>!v.paused);
   if(paused||!Object.hasOwn(play,name)){stop();return}
   if(scene?.name===name)return;
   stop();
   scene={name,bus:makeGain(master,0),nodes:new Set(),jobs:new Set(),syllable:0};
   scene.bus.gain.setTargetAtTime(1,ctx.currentTime,.17);
   play[name](scene);
 }
 function start(){
   if(!toggle.checked||document.hidden)return;
   if(!ctx)init();
   if(ctx.state==='running'){sync();chime()}
   else ctx.resume().then(()=>{sync();chime()}).catch(()=>{});
 }
 function unlock(e){
   if(e.target.closest?.('.sound-control')||e.repeat)return;
   if(!ctx||ctx.state!=='running'||pending)start();
 }
 function apply(){
   if(!toggle.checked)pending='';
   if(ctx)master.gain.setTargetAtTime(toggle.checked&&!document.hidden ? .64 : 0,ctx.currentTime,.032);
   if(toggle.checked&&!document.hidden)start();else stop();
 }
 toggle.onchange=()=>{save(storageKey,toggle.checked?'on':'off');apply()};
 window.addEventListener('storage',e=>{
   if(e.key===storageKey){toggle.checked=e.newValue!=='off';if(ctx)apply()}
 });
 for(const type of ['click','keydown'])document.addEventListener(type,unlock,true);
 document.addEventListener('visibilitychange',()=>{if(ctx)apply()});
 window.addEventListener('hashchange',sync);
 new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['data-front']});
 for(const type of ['play','pause','ended'])document.addEventListener(type,sync,true);
 $('#mat-terminal-input').addEventListener('input',()=>{
   if(scene?.name!=='console'||ctx.currentTime-lastKey<.036)return;
   lastKey=ctx.currentTime;
   hiss(scene,lastKey,2800,1.2,.19,.052,.0,.002);
   note(scene,lastKey,random(390,590),.072,.069,.002,190,'triangle');
 });
})();
