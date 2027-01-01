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
 // Mixer controls live inside the existing sound settings in either theme.
 const controls=[
   ['master','Общая громкость',80],['music','Фоновая музыка',72],
   ['ambient','Окружающая среда',72],['voices','Голоса и шёпот',80],
   ['alerts','Уведомления',80],['ui','Звуки интерфейса',58],
   ['space','Пространственный звук',75]
 ];
 const mixer=document.createElement('fieldset');
 mixer.id='sound-mixer';
 mixer.innerHTML='<legend>Микшер</legend>';
 const levels={},channels={},spatial=new Set();
 const volume=k=>levels[k]/100;
 for(const [id,title,initial] of controls){
   const key='nemine.mix.'+id,stored=read(key);
   levels[id]=stored!==null && /^([0-9]{1,2}|100)$/.test(stored)?Number(stored):initial;
   const row=document.createElement('label');
   row.innerHTML='<span>'+title+'</span><output aria-hidden="true"></output><input type="range" min="0" max="100" aria-label="'+title+'">';
   const input=row.querySelector('input');
   function refresh(){
     input.value=levels[id];
     row.querySelector('output').textContent=input.value+'%';
     input.setAttribute('aria-valuetext',input.value+'%');
     input.style.setProperty('--level',input.value+'%');
     if(!ctx)return;
     if(id==='master')applyVolume();
     else if(id==='space')spatial.forEach(updateSpace);
     else channels[id].gain.setTargetAtTime(volume(id),ctx.currentTime,.025);
   }
   input.oninput=()=>{levels[id]=input.valueAsNumber;save(key,input.value);refresh()};
   window.addEventListener('storage',e=>{if(e.key===key){levels[id]=e.newValue===null?initial:Number(e.newValue);refresh()}});
   mixer.append(row);refresh();
 }
 toggle.closest('label').after(mixer);
 mixer.disabled=!toggle.checked;
 function applyVolume(){
   if(ctx)master.gain.setTargetAtTime(toggle.checked&&!document.hidden ? .8*volume('master') : 0,ctx.currentTime,.03);
 }
 function updateSpace(pair){
   const amount=volume('space');
   pair.wet.gain.setTargetAtTime(amount,ctx.currentTime,.05);
   pair.dry.gain.setTargetAtTime(1-amount,ctx.currentTime,.05);
 }
 function orbit(s,out,speed,phase){
   if(!ctx.createPanner)return out;
   const input=ctx.createGain(),p=ctx.createPanner();
   p.panningModel='HRTF';
   p.distanceModel='inverse';
   const pair={wet:makeGain(out,volume('space')),dry:makeGain(out,1-volume('space'))};
   spatial.add(pair);s.pairs.push(pair);
   input.connect(pair.dry);input.connect(p);p.connect(pair.wet);
   function move(){
     const angle=(ctx.currentTime-s.started)*speed+phase;
     p.positionX.setTargetAtTime(Math.sin(angle),ctx.currentTime,.065);
     p.positionZ.setTargetAtTime(-Math.cos(angle),ctx.currentTime,.065);
     p.positionY.setTargetAtTime(.17*Math.sin(angle*.75),ctx.currentTime,.065);
   }
   move();s.orbits.push(move);
   return input;
 }
 function track(s,k){
   return {...s,bus:s.routes[k]};
 }
 function newScene(name){
   const s={name,nodes:new Set(),jobs:new Set(),syllable:0,started:ctx.currentTime,
     fades:[],routes:{},pairs:[],orbits:[]};
   for(const k of ['ambient','music','voices','ui']){
     const f=makeGain(channels[k],k==='ui'?1:0);
     if(k!=='ui'){f.gain.setValueAtTime(0,ctx.currentTime);f.gain.linearRampToValueAtTime(1,ctx.currentTime+2.5)}
     s.fades.push(f);s.routes[k]=f;
   }
   s.routes.wind=orbit(s,s.routes.ambient,.41,-1.2);
   s.routes.speech=orbit(s,s.routes.voices,.93,-1.65);
   s.bus=s.routes.ambient;
   s.motion=setInterval(()=>s.orbits.forEach(fn=>fn()),80);
   return s;
 }
 // Each route visit gets one roll, independent of playback and tab visibility.
 const secrets={
   chapter1:1,chapter2:2,'character-arthur':2,'character-archons':3,
   'character-slyder':3,'character-jack':4,'winter-lore':5,'winter-nemine':5
 };
 let visited='',rare=0;
 async function whisper(s,id){
   try{
     const response=await fetch('assets/echo-'+id+'.wav');
     if(!response.ok)return;
     const buffer=await ctx.decodeAudioData(await response.arrayBuffer());
     if(scene!==s||document.hidden||!toggle.checked)return;
     const v=track(s,'speech');
     for(const [delay,amp] of [[0,.62],[.29,.14],[.58,.052]]){
       const clip=ctx.createBufferSource();
       clip.buffer=buffer;clip.playbackRate.value=id===5 ? .77 : .86;
       source(v,clip,makeGain(v.bus,amp),ctx.currentTime+delay);
     }
   }catch{ /* A missing optional clip never interrupts the background. */ }
 }
 function once(s,seconds,fn){
   const id=setTimeout(()=>{s.jobs.delete(id);if(scene===s)fn(ctx.currentTime+.025)},seconds*1000);
   s.jobs.add(id);
 }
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
   limiter.connect(ctx.destination);master=makeGain(limiter,.8*volume('master'));
   for(const k of ['music','ambient','voices','alerts','ui'])channels[k]=makeGain(master,volume(k));
   noise=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate);
   const samples=noise.getChannelData(0);
   for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
   ctx.onstatechange=()=>{sync();chime()};
 }
 function source(s,node,out,at,end){
   node.connect(out);
   s.nodes.add(node);
   node.onended=()=>{s.nodes.delete(node);node.disconnect()};
   node.endAt=end;
   if(node.buffer===noise)node.start(at,random(0,3));else node.start(at);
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
 // Play each available recording once per shuffle, even across a scene restart.
 const playedVoidLines=new Set();
 let lastVoidLine=0;
 function voidVoices(s,decode){
   const lines=[];
   for(const id of [1,2,3,4]){
     decode('voice-'+id).then(buffer=>{
       if(scene===s)lines.push({id,buffer});
     }).catch(()=>{ /* One missing voice must not silence the other tracks. */ });
   }
   repeat(s,at=>{
     if(!document.hidden&&toggle.checked&&ctx.state==='running'&&lines.length){
       if(lines.every(line=>playedVoidLines.has(line.id)))playedVoidLines.clear();
       const choices=lines.filter(line=>!playedVoidLines.has(line.id)&&line.id!==lastVoidLine);
       if(choices.length){
         const {id,buffer}=choices[Math.floor(Math.random()*choices.length)];
         const clip=ctx.createBufferSource();
         clip.buffer=buffer;
         source(s,clip,s.routes.speech,at);
         playedVoidLines.add(id);
         lastVoidLine=id;
       }
     }
     return 60;
   },60);
 }
 function bell(s,t,hz,amp,len){
   [1,2.01,2.73,4.08].forEach((ratio,i)=>note(s,t,hz*ratio,len/(1+i*.32),amp/(1+i*1.6)));
 }
 function chime(){
   if(!pending||!ctx||ctx.state!=='running'||!toggle.checked||document.hidden)return;
   const id=pending;pending='';
   if(read(bellKey)===id)return;
   save(bellKey,id);
   const s={bus:channels.alerts,nodes:new Set()},t=ctx.currentTime+.025;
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
 // Acoustic sketches: each score has its own progression, rhythm and timbre.
 const hz=m=>440*2**((m-69)/12);
 const choose=list=>list[Math.floor(Math.random()*list.length)];
 function crackle(s,amp=.09){
   repeat(s,t=>{
     hiss(s,t,random(650,3500),1.8,amp*random(.5,1.3),random(.045,.32));
     if(Math.random()<.36)hiss(s,t+.064,3600,1,amp*.55,.067);
     return random(.1,.59);
   });
 }
 function wind(s,f=290){
   const w=track(s,'wind');
   hiss(w,ctx.currentTime,f,.85,.24,0,.047);
   hiss(w,ctx.currentTime,f*2.7,2.4,.095,0,.09);
 }
 function paper(s,t){
   hiss(s,t,2100,.8,.08,.57,0,.19);
   hiss(s,t+.19,4100,1.1,.05,.39,0,.08);
   note(s,t+.36,160,.12,.037,.006,80);
 }
 function coins(s,t){
   for(let i=0;i<3;i++)bell(s,t+i*.115,[1690,2010,2610][i],.026,.52);
 }
 function wood(s,t){
   for(let i=0;i<7;i++)note(s,t+i*.087,310+i*24,.26,.024,.024,380+i*13,'triangle');
   hiss(s,t,680,2,.08,.95,0,.16);
 }
 function hooves(s,t){
   const w=track(s,'wind');
   for(let i=0;i<7;i++){
     const at=t+i*.58,amp=.026+i*.024;
     for(const d of [0,.1,.32,.39]){
       note(w,at+d,158,.16,amp,.004,61);
       note(w,at+d,410,.08,amp*.26,.003,280);
       hiss(w,at+d,880,1.5,amp*.58,.09);
     }
   }
 }
 function laugh(s,t){
   const v=track(s,'speech');
   for(let i=0;i<6;i++){
     const f=154-i*9+random(-5,5);
     for(const [echo,gain] of [[0,1],[.42,.4],[.84,.17]]){
       const at=t+i*.29+echo;
       hiss(v,at,1050,1.6,.097*gain,.29,0,.045);
       for(let k=1;k<=9;k++)note(v,at+.028,k*f,.32,gain*(k===5 ? .053 : .069/k),.047,k*f*.68);
     }
   }
 }
 function awakening(s,t){
   for(const f of [38,54,77,111])note(s,t,f,9,.087,2.3,f*1.53,'triangle');
   hiss(track(s,'wind'),t,220,.9,.48,8,0,2.7);
   bell(s,t+2.6,96,.105,6);
 }
 function pads(s,chords,style='strings',seconds=6){
   const m=track(s,'music'),v=track(s,'speech');
   let bar=0;
   repeat(s,t=>{
     const chord=chords[bar++%chords.length];
     chord.forEach((n,i)=>{
       const f=hz(n),amp=.054/(1+i*.22),len=seconds*1.9;
       note(m,t,f,len,amp,seconds*.3,f,style==='strings'?'triangle':'sine');
       note(m,t,f*1.004,len,amp*.58,seconds*.36,f*.999);
       if(style==='organ'){
         [2,3,4,6].forEach(k=>note(m,t,f*k,len,amp*1.1/k,1));
       }
       if(style==='choir'||style==='organ'){
         const pitch=f<150?f*2:f;
         for(let k=1;k<8;k++){
           const a=.026*(.7/k+Math.exp(-(((pitch*k-740)/170)**2)));
           note(v,t+i*.13,pitch*k,len,a,1.65,pitch*k*1.007);
           note(v,t+i*.13+.51,pitch*k*.997,len,a*.42,1.6);
         }
       }
     });
     return seconds;
   });
 }
 function tune(s,notes,step,style){
   let bar=0;
   const m=track(s,'music');
   repeat(s,t=>{
     const line=notes[bar++%notes.length];
     line.forEach((n,i)=>{
       if(!n)return;
       const at=t+i*step,f=hz(n);
       if(style==='chip'){
         note(m,at,f,step*.95,.046,.008,f,'square');
         if(i%2===0)note(m,at,f/4,step*1.8,.062,.007,f/4,'triangle');
       }else if(style==='bells'){
         bell(m,at,f,.047,2.3);
         note(m,at,f/2,2.9,.047,.08);
       }else{
         const lute=style==='lute';
         const length=lute?1.85:5.6;
         for(const [k,a] of [[1,.104],[2,.041],[3,.026],[4,.011]])
           note(m,at,f*k*(1+k*.00032),length/k,a,lute ? .004 : .013);
         if(!lute)note(m,at,f*.998,5.8,.06,.018);
         else hiss(m,at,1700,1.8,.024,.07);
       }
     });
     return step*line.length;
   });
 }
 const minor=[[38,45,53,62],[34,41,50,57],[36,43,52,60],[33,40,49,57]];
 const sky=[[36,43,55,62],[32,39,55,60],[39,46,58,65],[34,41,53,60]];
 const tavern=[[50,57,62,65,69,65,62,57],[48,55,60,64,67,64,60,55],[46,53,58,62,65,62,58,53],[45,52,57,61,64,61,57,52]];
 function warp(s,t){
   const w=track(s,'wind');
   hiss(w,t,1450,3,.19,1.4,0,.32);
   for(let j=0;j<5;j++)note(w,t+j*.06,1040+j*107,1.1,.028,.08,100+j*23);
   note(w,t+.4,66,1.55,.16,.05,38);
 }
 function sparkle(s,t){
   [81,88,93,96,100].forEach((n,i)=>bell(s,t+i*.107,hz(n),.042,1.9));
 }
 const extra={
   chapter1(s){
     wind(s);crackle(s);
     tune(s,[[50,0,57,65,64,0,60,0],[46,0,53,62,57,0,53,0],[45,52,0,61,64,0,57,0]],1.07,'piano');
     repeat(s,t=>{hiss(track(s,'wind'),t,3200,1.7,.085,2,0,.45);return random(2,6)},1);
     repeat(s,t=>{
       for(let i=0;i<2;i++){
         const a=t+i*.64;
         note(s,a,645,.59,.026,.097,410,'sawtooth');hiss(s,a,1300,3,.092,.55,0,.08);
       }
       return random(19,34);
     },5);
     repeat(s,t=>{hooves(s,t);return random(32,53)},14);
     repeat(s,t=>{laugh(s,t);return random(36,55)},25);
     repeat(s,t=>{awakening(s,t);return random(40,60)},random(40,60));
   },
   'nekompani-war'(s){
     pads(s,[[26,33,38,41],[22,29,34,41],[24,31,36,43],[21,28,33,40]],'strings',4.8);
     crackle(s,.068);
     repeat(s,t=>{
       for(let i=0;i<8;i++){
         const at=t+i*.6;
         note(s,at,116,.62,i%4===0 ? .19 : .1,.005,44);
         hiss(s,at+.06,195,.68,.22,.34);
         hiss(s,at+.105,950,1,.071,.22);
         if(i%4===3)for(let j=0;j<4;j++)hiss(s,at+j*.12,1690,1.3,.072,.12);
       }
       return 4.8;
     });
     repeat(s,t=>{
       hiss(s,t,134,.64,.35,2.3,0,.08);bell(s,t+.41,731,.031,1.4);
       hiss(s,t+.43,2800,2,.08,.24);return random(4,9);
     },2);
     repeat(s,t=>{
       for(const k of [1,2,3,4])note(s,t,98*k,5,.102/k,.64,100*k,'triangle');
       return random(23,41);
     },10);
   },
   'dragon-egg'(s){
     pads(s,sky,'air',8);wind(s,116);
     repeat(s,t=>{bell(s,t,choose([659,988,1318]),.04,6);return random(3,7)},1);
     repeat(s,t=>{warp(s,t);return random(11,24)},5);
     repeat(s,t=>{voice(track(s,'speech'),t,true);return random(19,31)},9);
     repeat(s,t=>{
       hiss(s,t,290,1,.35,4,0,.65);
       for(let k=1;k<7;k++)note(s,t,92*k,4,.07/k,.55,38*k,'sawtooth');
       return random(24,43);
     },15);
     repeat(s,t=>{warp(s,t);awakening(s,t+.45);return random(39,60)},33);
   },
   pepebrawl(s){
     tune(s,[[72,76,79,0,81,79,76,74],[77,81,84,81,79,0,76,72],[69,72,76,79,81,0,84,83],[79,76,74,71,72,0,0,0]],.235,'chip');
     repeat(s,t=>{
       for(let i=0;i<12;i++)hiss(s,t+i*.052,random(2200,4300),1.3,.08,.08);
       hiss(s,t+.9,1240,.8,.17,.12);note(s,t+.91,188,.15,.096,.004,72);
       return random(6,11);
     },1);
     repeat(s,t=>{coins(s,t);for(let j=0;j<7;j++)note(s,t+.7+j*.11,440+j*78,.17,.032,.004,490+j*78,'square');return random(11,18)},5);
     repeat(s,t=>{[440,415,392,294].forEach((f,i)=>note(s,t+i*.23,f,.44,.045,.02,f*.84,'sawtooth'));return random(28,50)},19);
   },
   'phantom-plague'(s){
     repeat(s,t=>{
       const rising=Math.min(1,(t-s.started)/60);
       for(const f of [55,58,110,118,233])note(track(s,'music'),t,f,9,.012+.031*rising,1.8,f*(1+rising*.025));
       return 4;
     });
     repeat(s,t=>{
       note(s,t,84,.53,.22,.018,38);note(s,t+random(.15,.32),90,.29,.13,.012,55);
       return random(.81,1.77);
     });
     repeat(s,t=>{
       const v=track(s,'speech');
       hiss(v,t,780,1.3,.22,2.25,0,.83);hiss(v,t+1.66,487,1.5,.26,2.3,0,.62);return random(4,6);
     });
     repeat(s,t=>{
       const v=track(s,'speech');
       for(const d of [0,.32]){hiss(v,t+d,820,.8,.28,.45,0,.031);note(v,t+d,170,.29,.059,.023,80,'sawtooth')}
       return random(13,26);
     },6);
     repeat(s,t=>{
       const w=track(s,'wind');
       for(let i=0;i<6;i++)hiss(w,t+i*.38,315,.61,.41,.48,0,.085);
       note(w,t+1.2,1440,2,.034,.38,446,'triangle');wood(s,t+3);return random(12,23);
     },3);
   },
   treasure(s){
     wind(s,325);tune(s,tavern,.45,'lute');
     repeat(s,t=>{paper(s,t);return random(7,14)},1);
     repeat(s,t=>{wood(s,t);note(s,t+.8,128,.28,.14,.01,50);coins(s,t+1);return random(17,26)},4);
   },
   'newyear-gifts'(s){
     wind(s,151);crackle(s,.073);
     tune(s,[[72,76,79,84,83,79,76,0],[77,81,84,88,86,84,81,0],[74,77,81,86,84,83,79,0],[76,79,84,79,76,72,0,0]],.61,'bells');
     repeat(s,t=>{for(let i=0;i<10;i++)bell(track(s,'wind'),t+i*.31,random(1200,2070),.021,.8);return random(15,23)},3);
     repeat(s,t=>{for(let i=0;i<4;i++)hiss(s,t+i*.21,3200,1.4,.08,.39,0,.08);return random(9,16)},7);
   },
   chapters(s){repeat(s,t=>{paper(s,t);return random(7,13)},.4)},
   events(s){
     pads(s,[[38,45,53,62],[41,48,57,65],[36,43,52,60],[43,50,58,67]],'strings',4);
     repeat(s,t=>{
       const m=track(s,'music');
       [50,57,62,65,64,60,57,52].forEach((n,i)=>{
         note(m,t+i*.5,hz(n),1.6,.063,.14,hz(n),'triangle');
         if(!(i%2))note(m,t+i*.5,112,1,.16,.01,40);
       });return 4;
     });
   },
   materials(s){
     hiss(s,ctx.currentTime,175,1,.083,0,.03);
     repeat(s,t=>{paper(s,t);wood(s,t+3);return random(12,21)},1);
   },
   characters(s){pads(s,minor,'choir',6)},
   'player-history'(s){
     tune(s,tavern,.36,'lute');crackle(s,.046);
     repeat(s,t=>{voice(track(s,'speech'),t,false);bell(s,t+2,880,.02,.63);return random(6,10)},2);
   },
   'player-reygar'(s){
     wind(s,352);
     repeat(s,t=>{wood(s,t);for(const d of [1.4,1.87,2.34]){note(s,t+d,182,.24,.11,.004,81);hiss(s,t+d,1100,.85,.13,.12)}return random(7,13)},1);
   },
   'character-jack'(s){
     crackle(s,.135);hiss(s,ctx.currentTime,188,.72,.21,0,.11);
     repeat(s,t=>{laugh(s,t);return random(16,29)},2);
     repeat(s,t=>{hooves(s,t);return random(21,33)},9);
   },
   'character-arthur'(s){pads(s,sky,'choir',7);repeat(s,t=>{warp(s,t);return random(12,22)},4)},
   'character-archons'(s){pads(s,sky,'organ',6)},
   'character-slyder'(s){
     repeat(s,t=>{sparkle(s,t);note(s,t,63,2,.1,.04,112);return random(4,8)},.6);
     repeat(s,t=>{warp(s,t);return random(9,16)},3);
   },
   gacha(s){repeat(s,t=>{sparkle(s,t);bell(s,t+2,659,.037,4);return random(5,9)},.4)}
 };
 const play={
   ...extra,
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
     const m=track(s,'music');
     const harmony=[[38,45,53,60],[34,41,50,57],[36,43,52,55],[33,40,49,55]];
     const melody=[[74,69,65,64],[65,69,72,70],[67,64,62,60],[61,64,69,73]];
     const hz=n=>440*2**((n-69)/12);
     let i=0;
     repeat(s,t=>{
       harmony[i].forEach((n,j)=>{
         note(m,t,hz(n),11,.068/(1+j*.35),1.65);
         note(m,t,hz(n)*1.003,10,.031,2.1);
       });
       melody[i].forEach((n,j)=>{
         const at=t+[.12,1.75,2.65,4.45][j];
         note(m,at,hz(n),4,.071,.065);
         note(m,at,hz(n)*2,2.3,.012,.018);
         note(m,at+.39,hz(n)*.998,4.6,.021,.12);
       });
       i=(i+1)%4;return 6.6;
     });
   },
   chapter2(s){
     hiss(track(s,'wind'),ctx.currentTime,320,1.2,.27,0,.083);
     hiss(track(s,'wind'),ctx.currentTime,110,.7,.24,0,.052);
     repeat(s,t=>{
       hiss(s,t,random(670,3400),1.4,random(.03,.14),random(.04,.22));
       return random(.08,.61);
     });
     repeat(s,t=>{voice(track(s,'speech'),t,false);return random(10,17)},3.6);
   },
   winter(s){
     hiss(track(s,'wind'),ctx.currentTime,450,1,.25,0,.074);
     hiss(track(s,'wind'),ctx.currentTime,1270,3,.13,0,.117);
     hiss(track(s,'wind'),ctx.currentTime,175,.8,.28,0,.041);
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
   async void(s){
     // Both 32 s stems include their own crossfades and wrap-around tails.
     // Start on the same audio frame to avoid drift between music and effects.
     async function decode(name){
       const response=await fetch('assets/void-'+name+'.mp3');
       if(!response.ok)throw new Error('Missing audio: '+name);
       return ctx.decodeAudioData(await response.arrayBuffer());
     }
     voidVoices(s,decode);
     const [box,metal]=await Promise.allSettled([decode('lullaby'),decode('scrape')]);
     if(scene!==s||document.hidden||!toggle.checked||ctx.state!=='running')return;
     const at=ctx.currentTime+.05;
     function loop(buffer,bus,level){
       const clip=ctx.createBufferSource();
       clip.buffer=buffer;
       clip.loop=true;
       clip.loopEnd=Math.min(32,buffer.duration);
       const out=makeGain(bus,0);
       out.gain.setValueAtTime(0,at);
       out.gain.linearRampToValueAtTime(level,at+.8);
       source(s,clip,out,at);
       return out;
     }
     if(box.status==='fulfilled')loop(box.value,s.routes.music,.60);
     if(metal.status==='fulfilled'){
       const scrape=loop(metal.value,s.routes.ambient,.46);
       const echo=ctx.createDelay(1);
       echo.delayTime.value=.43;
       scrape.connect(echo);
       echo.connect(makeGain(s.routes.wind,.24));
     }else{
       // Maintain the eerie room tone if the effects file is unavailable.
       repeat(s,t=>{
         hiss(track(s,'wind'),t,1370,4,.09,4,0,1.3);
         note(s,t,85,5,.06,1.4,42,'triangle');
         return 8;
       });
     }
   },
   console(s){
     for(const [hz,volume] of [[55,.047],[110.4,.022],[221,.007]]){
       const hum=ctx.createOscillator();hum.frequency.value=hz;
       source(s,hum,makeGain(s.bus,volume),ctx.currentTime);
     }
   }
 };
 function stop(seconds=2.5){
   if(!scene)return;
   const old=scene;scene=null;
   clearInterval(old.motion);
   old.jobs.forEach(id=>clearTimeout(id));
   const now=ctx.currentTime;
   for(const f of old.fades){
     const level=f.gain.value;
     f.gain.cancelScheduledValues(now);
     f.gain.setValueAtTime(level,now);
     f.gain.linearRampToValueAtTime(0,now+seconds);
   }
   for(const node of old.nodes){
     if(!node.endAt||node.endAt>now+seconds)node.stop(now+seconds);
   }
   setTimeout(()=>{
     old.fades.forEach(f=>f.disconnect());
     old.pairs.forEach(pair=>spatial.delete(pair));
   },seconds*1000+100);
 }
 function sync(){
   const page=$('.page.active')?.id;
   const name=page==='home'?document.documentElement.dataset.front:
     ['winter-nemine','winter-lore','winter-mechanics'].includes(page)?'winter':
     ['treasure-hunt','treasure-riddles','treasure-mechanics'].includes(page)?'treasure':page;
   const visit=page==='home'?name:page;
   const changed=visited!==visit;
   if(changed){
     visited=visit;
     rare=secrets[visit]&&Math.random()<.03?secrets[visit]:0;
   }
   if(!ctx)return;
   const paused=document.hidden||!toggle.checked||ctx.state!=='running'||
     [...document.querySelectorAll('.page.active video')].some(v=>!v.paused);
   if(paused){stop(.1);return}
   if(!Object.hasOwn(play,name)){stop();return}
   const fresh=scene?.name!==name;
   if(fresh){
     stop();
     scene=newScene(name);
     play[name](scene);
   }
   if(page==='treasure-riddles'&&(changed||fresh)&&!scene.riddles){
     sparkle(track(scene,'ui'),ctx.currentTime+.15);
     scene.riddles=true;
   }
   if(page!=='treasure-riddles')scene.riddles=false;
   if(rare){
     const id=rare;rare=0;
     once(scene,3.2,()=>{if(visit===visited)whisper(scene,id)});
   }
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
   mixer.disabled=!toggle.checked;applyVolume();
   if(toggle.checked&&!document.hidden)start();else stop(.08);
 }
 toggle.onchange=()=>{save(storageKey,toggle.checked?'on':'off');apply()};
 window.addEventListener('storage',e=>{
   if(e.key===storageKey){toggle.checked=e.newValue!=='off';mixer.disabled=!toggle.checked;if(ctx)apply()}
 });
 for(const type of ['click','keydown'])document.addEventListener(type,unlock,true);
 document.addEventListener('visibilitychange',()=>{if(ctx)apply()});
 window.addEventListener('hashchange',sync);
 new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['data-front']});
 for(const type of ['play','pause','ended'])document.addEventListener(type,sync,true);
 let lastClick=-1;
 document.addEventListener('click',e=>{
   if(!ctx||!toggle.checked||ctx.state!=='running'||document.hidden||!e.target.closest('button,a')||ctx.currentTime-lastClick<.07)return;
   lastClick=ctx.currentTime;
   const ui={bus:channels.ui,nodes:new Set()};
   note(ui,lastClick,710,.11,.035,.004,460);
   hiss(ui,lastClick,2300,1.3,.038,.048);
 },true);
 $('#mat-terminal-input').addEventListener('input',()=>{
   if(scene?.name!=='console'||ctx.currentTime-lastKey<.036)return;
   lastKey=ctx.currentTime;
   const ui=track(scene,'ui');
   hiss(ui,lastKey,2800,1.2,.19,.052,.0,.002);
   note(ui,lastKey,random(390,590),.072,.069,.002,190,'triangle');
 });
})();
