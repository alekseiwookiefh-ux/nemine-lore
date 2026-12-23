(()=>{
 const reduce=matchMedia('(prefers-reduced-motion:reduce)')
 const root=document.documentElement
 function lens(id){
  // Rounded capsule distance field. Refract at the rim, keep the centre readable.
  const c=document.createElement('canvas'),g=c.getContext('2d')
  c.width=240;c.height=100
  const pixels=g.createImageData(240,100)
  for(let y=0;y<100;y++)for(let x=0;x<240;x++){
   const dx=x<50?x-50:x>190?x-190:0,dy=y-50,r=Math.hypot(dx,dy)||1
   const power=Math.max(0,1-Math.abs(r-42)/15)**1.4
   pixels.data.set([128-117*power*dx/r,128-108*power*dy/r,128,255],(y*240+x)*4)
  }
  g.putImageData(pixels,0,0)
  document.body.insertAdjacentHTML('beforeend','<svg aria-hidden="true" width="0" height="0" style="position:absolute;pointer-events:none"><filter id="'+id+'" color-interpolation-filters="sRGB" x="0%" y="0%" width="100%" height="100%"><feImage href="'+c.toDataURL()+'" result="lens" width="100%" height="100%" preserveAspectRatio="none"/><feDisplacementMap in="SourceGraphic" in2="lens" scale="10" xChannelSelector="R" yChannelSelector="G"/></filter></svg>')
 }
 lens('nemine-refraction')
 for(const bar of document.querySelectorAll('.navlinks,.home-modes')){
  const tabs=[...bar.querySelectorAll('a,button')]
  const glass=document.createElement('span')
  glass.className='liquid-drop';glass.ariaHidden='true'
  bar.append(glass);bar.classList.add('liquid-track')
  let drag=null,skip=false,timer
  const active=()=>tabs.find(a=>a.matches('.active,[aria-pressed=true]'))
  function place(x,y,w,h){
   Object.assign(glass.style,{width:w+'px',height:h+'px',transform:'translate3d('+x+'px,'+y+'px,0)'})
  }
  function snap(){
   if(drag)return
   const a=active()
   glass.hidden=!a
   if(a)place(a.offsetLeft,a.offsetTop,a.offsetWidth,a.offsetHeight)
  }
  const obs=new MutationObserver(snap),size=new ResizeObserver(snap)
  for(const a of tabs){
   obs.observe(a,{attributes:true,attributeFilter:['class','aria-pressed']})
   size.observe(a)
  }
  size.observe(bar);window.addEventListener('pageshow',snap);snap()
  bar.addEventListener('dragstart',e=>{if(drag)e.preventDefault()})
  bar.addEventListener('pointerdown',e=>{
   const a=e.target.closest('a,button')
   if(!a||root.dataset.skin!=='glass'||!e.isPrimary||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
   skip=false
   const row=tabs.filter(b=>Math.abs(b.offsetTop+b.offsetHeight/2-a.offsetTop-a.offsetHeight/2)<12)
   const start=row[0].offsetLeft,end=row.at(-1).offsetLeft+row.at(-1).offsetWidth
   drag={id:e.pointerId,x:e.clientX,a,row,start,end,to:a,last:e.clientX,move:false}
   a.setPointerCapture(e.pointerId)
   bar.classList.add('squeezed')
   glass.hidden=false
   place(a.offsetLeft,a.offsetTop,a.offsetWidth,a.offsetHeight)
  })
  bar.addEventListener('pointermove',e=>{
   const d=drag
   if(!d||e.pointerId!==d.id||!d.move&&Math.abs(e.clientX-d.x)<5)return
   d.move=true
   bar.classList.add('sliding')
   const pos=e.clientX-bar.getBoundingClientRect().left-bar.clientLeft
   const dist=a=>Math.abs(a.offsetLeft+a.offsetWidth/2-pos)
   d.to=d.row.reduce((a,b)=>dist(a)<dist(b)?a:b)
   const speed=reduce.matches?0:Math.min(18,Math.abs(e.clientX-d.last)*.65)
   const w=Math.min(d.end-d.start,d.a.offsetWidth+speed)
   const x=Math.max(d.start,Math.min(d.end-w,pos-w/2))
   place(x,d.a.offsetTop,w,d.a.offsetHeight)
   glass.style.setProperty('--tilt',Math.sign(e.clientX-d.last)*speed*.55+'%')
   d.last=e.clientX
   clearTimeout(timer);timer=setTimeout(()=>glass.style.setProperty('--tilt','0%'),80)
  })
  function end(e){
   if(!drag||e.pointerId!=null&&drag.id!==e.pointerId)return
   const d=drag;drag=null
   bar.classList.remove('sliding','squeezed')
   glass.style.setProperty('--tilt','0%')
   if(d.move&&e.type==='pointerup'){
    skip=true;setTimeout(()=>skip=false,360)
    d.to.focus({preventScroll:true});d.to.click()
   }
   snap()
  }
  for(const event of ['pointerup','pointercancel','lostpointercapture'])bar.addEventListener(event,end)
  window.addEventListener('blur',end)
  bar.addEventListener('click',e=>{if(skip&&e.detail){e.preventDefault();e.stopImmediatePropagation();skip=false}},true)
 }
})()
