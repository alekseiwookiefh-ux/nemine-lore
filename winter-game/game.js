// NPC atlas order. Topics follow VIII, Lost Signal and Homecoming.
const stories=[
['Норвин',1,935,410,930,480,'Тише, Игрок. Слышишь? Между двумя вспышками портал на миг затихает. Вот тогда и надо слушать.',
 ['Что ты услышал в портале?','Три коротких щелчка. Я стукнул по камню в ответ, и с той стороны раздался четвёртый. Пока останься здесь. Я хочу понять, кто из нас первым начал этот разговор.'],
 ['Как Крампус попал в петлю?','После «Тыквы II» остались искажения. Одно пропустило Деда Мороза. Другое оставило нам воронку, полную огня. Ты уже догадался, кто прошёл вторым.'],
 ['Это тот потерянный сигнал?','Не знаю. В тот раз мы с Товальдом стояли у воронки, а здесь даже снег не тает. Если мы решим, что за каждой странностью стоит Крампус, то однажды пропустим что-то важное.'],
 ['Что сказать Товальду?','Скажи, что я всё ещё здесь. И что в следующий раз за ресурсами пойдёт он.']],
['Рудольф',8,1290,333,1250,355,'Здравствуй, Игрок. Мама любила, когда цвели деревья. Я принёс ей цветы, а тут… посмотри, сколько лепестков.',
 ['Это та самая шапка?','Да. Мама сшила. Я нашёл её в своей комнате вместе с письмом. Всё думаю, как бы она сейчас поправила мне отворот.'],
 ['Что ты хотел рассказать отцу?','Про вас. Папа любил записывать мои истории. Мы везли ему новую книгу… Я оставил её рядом с цветами.'],
 ['Можно я посижу рядом?','Конечно. Только подвинься чуть ближе. В тот вечер, когда вы все остались, я впервые обрадовался, что у нас так много стульев.']],
['Вальдрик',1,928,226,970,250,'Я поставил дозор у огней. С высоты видно обе дороги. Как Рудольф?',
 ['Когда ты понял, что случилась беда?','В лагере разбойников. Рудольф узнал печенье. Он улыбнулся, а я уже считал, сколько пути до деревни. Надо было торопиться.'],
 ['Почему ты рассказал ему об отряде?','Я годами молчал о том, как исчезли мои люди. У старой ели я услышал, как он винит себя. Слишком знакомые слова, Игрок.'],
 ['Сменить тебя в дозоре?','Постой со мной до следующего колокола. Потом вместе зайдём к нему.']],
['Товальд',1,685,548,730,550,'Сколько железа надо, чтобы выковать из Норвина прямой ответ? Если узнаешь, приходи в кузницу.',
 ['Зачем ты с ним отправился?','Он говорил об искажениях так спокойно, будто каждый день через них шагает. Я решил приглядеться. В итоге полдороги мы таскали ему припасы.'],
 ['Что осталось в воронке?','Магма. Камень до сих пор полыхает. Вот тебе и след от одного шага Крампуса.'],
 ['Сигнал мог идти оттуда?','Мы заметили его под конец пути. А откуда он шёл — спроси Норвина. И посмотри, как быстро он сменит тему.']],
['Аурель',4,285,335,330,365,'Смотри на воду, Игрок. С берега виден один фонарь, а в пруду их уже десяток.',
 ['Ты ждёшь кого-то?','Думаю о доме Рудольфа. Его родители накрыли стол и оставили место для сына. С тех пор я каждый вечер ставлю фонарь у окна.'],
 ['Как помочь Рудольфу?','Позови его пить чай. Не спрашивай о деревне с порога. Пусть сам решит, о чём говорить.'],
 ['А если он не придёт?','Оставим свет. Пусть знает, что может прийти и завтра.']],
['Эйрин',0,618,561,580,600,'Последние события заставили меня внимательнее изучить действия разбойников.',
 ['Ты о деревне Рудольфа?','Да. По записям пекаря и старосты видно, что припасы пропадали и раньше. Во время последнего набега пал железный голем. Тогда жители решили уходить.'],
 ['Почему Гарольд и Элиза остались?','Помогали другим семьям выбраться. Обещали догнать остальных… Игрок, я бы очень хотела, чтобы они успели.'],
 ['Это связано с Крампусом?','Пока у меня нет таких доказательств. Если услышишь что-нибудь о лагере, приходи к фонтану.']],
['Крайсберг',6,450,235,405,235,'Фонари пересчитал дважды. Теперь можно и поговорить.',
 ['Как мы выстояли в Некомпани?','Когда полил огненный дождь, люди всё равно возвращались на помощь Деду Морозу. Крампус призывал слуг, а наши ряды снова смыкались.'],
 ['Сколько сил у Крампуса?','На исходе битвы восстановление дошло до сорока процентов. Праздничный дух поднялся до шестидесяти. Только не вздумай считать это гарантией победы.'],
 ['Зачем столько огней?','Чтобы с дальней дороги было видно, куда возвращаться. Возьми на себя последний ряд, я проверю ступени.']],
['Добрый снеговик',0,223,833,275,840,'Игрок! Проверь, пожалуйста, на месте ли у меня нос. В метель совсем его не чувствую.',
 ['На месте. А ты видел бой?','Только огненный дождь вдали. Я спрятался под елью. Снеговик, знаешь ли, из такого боя может вернуться лужей.'],
 ['Как вернуть праздничный дух?','Укрась свой дом, потом помоги соседу. Вот так люди и вернули огни на спавн после битвы.'],
 ['Тебе что-нибудь принести?','Позови сюда Рудольфа, если захочет прогуляться. Я сберёг для него самую смешную морковку.']],
['Дед Мороз',3,485,324,525,365,'Подойди к свету, Игрок. В Некомпани я едва различал ваши лица сквозь огонь. Спасибо, что пришли.',
 ['Мы победили?','Мы заставили Крампуса отступить. Он обещал вернуться, и я не сомневаюсь, что сдержит слово.'],
 ['Как ты оказался в Немайне?','Шёл по знакомой дороге, а шагнул в чужую зиму. Норвин называет это пространственным искажением. Я всё ещё ищу дорогу обратно.'],
 ['Что мне теперь делать?','Поддержи тех, кому сейчас тяжело. Помнишь, как друзья Рудольфа остались у него на вечер? Вот с таких вечеров и начинается праздник.']],
['Крампус',5,630,321,590,345,'…Узнаёшь мой голос? Это только эхо, Игрок. В Некомпани ты слышал его куда яснее.',
 ['Ты бежал с поля боя.','А вы уже вешаете гирлянды? Как трогательно. Я ведь обещал вернуться.'],
 ['Зачем тебе Вурхиз?','Спроси лучше, что случится, когда он выйдет за пределы своей деревни.'],
 ['Это ты послал сигнал?','Теперь вы слышите меня в каждом шорохе? Ха… Голос тонет в треске помех.']],
['Эйра',3,310,312,270,340,'На мосту так тихо, что слышно, как под досками шуршит вода.',
 ['Ты слышала странный сигнал?','Я слышала рассказ о нём. Норвин и Товальд нашли след Крампуса, а вернулись с загадкой совсем другого рода.'],
 ['Кто ждёт у храма?','Дед Мороз. После Некомпани ему есть что сказать тем, кто встал рядом с ним.'],
 ['Пойдём к огням?','Чуть позже. Хочу запомнить, как отсюда выглядит наша ёлка.']],
['Бандит',4,135,212,175,250,'Руки на виду, Игрок. Я тут просто греюсь у фонаря.',
 ['Откуда у вас домашнее печенье?','Да кто ж разбирает, что в мешках? Печенье, мука… Погоди. Ты из тех, кто нашёл лагерь?'],
 ['Я читал записи старосты.','Значит, про набеги уже знаешь. А про голема у меня не спрашивай. Я туда больше не вернусь.'],
 ['Кто приказал напасть?','Хочешь услышать громкое имя? Не дождёшься. Я и так лишнего наговорил.']]
]
const npcList=stories.map(([name,zone,nx,ny,x,y,greeting,...topics],npc)=>({name,zone,nx,ny,x,y,mx:nx,my:ny-75,npc,greeting,topics,id:100+npc}))
function talk(s){
 const box=$('talk'),options=$('choices')
 $('speaker').textContent=s.name
 function show(i){
  $('line').textContent=i<0?s.greeting:s.topics[i][1]
  options.replaceChildren()
  s.topics.forEach(([question],n)=>{
   if(n===i)return
   const b=document.createElement('button')
   b.textContent=(options.childElementCount+1)+'. '+question
   b.onclick=()=>show(n)
   options.append(b)
  })
  const end=document.createElement('button')
  end.textContent='Закончить разговор  [F]'
  end.onclick=()=>box.close()
  options.append(end)
 }
 show(-1);box.showModal()
}


const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d')
const player={x:790,y:475,dir:0,walk:0}
const locations=[
 [865,354,860,485,'Центральный портал','Камни гудят под ладонью. В глубине портала на мгновение проступает силуэт заснеженной башни.',1],
 [560,485,545,580,'Фонтан','Игрок опускает руку в воду. Даже в метель она тёплая. На дне блестит серебряная монетка.'],
 [514,651,455,785,'Санта','Игрок замечает на золотой пряжке Санты маленькую звезду. Стоит коснуться её, и над площадью раздаётся звон бубенцов.',1],
 [487,145,525,320,'Меч спавна','На камне у рукояти Игрок замечает три звезды. Такие же мерцают над площадью.',1],
 [305,288,350,365,'Багровый замок','Игрок стучит в ворота. За стеной отзывается далёкое эхо.'],
 [331,545,490,550,'Суд','В зале суда тихо. На судейском столе лежит раскрытая книга, а у входа висит расписание заседаний.'],
 [711,364,710,545,'Мастерская','На верстаке лежат крошечные деревянные олени. Одному ещё не успели приделать рога.'],
 [998,438,995,510,'Красная лавка','Игрок заглядывает в окно. На полках рядами стоят банки с пряниками.'],
 [816,577,795,530,'Магазин Дружка','На прилавке разложены праздничные товары. Дружок оставил записку «Скоро вернусь!»'],
 [1300,536,1110,525,'Ресторан клана «Некомпани»','Из кухни тянет свежей выпечкой. У окна накрыт длинный стол для гостей клана «Некомпани».'],
 [1280,284,1285,375,'Церковь','Под сводами тихо звенит колокол. Витражи отбрасывают на снег разноцветные блики.'],
 [1067,311,1085,370,'Беседка','На скамье кто-то оставил вязаные варежки. Игрок стряхивает с них снег.'],
 [877,245,870,300,'Ворота под холмом','На деревянной табличке вырезано имя Игрок. Дальше тропа уходит под гору.'],
 [379,702,380,785,'Скамейка в парке','Игрок стряхивает снег со скамейки и на минуту присаживается под елями.'],
 [824,715,690,785,'Праздничная ель','Игрок поправляет золотую игрушку. В её отражении видна вся площадь.'],
 [607,911,640,825,'Сани','Игрок встряхивает бубенцы. Олени дружно поворачивают головы.'],
 [224,700,275,840,'Снеговик','Игрок поправляет снеговику шарф. Теперь метель ему точно нипочём.'],
 [617,278,625,340,'Пруд','Между льдинками мелькнул серебристый хвост. По воде расходятся круги.']
].map(([mx,my,x,y,name,text,star],id)=>({mx,my,x,y,name,text,star,id}))
// Walkable ground in map pixels. Each district has its own connected navigation grid.
const keys=new Set(),key=(x,y)=>y*2000+x
const districts=['Запад','Центр','Восток']
const grids=[new Set(),new Set(),new Set()]
const district=x=>x<640?0:x>1050?2:1
for(const s of locations)s.zone=district(s.x)
function area(...coords){
 let poly=new Path2D()
 for(let i=0;i<coords.length;i+=2)poly.lineTo(coords[i],coords[i+1])
 poly.closePath()
 for(let y=225;y<=980;y+=5)for(let x=175;x<=1535;x+=5)
  if(ctx.isPointInPath(poly,x,y))grids[district(x)].add(key(x,y))
}
// Fountain, garden, post office and the southern square
area(475,530,545,475,630,435,665,470,660,640,610,705,510,695,475,640)
area(397,365,520,260,630,245,650,290,650,540,505,530,490,420)
area(250,710,470,690,575,675,690,620,730,645,710,850,590,915,405,910,355,970,210,960,230,880,280,810)
area(195,770,295,760,310,840,245,865,175,845,175,805)
// Central streets and snow around the tree
area(640,495,760,495,760,320,825,255,930,255,1060,335,1070,590,1000,660,690,665,630,610)
area(630,550,1000,530,1080,585,1090,720,1040,825,1020,890,885,915,640,925)
// Eastern road and slopes around the cottage
area(1020,315,1130,245,1280,260,1360,325,1290,385,1200,380,1140,505,1115,605,1070,655,1030,570)
area(1050,535,1130,525,1150,660,1320,665,1250,690,1080,720)
function block(x,y,w,h){
 for(let u=x;u<x+w;u+=5)for(let v=y;v<y+h;v+=5)grids[district(u)].delete(key(u,v))
}
block(540,505,65,65);block(270,725,15,35);block(190,805,60,30);block(405,725,100,45);block(285,710,70,60);block(365,760,30,15);block(360,725,35,25);block(535,745,20,25);block(375,795,45,20);block(445,795,55,20)
block(560,855,225,35);block(700,705,220,125)
block(745,665,145,50);block(790,630,60,35);block(655,300,100,230)
block(825,315,85,150);block(960,365,85,125);block(805,495,60,90)
block(885,510,80,110);block(1220,250,135,105);block(1040,280,45,70)
block(1125,495,100,145);block(280,895,45,40);block(580,280,60,50)
// Branches from the fountain to the castle door and pond.
area(330,350,355,345,430,360,485,375,535,405,530,465,470,410,390,390,330,380)
area(500,415,630,360,640,470,590,500,520,490)
block(405,400,55,55)
block(475,455,25,40)
// Follow the grass between the palace terrace and the river, then turn north.
area(1080,685,1130,650,1345,660,1425,635,1450,590,1490,555,1470,475,1445,405,1395,360,1320,375,1220,390,1200,345,1355,310,1450,325,1490,410,1480,465,1515,555,1480,590,1445,650,1375,680,1270,705,1150,730,1080,730)
area(1180,340,1220,355,1270,365,1200,395,1160,415,1140,375)
block(1350,360,45,20)
districts.push('Храм','Восточный парк','Руины','Площадь огней')
for(let i=3;i<7;i++)grids.push(new Set())
function trail(z,r,...a){
 for(let i=2;i<a.length;i+=2){
  let x=a[i-2],y=a[i-1],dx=a[i]-x,dy=a[i+1]-y,n=Math.ceil(Math.hypot(dx,dy)/3)
  for(let j=0;j<=n;j++){
   let u=Math.round((x+dx*j/n)/5)*5,v=Math.round((y+dy*j/n)/5)*5
   for(let h=-r;h<=r;h+=5)for(let w=-r;w<=r;w+=5)if(h*h+w*w<=r*r)grids[z].add(key(u+w,v+h))
  }
 }
}
trail(1,20,820,890,820,1000)
trail(1,20,950,320,960,250,1010,230,1010,185)
trail(0,15,515,330,530,250,540,215)
trail(2,20,1410,345,1475,300,1510,300)
trail(3,25,280,25,280,215,255,300,300,355,410,395,525,380,540,315)
trail(4,20,20,290,150,290,175,250,240,215,310,160,385,155,475,220,450,330,330,365,210,345,150,290)
trail(4,20,175,250,140,210,135,180)
trail(4,20,450,330,510,360,600,335,615,300)
trail(4,15,330,365,350,435,290,490)
trail(5,20,425,490,485,440,410,430,410,360,510,340,520,285)
trail(5,20,510,340,585,340,615,300)
trail(5,15,485,440,565,425,595,345)
trail(6,25,370,480,370,365)
for(let x=115;x<615;x+=5)for(let y=150;y<385;y+=5)grids[6].add(key(x,y))
for(let x of [190,285,375,470,565])for(let y of [180,240,300,355])
 for(let i=-10;i<=10;i+=5)for(let j=-10;j<=10;j+=5)grids[6].delete(key(x+i,y+j))
locations.splice(16,1);locations.splice(12,1);locations.shift()
locations.unshift(...npcList)
locations.push({id:40,zone:3,name:'Храм у озера',mx:540,my:223,x:540,y:335,text:'Сквозь колонны виден свет. На ступенях остались следы, ведущие к мосту.'})
districts.push('Зимний лес','Деревня Рудольфа')
grids.push(new Set(),new Set())
trail(7,25,25,270,100,270,165,240,255,170,310,150,392,155,455,193,550,308,620,353,705,382,790,383,865,360,922,320,1000,235,1090,190,1150,170,1230,170,1280,190,1340,248,1420,281,1510,280)
trail(8,20,25,300,170,280,245,275,355,290,475,285,695,285,785,295,835,320,895,350,966,355,1390,355)
trail(8,15,240,280,240,245)
trail(8,15,470,285,470,245)
trail(8,15,675,285,675,255)
trail(8,15,580,285,580,210)
trail(8,15,1080,360,1080,325)
trail(8,20,1260,355,1370,355)
trail(2,15,1200,365,1285,375,1350,370)
block(1215,245,135,110)
const memorial={id:46,zone:8,name:'Памяти Гарольда и Элизы',mx:1370,my:244,x:1370,y:355}
locations.push(
 {id:42,zone:8,name:'Дом пекаря',mx:230,my:189,x:240,y:245,text:'На столе осталась горсть муки. В печи давно нет огня. Кто-то торопливо завернул последнее печенье в полотенце.'},
 {id:43,zone:8,name:'Пустой дом',mx:465,my:180,x:470,y:245,text:'Сквозь пролом в крыше падает снег. Под окном стоят детские санки. Из соседнего дома тоже никто не выходит.'},
 {id:44,zone:8,name:'Дом старосты',mx:690,my:190,x:675,y:255,text:'На двери прибита записка. После падения голема жители ушли из деревни. Гарольд и Элиза остались помогать отставшим.'},
 {id:45,zone:8,name:'Дом Рудольфа',mx:1080,my:210,x:1080,y:335,text:'Этот дом для Рудольфа построили игроки. В окнах горит свет, на столе стоит лишняя чашка. Справа от крыльца на снегу розовеют лепестки.'},
 memorial
)
$('hints').onclick=()=>$('hintBox').showModal()


// Shore coordinates are in native map pixels.
districts.push('Морской лес')
grids.push(new Set())
trail(9,35,505,1510,505,1465,570,1360,565,1315,535,1285,410,1210,390,1165,405,1110,460,1060,600,1010,735,985,825,940,850,890,838,830,790,800,700,780,530,755,455,715,445,670,475,630,550,600,680,570,735,540,750,485,710,450,655,430,550,400,525,360,515,310,515,195)
trail(9,20,455,630,395,605,325,580,245,595)
trail(9,25,800,950,740,945,700,920)
const guards=[[540,1285],[585,1015],[790,800],[475,630],[705,450]].map(([x,y])=>({x,y,hp:5,cool:0}))
const caches=[[700,920],[280,590]].map(([x,y],i)=>({x,y,id:60+i,zone:9,mx:x,my:y-62,name:'Сундук '+(i+1),loot:i+1}))

locations.push(...caches)
let hp=100,clock=0,target=null,swings=[],hits=[],lastHit=-1,frames
const distance=(a,b=player)=>Math.hypot(a.x-b.x,a.y-b.y)
function hud(){
 $('life').textContent='♥ '+hp+' / 100'
 $('life').style.setProperty('--hp',hp+'%')
 $('lootCount').textContent=zone===12?'':zone===10?northernLoot.slice(0,2).filter(c=>c.secret).length*16+' / 32 Глар':zone===11?(vault.secret?'1 крутка · 16 Глар':sealed()?'Вардены '+wardens.filter(w=>!w.hp).length+' / 2':'Печать снята'):caches.filter(c=>c.secret).length*16+' / 32 Глар'
}
function stopWalk(){
 route=[];goal=exit=null;keys.clear();player.walk=0
}
function damage(a,n){
 hits.push({x:a.x,y:a.y-74,n,end:clock+.58})
 if(ac)tone('fx',n===1?260:102,ac.currentTime,.14,.23,'triangle')
}
function strike(e){
 if(!e.hp||clock-lastHit<.235)return
 lastHit=clock
 player.dir=e.x<player.x?1:2
 swings.push({a:player,sign:player.dir===1?-1:1,dy:Math.sign(e.y-player.y),vertical:Math.abs(e.y-player.y)>Math.abs(e.x-player.x),start:clock})
 e.hp--;damage(e,1)
 if(!e.hp){
  e.wind=0;e.fell=clock
  if(zone===11&&!sealed()){trail(11,20,510,165,510,55);chime(1)}
  hud()
 }
}
function selectEnemy(e){
 stopWalk()
 if(distance(e)<=69){target=null;strike(e)}
 else {go(e.x,e.y);target=e}
}
function fight(dt){
 clock+=dt
 hits=hits.filter(h=>h.end>clock);swings=swings.filter(s=>clock-s.start<.29)
 if(target&&distance(target)<=62){stopWalk();strike(target);target=null}
 for(const e of guards){
  if(!e.hp)continue
  let d=distance(e)
  if(d<44){
   const f=(44-d)/(d||1),x=player.x+(player.x-e.x)*f,y=player.y+(player.y-e.y)*f
   if(free(x,y)){player.x=x;player.y=y}
   if(route.length||target){stopWalk();target=null}
  }
  if(d>65){e.wind=0;continue}
  if(!e.wind&&clock>=e.cool)e.wind=clock+.53
  if(e.wind&&clock>=e.wind){
   e.wind=0;e.cool=clock+.81
   swings.push({a:e,sign:player.x<e.x?-1:1,dy:Math.sign(player.y-e.y),vertical:Math.abs(e.y-player.y)>Math.abs(e.x-player.x),start:clock})
   if(d<=65){hp=Math.max(0,hp-2);damage(player,2);hud()}
   if(!hp){stopWalk();target=null;$('defeat').showModal();break}
  }
 }
}
$('retry').onclick=()=>{
 $('defeat').close();hp=100;if(zone===12){Object.assign(player,{x:770,y:680,dir:3});startArena();return}
 if(zone===11){
  Object.assign(player,{x:510,y:905})
  for(const w of wardens)Object.assign(w,{x:510+w.side*100,y:370,hp:wardenMaxHP,cool:0,wind:0})
  hits=[];swings=[];hud();return
 }
 hud();player.x=505;player.y=1475
 for(const e of guards){e.wind=0;e.hp=5;e.cool=0}
 hits=[];swings=[]
}
function coastClick(x,y){
 const e=guards.find(e=>e.hp&&Math.abs(e.x-x)<=26&&y>e.y-78&&y<e.y+7)
 if(e){selectEnemy(e);return true}
 const c=caches.find(c=>Math.abs(x-c.x)<30&&y>=c.y-46&&y<c.y+5)
 if(c){selectPlace(c);return true}
 if(Math.abs(x-515)<50&&y<180){travel(12);return true}
 return false
}
// Six hand-keyed poses per fighter. Rasterise once, mirror for left-facing attacks.
function makeSwings(){
 return [0,1,2,3,4,5].map(kind=>[-2,-1.32,-.55,.18,.72,1.05].map((angle,i)=>{
  const enemy=kind%2,vertical=kind>=2,dy=kind>=4?1:-1
  if(vertical)angle=dy*(Math.PI/2+angle+.15)
  const c=document.createElement('canvas');c.width=152;c.height=134
  const g=c.getContext('2d');g.imageSmoothingEnabled=false
  const thrust=[-3,0,6,9,6,2][i]
  g.translate(76,99);g.rotate(thrust*.016)
  if(enemy)g.drawImage(sprites.cast,288,192,96,96,-36,-69,72,72)
  else g.drawImage(sprites.hero,96*(i<2?1:2),vertical?(dy<0?96:0):192,96,96,-36,-69,72,72)
  g.translate(vertical?9:14+thrust,-25+(vertical?thrust*dy:Math.min(0,i-3)*3))
  const box=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(x,y,w,h)}
  if(i>=2&&i<=4){
   for(let j=0;j<20;j++){
    const a=angle-j*.069
    g.globalAlpha=1-j/20
    box(Math.round(42*cos(a)),Math.round(42*sin(a)),4,4,enemy?'#ff814c':'#76ecff')
    box(Math.round(39*cos(a)),Math.round(39*sin(a)),3,3,'#fffada')
   }g.globalAlpha=1
  }
  g.rotate(angle)
  box(-9,-3,20,6,'#25162b');box(6,-5,32,10,'#16162b');box(38,-3,5,6,'#16162b')
  box(9,-3,28,6,enemy?'#ce6552':'#5195cb');box(9,-3,31,3,'#fffbe1')
  box(4,-10,6,20,'#382134');box(5,-9,3,18,'#ffc450')
  box(-6,-6,10,12,'#201726');box(-5,-4,8,7,enemy?'#875142':'#eec096')
  return c
 }))
}
function pose(a){
 const s=swings.find(s=>s.a===a)
 if(!s)return false
 ctx.save();ctx.translate(Math.round(a.x),Math.round(a.y));ctx.scale(s.sign,1)
 ctx.drawImage(frames[+(a!==player)+(s.vertical?(s.dy<0?2:4):0)][Math.min(5,Math.floor((clock-s.start)*21))],-76,-99);ctx.restore()
 return true
}
function chest(c,t){
 const open=!!c.secret
 shade(c.x,c.y,24)
 ctx.save();ctx.translate(c.x,c.y);ctx.scale(2,2)
 const box=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
 const ink='#21192b',gold='#ffd77b'
 box(-12,-14,24,14,ink);box(-11,-12,22,11,'#783527')
 for(let y of [-8,-5]){box(-10,y,20,2,'#c46729');box(-9,y,16,1,'#ed9840')}
 for(let x of [-10,7]){box(x,-10,3,9,'#354162');box(x,-9,2,7,'#8797ad');box(x,-3,1,1,'white')}
 const y=open?-21:-16
 box(-12,y,24,8,ink);box(-10,y-2,20,2,ink);box(-10,y-1,20,2,'#f3fbff')
 box(-11,y+1,22,5,'#aa4d24');box(-10,y+1,20,2,'#f49b35')
 for(let x of [-10,7]){box(x,y,3,7,'#526180');box(x,y,2,5,'#bccad8')}
 if(open){box(-10,-13,20,4,'#291729');box(-9,-10,18,1,'#79442b')}
 else{
  box(-3,-11,6,7,ink);box(-2,-10,4,5,gold);box(-1,-9,2,3,ink)
  halo(0,-10,23,'#ffb126',.22+.08*sin(t*4))
  for(let i=0;i<4;i++){let a=(t*.5+i*.25)%1;ctx.globalAlpha=sin(a*pi);box(-10+i*7,-13-11*a,1,2,gold)}
 }
 ctx.restore()
}
function drawCoast(t){
 ctx.drawImage(sprites.coast,0,0,1024,1536)
 for(let i=0;i<10;i++)glints(135,445+i*104,125,48,t+i,24)
 for(const c of caches)chest(c,t)
}
function enemies(){
 for(const e of guards){
  if(!e.hp&&clock-e.fell>.32)continue
  ctx.save()
  if(!e.hp)ctx.globalAlpha=Math.max(0,1-(clock-e.fell)/.32)
  shade(e.x,e.y,18)
  if(!pose(e)){
   const lean=e.wind?Math.sign(e.x-player.x)*4:0
   ctx.drawImage(sprites.cast,288,192,96,96,e.x-36+lean,e.y-69+Math.round(sin(clock*3+e.x)),72,72)
  }
  if(e.hp){
   ctx.fillStyle='#160f20';ctx.fillRect(e.x-21,e.y-72,42,8)
   ctx.fillStyle=e.wind?'#ffbf4a':'#fe5263'
   for(let i=0;i<e.hp;i++)ctx.fillRect(e.x-19+i*8,e.y-70,6,4)
   if(e.wind){ctx.fillStyle='#ffe169';ctx.fillRect(e.x-2,e.y-91,4,10);ctx.fillRect(e.x-2,e.y-79,4,4)}
  }
  ctx.restore()
 }
}
function damageText(){
 ctx.save();ctx.font='bold 15px monospace';ctx.lineWidth=3;ctx.strokeStyle='#21142b'
 for(const h of hits){
  let y=h.y-37*(.58-h.end+clock)
  ctx.fillStyle=h.n===1?'#ffedab':'#ff7979'
  ctx.strokeText('−'+h.n,h.x-10,y);ctx.fillText('−'+h.n,h.x-10,y)
 }
 ctx.restore()
}


let jumpStart=-2000


let zone=1,tiles=grids[zone],route=[],goal=null,exit=null,zoom=2.55,camX=0,camY=0,scale=1,near,ready=false
const free=(x,y)=>tiles.has(key(Math.round(x/5)*5,Math.round(y/5)*5))
const gates=[]
function link(a,x,y,u,v){
 gates.push({from:a,to:a+1,x,y,land:[u+40,v]},{from:a+1,to:a,x:u,y:v,land:[x-20,y]})
}
link(0,630,550,645,550)
link(0,630,790,645,790)
link(1,1045,515,1060,515)
link(1,1045,355,1060,355)
function passage(from,to,x,y,dx,dy,u,v,ax,ay){
 gates.push({from,to,x,y,dx,dy,land:[u-ax*35,v-ay*35]},{from:to,to:from,x:u,y:v,dx:ax,dy:ay,land:[x-dx*35,y-dy*35]})
}
for(let g of gates){g.dx=Math.sign(g.to-g.from);g.dy=0}
passage(1,3,820,995,0,1,280,25,0,-1)
passage(2,4,1510,300,1,0,25,290,-1,0)
passage(0,5,540,220,0,-1,425,485,0,1)
passage(1,6,1010,190,0,-1,370,480,0,1)
passage(4,7,290,485,0,1,25,270,-1,0)
passage(7,8,1510,280,1,0,25,300,-1,0)
passage(8,9,580,210,0,-1,505,1510,0,1)

districts.push('Тёмный лес','Остров Деда Мороза')
grids.push(new Set(),new Set())
passage(1,10,875,275,0,-1,515,1505,0,1)
passage(10,11,505,30,0,-1,510,1505,0,1)
trail(10,20,515,1510,495,1470,415,1410,400,1370,415,1325,460,1280,610,1230,660,1190,660,1140,620,1105,565,1090,425,1070,365,1030,330,980,365,930,475,870,485,835,485,725,460,695,415,660,435,605,500,565,590,520,615,485,610,440,575,410,395,355,350,310,370,255,425,215,565,155,585,110,555,80,505,45,505,25)
trail(10,25,620,1105,680,1060,750,1050)
trail(10,25,350,310,250,325)
trail(11,35,510,1500,505,1260,545,1070,510,885)
trail(11,20,510,890,510,540)
trail(11,25,480,1240,335,1240)
trail(11,30,530,1215,785,1235,855,1235)
trail(11,25,540,1070,670,1055,740,1040)
for(let x=130;x<=880;x+=5)for(let y=145;y<=580;y+=5)
 if(((x-505)/375)**2+((y-360)/222)**2<=1)grids[11].add(key(x,y))
const northernLoot=[[740,1050,10,'Сундук у опушки'],[240,325,10,'Сундук в чаще'],[510,65,11,'Сундук варденов']].map(([x,y,zone,name],i)=>({id:70+i,x,y,zone,name,mx:i===2?558:x,my:i===2?60:y-65,north:true,loot:i!==2}))
const vault=northernLoot[2]
const signs=[
 [320,1080,330,1240,'Дом Деда Мороза','Этот дом для Деда Мороза построили игроки. На косяке остались зарубки. По одной за каждый день, когда вся деревня приходила на стройку.'],
 [800,1090,800,1235,'Санямобиль','«Санямобиль» смастерили для Деда Мороза игроки. На панели две кнопки. Под первой написано «Взлететь», под второй — «Не забыть подарки».'],
 [670,930,670,1055,'Праздничная ель','Игроки украсили ёлку перед первым вылетом. Дед Мороз попросил оставить звезду гореть, чтобы найти дорогу домой сквозь метель.'],
 [510,815,510,875,'Записка на мосту','За мостом два вардена. Когда их сердца вспыхнут, отступи. Печать на северном мысу исчезнет, только когда падут оба.']
].map(([mx,my,x,y,name,text],i)=>({mx,my,x,y,name,text,id:75+i,zone:11}))
locations.push(...northernLoot,...signs)
const wardenMaxHP=100
const wardens=[-1,1].map(side=>({side,hp:wardenMaxHP,x:510+side*100,y:370,wind:0,cool:0,walk:0}))
const sealed=()=>wardens.some(e=>e.hp)
function northClick(x,y){
 if(zone===11){
  const e=wardens.filter(w=>w.hp&&Math.abs(w.x-x)<39&&y>=w.y-103&&y<=w.y+6).sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x))[0]
  if(e){selectEnemy(e);return true}
  for(const s of signs)if(Math.abs(s.mx-x)<(s.id===78?32:75)&&Math.abs(s.my-y)<65){selectPlace(s);return true}
 }
 const item=northernLoot.find(a=>a.zone===zone&&Math.abs(x-a.x)<35&&y>a.y-50&&y<a.y+6)
 if(!item)return false
 if(item===vault&&sealed()){go(510,170);return true}
 selectPlace(item);return true
}
function northTick(dt){
 if(zone===10){
  $('district').textContent=player.y>850?'Северный лес':'Тёмный лес'
  return
 }
 clock+=dt
 hits=hits.filter(h=>h.end>clock);swings=swings.filter(s=>clock-s.start<.29)
 if(target){
  if(distance(target)<=66){stopWalk();strike(target);target=null}
  else if(!route.length||Math.hypot(route[0][0]-target.x,route[0][1]-target.y)>24){
   const e=target;go(e.x,e.y);target=e
  }
 }
 for(const e of wardens){
  if(!e.hp)continue
  const d=distance(e),alert=player.y<600
  const tx=alert?player.x:510+e.side*(115+64*Math.sin(clock*.85))
  const ty=alert?player.y:375+70*Math.cos(clock*.85+e.side)
  const len=Math.hypot(tx-e.x,ty-e.y)||1
  const speed=Math.min(len,(alert?67:44)*dt)
  if(!e.wind&&(!alert||d>52)){
   let dx=(tx-e.x)/len,dy=(ty-e.y)/len
   const other=wardens.find(w=>w!==e&&w.hp)
   if(other&&distance(other,e)<70){dx+=(e.x-other.x)/52;dy+=(e.y-other.y)/52}
   const x=e.x+dx*speed,y=e.y+dy*speed
   if(free(x,y)&&y<=575&&y>=145){e.x=x;e.y=y;e.walk+=speed}
  }
  if(!alert||d>75){e.wind=0;continue}
  if(!e.wind&&clock>=e.cool)e.wind=clock+.52
  if(e.wind&&clock>=e.wind){
   e.wind=0;e.cool=clock+.85;e.slam=clock
   if(d<=72){hp=Math.max(0,hp-2);damage(player,2);hud()}
   if(!hp){stopWalk();target=null;$('defeat').showModal();break}
  }
 }
}
function drawWarden(e){
 if(!e.hp)return
 ctx.save();ctx.translate(Math.round(e.x),Math.round(e.y))
 shade(0,0,31)
 const hit=clock-(e.slam??-5),glow=e.wind?'#ff8569':'#63ffeb'
 if(hit<.3||e.wind){
  ctx.strokeStyle='#ff5948';ctx.lineWidth=2;ctx.beginPath()
  ctx.ellipse(0,0,hit<.3?72*hit/.3:72,hit<.3?40*hit/.3:40,0,0,7);ctx.stroke()
 }
 ctx.scale(3,3)
 const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
 const ink='#0b102b',edge='#3c7796',rock='#203b59'
 for(let i of [-1,1]){
  ctx.save();ctx.scale(i,1)
  const step=Math.round(i*2*Math.sin(e.walk/10))
  rect(1,-9+step,6,9,ink);rect(2,-7+step,4,4,rock);rect(2,-3+step,5,1,edge)
  ctx.translate(0,e.wind?-6:hit<.22?3:step)
  rect(6,-21,6,15,ink);rect(7,-20,4,9,rock);rect(7,-20,4,2,edge)
  rect(7,-10,5,1,glow);rect(7,-8,2,3,rock);rect(10,-8,2,3,rock)
  ctx.restore()
 }
 ctx.translate(0,e.wind?-1:hit<.22?2:0)
 rect(-7,-22,14,15,ink);rect(-6,-21,12,12,rock)
 for(let i of [-1,1]){
  ctx.save();ctx.scale(i,1)
  rect(4,-27,6,3,ink);rect(8,-31,3,6,ink);rect(9,-33,2,4,glow)
  rect(6,-27,4,1,glow);rect(8,-29,2,2,edge)
  for(let k=0;k<3;k++)rect(3,-17+k*3,3,1,edge)
  ctx.restore()
 }
 rect(-6,-28,12,10,ink);rect(-5,-27,10,3,edge);rect(-4,-23,8,2,glow)
 rect(-2,-24,4,4,ink);rect(-3,-16,6,4,ink);rect(-2,-15,4,2,glow);rect(-1,-16,2,5,glow)
 rect(-12,-39,24,5,ink);rect(-11,-38,22*e.hp/wardenMaxHP,3,e.wind?'#ffc654':'#ea4960')
 ctx.scale(1/3,1/3);ctx.font='bold 11px monospace';ctx.fillStyle='white';ctx.textAlign='center';ctx.fillText(e.hp+' / '+wardenMaxHP,0,-106)
 ctx.restore()
}
function drawNorth(t){
 ctx.drawImage(zone===10?sprites.forest:sprites.island,0,0,1024,1536)
 if(zone===10){
  for(const [x,y] of [[333,124],[788,265],[350,495],[893,644],[197,825],[155,561]]){
   halo(x,y,47,'#27dee5',.25+.14*sin(x+t*2));glints(x,y-8,20,26,t,6)
  }
  for(let i=0;i<13;i++)halo(440+320*sin(i*3+t*.18),i*67,170,'#99b2ce',.095)
 }else{
  for(const x of [180,790])glints(x,715,175,60,t,55)
  glints(675,943,52,75,t,23)
  if(sealed()){
   for(let x=395;x<=625;x+=15){
    halo(x,129,19,'#3692ff',.7)
    ctx.fillStyle='#beffff';ctx.fillRect(x,126+4*sin(t*3+x),3,5)
   }
  }
 }
 for(const c of northernLoot)if(c.zone===zone)chest(c,t)
}



districts.push('Некомпани')
grids.push(new Set())
for(let x=140;x<=1395;x+=5)for(let y=245;y<=905;y+=5)grids[12].add(key(x,y))
trail(12,40,770,900,770,990)
passage(9,12,515,165,0,-1,770,990,0,1)
const boss={},krampusPrize={north:true,name:'Крампус повержен'}
const krampusAttack={damage:5,windup:2.8,cooldown:5.7}

function startArena(){
 hp=100;stopWalk();target=null;hits=[];swings=[]
 Object.assign(boss,{x:770,y:545,hp:krampusPrize.secret?0:200,active:false,cast:null,burst:null,warp:null,next:5,blink:11,time:0})
 hud()
}
function engage(){
 if(!boss.hp||zone!==12)return
 boss.active=true
 go(boss.x,boss.y);target=boss
}
$('hunt').onclick=engage
function bossTick(dt){
 clock+=dt
 hits=hits.filter(h=>h.end>clock);swings=swings.filter(s=>clock-s.start<.29)
 const b=boss
 if(!b.hp)return
 if(target===b&&distance(b)<=73){
  stopWalk();strike(b)
  if(!b.hp){
   target=null;b.cast=b.warp=null;chime(1);showReward(krampusPrize);return
  }
 }
 if(distance(b)<195)b.active=true
 if(b.active)b.time+=dt
 const now=b.time
 if(now>=b.next&&!b.warp&&!b.cast)b.cast={x:player.x,y:player.y,start:now,end:now+krampusAttack.windup}
 if(b.cast&&now>=b.cast.end){
  const c=b.cast;b.cast=null;b.next=now+krampusAttack.cooldown;b.burst={...c,end:now+.55}
  if(distance(c)<=112){
   hp=Math.max(0,hp-krampusAttack.damage);damage(player,krampusAttack.damage);hud()
   if(!hp){stopWalk();target=null;$('defeat').showModal();return}
  }
 }
 if(now>=b.blink&&!b.cast&&!b.warp){
  const angle=Math.random()*2*pi
  const x=Math.min(1320,Math.max(215,player.x+310*cos(angle)))
  const y=Math.min(840,Math.max(330,player.y+310*sin(angle)))
  b.warp={x:Math.round(x/5)*5,y:Math.round(y/5)*5,end:now+1.6}
  if(distance(b.warp)<180)b.warp.x+=player.x<770?315:-315
 }
 if(b.warp&&now>=b.warp.end){
  b.x=b.warp.x;b.y=b.warp.y;b.warp=null;b.blink=now+12
  if(target===b){stopWalk();target=null}
 }
 $('warning').textContent=b.cast?'Отойди от круга · '+(b.cast.end-now).toFixed(1)+' с':b.warp?'Телепортация':''
 const label=target===b?'Серия ударов':'Атаковать'
 if($('hunt').textContent!==label)$('hunt').textContent=label
 if($('bossHP').value!==b.hp){$('bossHP').value=b.hp;$('bossN').textContent=b.hp+' / 200'}
}
function drawBoss(t){
 const b=boss
 if(!b.hp)return
 $('bossPanel').classList.toggle('high',player.y>810)
 ctx.save()
 function circle(c,r,color,fill){
  ctx.beginPath();ctx.arc(c.x,c.y,r,0,2*pi)
  ctx.strokeStyle=color;ctx.lineWidth=2;ctx.stroke()
  ctx.fillStyle=fill;ctx.fill()
 }
 if(b.cast){
  circle(b.cast,112,'#ffded3','#bc103c50')
  // Measure from the start so the first frame always has a zero radius.
  const {start,end}=b.cast
  const progress=Math.max(0,Math.min(1,(b.time-start)/(end-start)))
  circle(b.cast,112*progress,'#ff3746','#e31d3444')
 }
 if(b.burst&&b.burst.end>b.time){
  const c=b.burst,f=(c.end-b.time)/.55
  halo(c.x,c.y,165,'#ff4612',f)
  ctx.fillStyle='#ffac44'
  for(let i=0;i<32;i++)ctx.fillRect(c.x+105*cos(i*2.4),c.y+105*sin(i*2.4)-65*(1-f),4,22*f)
 }
 if(b.warp)for(const c of [b,b.warp]){
  ctx.globalAlpha=1;circle(c,55,'#b7fcff','#6933aa72')
  ctx.fillStyle='#bcfcff'
  for(let i=0;i<32;i++)ctx.fillRect(c.x+48*sin(i*2.4+t*4),c.y-160*((i/32+t)%1),3,6)
 }
 halo(b.x,b.y-58,121,b.cast?'#ff3e16':'#731942',.65)
 ctx.globalAlpha=1
 shade(b.x,b.y,48)
 const h=152,w=h*sprites.krampus.width/sprites.krampus.height
 ctx.drawImage(sprites.krampus,b.x-w/2,b.y-h+3*sin(t*2),w,h)
 ctx.restore()
}

function nextZone(to){
 let q=[[zone]],seen=new Set([zone])
 for(let path of q)for(let g of gates){
  if(g.from!==path.at(-1)||seen.has(g.to))continue
  if(g.to===to)return path[1]??to
  q.push([...path,g.to]);seen.add(g.to)
 }
}
function updateZone(){
 if(zone===12)startArena()
 $('bossPanel').hidden=zone!==12||!boss.hp
 target=null;swings=[];hits=[]
 $('combat').hidden=zone<9;hud()
 $('combat').classList.toggle('woods',zone===9||zone===10)
 $('life').hidden=zone===10
 if(zone===11)for(const e of wardens)e.wind=0
 $('hint').textContent=zone===12?'Нажми на Крампуса для серии ударов. Двигайся, чтобы уклониться.':zone===11?'Нажимай на варденов. Красное кольцо — пора отойти.':zone===10?'Ищи сундуки на полянах по обе стороны реки.':zone===9?'Нажимай на бандита, чтобы ударить. При замахе отойди.':zone===8?'Лестница между домами ведёт к морю':'Нажми на карту, чтобы начать прогулку со звуком'
 $('district').textContent=districts[zone]
 $('west').hidden=zone===0;$('east').hidden=zone>=2
 $('west').textContent=zone>2?'← Назад':'← '+districts[zone-1]
 $('east').textContent=districts[zone+1]+' →'
 const exits=$('exits')
 exits.replaceChildren()
 for(let gate of gates.filter(g=>g.from===zone&&g.to>2&&g.to>zone)){
  const b=document.createElement('button')
  b.textContent=(gate.dy>0?'↓ ':gate.dy<0?'↑ ':'→ ')+districts[gate.to]
  b.onclick=()=>travel(gate.to)
  exits.append(b)
 }
}


function travel(to,place=null){
 let options=gates.filter(g=>g.from===zone&&g.to===to)
 if(!options.length)return
 const cost=g=>Math.hypot(player.x-g.x,player.y-g.y)+(place?Math.hypot(place.x-g.x,place.y-g.y):0)
 let gate=options.sort((a,b)=>cost(a)-cost(b))[0]
 go(gate.x,gate.y)
 exit=gate;goal=place
}
function cross(g){
 let destination=goal
 zone=g.to;tiles=grids[zone]
 ;[player.x,player.y]=g.land
 player.dir=g.dy?g.dy<0?3:0:g.to>g.from?2:1
 route=[];goal=exit=null
 updateZone()
 canvas.animate([{opacity:.3},{opacity:1}],{duration:280})
 if(destination)go(destination.x,destination.y,destination)
}
$('west').onclick=()=>travel(zone>2?gates.find(g=>g.from===zone).to:zone-1)
$('east').onclick=()=>travel(zone+1)
updateZone()
function go(x,y,place=null){
 target=null
 keys.clear();exit=null
 if(place&&place.zone!==zone)return travel(nextZone(place.zone),place)
 if(!place){
  const gate=gates.find(g=>g.from===zone&&Math.hypot(g.x-x,g.y-y)<30)
  if(gate){exit=gate;x=gate.x;y=gate.y}
 }

 function nearest(x,y){
  let id,best=Infinity
  for(let k of tiles){let d=(k%2000-x)**2+(Math.floor(k/2000)-y)**2;if(d<best){best=d;id=k}}
  return id
 }
 goal=place
 const start=nearest(player.x,player.y),end=nearest(x,y),queue=[start],prev=new Map([[start,null]])
 for(let k of queue){
  if(k===end)break
  for(let n of [k+5,k-5,k+10000,k-10000,k+10005,k-10005,k+9995,k-9995])
   if(tiles.has(n)&&!prev.has(n)){prev.set(n,k);queue.push(n)}
 }
 route=[]
 if(!prev.has(end)){goal=exit=null;return}
 for(let k=end;k!==start;k=prev.get(k))route.push([k%2000,Math.floor(k/2000)])
 for(let i=route.length-2;i>0;i--){
  const [a,b]=route[i+1],[c,d]=route[i-1],steps=Math.ceil(Math.hypot(c-a,d-b)/3)
  let clear=true
  for(let j=1;j<steps;j++)if(!free(a+(c-a)*j/steps,b+(d-b)*j/steps)){clear=false;break}
  if(clear)route.splice(i,1)
 }
}
const barriers=[
 {zone:11,x:510,y:165,message:'Сначала победите обоих варденов'},
 {zone:1,x:865,y:465,mx:865,my:345,dir:1,message:'Вам пока что туда не нужно'},

]
let activeBarrier=null
function notifyPassage(){
 const b=barriers.find(b=>b.zone===zone&&(b.zone===11?sealed()&&player.y<200:b.zone===9?player.y<=195:Math.hypot(player.x-b.x,player.y-b.y)<(b===barriers[1]?43:34)))
 if(activeBarrier!==b){
  activeBarrier=b
  $('notice').hidden=!b;$('notice').textContent=b?.message||''
 }
}
function selectPlace(s){
 $('menu').close()
 if(s===vault&&sealed())return
 if(near===s){interact(s);return}
 go(s.x,s.y,s)
}
for(const s of locations){
 const pin=s.pin=document.createElement('button'),entry=s.entry=document.createElement('button')
 pin.className=s.npc!=null?'person':'mark'
 pin.title=s.name;pin.setAttribute('aria-label',s.name)
 pin.textContent=s.npc!=null?s.name:'F';entry.textContent=s.name
 pin.onclick=entry.onclick=()=>selectPlace(s)
 $('pins').append(pin);if(s.zone<8)$('list').append(entry)
}
function interact(s){
 if(!s||document.querySelector('dialog[open]'))return
 goal=exit=null;route=[];keys.clear();player.walk=0;chime(s.id)
 if(s.north||s.loot){showReward(s);return}
 if(s===memorial){showReward();return}
 if(s.npc!=null){talk(s);return}
 $('title').textContent=s.name;$('desc').textContent=s.text;$('info').showModal()
}


$('places').onclick=()=>$('menu').showModal()
$('settings').onclick=()=>$('prefs').showModal()
$('use').onclick=()=>interact(near)
$('minus').onclick=()=>zoom=Math.max(1.65,zoom-.25)
$('plus').onclick=()=>zoom=Math.min(4,zoom+.25)
canvas.onclick=e=>{
 const b=canvas.getBoundingClientRect()
 const x=(e.clientX-b.left)/scale+camX,y=(e.clientY-b.top)/scale+camY
 if(zone===1&&Math.abs(x-875)<28&&y>223&&y<286)return travel(10)
 if(zone===12&&boss.hp&&Math.abs(x-boss.x)<68&&y>boss.y-153&&y<boss.y+5)return engage()
 if((zone===10||zone===11)&&northClick(x,y))return
 if(zone===9&&coastClick(x,y))return
 if(zone===8&&Math.abs(x-580)<32&&y>95&&y<220)return travel(9)
 if(zone===8&&Math.abs(x-1370)<43&&y>250&&y<350)return selectPlace(memorial)
 const person=npcList.find(s=>s.zone===zone&&Math.abs(x-s.nx)<21&&y>s.ny-62&&y<s.ny+4)
 if(person)return selectPlace(person)
 const sign=barriers.find(s=>s.zone===zone&&(Math.hypot(x-s.mx,y-s.my)<29||(s.zone===8&&Math.abs(x-s.mx)<24&&y>=s.my&&y<=s.y)||(s===barriers[1]&&Math.abs(x-865)<33&&y>345&&y<465)))
 if(sign)return go(sign.x,sign.y)
 const z=district(x)
 if(zone<3&&z!==zone&&Math.abs(z-zone)===1){
  const gate=gates.filter(g=>g.from===zone&&g.to===z).sort((a,b)=>Math.abs(a.y-y)-Math.abs(b.y-y))[0]
  go(gate.x,gate.y)
 }else go(x,y)
}
const dirs={ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0],ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1]}
onkeydown=e=>{
 if($('talk').open){
  if(e.repeat)return
  if(e.code==='KeyF')$('talk').close()
  else if(/^[1-9]$/.test(e.key))$('choices').querySelectorAll('button:not(:last-child)')[+e.key-1]?.click()
  return
 }
 if(document.querySelector('dialog[open]'))return
 if(e.code==='Space'){e.preventDefault();if(!e.repeat&&performance.now()-jumpStart>850)jumpStart=performance.now()}
 if(e.code==='KeyF'&&!e.repeat)interact(near)
 if(e.code==='KeyE'&&!e.repeat)interact(near)
 if(dirs[e.code]){target=null;e.preventDefault();keys.add(e.code);route=[];goal=exit=null}
}
onkeyup=e=>keys.delete(e.code)
onblur=()=>keys.clear()
let stride=0
function move(dt){
 let p=player,dx=0,dy=0,speed=185*dt
 for(let k of keys){dx+=dirs[k][0];dy+=dirs[k][1]}
 if(route.length){
  let [x,y]=route.at(-1);dx=x-p.x;dy=y-p.y
  let d=Math.hypot(dx,dy)
  if(d<=speed){speed=d;route.pop()}
 }
 let n=Math.hypot(dx,dy)||1,a=dx/n*speed,b=dy/n*speed
 if(keys.size&&!free(p.x+a,p.y+b)){
  // Slide along an edge towards a nearby opening when holding one direction.
  const heading=Math.atan2(b,a)
  let slide=null
  if(!dx||!dy){
   search:for(let gap=5;gap<=55;gap+=5)searchSide:for(let sign of [1,-1]){
    let u=dy*sign,v=dx*sign
    if(!free(p.x+u*gap+dx*14,p.y+v*gap+dy*14))continue
    for(let i=1;i<=gap;i+=2)if(!free(p.x+u*i,p.y+v*i))continue searchSide
    slide=[u*Math.min(speed,gap),v*Math.min(speed,gap)]
    break search
   }
  }
  a=b=0
  if(slide)[a,b]=slide
  else for(const angle of [25,-25,45,-45,65,-65]){
   const theta=heading+angle*Math.PI/180
   const u=Math.cos(theta),v=Math.sin(theta)
   if(free(p.x+u*speed,p.y+v*speed)&&free(p.x+u*10,p.y+v*10)){
    a=u*speed;b=v*speed;break
   }
  }
 }
 p.x+=a;p.y+=b
 if(a||b){
  p.dir=Math.abs(a)>Math.abs(b)?a<0?1:2:b<0?3:0
  p.walk+=Math.hypot(a,b);stride+=Math.hypot(a,b)
  if(stride>=44){stride=0;step(p.y<620||p.x<410)}
 }else p.walk=0
 if(zone===12)bossTick(dt);else if(zone>=10)northTick(dt)
 if(zone===9)fight(dt)
 const crossing=keys.size?gates.find(g=>g.from===zone&&(g.dx*dx+g.dy*dy)>0&&Math.abs(g.x-p.x)<(g.dx?12:30)&&Math.abs(g.y-p.y)<(g.dy?12:30)):(!route.length&&exit)
 if(crossing)cross(crossing)
 else if(goal&&!route.length){
  const destination=goal;goal=null
  if(destination.zone===zone&&Math.hypot(destination.x-p.x,destination.y-p.y)<12)interact(destination)
 }
 notifyPassage()
 let closest,best=31
 for(const s of locations)if(s.zone===zone&&!(s===vault&&sealed())){
  let d=Math.hypot(p.x-s.x,p.y-s.y)
  if(s.npc!=null)d=Math.min(d,Math.hypot(p.x-s.nx,p.y-s.ny)*.8)
  if(d<best){best=d;closest=s}
 }
 near=closest
 $('use').hidden=!near||!!activeBarrier
 if(near)$('use').setAttribute('aria-label',near.name)
}
const flakes=Array.from({length:360},()=>[Math.random()*1536,Math.random()*1024,Math.random()*36+30])
const sprites={}
const monuments=[
 {x:455,y:766,w:119,h:143,source:[948,55,665,794]}
]
function drawStatues(behind){
 for(let m of monuments){
  if((player.y>=m.y)!==behind)continue
  ctx.save()
  if(!behind&&player.y>m.y-m.h&&Math.abs(player.x-m.x)<m.w/2+12)ctx.globalAlpha=.48
  ctx.imageSmoothingEnabled=true
  ctx.drawImage(sprites.statues,...m.source,m.x-Math.floor(m.w/2),m.y-m.h,m.w,m.h)
  ctx.restore()
 }
}
function square(){
 // Repeat paving and snow tiles from the same district.
 const tile=(x,y,w,h)=>{
  for(let i=0;i<w;i+=16)for(let j=0;j<h;j+=12){
   let a=Math.min(16,w-i),b=Math.min(12,h-j)
   ctx.drawImage(sprites.map,368+(i+j)%7,827+j%6,a,b,x+i,y+j,a,b)
  }
 }
 // Continue the park terrace beneath the snowman.
 tile(402,700,110,73)
 tile(162,751,137,88)
 ctx.drawImage(sprites.map,480,822,37,14,164,824,54,18)
 ctx.drawImage(sprites.map,475,822,48,14,214,824,60,18)
 ctx.drawImage(sprites.map,389,897,43,20,164,741,43,20)
 for(let y=751;y<836;y+=12){
  ctx.fillStyle='#35334d';ctx.fillRect(157,y,10,12)
  ctx.fillStyle='#85859e';ctx.fillRect(158,y,8,11)
  ctx.fillStyle='#e3edff';ctx.fillRect(159,y,6,9)
 }
 for(let x=157;x<237;x+=10){
  ctx.fillStyle='#393555';ctx.fillRect(x,838,10,10)
  ctx.fillStyle='#8c8fac';ctx.fillRect(x,838,9,7)
  ctx.fillStyle='#deedff';ctx.fillRect(x,837,9,4)
 }
 ctx.drawImage(sprites.spruce,127,697,70,70)
 ctx.drawImage(sprites.map,295,749,32,24,248,760,32,24)
 tile(423,680,68,30)
 // Park beside Santa: a pair of evergreens, flowers and a wooden bench.
 ctx.drawImage(sprites.spruce,251,652,101,101)
 ctx.drawImage(sprites.spruce,308,680,72,72)
 ctx.drawImage(sprites.map,345,786,63,34,292,740,63,34)
 ctx.save()
 ctx.translate(363,756)
 ctx.fillStyle='#332137';ctx.fillRect(0,0,31,17)
 for(let y of [1,5,11]){ctx.fillStyle='#9e5933';ctx.fillRect(1,y,29,4);ctx.fillStyle='#e7af69';ctx.fillRect(1,y,29,1)}
 ctx.fillStyle='#382637';for(let x of [2,26])ctx.fillRect(x,12,3,8)
 ctx.restore()
 tile(505,711,26,58)
 tile(529,751,52,61)
 tile(538,740,35,15)
 tile(536,812,38,9)
 // Red and white hooked staff next to Santa.
 const cane=new Path2D()
 cane.moveTo(544,763);cane.lineTo(544,705);cane.arc(526,705,18,0,Math.PI,true);cane.lineTo(508,716)
 ctx.save()
 for(const [color,width,dash] of [['#27213f',16,[]],['#b3243e',12,[]],['#f5f6ff',12,[11,11]],['#43234355',3,[]],['#ffffffaa',3,[]]]){
  if(width===3)ctx.translate(color==='#43234355'?4:-7,0)
  ctx.strokeStyle=color;ctx.lineWidth=width;ctx.setLineDash(dash);ctx.stroke(cane)
 }
 ctx.restore()
 ctx.drawImage(sprites.map,480,822,37,14,522,812,37,14)
 ctx.drawImage(sprites.map,481,823,22,10,562,807,22,10)
 for(let m of monuments){
  ctx.fillStyle='#19234460';ctx.beginPath()
  ctx.ellipse(m.x,m.y-3,m.w*.5,11,0,0,Math.PI*2);ctx.fill()
 }
 drawStatues(true)
}
// The art is authored at 96 pixels per frame. Build neutral poses at native scale.
function idleFrames(){
 return [0,1,2,3].map(d=>{
  const c=document.createElement('canvas');c.width=c.height=96
  const g=c.getContext('2d');g.imageSmoothingEnabled=false
  if(!d)g.drawImage(sprites.jump,0,32,96,96,0,0,96,96)
  else if(d===3){
   g.drawImage(sprites.hero,96,96,96,65,0,0,96,65)
   g.drawImage(sprites.hero,129,161,15,27,32,65,15,27)
   g.translate(96,0);g.scale(-1,1)
   g.drawImage(sprites.hero,129,161,15,27,32,65,15,27)
  }else{
   if(d===1){g.translate(96,0);g.scale(-1,1)}
   g.drawImage(sprites.hero,96,192,96,68,0,0,96,68)
   g.drawImage(sprites.hero,137,260,19,24,39,68,19,24)
  }
  return c
 })
}
const pi=Math.PI,sin=Math.sin,cos=Math.cos
const terrain=()=>Math.max(0,zone-2)
const lamps=[
 [[523,520],[623,520],[525,579],[620,579],[538,694],[613,694],[815,461],[914,461],[1049,469],[1106,492],[1119,545],[795,293],[684,339],[958,234],[1012,335],[1196,303],[1256,313],[700,756],[527,873],[507,905],[390,914],[229,846],[254,767],[1084,750],[616,930],[247,790],[783,739],[845,757],[818,623], [1118,374]],
 [[242,26],[313,26],[242,109],[313,109],[242,181],[313,181],[236,264],[288,290],[383,352],[499,351],[428,415],[541,229]],
 [[99,248],[128,293],[226,320],[430,205],[611,266],[132,117]],
 [[494,290],[557,302],[401,416],[160,406]],
 [193,286,376,468,562].flatMap(x=>[172,231,292,352].map(y=>[x,y]))
]
const trees=[
 [[164,755,31],[300,743,48],[342,743,34],[818,818,86],[1411,297,23],[1448,366,27],[1194,412,32],[1227,266,25],[1446,187,30],[645,146,22],[1134,132,27],[163,155,28],[111,514,22],[1477,850,33],[556,900,23],[274,961,43]],
 [[166,218,25],[377,160,29],[423,108,24],[660,132,22],[175,142,24]],
 [[46,70,31],[36,148,34],[258,97,26],[558,114,34],[696,120,26],[425,429,33],[586,420,32],[725,256,26],[106,431,38],[38,393,33]],
 [[103,121,26],[603,83,27],[728,170,25]],
 [[29,435,35],[96,471,31],[475,477,26],[600,472,30],[695,107,30]]
]
function halo(x,y,r,color,strength){
 const f=ctx.createRadialGradient(x,y,0,x,y,r);f.addColorStop(0,color);f.addColorStop(1,'transparent')
 ctx.globalAlpha=strength;ctx.fillStyle=f;ctx.fillRect(x-r,y-r,2*r,2*r)
}
lamps.push([[87,249],[328,119],[536,252],[727,363],[946,256],[1211,144],[1482,259]],[[50,281],[355,254],[630,244],[875,303],[996,219],[1163,217],[1080,277],[1371,330]])
trees.push([[90,197,38],[260,285,46],[392,113,36],[648,301,55],[830,311,51],[940,180,48],[1174,310,45],[1397,176,47]],[[86,202,38],[341,120,54],[866,190,55],[902,260,32],[1250,98,45]])
function ripple(x,y,r,t,i){
 const q=(t*.55+i*.381)%1
 ctx.strokeStyle='rgba(204,247,255,'+(.65*sin(q*pi))+')';ctx.lineWidth=1.2
 ctx.beginPath();ctx.ellipse(x,y,r*q,r*q*.42,0,.1,pi*1.35);ctx.stroke()
}
function glints(x,y,w,h,t,count){
 for(let i=0;i<count;i++){
  const a=i*2.4,r=Math.sqrt((i+.5)/count)
  const u=x+w*r*cos(a)+2*sin(t+a),v=y+h*r*sin(a)+sin(t*1.8+i)
  ctx.globalAlpha=.18+.5*(.5+.5*sin(i*31+t*2))
  ctx.fillStyle=i%3?'#98ebff':'#eaffff';ctx.fillRect(u,v,2+(i%6),1.2)
 }
 ctx.globalAlpha=1
}
trees[7]=[[389,1424,40],[742,1258,47],[663,1169,44],[931,880,47],[547,515,38],[752,365,45]];lamps.push([[470,1170],[779,872],[514,672],[683,501],[611,355]])
trees[8]=[];trees[9]=[]
lamps[8]=[];lamps[9]=[[458,632],[563,632],[454,828],[566,826],[674,827],[470,959],[578,957],[275,1136],[370,1131],[954,1073],[430,1264],[578,1263],[423,1443],[599,1443]]
trees[10]=[];lamps[10]=[[106,305],[1427,305],[95,780],[1442,780],[550,930],[982,930],[250,132],[1280,132],[383,195],[1135,196]]
function livingMap(t){
 ctx.save()
 const z=terrain()
 if(z===0){
  // Finer ripples following the southern shoreline.
  for(let i=0;i<80;i++){
   let x=180+i*13
   if(x>768&&x<873)continue
   let y=x<350?1005:x<800?965:x<1015?949:958-(x-1015)*.84
   ctx.globalAlpha=.15+.32*(1+sin(i*4+t*1.6))*.5
   ctx.fillStyle='#c2edff'
   ctx.fillRect(x+4*sin(t*1.2+i*.5),y+5*sin(x)+sin(t*2+i),4+3*cos(t+i),1.4)
  }
  ctx.globalAlpha=1
 }
 for(const [x,y,r] of trees[z]){
  // Layer individual swaying sprays of needles with snow on the tips.
  const wind=sin(t*1.34+x)*.8+sin(t*.72+y)*.45
  for(let i=0;i<24;i++){
   let f=(i%8)/8,side=i%2?1:-1
   const u=x+side*(.14+.52*f)*r*(.5+.5*Math.abs(sin(i*12)))+wind*(1-f)*3
   const v=y-r*(1.55-f*1.16)+(i%3)*3+sin(t*1.8+i)*.7
   ctx.globalAlpha=.72;ctx.fillStyle=i%3?'#0c5042':'#143840'
   ctx.fillRect(u-3,v,7,3);ctx.fillRect(u+side*3,v+2,3,2)
   ctx.fillStyle=i%4?'#429679':'#d7f0ff';ctx.fillRect(u-2,v-1,4,2)
  }
  ctx.globalAlpha=1
 }
 if(!z){
  glints(626,304,37,17,t,32)
  ripple(611,304,12,t,0);ripple(646,300,9,t,1)
  glints(570,550,28,12,t,24)
  for(let i=0;i<28;i++){
   let u=(t*1.1+i*.291)%1,side=i%2?1:-1
   ctx.globalAlpha=sin(u*pi);ctx.fillStyle=i%3?'#bfedff':'white'
   ctx.fillRect(571+side*(5+19*u)+sin(i*17)*3,526-33*u+59*u*u,2,4)
  }
  ctx.globalAlpha=1;ripple(571,554,26,t*2,0)
  for(const a of [[155,1010,95,11],[570,984,214,21],[876,973,102,17],[1054,938,74,23],[1180,818,79,44],[1350,745,54,18],[1460,675,31,15]])glints(...a,t,38)
  ctx.save();ctx.beginPath();ctx.rect(845,387,39,63);ctx.clip()
  ctx.globalCompositeOperation='screen'
  for(let i=0;i<25;i++){
   const a=t*1.8+i*2.4,r=4+15*((i+t*2)%25)/25
   ctx.fillStyle=i%2?'#8764fe':'#f3a6ff';ctx.globalAlpha=.58+.3*sin(i+t)
   ctx.fillRect(864+r*cos(a),419+1.6*r*sin(a),3,4)
  }
  ctx.restore()
 }else if(z===1){
  for(const a of [[380,24,70,18],[148,51,80,20],[57,113,36,23],[80,310,40,23],[692,73,55,26],[737,426,35,72],[355,493,100,14]])glints(...a,t,28)
 }else if(z===2){
  glints(328,257,62,34,t,56);ripple(319,276,24,t,2);ripple(358,237,17,t,0)
 }else if(z===3){
  glints(514,376,49,21,t,36);ripple(503,372,16,t,0)
 }else if(z===4)glints(45,291,18,29,t,12)
 if(zone===8){
  for(let i=0;i<32;i++){
   const q=(i*.373+t*.115)%1
   ctx.globalAlpha=Math.sin(q*pi)*.94
   ctx.fillStyle=i%2?'#ffabd9':'#ffe6f4'
   ctx.fillRect(1300+i*6+13*sin(i+t)-45*q,136+240*q,3+sin(i+4*t),2)
  }
 }
 ctx.restore()
}
let darkness=0,sun=0
function light(t){
 const phase=$('cycle').value
 const a=phase==='auto'?t*2*pi/180:phase==='night'?pi:phase==='dusk'?1.57:0
 darkness=(1-cos(a))/2;sun=sin(a)
 const label=darkness<.25?'☀ День':darkness>.75?'☾ Ночь':sun>0?'Закат':'Рассвет'
 if($('quest').textContent!==label)$('quest').textContent=label
 ctx.save()
 const w=canvas.clientWidth/scale,h=canvas.clientHeight/scale
 ctx.fillStyle='#ff9052';ctx.globalAlpha=.16*sun*sun;ctx.fillRect(camX,camY,w,h)
 ctx.fillStyle='#061339';ctx.globalAlpha=.57*darkness;ctx.fillRect(camX,camY,w,h)
 ctx.globalCompositeOperation='lighter'
 for(const [x,y] of lamps[terrain()]){
  if(x<camX-65||x>camX+w+65||y<camY-65||y>camY+h+65)continue
  const glow=.88+.08*sin(t*3+x)+.04*sin(t*5+y)
  halo(x,y,40+darkness*20,'#ff9941',(.19+.45*darkness)*glow)
  halo(x,y,10,'#ffca69',.48*glow)
 }
 if(zone<3)halo(864,420,68,'#932eff',.43+.14*sin(t*2))
 ctx.restore()
}
function shade(x,y,r){
 ctx.save();ctx.fillStyle='#071128';ctx.globalAlpha=.22
 ctx.beginPath();ctx.ellipse(x+sun*11,y+3,r+Math.abs(sun)*11,6,-sun*.22,0,2*pi);ctx.fill();ctx.restore()
}


const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)')
function idleAngle(n,t){
 if(reducedMotion.matches)return 0
 const phase=t*(1.46+(n*7%11)*.057)+n*2.4
 return (.017+.003*(n%3))*(sin(phase)+.18*sin(phase*2.12))
}
function draw(t){
 let W=canvas.clientWidth,H=canvas.clientHeight
 if(canvas.width!==W*2||canvas.height!==H*2){canvas.width=W*2;canvas.height=H*2}
 scale=(W/H>1.1?Math.min(W/1536,H/1024):H/1024)*zoom
 const p=player
 function camera(v,size,view){return view>size?(size-view)/2:Math.max(0,Math.min(size-view,v-view/2))}
 if(zone===12)scale=Math.max(W/1050,H/760,Math.min(W/1000,H/700)*zoom/2.1);else if(zone>=3)scale=Math.max(scale,W/768,H/512)
 const bounds=zone===12?[0,1536]:zone>=9?[0,1024]:zone>=7?[0,1536]:zone>=3?[0,768]:[[0,715],[515,1175],[930,1536]][zone]
 camX=bounds[0]+camera(p.x-bounds[0],bounds[1]-bounds[0],W/scale)
 camX=Math.max(0,Math.min(1536-W/scale,camX))
 camY=camera(p.y-40,zone===12?1024:zone>=9?1536:zone>=3?512:1024,H/scale)
 ctx.setTransform(scale*2,0,0,scale*2,-camX*scale*2,-camY*scale*2)
 ctx.clearRect(camX,camY,W/scale,H/scale)
 ctx.imageSmoothingEnabled=scale<1
 if(zone===12)ctx.drawImage(sprites.arena,0,0,1536,1024);else if(zone>=10)drawNorth(t)
 else if(zone===9)drawCoast(t)
 else if(zone>=7)ctx.drawImage(sprites.road,0,(zone-7)*512,1536,512,0,0,1536,512)
 else if(zone>=3)ctx.drawImage(sprites.lands,((zone-3)%2)*768,zone>4?512:0,768,512,0,0,768,512)
 else{
 ctx.drawImage(sprites.map,0,0)
 ctx.save()
 const garden=new Path2D()
 garden.moveTo(299,385)
 for(let [x,y] of [[315,305],[398,250],[510,220],[673,256],[675,340],[650,450],[649,523],[604,510],[572,478],[529,509],[489,520],[470,452],[396,399]])garden.lineTo(x,y)
 garden.closePath()

 ctx.clip(garden);ctx.drawImage(sprites.garden,0,0);ctx.restore()
 square()
 ctx.drawImage(sprites.lands,235,0,88,125,776,908,88,125)
 for(let i=0;i<8;i++){const y=249+i*7;ctx.fillStyle="#312837";ctx.fillRect(939,y,40,7);ctx.fillStyle="#b48650";ctx.fillRect(940,y,38,5);ctx.fillStyle="#e5c597";ctx.fillRect(940,y,38,1)}
 }
 if(zone<3){
  ctx.save();ctx.imageSmoothingEnabled=true
  ctx.drawImage(sprites.church,1177,156,207,207)
  ctx.restore()
 }
 livingMap(t);light(t);if(zone===12)drawBoss(t);if(zone===9)enemies();if(zone===11)wardens.forEach(drawWarden)
 for(const b of barriers)if(b.zone===zone&&b.mx!=null){
  ctx.save();ctx.translate(b.mx,b.my+3*sin(t*3));ctx.scale(1,b.dir)
  ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(-6,-13);ctx.lineTo(6,-13);ctx.lineTo(6,0);ctx.lineTo(14,0);ctx.lineTo(0,14);ctx.lineTo(-14,0);ctx.lineTo(-6,0);ctx.closePath()
  ctx.strokeStyle='#171329';ctx.lineWidth=5;ctx.stroke();ctx.fillStyle='#ffdc78';ctx.fill();ctx.restore()
 }
 for(let g of gates)if(g.from===zone){
  ctx.save();ctx.translate(g.x,g.y-5);ctx.rotate(Math.atan2(g.dy,g.dx))
  ctx.strokeStyle='#132038';ctx.lineWidth=7;ctx.lineJoin='round'
  ctx.beginPath()
  for(let i of [-11,0]){ctx.moveTo(i,-8);ctx.lineTo(i+8,0);ctx.lineTo(i,8)}
  ctx.stroke();ctx.lineWidth=3;ctx.strokeStyle='#ffdc78';ctx.stroke();ctx.restore()
 }
 for(let s of locations){
  let x=(s.mx-camX)*scale,y=(s.my-camY)*scale
  s.pin.hidden=s.zone!==zone||(s===vault&&sealed())||x<22||x>W-22||y<22||y>H-22
  if(!s.pin.hidden){s.pin.style.left=x+'px';s.pin.style.top=y+'px'}
 }
 if(route.length){
  ctx.strokeStyle='#ffed9e';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(...route[0],13,6,0,0,7);ctx.stroke()
 }
 ctx.imageSmoothingEnabled=false
 function actor(person){
  const n=person.npc,x=person.nx,y=person.ny
  shade(x,y,18)
  // Pivot at ground level so the feet and the interaction point stay fixed.
  ctx.save()
  ctx.translate(x,y)
  ctx.rotate(idleAngle(n,t))
  if(n===9)ctx.globalAlpha=.74
  ctx.drawImage(sprites.cast,n%4*96,Math.floor(n/4)*96,96,96,-36,-69,72,72)
  ctx.restore()
 }
 const locals=npcList.filter(s=>s.zone===zone)
 for(let s of locals)if(s.ny<=p.y)actor(s)
 const x=Math.round(p.x),y=Math.round(p.y),jump=Math.floor((t*1000-jumpStart)/70)
 shade(x,y,17)
 if(zone>=9&&pose(player)){}
 else if(jump>=0&&jump<11)ctx.drawImage(sprites.jump,jump*96,0,96,128,x-36,y-93,72,96)
 else if(p.walk)ctx.drawImage(sprites.hero,Math.floor(p.walk/16)%4*96,[0,3,2,1][p.dir]*96,96,96,x-36,y-69,72,72)
 else ctx.drawImage(sprites.still[p.dir],x-36,y-69,72,72)
 for(let s of locals)if(s.ny>p.y)actor(s)
 if(zone<3)drawStatues(false)

 if(zone>=9)damageText()
 if(prefs.snow)for(let [x,y,v] of flakes){
 ctx.fillStyle='#ffffffbd';ctx.fillRect((x+t*v*.38+12*Math.sin(t+x))%1536,(y+v*t)%(zone>=9?1536:1024),v>50?3:2,3)}
}
// Suppress the low-alpha matte once at load time, including in file:// builds.

function load(name,path){
 let im=sprites[name]=new Image()
 im.src=path+(['arena','krampus'].includes(name)?'.webp':'.png')
 return im.decode()
}
$('defeat').oncancel=e=>e.preventDefault()
let last=0
function loop(ms){
 if(document.querySelector('dialog[open]')){keys.clear();player.walk=0}
 else move(Math.min(.05,(ms-last)/1000))
 last=ms;draw(ms/1000);requestAnimationFrame(loop)
}
Promise.all(['arena','krampus','forest','island','coast','road','church','spin','glar','hero','jump','cast','lands','map','garden','spruce','statues'].map(k=>load(k,k)))
.then(()=>{sprites.still=idleFrames();frames=makeSwings();$('spin').src=sprites.spin.src;$('glar').src=sprites.glar.src;ready=true;requestAnimationFrame(loop)})
.catch(()=>{$('hint').textContent='Ошибка загрузки карты'})













let rewardKey,selectedReward
async function showReward(item=memorial){
 if(item===vault&&sealed())return
 if(item===krampusPrize&&boss.hp)return
 selectedReward=item
 const won=item===krampusPrize
 $('spins').textContent=won?'3 крутки':'1 крутка'
 $('amount').textContent=won?'64 Глара':'16 Глар'
 if(won)$('bossPanel').hidden=true
 $('spin').parentElement.style.display=item.loot?'none':''
 $('awardTitle').textContent=item.north?item.name:item.loot?item.name+' · Морской лес':'Награда собрана'
 $('badge').textContent='…'
 $('showPin').hidden=true
 $('reward').showModal()
 $('receipt').hidden=false
 rewardKey=item.secret??=crypto.randomUUID().replaceAll('-','').slice(-16).toUpperCase()
 hud();const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(rewardKey))
 const code=Array.from(new Uint8Array(digest,0,8),n=>n.toString(16).padStart(2,'0')).join('').toUpperCase()
 $('badge').textContent='Код  '+code
 $('showPin').hidden=false
}
$('receipt').onclick=()=>showReward(selectedReward)
$('showPin').onclick=()=>{
 $('proof').textContent='Ключ  '+rewardKey
 $('showPin').hidden=true
}
$('reward').onclose=()=>{$('proof').textContent=''}
