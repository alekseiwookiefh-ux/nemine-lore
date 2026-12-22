const $=id=>document.getElementById(id)
let ac,noiseBuffer,bus={},nextBeat=0,beat=0
let prefs={all:65,music:36,wind:32,step:60,fx:55,snow:true}
try{Object.assign(prefs,JSON.parse(localStorage.nemineSound||'{}'))}catch{}
function save(){
 try{localStorage.nemineSound=JSON.stringify(prefs)}catch{}
 if(ac)for(let k in bus)bus[k].gain.setTargetAtTime(prefs[k]/100,ac.currentTime,.025)
}
for(const [k,name] of Object.entries({all:'Общая громкость',music:'Музыка',wind:'Метель',step:'Шаги',fx:'Взаимодействия'})){
 $('vol').insertAdjacentHTML('beforeend','<label for="'+k+'">'+name+'<output id="v'+k+'"></output></label><input id="'+k+'" type="range" min="0" max="100">')
 $(k).value=prefs[k]
 $(k).oninput=()=>{$('v'+k).textContent=$(k).value+' %';prefs[k]=+$(k).value;save()}
 $(k).oninput()
}
$('snow').checked=prefs.snow
$('snow').onchange=()=>{prefs.snow=$('snow').checked;save()}
function sound(){
 if(ac){if(ac.state==='suspended')ac.resume();return}
 if(!window.AudioContext)return
 ac=new AudioContext()
 for(let k of ['all','step','wind','music','fx']){
  bus[k]=ac.createGain();bus[k].connect(k==='all'?ac.destination:bus.all)
 }
 save()
 noiseBuffer=ac.createBuffer(1,ac.sampleRate*5,ac.sampleRate)
 let d=noiseBuffer.getChannelData(0)
 for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1
 for(let f of [350,1050]){
  let s=ac.createBufferSource(),filter=ac.createBiquadFilter(),lfo=ac.createOscillator(),depth=ac.createGain(),v=ac.createGain()
  s.buffer=noiseBuffer;s.loop=true;filter.type='bandpass';filter.frequency.value=f;filter.Q.value=1.5
  lfo.frequency.value=f===350?.093:.16;depth.gain.value=f*.42;lfo.connect(depth).connect(filter.frequency)
  v.gain.value=f===350?.44:.12;s.connect(filter).connect(v).connect(bus.wind);s.start();lfo.start()
 }
 nextBeat=ac.currentTime;music();setInterval(music,120)
 $('hint').textContent='Клик или WASD · F — взаимодействие · Пробел — прыжок'
}
addEventListener('pointerdown',sound)
addEventListener('keydown',sound)
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume()})
function tone(k,f,t,len,volume,type='sine'){
 let osc=ac.createOscillator(),env=ac.createGain()
 osc.type=type;osc.frequency.value=f
 env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(volume,t+.035);env.gain.exponentialRampToValueAtTime(.0001,t+len)
 osc.connect(env).connect(bus[k]);osc.start(t);osc.stop(t+len)
}
function music(){
 if(nextBeat<ac.currentTime)nextBeat=ac.currentTime
 while(nextBeat<ac.currentTime+.4){
  const chord=[[50,57,62,65],[46,53,60,65],[41,48,57,60],[48,55,60,64],[43,50,58,62],[45,52,57,60],[46,53,57,62],[45,52,61,64]][Math.floor(beat/8)%8]
  const freq=m=>440*2**((m-69)/12),i=beat%8
  if(!i)for(let m of chord)tone('music',freq(m),nextBeat,4.6,.078)
  if(i!==5&&i!==7){
   let f=freq(chord[(beat%128<64?[1,2,3,2,1,0,3,0]:[3,1,2,3,2,0,1,0])[i]]+12)
   tone('music',f,nextBeat,1.8,.115);tone('music',f*2.002,nextBeat,.65,.025)
  }
  beat++;nextBeat+=.39
 }
}
function step(stone){
 if(!ac)return
 let t=ac.currentTime,s=ac.createBufferSource(),v=ac.createGain(),f=ac.createBiquadFilter()
 s.buffer=noiseBuffer;f.frequency.value=stone?950:2600
 v.gain.setValueAtTime(.38,t);v.gain.exponentialRampToValueAtTime(.001,t+(stone?.09:.21))
 s.connect(f).connect(v).connect(bus.step);s.start(t,Math.random()*3);s.stop(t+.24)
 tone('step',stone?115:88,t,.11,.14,'triangle')
}
function chime(id){
 if(!ac)return
 let notes=id===0?[165,247,330,494]:id===1?[880,1320,1175]:[523,659,784]
 notes.forEach((f,i)=>tone('fx',f,ac.currentTime+i*.11,1.25,.18))
}
