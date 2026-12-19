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
const projects=[
 {id:'war',name:'War Tactics',type:'Пошаговая стратегия',groups:['Игры'],cover:'war-4',stamp:'5 кадров',tech:['Unity','C#','Python','Codex'],
 desc:'Управление армией на стратегической карте и тактические бои от третьего лица.',
 lead:'Игрок отдает приказы на общей карте и может лично управлять бойцами в сражении. Исход каждого боя меняет дальнейший ход кампании.',
 gallery:[['war-4','Тактический бой от третьего лица'],['war-1','Стратегическая карта кампании'],['war-0','Управление бронетехникой'],['war-29','Воздушная техника'],['war-25','Переход от общей карты к рельефу местности']],
 parts:[['Два масштаба одной игры','Спроектировал общую модель данных для стратегии и тактических боев. Игрок может отложить несколько сражений и вернуться к любому из них. Игра сохраняет позиции отрядов, их состояние и изменения на местности.'],
 ['Как я вернул совместимость сохранений','После обновления часть старых партий перестала загружаться. Вместе с Codex написал скрипт для проверки 410 сохранений из предыдущих сборок. В 31 случае новые объекты конфликтовали с уже записанным состоянием мира.','Доработал загрузчик так, чтобы для старого формата он учитывал эти различия. Строгая проверка новых файлов сохранилась. Все 410 сохранений удалось открыть, пересохранить и загрузить еще раз. Отдельный скрипт на Python сверил ключевые данные до и после. Расхождений не было.']],stat:true},
 {id:'orders',name:'Обработка заказов',type:'Автоматизация',groups:['Автоматизация','Веб'],stamp:'Интерактивное демо',tech:['Бизнес-логика','Веб-интерфейс','Telegram-бот','База данных','API'],
 desc:'Внутренняя система для работы с заказами и исполнителями. В демо можно обновить статусы целого списка.',
 lead:'Когда я начинал работать в отделе, сам обрабатывал заказы вручную. Со временем я разработал систему, которая взяла на себя значительную часть этих операций.',
 parts:[['Как устроена работа','Объединил работу с заказами и исполнителями в одном приложении. Пользоваться системой можно через сайт или Telegram-бота. На сервере реализовал логику обработки заказов, связал ее с базой данных и подключил внешние сервисы через API.'],
 ['Отдельная задача со статусами','Однажды мне прислали большой список заказов в разном формате. Нужно было сопоставить заказы с нужными статусами и обновить их в системе. С помощью Codex примерно за полчаса я написал инструмент для пакетной обработки. Теперь при получении нового списка мне не приходится менять каждый заказ вручную.']],demo:true},
 {id:'kadry',name:'Кадры решают',type:'Браузерная игра',groups:['Игры','Веб'],cover:'k1',video:'kadry',stamp:'Видео · 0:12',tech:['Node.js','JavaScript','Server-Sent Events','HTML','CSS'],
 desc:'Шуточное собеседование на 3–10 человек. На общем экране идет игра, а телефоны участников становятся пультами.',
 lead:'Кандидаты на одну вакансию отвечают на вопросы словами, которые им достались от соперников. Потом все голосуют за самый удачный ответ.',
 gallery:[['round','Запись тестовой партии. Слева общий экран, справа телефон участника.'],['k1','Стартовый экран игры'],['kmatch','Общий экран во время раунда'],['kcell','Интерфейс на телефоне игрока']],
 parts:[['Одна партия на нескольких экранах','Разработал клиентскую и серверную части игры. Сервер на Node.js ведет состояние комнаты и синхронизирует смену раундов. Общий экран показывает ведущего и ход игры, смартфон каждого участника получает персональный набор слов и доступных действий.','Продумал путь игрока от входа в комнату до голосования и подсчета очков. Для участия достаточно браузера на телефоне.']]},
 {id:'torus',name:'Torus World',type:'Трехмерная графика',groups:['3D','Веб'],cover:'torfilm-f0017',video:'torus',stamp:'Видео · 0:11',tech:['Python','Blender','WebGL','JavaScript'],
 desc:'Инструмент для переноса плоских карт на поверхность тора и модель замкнутого мира в браузере.',
 lead:'Что увидит человек, который живет на внутренней поверхности тора? В этой модели можно пройти по земле, пролететь сквозь облака и оказаться на противоположной стороне мира.',
 gallery:[['torfilm-f0017','Разрез модели и ускоренная запись перелета между сторонами мира.'],['torfilm-f0084','Фрагмент поверхности в разрезе']],
 parts:[['От геометрии к инструменту','Написал на Python преобразование координат плоской карты в точки на внутренней поверхности тора. В Blender инструмент создает отдельную коллекцию с новой геометрией и сохраняет исходные объекты.','Для проверки идеи собрал демонстрацию в браузере. В ней можно посмотреть на мир с поверхности и в разрезе, чтобы увидеть, как замыкается рельеф.']]},
 {id:'mud',name:'MudNFrost',type:'Симулятор бездорожья',groups:['Игры','3D'],cover:'winter-f0082',video:'mud',stamp:'Видео · 0:12',tech:['JavaScript','WebGL','Физика транспорта','Web Workers'],
 desc:'Симулятор, в котором снег и грязь меняют поведение машины, а каждый проезд меняет саму дорогу.',
 lead:'Здесь мне было интересно сделать так, чтобы по одной дороге дважды приходилось ехать по-разному. Машина продавливает грунт, оставляет колею и в следующий раз встречает уже другую поверхность.',
 gallery:[['winter-f0082','Тестовый заезд на снегу и мягком грунте.'],['offroad-f0083','Поведение колес на грунте'],['winter-f0082','Зимняя дорога']],
 parts:[['Связь машины и поверхности','Моделирую работу подвески и трансмиссии, нагрузку на колеса и пробуксовку. От них зависит, как сильно деформируется поверхность. Затем глубину колеи учитываю при расчете сцепления.','Для больших участков со снегом разбил обработку поверхности на части. Подготовку данных для сохранения вынес в фоновый поток.']]},
 {id:'law',name:'Сайт частного юриста',type:'Веб-разработка',groups:['Веб'],cover:'an',stamp:'Открыть проект',tech:['Next.js','React','TypeScript','Codex'],
 desc:'Сайт Александры Насоновой с описанием услуг, ответами на частые вопросы и формой обращения.',
 lead:'На сайте можно разобраться в процедуре банкротства, узнать, как проходит работа с юристом, и записаться на консультацию с телефона или компьютера.',
 gallery:[['an','Главная страница сайта Александры Насоновой']],
 parts:[['От структуры до публикации','Всю разработку вел с помощью Codex. Продумал порядок разделов, реализовал адаптивную верстку и форму обращения. Подготовил сайт к индексации, настроил статическую сборку и опубликовал его на домене юриста.']],
 external:'https://nasonova-jurist.ru/'}
];
const num=i=>String(i+1).padStart(2,'0');
const filters=['Все','Игры','Веб','3D','Автоматизация'];
const rows=[['2041','Новый','В работе'],['2042','В работе','Выполнен'],['2043','Новый','В работе'],['2044','В работе','Выполнен']];
function mock(){
 return '<div class="miniapp" aria-hidden="true"><div class="demo-title">Демо / Обработка списка</div><strong>Статусы заказов</strong>'+rows.slice(0,3).map(([id,a,b])=>'<div class="miniline"><b>#'+id+'</b>'+a+icon('right')+'<span>'+b+'</span></div>').join('')+'</div>'
}
function cards(f='Все'){
 $('#projects-grid').innerHTML=projects.map((p,i)=>f!=='Все'&&!p.groups.includes(f)?'':'<a class="card '+p.id+'" href="#'+p.id+'" aria-label="'+p.name+'. Подробнее"><div class="cover">'+(p.cover?'<img loading="lazy" src="'+assets+p.cover+'.webp" alt="">':mock())+'<span class="sticker">'+(p.video?icon('play'):'')+p.stamp+'</span></div><div class="meta"><b>'+num(i)+'</b> / '+p.type+'</div><h3>'+p.name+icon('out')+'</h3><p>'+p.desc+'</p></a>').join('');
 $('.section-heading sup').textContent=String(document.querySelectorAll('.card').length).padStart(2,'0');
}
$('#filter').innerHTML=filters.map((n,i)=>'<button aria-pressed="'+(i===0)+'">'+n+'</button>').join('');
$('#filter').onclick=e=>{if(e.target.tagName!=='BUTTON')return;for(let b of $('#filter').children)b.setAttribute('aria-pressed',String(b===e.target));cards(e.target.textContent)};
cards();
$('#repo-list').innerHTML=archive.map(([name,group,slug])=>'<a href="'+gh+slug+'" target="_blank" rel="noopener">'+name+'<small>'+group+'</small>'+icon('out')+'</a>').join('');
const stat='<div class="stat">'+['До исправления','После исправления'].map((t,i)=>'<div><small>'+t+'</small><strong>'+(i?'410':'379')+' <b>/ 410</b></strong><div class="meter"><span style="width:'+(i?100:92.44)+'%"></span></div></div>').join('')+'</div>';
const raw=['№2041 / в работу','2042 | готово','Заказ 2043: в работе','#2044, выполнен'];
let demoStep=0;
function drawDemo(){
 const parsed=raw.map(x=>[x.match(/\d+/)[0],/готово|выполнен/.test(x)?'Выполнен':'В работе']);
 const data=parsed.map(([id,n])=>[id,rows.find(r=>r[0]===id)[1],n]);
 const table='<table><thead><tr><th>Заказ</th><th>Было</th><th>'+(demoStep===2?'Стало':'Новый статус')+'</th></tr></thead><tbody>'+data.map(([id,a,n])=>'<tr><td>#'+id+'</td><td>'+a+'</td><td>'+n+'</td></tr>').join('')+'</tbody></table>';
 $('.demo').innerHTML='<span class="demo-label">Демо · Вымышленные данные</span><p>'+['В списке четыре заказа. Формат записей и названия статусов различаются.','Номера найдены. Проверьте новые статусы перед обновлением.','Готово. В демонстрационной таблице обновлены все четыре заказа.'][demoStep]+'</p><div class="demo-data">'+(demoStep?table:'<pre class="demo-source">'+raw.join('\n')+'</pre>')+'</div>'+(demoStep<2?'<button class="action" id="step">'+(demoStep?'Обновить статусы':'Разобрать список')+icon('right')+'</button>':'')+(demoStep?'<button id="reset">Сначала</button>':'');
 for(let id of ['step','reset'])if($('#'+id))$('#'+id).onclick=()=>{demoStep=id==='reset'?0:demoStep+1;drawDemo();($('#step')||$('#reset')).focus({preventScroll:true})};
}
const modal=$('#detail');let slide=0,active,priorScroll=0,opener;
function gallery(){
 const p=active, [cover,caption]=p.gallery[slide],video=slide===0&&p.video;
 $('.fig').innerHTML=video?'<video controls playsinline preload="none" aria-label="'+caption+'" poster="'+assets+cover+'.webp" src="'+assets+p.video+'.mp4"></video>':'<img src="'+assets+cover+'.webp" alt="'+caption+'">';
 $('.caption').textContent=(p.gallery.length>1?num(slide)+' / '+String(p.gallery.length).padStart(2,'0')+'   ·   ':'')+caption;
}
function flip(d){slide=(slide+d+active.gallery.length)%active.gallery.length;gallery()}
function show(i){
 if(!modal.open){opener=document.activeElement;priorScroll=window.scrollY}
 const p=projects[i],next=projects[(i+1)%projects.length];active=p;slide=0;demoStep=0;
 $('#case-number').textContent='Проект '+num(i)+' / '+p.type;
 const figs='<figure><div class="fig"></div><figcaption class="fig-nav"><span aria-live="polite" class="caption"></span>'+(p.gallery?.length>1?'<button aria-label="Предыдущий кадр" class="prev">'+icon('right')+'</button><button class="forward" aria-label="Следующий кадр">'+icon('right')+'</button>':'')+'</figcaption></figure>';
 $('#case-text').innerHTML='<h2 id="project-title">'+p.name+'</h2><div class="stack">'+p.tech.map(t=>'<span>'+t+'</span>').join('')+'</div><p class="lead">'+p.lead+'</p>'+(p.demo?'<div role="region" aria-label="Пример обработки" class="demo" aria-live="polite"></div>':figs)+p.parts.map(([title,...pars])=>'<h3>'+title+'</h3>'+pars.map(txt=>'<p>'+txt+'</p>').join('')).join('')+(p.stat?stat:'')+(p.external?'<a class="action" href="'+p.external+'" target="_blank" rel="noopener">Перейти на сайт'+icon('out')+'</a>':'')+'<a class="next" href="#'+next.id+'"><span>Следующий проект</span>'+next.name+icon('right')+'</a>';
 if(p.demo)drawDemo();else gallery();
 if($('.prev')){$('.prev').onclick=()=>flip(-1);$('.forward').onclick=()=>flip(1)}
 if(!modal.open)modal.showModal();modal.scrollTop=0;$('.close').focus({preventScroll:true});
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

