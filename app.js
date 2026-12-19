'use strict';
const $=q=>document.querySelector(q);
const icon=name=>'<svg class="ic" aria-hidden="true"><use href="#'+name+'"/></svg>';
const gh='https://github.com/Javawaker/';
const assets='ai-projects/';
const archive=[
 ['Классификатор аптечных препаратов','C# · Базы данных','druggie'],
 ['Веб-версия классификатора','EJS · Веб','druggie-web'],
 ['Rolly Bolly','Мобильный платформер','rolly-bolly'],
 ['Мобильные приложения','Java','mobile-apps-development'],
 ['Моделирование химических процессов','C# · Командная работа','software-system-for-chemical-and-chemical-technology-research'],
 ['Алгоритмы и сортировки','C++','programming-beginning'],
 ['Выпускная работа бакалавра','Прикладная информатика','Bachelors-graduation-project']
];
const underway='В разработке';
const projects=[
 {id:'orders',name:'Система управления заказами',status:'Внедрена',type:'Автоматизация',groups:['Автоматизация','Веб'],tech:['Серверная логика','API','База данных','Telegram-бот'],
 desc:'Автоматизировал размещение заказов у исполнителей. Сайт и Telegram-бот работают с одной базой и общими правилами обработки заказов.',
 lead:'Я начинал в отделе единственным специалистом. Сам обрабатывал заказы, размещал их у исполнителей и следил за выполнением. Когда одни и те же действия стали занимать значительную часть дня, я спроектировал и внедрил систему для работы с заказами и исполнителями.',
 parts:[['Два способа работать с одним заказом','Для отдела я разработал веб-интерфейс и Telegram-бота. Логику обработки заказов вынес на сервер. Так правила для обоих интерфейсов можно менять в одном месте.'],
 ['Что происходит на сервере','На сервере я реализовал правила обработки заказов и связал их с базой данных об исполнителях и заказах. Через API я связал его с внешними сервисами и автоматизировал размещение заказов. У команды стало существенно меньше ручной работы.']],
 sideTitle:'Отдельная задача – массовая смена статусов',
 side:'Однажды мне прислали большой список заказов в разном формате. У каждого нужно было обновить статус. Примерно за полчаса с помощью Codex я собрал отдельный инструмент. Он извлекает номера, приводит разные обозначения к общим статусам и позволяет применить изменения сразу ко всему списку.',
 demo:true},
 {id:'law',name:'Сайт Александры Насоновой',status:'Опубликован',type:'Веб-разработка',groups:['Веб'],cover:'an',tech:['Next.js','React','TypeScript'],
 desc:'Адаптивный сайт частного юриста. Реализовал статическую сборку и форму, которая готовит обращение в Telegram.',
 lead:'Человеку, который впервые думает о банкротстве, важно понять, как проходит процедура и о чем спросить юриста. Я выстроил страницу вокруг этих вопросов и сделал короткий путь от описания услуги до обращения.',
 gallery:[['an','Главная страница на компьютере'],['lawphone','На телефоне портрет и текст выстраиваются в одну колонку.','mobile'],['lawprocess','Этапы работы с юристом','mobile'],['lawfaq','Ответы на вопросы в мобильной версии','mobile']],
 parts:[['Как устроена запись на консультацию','На сайте посетитель указывает имя и формулирует вопрос. Из этих данных приложение собирает черновик сообщения. Посетитель видит его в Telegram и сам подтверждает отправку. Такой сценарий работает без отдельного сервера для приема заявок.'],
 ['Сборка и публикация','Всю разработку сайта вел с помощью Codex. Собрал интерфейс из компонентов React, настроил статический экспорт Next.js, карту сайта и правила индексации. Опубликовал готовую сборку на домене юриста.']],
 external:'https://nasonova-jurist.ru/'},
 {id:'torus',name:'Torus World',type:'3D-инструмент',status:underway,groups:['3D','Веб'],cover:'torfilm-f0017',tech:['Python','Blender','WebGL','JavaScript'],
 desc:'Преобразую плоскую карту в замкнутый мир. Рельеф изгибается вместе с поверхностью, а здания сохраняют свою форму.',
 lead:'Можно ли идти прямо, вернуться в исходную точку и нигде не встретить край карты? Я написал инструмент, который переносит плоскую сцену на внутреннюю поверхность тора. В таком мире маршрут замыкается по обеим осям.',
 gallery:[['torfilm-f0017','Разрез модели. Сетка показывает верхнюю половину замкнутой поверхности.'],['map','Исходный рельеф. Высоты на противоположных границах карты совпадают.'],['torfilm-f0084','Фрагмент в разрезе. Горы выступают внутрь трубы.'],['interior','Вид изнутри. Вдали видно, как ландшафт изгибается вместе с кольцом.']],
 note:'Визуализация в Blender на демонстрационном рельефе. Для наглядности высота гор увеличена.',
 parts:[['Как замкнуть карту','В модуле на Python я перевожу две координаты каждой вершины в два угла. Первый задает положение вдоль кольца, второй – по окружности его сечения. Высота определяет смещение от стенки к центру сечения. При полном обороте противоположные края карты сходятся.'],
 ['Почему здания не гнутся','Если применить ту же формулу к каждой вершине дома, его стены изогнутся. Для жестких объектов я переношу только опорную точку и строю в ней локальную систему координат. Весь объект поворачивается вместе с поверхностью, а расстояния между его вершинами сохраняются.'],
 ['Работа со сценой','Инструмент в Blender помещает преобразованную геометрию в отдельную коллекцию. Исходная сцена остается доступной для правок. Для проверки вида с поверхности я также собрал браузерную модель на WebGL.']]},
 {id:'kadry',name:'Кадры решают',status:underway,type:'Браузерная игра',groups:['Игры','Веб'],cover:'k1',tech:['Node.js','JavaScript','HTTP','Server-Sent Events'],
 desc:'Шуточное собеседование на 3–10 человек. Сервер ведет одну партию и показывает каждому игроку свою часть происходящего.',
 lead:'На общем экране ведущий задает вопросы, а участники собирают ответы на телефонах из слов, которые им достались от соперников. Затем все голосуют. Для игры достаточно браузера.',
 gallery:[['k1','Ведущий встречает кандидатов в депо.'],['depot','Стартовый экран и первая локация'],['round','Первый раунд. На общем экране видны вопросы анкеты.'],['form','Участник заполняет анкету на телефоне.','mobile'],['kcell','Игрок составляет ответ из личного набора слов.','mobile'],['underwater','Второй раунд проходит под водой.'],['kmatch','Голосование завершено. Общий экран показывает ответы и очки.'],['resume','В финальном раунде участники составляют резюме.'],['phone-final','Личный экран финального раунда','mobile'],['winner','Результаты собеседования']],
 parts:[['Одна комната, разные экраны','Игровую логику я сосредоточил на сервере Node.js. Он хранит состояние комнаты, отслеживает время, переключает раунды и считает очки. Перед отправкой обновления сервер формирует отдельный набор данных для каждого экрана. Так у игрока есть доступ к своим словам и действиям, а на общем экране видна только публичная часть партии.'],
 ['Как синхронизируются участники','Браузер отправляет действия игрока обычными HTTP-запросами. В обратную сторону сервер передает обновления по постоянному соединению Server-Sent Events. Когда заканчивается голосование, всем экранам приходит новое состояние без перезагрузки страницы.']]},
 {id:'mud',name:'MudNFrost',status:underway,type:'Симулятор бездорожья',groups:['Игры','3D'],cover:'winter-f0082',video:'mud',tech:['JavaScript','WebGL','Web Workers'],
 desc:'Колеса меняют рельеф, а оставленная колея влияет на сцепление при следующем проезде. Моделирую эту связь в браузере.',
 lead:'Мне хотелось, чтобы по одной дороге дважды приходилось ехать по-разному. Для этого я связал физику автомобиля с поверхностью, которая меняется под колесами и сохраняет следы предыдущих поездок.',
 gallery:[['winter-f0082','Тестовый заезд по снегу и мягкому грунту'],['offroad-f0083','Следы колес на мягком грунте'],['winter-f0082','Заснеженный участок дороги']],
 parts:[['От подвески до колеи','Рассчитываю нагрузку на колеса и пробуксовку с учетом работы подвески и трансмиссии. От этих величин зависит деформация грунта. На следующем шаге физической симуляции колеса уже взаимодействуют с измененной поверхностью.'],
 ['Сколько данных нужно передать для отрисовки','Я разбил снежную поверхность на участки и отделил постоянные координаты вершин от тех параметров, которые меняются при движении машины. Объем обновляемых данных на вершину сократился с 48 до 28 байт. При локальных изменениях можно передавать только затронутые участки сетки.'],
 ['Сохранение рельефа','Основной поток собирает согласованный снимок участков. Подготовку и запись данных я вынес в Web Worker, чтобы эта работа выполнялась отдельно от отрисовки.']]},
 {id:'war',name:'War Tactics',type:'Пошаговая стратегия',status:underway,groups:['Игры'],cover:'war-4',tech:['Unity','C#','Python'],
 desc:'Стратегическая карта и бои от третьего лица работают с общим состоянием мира. Восстановил совместимость со старыми версиями и проверил ее на 410 сохранениях.',
 lead:'Игрок может оставить несколько сражений незавершенными, продолжить кампанию на стратегической карте и позже вернуться в любой бой. При этом важно сохранить состояние каждого отряда и изменения на местности.',
 gallery:[['war-4','Тактический бой от третьего лица'],['war-1','Стратегическая карта кампании'],['war-0','Управление бронетехникой'],['war-29','Воздушная техника'],['war-25','Переход от общей карты к рельефу местности']],
 parts:[['Один мир в двух масштабах','Для стратегического и тактического режимов я спроектировал общую модель данных. Снимок отложенного боя хранит положение и состояние отрядов, потраченное движение и изменения рельефа. Загрузчик восстанавливает эти данные вместе с остальной кампанией.'],
 ['Почему старые партии перестали открываться','После обновления на карте появились новые объекты. При загрузке старых партий часть из них занимала уже измененные игроком участки. Из-за конфликта проверка целостности отклонила 31 сохранение из 410.','Я изменил восстановление старых партий. Теперь при конфликте загрузчик учитывает, какие объекты появились уже после записи, и отдает приоритет сохраненному состоянию. Для новых партий проверка осталась строгой.'],
 ['Как проверил совместимость','Вместе с Codex автоматизировал проверку на 410 разных сохранениях. Каждую партию загрузил, сохранил в отдельный файл и открыл повторно. Скриптом на Python сверил позиции и здоровье отрядов, запас движения и изменения местности. По этим полям расхождений не было.']],stat:true}
];
const filters=['Все','Игры','Веб','3D','Автоматизация'];
const rows=[['2041','Новый','В работе'],['2042','В работе','Выполнен'],['2043','Новый','В работе'],['2044','В работе','Выполнен']];
const imgUrl=name=>assets+name+'.webp?v=2';
function diagram(){
 return `<svg class="architecture" role="img" aria-label="Сайт и Telegram-бот связаны с сервером, который работает с базой данных и внешними сервисами через API." viewBox="0 0 640 390" xmlns="http://www.w3.org/2000/svg">
 <g stroke="#c7ddd5" stroke-width="1.8" fill="none">
 <path d="M142 90h33c50 0 27 91 91 91h108c64 0 41-91 91-91h33M142 258h33c50 0 27-58 91-58h108c64 0 41 58 91 58h33"/>
 <g fill="#e1efe4" stroke="none"><circle cx="142" cy="90" r="4"/><circle cx="142" cy="258" r="4"/><circle cx="498" cy="90" r="4"/><circle cx="498" cy="258" r="4"/></g>
 </g>
 <g fill="none" stroke="#f4f3db" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round">
 <rect x="69" y="69" width="54" height="41" rx="5"/><path d="M70 81h52M78 75h1m6 0h1m-6 16h31m-31 9h15"/>
 <path d="M68 255l56-22-12 49-18-14-10 9 2-17 26-18-19 21 19 14"/>
 <ellipse cx="545" cy="72" rx="23" ry="8"/><path d="M522 72v35c0 11 46 11 46 0V72M522 89c0 11 46 11 46 0"/>
 <path d="M531 243l-15 14 15 14m28-28 15 14-15 14m-8-35-12 42"/>
 </g>
 ${[2,1,0].map((j)=>'<g transform="translate(320 '+(144+j*33)+')" stroke-linejoin="round" stroke="#132e2e" stroke-width="2.5"><path d="M-78 0v15L0 55l78-40V0z" fill="#c4461a"/><path d="M0 55l78-40V0L0 38z" fill="#ff803c"/><path d="M-78 0 0-38 78 0 0 38Z" fill="'+(j?'#ff8b52':'#ffc088')+'"/><path d="M-60 17l23 12m-30-16 1 .5" stroke="#fff1cd" stroke-width="3" stroke-linecap="round"/></g>').join('')}
 <g fill="#fffbed" font-size="20" font-weight="530" text-anchor="middle">
 <text x="96" y="146">Сайт</text><text x="96" y="314">Telegram-бот</text><text x="545" y="146">База данных</text><text x="545" y="314">Внешние API</text>
 <text x="320" y="306" font-size="25">Сервер</text><text x="320" y="333" fill="#c6d6cb" font-size="18">Логика заказов</text></g></svg>`
}
function cards(f='Все'){
 $('#projects-grid').innerHTML=projects.filter(p=>f==='Все'||p.groups.includes(f)).map(p=>`<a class="card ${p.id}" href="#${p.id}"><div class="cover">${p.cover?'<img loading="lazy" src="'+imgUrl(p.cover)+'" alt="">':diagram()}${p.video?'<span class="time">'+icon('play')+'0:12</span>':''}</div>
 <div class="meta"><span>${p.type}</span><span class="status ${p.status===underway?'working':''}">${p.status}</span></div>
 <h3>${p.name}${icon('out')}</h3><p>${p.desc}</p></a>`).join('');
}

$('#filter').innerHTML=filters.map((n,i)=>'<button aria-pressed="'+(i===0)+'">'+n+'</button>').join('');
$('#filter').onclick=e=>{if(e.target.tagName!=='BUTTON')return;for(let b of $('#filter').children)b.setAttribute('aria-pressed',String(b===e.target));cards(e.target.textContent)};
cards();
$('#repo-list').innerHTML=archive.map(([name,group,slug])=>'<a href="'+gh+slug+'" target="_blank" rel="noopener">'+name+'<small>'+group+'</small>'+icon('out')+'</a>').join('');
const stat='<div class="stat">'+['Загружались до правки','Загружаются после'].map((t,i)=>'<div><small>'+t+'</small><strong>'+(i?'410':'379')+' <b>/ 410</b></strong><div class="meter"><span style="width:'+(i?100:92.44)+'%"></span></div></div>').join('')+'</div>';
const raw=['№2041 / в работу','2042 | готово','Заказ 2043: в работе','#2044, выполнен'];
let demoStep=0;
function drawDemo(){
 const parsed=raw.map(x=>[x.match(/\d+/)[0],/готово|выполнен/.test(x)?'Выполнен':'В работе']);
 const data=parsed.map(([id,n])=>[id,rows.find(r=>r[0]===id)[1],n]);
 const table='<table><thead><tr><th>Заказ</th><th>Было</th><th>'+(demoStep===2?'Стало':'Новый статус')+'</th></tr></thead><tbody>'+data.map(([id,a,n])=>'<tr><td>#'+id+'</td><td>'+a+'</td><td>'+n+'</td></tr>').join('')+'</tbody></table>';
 $('.demo').innerHTML='<span class="demo-label">Пример на вымышленных данных</span><p>'+['Попробуйте обработать четыре записи. У каждой свой формат. Все изменения останутся в этом окне.','Номера найдены. Проверьте новые статусы перед обновлением.','Готово. В демонстрационной таблице обновлены все четыре заказа.'][demoStep]+'</p><div class="demo-data">'+(demoStep?table:'<div class="demo-source">'+raw.join('\n')+'</div>')+'</div>'+(demoStep<2?'<button class="action" id="step">'+(demoStep?'Обновить статусы':'Разобрать список')+icon('right')+'</button>':'')+(demoStep?'<button id="reset">Сначала</button>':'');
 for(let id of ['step','reset'])if($('#'+id))$('#'+id).onclick=()=>{demoStep=id==='reset'?0:demoStep+1;drawDemo();($('#step')||$('#reset')).focus({preventScroll:true})};
}
const modal=$('#detail');let slide=0,active,priorScroll=0,opener;
function gallery(navigate=false){
 const p=active, [cover,caption,device]=p.gallery[slide],video=slide===0&&p.video;
 $('.fig').className='fig '+p.id+(device?' phone':'');
 $('.fig').innerHTML=video?'<video controls playsinline preload="none" aria-label="'+caption+'" poster="'+imgUrl(cover)+'" src="'+assets+p.video+'.mp4"></video>':'<img src="'+imgUrl(cover)+'" alt="'+caption+'">';
 $('.caption').textContent=caption;
 if($('.counter'))$('.counter').textContent=(slide+1)+' / '+p.gallery.length;
 document.querySelectorAll('.thumbs button').forEach((el,k)=>{el.setAttribute('aria-pressed',String(k===slide));if(k===slide)el.parentNode.scrollLeft=el.offsetLeft-(el.parentNode.clientWidth-el.clientWidth)/2});
 if(navigate){
  const fig=$('.fig').getBoundingClientRect(),top=$('.bar').getBoundingClientRect().bottom+10,bottom=modal.getBoundingClientRect().bottom-12;
  if(fig.top<top||fig.bottom>bottom)modal.scrollTop+=fig.top-top;
 }
}
function flip(d){slide=(slide+d+active.gallery.length)%active.gallery.length;gallery(true)}
function show(i){
 if(!modal.open){opener=document.activeElement;priorScroll=window.scrollY}
 const p=projects[i],next=projects[(i+1)%projects.length];active=p;slide=0;demoStep=0;
 $('#case-number').innerHTML=p.type+'<span class="status '+(p.status===underway?'working':'')+'">'+p.status+'</span>';
 const figs=p.demo?'<figure><div class="schematic">'+diagram()+'</div><figcaption>Общая схема системы. Данные и внутренние интерфейсы компании закрыты.</figcaption></figure>':
 `<figure><div class="fig"></div><figcaption class="fig-nav">
 <span aria-live="polite" class="caption"></span>
 ${p.gallery.length>1?'<div class="move"><button aria-label="Предыдущий кадр" class="prev">'+icon('right')+'</button><span class="counter"></span><button class="forward" aria-label="Следующий кадр">'+icon('right')+'</button></div>':''}</figcaption>
 <div class="thumbs ${p.id}" role="group" aria-label="Выбрать кадр">${p.gallery.map(([img,t,d],n)=>'<button data-idx="'+n+'" aria-label="'+(n+1)+'. '+t+'" title="'+t+'"><img class="'+(d||'')+'" src="'+imgUrl(img)+'" alt="">'+(n===0&&p.video?icon("play"):'')+'</button>').join('')}</div>
 ${p.note?'<p class="note">'+p.note+'</p>':''}</figure>`;
 const narrative=p.parts.map(([title,...pars])=>'<section><h3>'+title+'</h3>'+pars.map(txt=>'<p>'+txt+'</p>').join('')+'</section>').join('');
 const demo=p.demo?`<aside><h3>${p.sideTitle}</h3><p>${p.side}</p><div role="region" aria-label="Пример обработки" class="demo" aria-live="polite"></div></aside>`:'';
 $('#case-text').innerHTML=`<h2 id="project-title">${p.name}</h2><div class="stack">${p.tech.join(' &nbsp;·&nbsp; ')}</div><p class="lead">${p.lead}</p>${figs}${narrative}${demo}${p.stat?stat:''}
 ${p.external?'<a class="action" href="'+p.external+'" target="_blank" rel="noopener">Перейти на сайт'+icon('out')+'</a>':''}
 <a class="next" href="#${next.id}"><span>Следующий проект</span>${next.name}${icon('right')}</a>`;
 if(p.demo)drawDemo();else{
  $('.thumbs').onclick=e=>{let b=e.target.closest('button');if(b){slide=Number(b.dataset.idx);gallery(true)}};
  if($('.prev')){$('.prev').onclick=()=>flip(-1);$('.forward').onclick=()=>flip(1)}
  let x=0,y=0;
  $('.fig').addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
  $('.fig').addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(e.target.tagName!=='VIDEO'&&Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)flip(dx<0?1:-1)},{passive:true});
 }
 if(!modal.open)modal.showModal();if(!p.demo)gallery();modal.scrollTop=0;$('.close').focus({preventScroll:true});
}
function finish(){
 if(!modal.open)return;
 modal.close();$('#case-text').replaceChildren();active=null;
 if(opener?.isConnected)opener.focus({preventScroll:true});window.scrollTo({top:priorScroll,behavior:'instant'})
}
function closeCase(){if(history.state?.caseLink)history.back();else{history.replaceState(null,'',location.pathname+location.search+'#projects');finish();$('#projects').scrollIntoView({behavior:'instant'})}}
function route(){let i=projects.findIndex(p=>'#'+p.id===location.hash);if(i>=0)show(i);else finish()}
document.addEventListener('click',e=>{let a=e.target.closest('.card,.next');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();if(!modal.open)history.pushState({caseLink:true},'',a.hash);else history.replaceState(history.state,'',a.hash);route()});
modal.addEventListener('cancel',e=>{e.preventDefault();closeCase()});
modal.addEventListener('click',e=>{if(e.target===modal){const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closeCase()}});
modal.addEventListener('keydown',e=>{if(e.target.tagName!=='VIDEO'&&active?.gallery?.length>1&&['ArrowLeft','ArrowRight'].includes(e.key))flip(e.key==='ArrowRight'?1:-1)});
$('.close').onclick=closeCase;
window.addEventListener('popstate',route);route();
if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
 const area=$('.visual'),obj=$('.object');
 area.onpointermove=e=>{const b=area.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;obj.style.transform='perspective(900px) rotateY('+x*14+'deg) rotateX('+(-y*10)+'deg) rotateZ('+x*6+'deg) translate('+x*12+'px,'+y*12+'px)'};
 area.onpointerleave=()=>obj.style.transform='';
}

