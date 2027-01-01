// «Наблюдатель» из Nemine-Eye. Время и геометрия анимации как в исходном рисунке.
export async function mountEye(page,signal){
  // Время указано в секундах. Геометрия задана в координатах рисунка.
  const settings = {
    blink: [2.7, 5.9],
    panic: [8.5, 15],
    duration: [1.35, 2.15],
    travelX: 76,
    travelY: 46
  };
  const screen = page.querySelector('#void-eye');
  const ctx = screen.getContext('2d',{alpha:false});
  if(!ctx)return;
  let t=0, last=0, paused=false, frameId=0;
  signal.addEventListener('abort',()=>{
    cancelAnimationFrame(frameId);
    screen.classList.remove('ready');
    screen.width=screen.height=0;
  },{once:true});
  const W=640, H=520, PI=Math.PI, TAU=2*PI;
  const {sin,cos,abs,exp,sqrt,pow,atan2,min,max,hypot}=Math;
  const clamp=x=>max(0,min(1,x));
  function smooth(a,b,t){ t=clamp((t-a)/(b-a)); return t*t*(3-2*t); }
  const sq=x=>x*x;
  const bell=x=>exp(-x*x);
  const pick=(a,b)=>a+(b-a)*Math.random();
  const between=range=>pick(...range);
  let units=1, pixels=1,centerX,centerY;
  function size(){
    const width=page.clientWidth, height=page.clientHeight;
    // Оставляем место под веками для редкого сигнала.
    units=min(width/548,height/496);
    centerX=width/2;
    centerY=height*.46;
    screen.style.top=centerY+'px';
    page.style.setProperty('--signal-top',(centerY+186*units+min(18,height*.02))+'px');
    pixels=max(0.5,min(3,units*(window.devicePixelRatio || 1)));
    screen.width=Math.round(W*pixels);
    screen.height=Math.round(H*pixels);
    screen.style.width=W*units+'px';
    screen.style.height=H*units+'px';
    ctx.setTransform(screen.width/W,0,0,screen.height/H,screen.width/2,screen.height/2);
    ctx.imageSmoothingEnabled=true;
    ctx.imageSmoothingQuality='medium';
  }
  size();

  // Стабильный рисунок волокон, складок и бликов. Периодический шум
  // замыкается вокруг радужки, поэтому на окружности нет видимого шва.
  let seed=217361;
  function rnd(){
    seed^=seed<<13; seed^=seed>>>17; seed^=seed<<5;
    return (seed>>>0)/4294967296;
  }
  const grid=Float32Array.from({length:512*512},()=>rnd()*2-1);
  function n(x,y,mask=511){
    const i=Math.floor(x), j=Math.floor(y);
    let u=x-i,v=y-j; u=u*u*(3-2*u);v=v*v*(3-2*v);
    const l=i&mask,r=(i+1)&mask,a=(j&511)<<9,b=((j+1)&511)<<9;
    return (grid[a+l]*(1-u)+grid[a+r]*u)*(1-v)
          +(grid[b+l]*(1-u)+grid[b+r]*u)*v;
  }
  function noise(x,y){
    return n(x,y)*.57+n(2.07*x+41,2.07*y)*.28+n(4.2*x,4.2*y+8)*.15;
  }
  // Во время прорисовки текстур оставляем доступными выход и микшер.
  async function layer(w,h,res,draw){
    signal.throwIfAborted();
    let slice=performance.now();
    const img=document.createElement('canvas');
    img.width=Math.round(w*res);img.height=Math.round(h*res);
    const c=img.getContext('2d');
    const data=c.createImageData(img.width,img.height);
    const buf=data.data;
    let k=0;
    for(let j=0;j<img.height;j++){
      if(j%8===0 && performance.now()-slice>12){
        if(window.scheduler?.yield)await window.scheduler.yield();
        else await new Promise(done=>setTimeout(done,0));
        signal.throwIfAborted();
        slice=performance.now();
      }
      const y=(j+.5)/res-h/2;
      for(let i=0;i<img.width;i++){
        draw((i+.5)/res-w/2,y,buf,k);
        k+=4;
      }
    }
    c.putImageData(data,0,0);
    return img;
  }
  const detail=pixels>1.5?2.25:1.5;
  // Пигмент, радиальные пучки, тонкие перемычки и тёмные лакуны.
  const iris=await layer(344,344,detail,(x,y,d,k)=>{
    const r=sqrt(x*x+y*y);
    if(r>170)return;
    if(r<42){d[k]=3;d[k+1]=1;d[k+2]=4;d[k+3]=255;return;}
    const a=atan2(y,x),u=a/TAU+.5;
    const broad=n(u*16,31,15),bundle=n(u*64,18,63);
    const whorl=noise(x*.034+12,y*.034);
    const curl=sin(a*7+1.23)*.008+sin(11*a-.6)*.005;
    const theta=u+curl*(r-95)/54+.0035*whorl+.00048*n(x*.14,y*.14);
    const fan=n(theta*128,r*.032+85,127);
    const vane=n(theta*256+.19*fan,r*.045+63,255);
    const hair=n(theta*512+.4*vane,r*.083+72,511);
    const line=n(theta*1024+.8*hair,r*.13+5);
    const weave=n(theta*64,r*.092+6,63);
    const crypt=n(theta*32,r*.065+36,31);
    const ro=145+10*broad+7*bundle+4*fan;
    const ri=80+6*broad+5*bundle+5*fan+5*whorl;
    const b=r-ri, o=ro-r;
    const body=smooth(-9,18,b)*smooth(-3,25,o);
    const rim=smooth(-16,3,b)*smooth(-14,12,o);
    const dark=smooth(-.86,.23,fan*.57+vane*.32+.31*crypt+.14*whorl);
    const ridges=.44+.26*fan+.18*vane+.14*hair+.063*line+.15*weave+.18*bundle;
    const strands=pow(max(0,(.58+.42*hair+.18*vane+.15*whorl)),3);
    const side=.5+.5*cos(a-.91);
    const light=.38+.66*side*side+.17*broad+.08*whorl;
    const breaks=smooth(-.92,-.16,crypt+.22*weave+.13*fan);
    let glow=body*(35+153*ridges+42*strands)*(.48+.52*dark)*(.52+.48*breaks);
    glow+=rim*(11+28*ridges+8*hair+6*weave);
    glow+=bell((b-2)/6)*(19+16*bundle+9*vane);
    glow+=smooth(46,84,r)*smooth(164,117,r)*(12+8*crypt);
    glow+=bell((r-105)/37)*max(0,fan+.55*vane+.39*hair-.66)*30;
    const pigment=max(0,glow*light*(.90+.20*fan+.16*vane+.11*weave));
    const grain=(rnd()-.5)*sqrt(pigment)*1.92;
    const hot=max(0,pigment-142);
    d[k]=3+pigment+grain;
    d[k+1]=1.1+.024*pigment+.18*hot+.2*grain;
    d[k+2]=4+.06*pigment+.11*hot+.3*grain;
    d[k+3]=255*smooth(168,141,r);
  });
  // Сферическая поверхность глаза. Глубокие отражения остаются под радужкой.
  const globe=await layer(512,400,1.5,(x,y,d,k)=>{
    const r=sqrt(sq(x/229)+sq(y/185));
    const cloud=noise(x*.036+1,y*.044);
    const t=n(x*.12,y*.12);
    const f=smooth(1.09,.77,r);
    const mid=bell((r-.78)/.19);
    const shadow=.55+.45*smooth(-124,95,y);
    const q=(16+12*cloud+4*t+4*n(x*.006,y*.012))*mid*shadow;
    const red=f*(q+3+2*cloud);
    d[k]=3+red;d[k+1]=1.5+.105*red;d[k+2]=4+.18*red;d[k+3]=255;
  });
  // Отражения на выпуклой роговице и прерывистый свет по краю слёзной плёнки.
  function reflection(x,y,cx,cy,angle,w,h) {
    const dx=x-cx,dy=y-cy;
    return sq((cos(angle)*dx+sin(angle)*dy)/w)+sq((cos(angle)*dy-sin(angle)*dx)/h);
  }
  const glass=await layer(492,372,1.5,(x,y,d,k)=>{
    const r=sqrt(x*x+y*y);
    if(r>233)return;
    const blot=noise(x*.065,y*.065);
    const fine=n(x*.47,y*.47);
    const w=blot*2.15+fine*.45;
    const rr=hypot(x,y*1.08)+w;
    const a=atan2(y,x);
    const broken=smooth(-.38,.49,blot+.45*n(a*30,rr*.11)+.13*fine);
    const rim=bell((rr-185)/6)*broken;
    const band=bell((rr-171)/3.3)*broken;
    let wine=(23*rim+19*band+10*bell((rr-155)/16)*broken);
    const side=reflection(x+w,y,163,80,-1.02,47,10);
    const edge=reflection(x+w,y,171,69,-.93,19,6);
    const left=reflection(x+w,y,-184,-16,1.15,27,7.6);
    const arch=reflection(x,y,-65,-105,-.30,43,3.8);
    const bright=exp(-side)*(72+68*blot)+exp(-edge)*46+exp(-left)*(53+37*blot);
    const spec=exp(-arch)*(31+24*blot)*broken;
    const veil=exp(-reflection(x,y,-47,-55,-.34,81,44))*(6+4*blot);
    const arc=bell((rr-81)/2.3)*smooth(.14,.68,n(a*14,81))*smooth(-8,-34,y)*(.46+.5*blot)*32;
    wine+=spec+arc+veil+bright+bell((rr-176)/19)*max(0,blot)*19;
    const lobe=exp(-reflection(x,y,-49,-46,-.57,16,6.5));
    const wet=lobe*(33+28*blot)+exp(-reflection(x,y,61,-5,1.49,7,3))*26;
    const fleck=max(0,(fine+.67*blot-.87))*wine*.71;
    d[k]=wine+wet+fleck;
    d[k+1]=wine*.14+bright*.15+wet*.38+veil*.6+fleck*.55;
    d[k+2]=wine*.13+bright*.14+wet*.38+veil*.83+fleck*.47;
    d[k+3]=255*smooth(233,194,r);
  });
  // Веки перекрывают глаз. Координата y отсчитывается от линии смыкания.
  const lids=await layer(544,420,1.75,(x,y,d,k)=>{
    const q=x/227;
    const upper=y<0;
    const h=pow(max(0,1-sq(q)),upper?.82:.77);
    const f=noise(x*.032+45,y*.025+63), small=n(x*.17,y*.17);
    const rough=n(x*.515,y*.58);
    const height=upper?148*(1+.06*q):141*(1+.32*q);
    const dist=abs(y)-height*h+f*3.1+small*.72+rough*.16;
    const tissue=noise(x*.078,y*.12+14);
    const border=bell((dist-1.65)/2.6);
    const tight=bell((dist-.7)/.81);
    const fade=smooth(8,78,dist);
    const shadow=upper?.9:.7;
    let alpha=smooth(-3.2,1.3,dist);
    alpha+=shadow*(1-alpha)*smooth(upper?-53:-31,3,dist);
    if(abs(q)>=1)alpha=1;
    const gleam=smooth(-.08,.54,tissue+.45*f+.16*rough);
    const edge=(upper?22:47)*(.6+.4*sin(x*.047+.6));
    let shine=gleam*edge*(border+.7*tight)+border*(upper?4:11);
    const fold=bell((dist-12-f*3)/5.5)+.72*bell((dist-26-6*f)/4.3);
    const skin=(7+f*7+small*1.5+rough+fold*(6+7*tissue))*(1-fade)*smooth(268,225,abs(x));
    shine*=smooth(230,201,abs(x))*smooth(185,151,abs(y));
    d[k]=3+skin+shine;d[k+1]=2+skin*.26+shine*.24;d[k+2]=4+skin*.36+shine*.19;
    d[k+3]=255*alpha;
  });
  // Отдельный светящийся ободок. Чёрная апертура меняет и диаметр, и форму.
  const core=await layer(144,144,3,(x,y,d,k)=>{
    const r=hypot(x,y),u=atan2(y,x)/TAU+.5;
    const fibers=n(256*u,33+r*.13,255);
    const f=noise(x*.19,y*.19);
    const R=r+f*.79+.34*fibers+.43*n(u*16,18,15);
    const band=smooth(26,19.5,R);
    const light=bell((R-17)/12);
    const torch=bell((R-17)/4.9);
    const sparks=bell((R-24)/7.3)*max(0,fibers+f)*31;
    const rim=bell((R-21)/2.3);
    const v=band*(204+18*f+7*fibers)+light*49+torch*20+52*bell(r/37)+sparks;
    d[k]=v;d[k+1]=band*(5+3*f)+torch*9+rim*4+sparks*.16;
    d[k+2]=band*8+light*4+rim*2+sparks*.15;
    d[k+3]=255*smooth(71,43,r);
  });
  function ellipse(x,y,w,h,ang,color){
    ctx.fillStyle=color;
    ctx.beginPath();ctx.ellipse(x,y,w,h,ang,0,TAU);ctx.fill();
  }
  function fog(x,y,r,stops){
    const g=ctx.createRadialGradient(x,y,0,x,y,r);
    for(const [u,c] of stops)g.addColorStop(u,c);
    ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);
  }
  const sparkles=[
    [-48,-47,4.2,1.8,-.52,.38],[-41,-50,1.2,.9,0,.51],[-57,-43,1.6,.89,-.4,.4],
    [-32,52,5,1.3,.57,.21],[-27,54,1,.65,0,.45],[62,-4,1.6,3,-.25,.25],
    [-80,-112,1.65,1.1,-.35,.49],[-86,-109,.7,.5,0,.48],
    [169,69,1.6,4,.63,.36],[165,78,1.2,1.8,.2,.39],[-185,-17,1.2,2,.8,.32]
  ];
  function pupil(radius,opening,narrow){
    ctx.save();
    ctx.scale(radius,radius);
    ctx.drawImage(core,-72,-72,144,144);
    ctx.save();
    ctx.scale(opening*(1-.74*narrow),opening*(1+.6*narrow));
    fog(0,0,16,[[0,'#030104'],[.46,'#050204'],[.61,'#0b0206'],[.7,'#210205'],
      [.8,'rgba(63,0,2,.8)'],[.94,'rgba(125,0,0,.08)'],[1,'rgba(173,0,0,0)']]);
    ctx.restore();
    fog(-1,-1.6,4.3,[[0,'rgba(255,131,112,.27)'],[.44,'rgba(255,75,77,.14)'],[1,'rgba(255,8,7,0)']]);
    ellipse(-1.35,-1.95,.86,.78,0,'rgba(255,216,190,.37)');
    ctx.restore();
  }
  const tilt=-.057, black='#030204';
  function draw(gx,gy,blink,fear,pupilScale,opening,slit,roll,shiftX,shiftY){
    ctx.fillStyle=black;ctx.fillRect(-W/2,-H/2,W,H);
    ctx.save();
    ctx.translate(shiftX,shiftY);
    const open=(1-blink)*(1+.105*fear);
    const seam=12+blink*35;
    // Вне края подвижных век полотно остаётся тёмным и в момент моргания.
    ctx.save();
    ctx.transform(1,tilt,0,1,0,seam);
    ctx.beginPath();ctx.rect(-255,-200*open,510,400*open);ctx.clip();
    ctx.transform(1,-tilt,0,1,0,-seam);
    if(open>.004){
      ctx.drawImage(globe,-256,-200,512,400);
      // Ортографическая проекция круглой радужки поворачивающегося глаза.
      const az=atan2(gy,gx), normal=sqrt(max(.4,1-(gx*gx+gy*gy)/sq(159)));
      ctx.save();
      ctx.translate(gx,gy);
      ctx.rotate(az);ctx.scale(normal,1);ctx.rotate(roll-az);
      const dilate=1+.034*(pupilScale-1)-.047*fear;
      ctx.scale(dilate,dilate);
      ctx.drawImage(iris,-172,-172,344,344);
      ctx.globalCompositeOperation='lighter';
      ctx.globalAlpha=.13+.33*fear;
      ctx.drawImage(iris,-172,-172,344,344);
      ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
      pupil(pupilScale,opening,slit);
      ctx.restore();
      ctx.save();
      ctx.translate(.14*gx,.13*gy);
      ctx.globalCompositeOperation='lighter';
      ctx.drawImage(glass,-246,-186,492,372);
      for(const [x,y,rx,ry,a,v] of sparkles){
        ellipse(x,y,rx,ry,a,'rgba(255,142,125,'+v+')');
      }
      ctx.restore();
    }
    ctx.restore();
    ctx.save();
    ctx.transform(1,tilt,0,1,0,seam);
    if(open>.004){
      ctx.drawImage(lids,-272,-210*open,544,420*open);
      if(blink>0){
        ctx.fillStyle='rgba(3,2,4,'+(.86*blink*blink)+')';
        ctx.fillRect(-273,-215,546,430);
      }
    }
    if(blink>.95){
      ctx.globalAlpha=smooth(.95,1,blink);
      ellipse(0,4,191,.82,0,'rgba(91,21,24,.4)');
      ellipse(41,6,104,.77,0,'rgba(216,60,55,.18)');
    }
    ctx.restore();
    ctx.restore();
  }

  // Движения глаза. Замедление взгляда считается по времени, независимо от частоты экрана.
  let mx=0,my=0,active=false,pressed=null;
  let gx=0,gy=0,fixX=0,fixY=0,nextLook=.82;
  let pupilSize=1,aperture=.91,nextFocus=1.5,focus=1;
  let blinkStart=-5, nextBlink=pick(2.1,3.2),blinkSpeed=1,twice=false;
  let scareStart=-20,scareDuration=1,nextScare=pick(6.6,9.3),twitchSeed=2;
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  function scare(){
    if(t-scareStart<scareDuration)return;
    scareStart=t;scareDuration=between(settings.duration);twitchSeed=pick(1,300);
    nextScare=t+scareDuration+between(settings.panic);
    nextBlink=max(nextBlink,t+scareDuration+.06);
    nextLook=t;nextFocus=t+scareDuration+.32;
    focus=pick(.95,1.18);
  }
  function animate(dt){
    const calm=motion.matches;
    if(t>=nextScare&&!calm)scare();
    const panicTime=(t-scareStart)/scareDuration;
    const fear=smooth(0,.067,panicTime)*smooth(1,.70,panicTime);
    if(t>=nextBlink){
      blinkStart=t;blinkSpeed=pick(.88,1.13);
      twice=!twice&&Math.random()<.137;
      nextBlink=t+(twice?.425:between(settings.blink));
    }
    const b=(t-blinkStart)*blinkSpeed;
    const blink=smooth(0,.098,b)*smooth(.326,.14,b);
    // Микросаккады в покое и короткие хаотичные рывки при испуге.
    if(t>=nextLook){
      fixX=pick(-1,1);fixY=pick(-1,1);
      nextLook=t+(fear>.03?pick(.062,.14):pick(.58,1.92));
    }
    if(t>=nextFocus){
      focus=pick(.68,1.38);nextFocus=t+pick(1.05,2.95);
    }
    const len=hypot(mx,my);
    const orbit=sqrt(.46*.46+len*len);
    const extra=fear*(calm?3:25);
    const rest=calm?0:active?1.12:12.8;
    const ax=(active?settings.travelX*mx/orbit:0)+fixX*(rest+extra);
    const ay=(active?settings.travelY*my/orbit:0)+fixY*(rest+extra)*.66;
    const speed=1-exp(-dt*(active?18+fear*12:12+fear*18));
    gx+=(ax-gx)*speed;gy+=(ay-gy)*speed;
    const s=t*TAU;
    const jitter=fear*(calm?.1:1);
    const shakeX=jitter*(9.6*sin(s*13.4)+6*n(51*t,twitchSeed)+3.6*sin(s*19.5));
    const shakeY=jitter*(6.5*sin(s*16.1+.4)+5*n(47*t,42+twitchSeed));
    const drift=calm?0:1-fear;
    const x=gx+shakeX+drift*(.63*sin(s*.48)+.32*sin(s*1.65));
    const y=gy+shakeY+drift*(.58*cos(s*.81)+.3*sin(s*1.97));
    const proximity=active?exp(-2.2*len):.17;
    const breath=.036*sin(2.85*t)+.024*sin(1.54*t);
    const scale=(1+.31*(focus-1)+breath+.12*proximity)*(1-fear*.32);
    const opening=.89*focus+.062*sin(t*3.4)+.26*proximity;
    pupilSize+=(scale-pupilSize)*(1-exp(-dt*(4.4+fear*30)));
    aperture+=((opening*(1-fear)+(.72+.14*sin(s*3))*fear)-aperture)*(1-exp(-dt*(6.5+fear*25)));
    const slit=fear*(.88+.12*sin(s*2.7));
    const torsion=drift*.009*sin(t*1.65)+jitter*.081*sin(65*t);
    draw(x,y,blink,fear,pupilSize,aperture,slit,torsion,shakeX*.38,shakeY*.3);
  }
  function tick(now){
    if(paused||document.hidden){last=0;frameId=0;return;}
    const dt=last?min(.065,(now-last)/1000):0;
    last=now;t+=dt;animate(dt);
    frameId=requestAnimationFrame(tick);
  }
  function resume(){
    if(!paused&&!document.hidden&&!frameId){last=0;frameId=requestAnimationFrame(tick);}
  }
  function aim(e){
    if(!e.isPrimary)return;
    active=true;
    mx=(e.clientX-centerX)/(units*248);
    my=(e.clientY-centerY)/(units*209);
    if(pressed&&hypot(e.clientX-pressed[0],e.clientY-pressed[1])>9)pressed=null;
  }
  function leave(){active=false;pressed=null;}
  function syncFrame(){
    if(paused||document.hidden){
      cancelAnimationFrame(frameId);
      frameId=0;last=0;
      leave();
    }else resume();
  }
  page.addEventListener('pointermove',aim,{signal});
  page.addEventListener('pointerdown',e=>{
    if(e.isPrimary&&e.button===0&&!e.target.closest('.void-controls')){
      aim(e);pressed=[e.clientX,e.clientY];
    }
  },{signal});
  page.addEventListener('pointerup',e=>{
    if(!e.isPrimary)return;
    if(pressed&&!paused&&!e.target.closest('.void-controls'))scare();
    pressed=null;
    if(e.pointerType!=='mouse')active=false;
  },{signal});
  page.addEventListener('pointerleave',leave,{signal});
  page.addEventListener('pointercancel',leave,{signal});
  window.addEventListener('blur',leave,{signal});
  window.addEventListener('resize',()=>{size();animate(0);},{signal});
  document.addEventListener('visibilitychange',syncFrame,{signal});
  window.addEventListener('keydown',e=>{
    if(e.repeat||e.metaKey||e.altKey||e.ctrlKey||e.defaultPrevented)return;
    if(document.querySelector('dialog[open]')||e.target.closest('input,textarea,select,[contenteditable]'))return;
    if(e.code==='Space'&&!e.target.closest('.void-controls')){
      e.preventDefault();
      if(!paused)scare();
    }
    if(e.code==='KeyP'){paused=!paused;syncFrame();}
  },{signal});
  if(page.clientWidth!==centerX*2||page.clientHeight*.46!==centerY)size();
  animate(0);
  screen.classList.add('ready');
  resume();
}
