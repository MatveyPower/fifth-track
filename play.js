(()=>{
if(window.trackInit)return;window.trackInit=true
const root=document.querySelector('#root'), slot=location.search.includes('second')?'other5':'rail5'
const key=localStorage[slot+'key']||Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('')
localStorage[slot+'key']=key
let id=localStorage[slot]||'',state=null,busy=false,epoch=0
const art=(little=false,night=false)=>`<figure class="${little?'compact':''}"><svg viewBox="0 0 640 290" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Заснеженный вокзал среди сосен, красный сигнал над рельсами">
<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#081622"/><stop offset=".62" stop-color="${night?'#407887':'#986754'}"/><stop offset="1" stop-color="#132839"/></linearGradient><radialGradient id="glow"><stop stop-color="#ffd59d" stop-opacity=".7"/><stop offset="1" stop-color="#feae58" stop-opacity="0"/></radialGradient></defs>
<path fill="url(#sky)" d="M0 0H640V290H0Z"/><circle cx="451" cy="72" r="34" fill="#ffedc7"/><path fill="#132832" d="M0 136L98 64 225 154 380 120 465 150 587 74 640 121V200H0Z"/>
${Array.from({length:70},(_,i)=>'<path fill="#0c202a" transform="translate('+i*10+' 185) scale('+(0.35+(i*37%75)/100)+')" d="M0-102L-20-45H-12L-28-10H-4V5H4V-10H28L12-45H20Z"/>').join('')}
<path d="M0 180L640 178V290H0" fill="#56717b"/><path d="M0 190L326 181 30 290H0M420 181L640 191V290H602" fill="#98a9aa"/>
<path d="M330 181L104 300H565L400 181" fill="#192d38"/>
${Array.from({length:14},(_,i)=>'<path stroke="#455560" stroke-width="'+(i*.48)+'" d="M'+(335-i*i*1.27)+' '+(182+i*i*.7)+'h'+(58+i*i*2.2)+'"/>').join('')}
<path d="M347 181L179 300M379 181L470 300" stroke="#bfd3d5" stroke-width="4"/>
<path fill="#0d1b23" d="M0 66L166 90 256 146V193L0 233Z"/><path fill="#829aa3" d="M0 62L170 86 262 148 169 105 0 91Z"/>
${[14,65,112,185,217].map((x,i)=>'<rect x="'+x+'" y="'+(124+i*6)+'" width="'+(30-i*4)+'" height="'+(59-8*i)+'" fill="'+(night?'#658596':'#ffb96c')+'"/>').join('')}
<path stroke="#081622" stroke-width="7" d="M538 238V38H475M290 195V116H308"/><path stroke="#142329" fill="none" stroke-width="2" d="M0 13Q320 98 539 41L640 15M540 70Q370 130 289 117"/><circle cx="477" cy="48" r="106" fill="url(#glow)"/><path d="M463 50L475 33 494 50" fill="#101c22"/><ellipse cx="479" cy="51" rx="12" ry="3" fill="#fff5c3"/>
<rect x="510" y="85" width="56" height="66" rx="3" fill="#09202c" stroke="#d9e3da" stroke-width="3"/><text x="538" y="136" fill="#fff7df" font-family="Georgia" font-size="54" text-anchor="middle">5</text>
<rect x="302" y="113" width="17" height="44" rx="8" fill="#061317"/><circle cx="310" cy="124" r="6" fill="#ff5139" class="pulse"/>
<g class="snow">${Array.from({length:230},(_,i)=>'<circle cx="'+(i*137%660)+'" cy="'+(i*i*73%380-70)+'" r="'+(.4+i%4*.4)+'" fill="white" opacity=".65"/>').join('')}</g></svg></figure>`
const story=[
['Сейф дежурного',
'Ты — дежурный станции Лесная. На часах 23:18. Из старой рации доносится голос девушки. Она говорит, что сегодня твою сестру Веру видели в последний раз. Вера только что оставила тебе ключ от сейфа.',
'Ты — Лида. Пятнадцать лет назад здесь пропала твоя мама Вера, ревизор железной дороги. Завтра станцию снесут. Ты включаешь её рацию и слышишь молодого дядю. Он всего на минуту опоздал к последнему снимку мамы.',
['Записка на ключе','«Брат, я сменила код. Возьми мой последний билет. Сначала вагон, потом место. По две цифры. Забери негатив, пока начальник не спохватился».'],
['Билет из маминого пальто','ЛЕСНАЯ — СЕВЕРСК\nРейс 084 · 19.12.2011\nВагон 61   /   Место 84\nОтправление 23:40'],
'Открой сейф. Введите четыре цифры.','Продиктуй напарнику данные билета.','Номер рейса не нужен. Сложите две пары цифр в одну строку.','6184'],
['Снимок исчез',
'Ты вытаскиваешь негатив. На нём начальник станции жжёт путевые ведомости. В коридоре слышны шаги. Ты прячешь плёнку в рацию. На стене висит журнал сверки времени.',
'В папке прямо на глазах выцветает снимок мамы у сейфа. Под крышкой рации теперь что-то шуршит. Негатив! На краю кадра видны станционные часы. Архив запрашивает точное время съёмки.',
['Журнал часовщика','В 22:00 по сигналу точного времени на часах зала было 22:09. Механизм идёт ровно. До утра стрелки не переводить. Камеры пишут по точному времени.'],
['Кромка плёнки','Часы в зале показывают 23:26. Под ними табличка «Зал ожидания».\nАрхив принимает время в формате ЧЧММ.'],
'Расскажи о расхождении часов.','Найди в архиве минуту съёмки.','Часы зала спешат. Отними расхождение от времени кадра.','2317'],
['Чужой голос',
'В коридоре пусто. На пульте мигает аварийная связь. Чтобы услышать переговоры охраны, нужно выставить три канала в правильной последовательности.',
'На записи из зала Веру ведут двое в форме. На спине одного мелом нарисован круг. Он говорит в рацию три слова. Ты включаешь субтитры.',
['Шкала коммутатора','ЛЁД — 7   /   РЕКА — 6\nБОР — 2   /   МОСТ — 4\nСНЕГ — 1   /   ЛУНА — 9'],
['Субтитры · камера 04','23:17:02 «БОР… нет, отмена. Повторяю с начала».\n23:17:06 «МОСТ. ЛЁД. БОР».\n23:17:09 «Ревизор у нас».'],
'Введи три цифры частоты.','Прочитай напарнику последнюю полную передачу.','Возьмите три слова после отмены. Каждое даёт одну цифру.','472'],
['Камера хранения',
'Связь оживает. «Оставь приказ в камере хранения. Ячейку выбери по старому правилу». Ты успеваешь записать правило на обороте билета и опускаешь его в щель за батареей.',
'Из щели за батареей выпадает пожелтевшая бумажка. Чернила расплылись. Уцелела только подпись Веры. В здании ещё стоит старый автомат выдачи. За стеклом одной из ячеек виден конверт.',
['Перехваченная инструкция','«Начни с номера пути отменённого поезда. Допиши две последние цифры рейса, который ушёл сразу после него по расписанию».'],
['Табло отправлений · 2011','23:05   № 218   путь 2   УШЁЛ\n23:10   № 909   путь 3   ОТМЕНА\n23:14   № 715   путь 4   УШЁЛ\n23:40   № 084   путь 5   ЗАДЕРЖАН'],
'Объясни правило выбора ячейки.','Введи трёхзначный номер ячейки.','Используйте путь из второй строки и конец номера из третьей.','315'],
['У кого ключ?',
'За дверью трое. Каждый уверяет, что пришёл помочь. Один из них запер Веру в почтовом вагоне. Ты видишь на крючках жетоны сотрудников. Жетон с ключом от вагона снят.',
'В конверте лежит поддельный приказ о переводе Веры на другую станцию. К нему приколот чек выдачи ключа. Фамилию затёрли, но остался номер смены и оттиск печати.',
['Карточки дежурных','СИНИЦЫН · смена Б · треугольник\nВОРОНОВ · смена Б · круг\nОРЛОВ · смена А · круг\n\nНачальник подписывает приказы только фигурной печатью.'],
['Чек выдачи ключа','Смена после А, перед В.\nЧернильный след замкнутый, без углов. Такой же знак ты видела на форме охранника.\nКлюч возвращён не был.'],
'Назови по рации фамилию виновника.','Опиши две приметы получателя ключа.','Ищите одновременно смену Б и круглую печать.','ВОРОНОВ'],
['Перевести стрелки',
'Ты вызываешь транспортную милицию. Воронов бросается бежать. Почтовый вагон покатился вниз по уклону! У тебя есть схема путей. Привод стрелок давно отсоединён от пульта.',
'Красная лампа на макете станции загорается. Под стеклом проступает надпись «Обратная связь». Переводы на этом пульте меняют путь вагона в 2011-м. Найди маршрут к тормозной сетке.',
['Схема развилки','От депо налево — мост, направо — тоннель.\nЗа мостом налево — обрыв, направо — сетка.\nОба выхода из тоннеля завалены снегом.'],
['Пульт стрелочника','Первая развилка   ЛЕВО 2   ПРАВО 8\nВторая развилка   ЛЕВО 6   ПРАВО 5\n\nВведите команды в порядке движения.'],
'Проведи напарника от депо к сетке.','Введи две команды стрелок.','Сначала на мост, затем к сетке.','25'],
['Последний вызов',
'Вагон врезается в сетку. Вера жива. Воронов задержан. Ты слышишь в рации тихое «Спасибо, дядя». Вера просит дать ей поговорить с дочерью. Пульт предлагает сохранить новую линию времени или вернуть исходную.',
'На экране телефона меняется контакт «Мама». Вместо последнего сообщения пятнадцатилетней давности появляется «Ты скоро домой?». Но ты всё ещё помнишь поиски. На обороте приказа проступило предупреждение.',
['Протокол станции','Сохранить линию — Вера вернётся, но разговор по рации исчезнет из памяти обоих.\nВернуть исходную — Вера пропадёт, зато плёнка останется у Лиды и станет доказательством.'],
['Предупреждение','«В новой линии Воронов задержан, но плёнка сожжена. Больше вы не услышите друг друга через время. Успей сказать ему то, что хотела».'],
'Обсудите решение. Выбор за тобой.','Скажи напарнику, какой финал выбираешь.','Обе концовки доступны. Выбирайте вместе.','']]
const end=[
['Два билета','Ты выходишь на перрон вместе с Верой. Она берёт тебя за руку. «Почему ты плачешь?» Ты не можешь вспомнить. В кармане лежат два билета до Северска.','Ты дома. Мама несёт чай, дядя чинит старую рацию. На кухне пахнет мандаринами. Из динамика пробивается детский голос. «Мам, я тебя нашла».'],
['Голос на ленте','Ты снова один на станции. Сейф закрыт. Вера исчезла. Ты записываешь на кассету всё, что запомнил, и прячешь её в корпус рации. «Лида, я тебе верю».','Плёнку приняли как доказательство. Дело Воронова открыли снова. В рации осталась кассета. В самом конце записи, после голоса дяди, мама шепчет название станции, которой нет на карте.']]
const btn=(a,t,c='')=>'<button class="'+c+'" data-op="'+a+'">'+t+'</button>'
const paper=([h,p],show=true)=>'<details class="paper" '+(show?'open':'')+'><summary>'+h+'</summary><p>'+p+'</p></details>'
function draw(){
 const {paired,role:r,step:s}=state||{}
 document.body.className=r?'cold':''
 let top='<header><span>Лесная &nbsp; / &nbsp; Дело 01</span>'+(state?btn('leave','Выйти','mini'):'<span>2 игрока</span>')+'</header>'
 let html=''
 if(!state)html=art()+'<small>19 декабря · 2011 / 2026</small><h1>Пятый путь</h1><p>Пятнадцать лет назад на станции исчезла Вера. Сегодня её дочь поймала по рации голос из той ночи.</p>'+btn('new','Создать партию · 2011')+'<form class="line"><input aria-label="Код партии" maxlength="7" placeholder="Код партии" autocapitalize="characters" required><button class="alt">Войти · 2026</button></form><p class="wait">Два экрана, одна история. Разговаривайте вслух или по телефону. Таймера нет.</p>'
 else if(!paired)html=art()+'<small>'+(r?'2026 · Лида':'2011 · Дежурный')+'</small><h2>Проверка связи</h2><p>'+(r?'Подключаемся к дежурному.':'На втором устройстве откройте эту же игру и введите код.')+'</p><article><small>Код партии</small><div class="big">'+id+'</div>'+btn('copy','Скопировать приглашение','alt')+'</article><p class="pulse">'+(r?'Ждём сигнала из 2011 года…':'Ждём сигнала из 2026 года…')+'</p><a style="color:var(--a)" href="?second" target="_blank" rel="noopener">Открыть второй экран на этом устройстве</a>'
 else{
 const turn=state.manual||s%2===r,scene=story[s]
 html='<div class="line" style="margin-top:16px"><small>'+ (r?'2026 · Лида':'2011 · Дежурный')+'</small><small>'+id+'</small></div><div class="meter">'+story.map((_,i)=>'<i class="'+(i<=s?'on':'')+'"></i>').join('')+'</div>'+art(true,r)
 if(s>=7)html+='<small>Эпилог · '+(s-6)+' из 2</small><h2>'+end[s-7][0]+'</h2><p>'+end[s-7][1+r]+'</p><article>Прочитайте друг другу свои концовки.</article>'+btn('leave','На главную')
 else html+='<small>Глава '+(s+1)+' / 7</small><h2>'+scene[0]+'</h2><p>'+scene[1+r]+'</p>'+paper(scene[3+r])+'<article><small>'+(turn?'Твой ход':'Ход напарника')+'</small><p>'+scene[5+r]+(state.manual&&s%2!==r?'<br>Повтори ответ напарника.':'')+'</p>'+(turn?(s===6?btn('1','Сохранить новую линию')+btn('2','Вернуть исходную','alt'):'<form class="line"><input aria-label="Ответ" required autocomplete="off" '+(s===4?'placeholder="Фамилия"':'placeholder="Код" inputmode="numeric"')+'><button>Проверить</button></form>'):'<div class="wait pulse">На связи · ждём ответ</div>')+'</article><details><summary>Подсказка</summary><p>'+scene[7]+'</p><details><summary>Показать решение</summary><p>'+scene[8]+'</p></details></details>'
 if(s)html+='<details><summary>Журнал расследования</summary>'+story.slice(0,s).map(x=>'<p>'+x[1+r]+'</p>'+paper(x[3+r],false)).join('')+'</details>'
 }
 root.innerHTML=top+'<section class="scene">'+html+'<div role="status" id="msg" class="err"></div></section>'
 window.scrollTo(0,0)
}
function message(m){document.querySelector('#msg').textContent=m}
if(document.body.dataset.mode==='pages'){
const saveName=slot+'pages'
let channel,ping,peer,link,connected=false,delayed,attempt=0
function stop(){
 attempt++;clearTimeout(delayed);clearInterval(ping);channel?.close();channel=null;connected=false
 const p=peer;link=peer=null;p?.destroy()
}
function save(){localStorage[saveName]=JSON.stringify(state)}
function render(){
 draw()
 const box=document.querySelector('#msg')
 if(!state){
  box.insertAdjacentHTML('beforebegin','<details><summary>Игра без подключения</summary><p>Откройте игру на двух экранах, выберите разные годы и вводите общий ответ на каждом. Прогресс хранится на этом устройстве.</p>'+btn('past','Дежурный · 2011','alt')+btn('now','Лида · 2026','alt')+'</details><p class="wait">Для связи браузеров по коду используется PeerJS Cloud. Передавайте код только напарнику.</p>')
 }else if(!state.manual&&state.step<7){
  box.insertAdjacentHTML('beforebegin','<p class="wait" id="net"></p>'+btn('retry','Восстановить связь','mini')+' '+btn('manual','Играть вслух','mini'))
  net()
 }else if(state.manual&&state.step<7){
  box.insertAdjacentHTML('beforebegin','<p class="wait">Игра вслух · Введите одинаковый ответ на обоих экранах. Договоритесь о финале вместе.</p>')
 }
}
function net(){
 const el=document.querySelector('#net')
 if(el)el.textContent=connected?'Напарник на связи':(peer?.open&&state?.role===0?'Комната открыта. Ждём второй экран.':'Соединяем экраны…')
 const retry=root.querySelector('[data-op=retry]')
 if(retry)retry.hidden=connected
}
function start(role,manual=false,step=0){
 stop()
 if(!manual&&!/^[A-Z2-9]{7}$/.test(id))return message('Введите семь знаков кода')
 state={role,manual,id:manual?'Вслух':id,step,paired:manual||step>0}
 id=state.id
 save();render()
 if(!manual&&step<7)connect()
}
function connect(){
 stop()
 const a=attempt
 const fail=()=>{
 if(a!==attempt||link?.local)return
 stop()
 net()
 message('Нет связи. Проверьте код и сеть. Можно продолжить в режиме «Игра вслух» на обоих экранах.')
 }
 if(typeof BroadcastChannel!=='undefined'){
  const bc=channel=new BroadcastChannel('rail-pair-'+id)
  const send=kind=>bc.postMessage({role:state.role,kind,step:state.step})
  bc.onmessage=({data})=>{
   if(a!==attempt||channel!==bc||data?.role!==1-state.role||!Number.isInteger(data.step)||data.step<0||data.step>8)return
   if(connected&&!link?.local)return
   const first=!connected
   if(first){
    clearTimeout(delayed);clearInterval(ping)
    connected=true;state.paired=true
    link={local:true,open:true,send:({step})=>bc.postMessage({role:state.role,step,kind:'step'})}
   }
   const advance=data.step>state.step
   if(advance)state.step=data.step
   if(first||advance){save();render()}
   if(data.kind==='hello')send('ready')
  }
  send('hello')
  ping=setInterval(()=>send('hello'),1000)
 }
 delayed=setTimeout(fail,20000)
 try{
 const room='fifthtrack-v1-'+id
 const p=peer=(state.role===0?new Peer(room,{debug:0}):new Peer({debug:0}))
 function attach(c){
 if(a!==attempt||link?.open){c.close();return}
 link=c
 c.on('open',()=>{
 if(a!==attempt||link!==c){c.close();return}
 clearInterval(ping);channel?.close();channel=null
 connected=true;clearTimeout(delayed)
 state.paired=true;save();render();c.send({step:state.step})
 })
 c.on('data',data=>{
 if(a!==attempt||c!==link||!connected)return
 const v=data?.step
 if(Number.isInteger(v)&&v>state.step&&v<=8){state.step=v;save();render()}
 })
 c.on('close',()=>{if(a===attempt&&c===link&&state.step<7)fail()})
 c.on('error',()=>{if(c===link)fail()})
 }
 p.on('error',fail)
 p.on('open',()=>{
 if(a!==attempt||link?.local)return
 if(!state.role){clearTimeout(delayed);clearInterval(ping);net()}
 else attach(p.connect(room,{reliable:true}))
 })
 if(!state.role)p.on('connection',attach)
 }catch{fail()}
}
function answer(v){
 const s=state.step
 if(s>=7)return
 if(!state.manual&&(!connected||!link?.open))return message('Нет связи с напарником. Восстановите соединение или выберите игру вслух.')
 if(!state.manual&&state.role!==s%2)return
 if(s<6&&v!==story[s][8].toLowerCase())return message('Не сходится. Сверьте улики ещё раз.')
 if(s===6&&!['1','2'].includes(v))return
 const step=s===6&&v==='2'?8:s+1
 if(!state.manual)link.send({step})
 state.step=step;save();render()
}
root.onsubmit=e=>{
 e.preventDefault()
 const v=e.target.querySelector('input').value.trim().toLowerCase().replace(/[: ]/g,'')
 if(!state){id=v.toUpperCase();start(1)}
 else answer(v)
}
root.onclick=async e=>{
 const op=e.target.dataset.op
 if(!op)return
 if(op==='new'){id=Array.from(crypto.getRandomValues(new Uint8Array(7)),x=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[x%32]).join('');start(0)}
 if(op==='past'||op==='now')start(op==='now'?1:0,true)
 if(op==='manual')start(state.role,true,state.step)
 if(op==='retry'){message('');connect();net()}
 if(op==='copy'){
 const t=location.origin+location.pathname+' · '+id
 try{await navigator.clipboard.writeText(t);message('Скопировано')}catch{prompt('Приглашение',t)}
 }
 if(op==='leave'&&(state.step>=7||confirm('Завершить игру на этом экране и сбросить прогресс?'))){
 stop();delete localStorage[saveName];state=null;id='';render()
 }
 if((op==='1'||op==='2')&&confirm('Подтвердить общий выбор?'))answer(op)
}
try{const old=JSON.parse(localStorage[saveName]);if(old&&(old.manual||/^[A-Z2-9]{7}$/.test(old.id))){id=old.id;start(old.role,old.manual,old.step)}}catch{}
if(!state)render()
return
}
async function request(op,value=''){
 if(busy){if(op==='sync')return;return setTimeout(()=>{if(op!=='act'||state?.step===pending)request(op,value)},180)}
 busy=true
 let e=epoch
 try{
 const res=await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op,id,key,step:state?.step,value}),signal:AbortSignal.timeout(6000)})
 const x=await res.json()
 if(e!==epoch)return
 if(x.error){if(op==='sync'){id='';delete localStorage[slot];state=null;draw()}message(x.error);return}
 const changed=!state||state.step!==x.step||state.paired!==x.paired
 state=x;id=x.id;localStorage[slot]=id
 if(changed)draw()
 else if(op==='sync'&&document.querySelector('#msg').textContent.includes('Связь'))message('')
 }catch{message('Связь прервалась. Проверьте подключение и повторите действие.')}
 finally{busy=false}
}
let pending
root.onsubmit=e=>{e.preventDefault();let v=e.target.querySelector('input').value.trim().toLowerCase().replace(/[: ]/g,'');if(!state){id=v.toUpperCase();request('join')}else{pending=state.step;request('act',v)}}
root.onclick=async e=>{
 const op=e.target.dataset.op
 if(!op)return
 if(op==='copy'){let t=location.origin+' · '+id;try{await navigator.clipboard.writeText(t);message('Скопировано')}catch{prompt('Приглашение',t)}}
 else if(op==='leave'){if(state.step<7&&!confirm('Выйти? Запишите код '+id+', чтобы вернуться из этого браузера.'))return;epoch++;id='';delete localStorage[slot];state=null;draw()}
 else if(op==='new')request('new')
 else if(confirm('Это окончательное решение. Подтвердить?')){pending=state.step;request('act',op)}
}
draw();if(id)request('sync')
setInterval(()=>{if(state&&state.step<7&&!document.hidden)request('sync')},1900)
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&state)request('sync')})
})()
