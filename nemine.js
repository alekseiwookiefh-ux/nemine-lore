(()=>{
 const root=document.documentElement,home=document.querySelector('#home');
 const canvas=document.querySelector('#code-heart'),ctx=canvas.getContext('2d');
 const buttons=home.querySelectorAll('[data-view]');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const alphabet='0101ABCDEF78901<>/{}01';
 const glyph=()=>alphabet[Math.floor(Math.random()*alphabet.length)];
 let width,height,size,font,points=[],dust=[],frame,last=0;
 let cursor=null;
 function active(){
   return root.dataset.front==='nemine' && home.classList.contains('active') && !document.hidden && onscreen;
 }
 let onscreen=true;
 function prepare(){
   width=canvas.clientWidth;height=canvas.clientHeight;
   if(!width||!height)return;
   const ratio=Math.min(devicePixelRatio,1.75);
   canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);
   ctx.setTransform(ratio,0,0,ratio,0,0);
   size=Math.min(width*.393,height*.46);
   font=Math.max(7.5,size/22);
   points=[];dust=[];
   // Curved horizontal rings of code, compressed into a solid at the tip.
   const step=font/size;
   for(let x=-.999;x<1;x+=step*.69){
     const a=Math.abs(x),curve=Math.sqrt(1-a*a);
     const top=-.28-.58*Math.sqrt(4*a*(1-a));
     const bottom=-.28+1.28*Math.pow(1-a,.78);
     const radius=(bottom-top)/2;
     const count=Math.ceil(radius*Math.PI*1.58/step);
     for(let i=0;i<count;i++){
       const angle=(i+Math.random()*.18)*Math.PI*2/count;
       const z=Math.sin(angle);
       points.push({x,y:top+radius*(1-Math.cos(angle)),z:z*curve,phase:Math.random()*6.28,
         bright:Math.random(),char:glyph(),dx:0,dy:0});
     }
   }
   points.sort((a,b)=>a.z-b.z);
   for(let i=0;i<190;i++)dust.push({x:Math.random()*width,y:Math.random()*height,k:Math.random(),char:glyph()});
 }
 function draw(now){
   frame=0;
   if(!active()||!size)return;
   if(now-last<30){frame=requestAnimationFrame(draw);return}
   last=now;
   const t=reduce.matches?0:now*.001;
   const beat=1+.014*Math.sin(t*3.7)+.012*Math.pow(Math.max(0,Math.sin(t*3.7)),8);
   const yaw=.13*Math.sin(t*.72),roll=.045*Math.cos(t*.64);
   const cx=width*.5,cy=height*.482+size*.022*Math.sin(t*1.3);
   const range=Math.min(92,size*.36);
   ctx.clearRect(0,0,width,height);
   ctx.textAlign='center';ctx.textBaseline='middle';
   ctx.font='500 '+font*.83+'px monospace';
   ctx.fillStyle='#ff2643';
   for(const d of dust){
     const y=height-((d.y+t*10*(.2+d.k))%height);
     ctx.globalAlpha=d.k*.5*Math.sin(Math.PI*d.x/width)*Math.sin(Math.PI*y/height);
     if(d.k>.84)ctx.fillText(d.char,d.x,y);else ctx.fillRect(d.x,y,1.6,1.6);
   }
   ctx.font='bold '+font+'px monospace';
   ctx.globalCompositeOperation='lighter';

   for(const p of points){
     const x=cx+size*beat*(p.x+p.z*yaw*.55);
     const y=cy+size*beat*(p.y+p.z*roll+.009*Math.sin(p.x*9+t*2));
     let tx=0,ty=0;
     if(cursor){
       const vx=x-cursor.x,vy=y-cursor.y,r=Math.hypot(vx,vy);
       if(r<range){
         const theta=Math.atan2(vy,vx)+.26*(1-r/range);
         const push=(range-r)*(1+.17*p.bright);
         tx=push*Math.cos(theta);ty=push*Math.sin(theta);
       }
     }
     const speed=reduce.matches ? 1 : (tx || ty ? .31 : .14);
     p.dx+=(tx-p.dx)*speed;p.dy+=(ty-p.dy)*speed;

     const rim=Math.max(0,1-Math.abs(p.z)*3);
     const shine=Math.max(0,Math.sin(p.x*4+p.y*3-t*1.5));
     ctx.globalAlpha=Math.min(1,(p.z<0 ? .15 : .69)+rim*.35)*(.5+.49*p.bright);
     ctx.fillStyle=p.z<0?'#9e0018':rim>.66||p.bright>.89&&shine>.79?'#ff786e':shine>.6?'#ff1839':'#e80020';
     if(!reduce.matches&&Math.random()<.006)p.char=glyph();
     ctx.fillText(p.char,x+p.dx,y+p.dy);
   }
   ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
   if(!reduce.matches)frame=requestAnimationFrame(draw);
 }
 function wake(){if(active()&&!frame)frame=requestAnimationFrame(draw)}
 function sync(){
   cancelAnimationFrame(frame);frame=0;cursor=null;
   buttons.forEach(b=>b.setAttribute('aria-pressed',String(root.dataset.front===b.dataset.view)));
   if(active()){prepare();wake()}
 }
 buttons.forEach(b=>b.addEventListener('click',()=>{
   root.dataset.front=b.dataset.view;
   try{localStorage.setItem('nemine.front',b.dataset.view)}catch{}
   sync();
 }));
 canvas.addEventListener('pointermove',e=>{
   const r=canvas.getBoundingClientRect();
   cursor={x:e.clientX-r.left,y:e.clientY-r.top};wake();
 });
 for(const event of ['pointerleave','pointercancel','pointerup'])canvas.addEventListener(event,()=>{cursor=null;wake()});
 new IntersectionObserver(([entry])=>{onscreen=entry.isIntersecting;sync()}).observe(canvas);
 new ResizeObserver(sync).observe(canvas);
 window.addEventListener('hashchange',sync);
 document.addEventListener('visibilitychange',sync);
 reduce.addEventListener('change',sync);
 sync();
})();
