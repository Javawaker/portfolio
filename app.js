'use strict';
const $=q=>document.querySelector(q);
const icon=name=>'<svg class="ic" aria-hidden="true"><use href="#'+name+'"/></svg>';
const gh='https://github.com/Javawaker/';
const assets='ai-projects/';
const archive=[
 {
  slug:'druggie',name:'Классификатор аптечных препаратов',
  tech:['C#','.NET Framework 4.8','WinForms','SQLite'],
  info:'В приложении для Windows реализовал поиск по действующему веществу, показаниям и производителю. Для запросов к базе использовал Dapper.'
 },
 {
  slug:'druggie-web',name:'Веб-версия классификатора',
  tech:['Node.js','Express','MongoDB','Mongoose','EJS'],
  info:'Для карточек препаратов использовал шаблоны EJS. Сервер проверяет JWT и разрешает менять справочник только администраторам.'
 },
 {
  slug:'rolly-bolly',name:'Rolly Bolly',
  tech:['Unity','C#','Android'],
  info:'Мобильный 2D-платформер. Реализовал сенсорное управление и настроил физику движения персонажа при разгоне, прыжке и смене направления в воздухе.'
 },
 {
  slug:'mobile-apps-development',name:'Приложения для Android',
  tech:['Java','Android SDK','SQLite','WebView','PHP'],
  info:'Среди пяти работ – приложение с акселерометром, справочник на SQLite и два варианта калькулятора нагрева жидкости. Один получает JSON по HTTP, другой использует WebView.'
 },
 {
  slug:'software-system-for-chemical-and-chemical-technology-research',name:'Течение вязкого материала в канале',
  tech:['C#','WinForms','SQL Server','Excel Interop'],
  info:'Вместе с командой разработал программу, которая строит графики температуры и вязкости материала по длине канала и сохраняет результаты в Excel.'
 },
 {
  slug:'programming-beginning',name:'Сравнение алгоритмов сортировки',
  tech:['C++17','STL','MSVC'],
  info:'Программа сортирует матрицу пятью способами и для каждого метода подсчитывает число сравнений и перестановок.'
 },
 {
  slug:'Bachelors-graduation-project',name:'Дипломная работа бакалавра',
  tech:['PHP','MVC','MariaDB','JavaScript','jQuery'],
  info:'Разработал веб-систему для лабораторных опытов. По свойствам раствора и параметрам установки она рассчитывает время нагрева и предельную частоту вращения мешалки.'
 }
];
const underway='В разработке';
const projects=[
  {
    "id": "orders",
    "name": "Система управления заказами",
    "status": "Внедрена",
    "type": "Автоматизация",
    "groups": [
      "Автоматизация",
      "Веб"
    ],
    "tech": [
      "Серверная логика",
      "API",
      "База данных",
      "Telegram-бот"
    ],
    "desc": "Внутренняя система для работы с заказами на продвижение в соцсетях. Разработал веб-интерфейс и Telegram-бота, автоматизировал размещение заказов через API.",
    "lead": "В нашем отделе мы передаем исполнителям заказы на подписки и комментарии в социальных сетях, следим за сроками и качеством выполнения. Я начинал единственным специалистом и сам вел каждый заказ. Позже разработал и внедрил систему, которая автоматизировала значительную часть этой работы.",
    "parts": [
      [
        "От заявки до исполнителя",
        "Раньше для каждого нового заказа приходилось переносить данные во внешние сервисы вручную. Я подключил эти сервисы через API. Теперь сервер обрабатывает заказ и сам передает необходимые данные для его размещения."
      ],
      [
        "Один заказ в двух интерфейсах",
        "Для команды я разработал сайт и Telegram-бота. Данные о заказах и исполнителях хранятся в общей базе, а правила обработки заказов выполняются на сервере. Если порядок работы отдела меняется, достаточно поправить логику в одном месте. Изменения сразу действуют в обоих интерфейсах."
      ]
    ],
    "sideTitle": "Пакетное обновление статусов",
    "side": "Однажды мне нужно было обновить статусы по большому списку, в котором одни и те же события были записаны по-разному. С помощью Codex я за полчаса собрал инструмент, который извлекает номера заказов, сопоставляет текстовые пометки со статусами в системе и применяет изменения сразу ко всему списку.",
    "demo": true
  },
  {
    "id": "law",
    "name": "Сайт Александры Насоновой",
    "status": "Опубликован",
    "type": "Веб-разработка",
    "groups": [
      "Веб"
    ],
    "cover": "an",
    "tech": [
      "Next.js",
      "React",
      "TypeScript"
    ],
    "desc": "Сайт частного юриста по банкротству. Посетитель может изучить этапы процедуры, задать свой вопрос и продолжить разговор с юристом в Telegram.",
    "lead": "Для Александры Насоновой я разработал и опубликовал сайт о банкротстве физических лиц. На нем собраны этапы работы с юристом, ответы на частые вопросы и форма для первой консультации.",
    "gallery": [
      [
        "an",
        "Главная страница на компьютере"
      ],
      [
        "lawphone",
        "На телефоне портрет и текст выстраиваются в одну колонку.",
        "mobile"
      ],
      [
        "lawprocess",
        "Этапы работы с юристом",
        "mobile"
      ],
      [
        "lawfaq",
        "Ответы на вопросы в мобильной версии",
        "mobile"
      ]
    ],
    "parts": [
      [
        "От вопроса на сайте к диалогу с юристом",
        "Посетитель вводит имя и описывает свою ситуацию. Сайт собирает из этих данных текст обращения и открывает его в Telegram. Перед отправкой человек может отредактировать сообщение, а переписка остается в том же чате. Для такой формы не нужен отдельный сервер, который принимал бы и хранил заявки."
      ],
      [
        "Мобильная версия и публикация",
        "На телефоне я вынес способы связи в нижнюю панель, чтобы к ним можно было перейти из любого раздела. Интерфейс собрал из компонентов React. Настроил статический экспорт Next.js, карту сайта и правила индексации. На всех этапах разработки, от первой версии до публикации, работал с Codex."
      ]
    ],
    "external": "https://nasonova-jurist.ru/"
  },
  {
    "id": "torus",
    "name": "Torus World",
    "type": "Геометрия и физика",
    "status": "В разработке",
    "groups": [
      "3D",
      "Веб"
    ],
    "cover": "torfilm-f0017",
    "tech": [
      "Python",
      "Blender",
      "WebGL",
      "JavaScript"
    ],
    "desc": "Инструмент для Blender, который переносит игровые карты на внутреннюю поверхность тора. В таком мире дорога может оказаться прямо над головой.",
    "lead": "Torus World – инструмент для Blender, который я написал на Python. За основу я беру готовую игровую карту – трехмерную сцену с рельефом, дорогами и зданиями. Инструмент создает ее копию на внутренней поверхности тора, оставляя исходную сцену без изменений.",
    "gallery": [
      [
        "torfilm-f0017",
        "Разрез модели. Сетка показывает верхнюю половину замкнутой поверхности."
      ],
      [
        "map",
        "Исходный рельеф. Высоты на противоположных границах карты совпадают."
      ],
      [
        "torfilm-f0084",
        "Фрагмент в разрезе. Горы выступают внутрь трубы."
      ],
      [
        "torus-city",
        "Город в MudNFrost. По изгибу улиц видно, как от квартала к кварталу меняется направление «вверх»."
      ],
      [
        "interior",
        "Вид из города. За высотками виден противоположный берег, а над облаками – другая часть карты."
      ],
      [
        "torus-flight",
        "Полет вдоль трубы. Самолет держит крылья параллельно местному горизонту."
      ]
    ],
    "note": "Первые три кадра показывают модель рельефа в Blender. Остальные сняты в MudNFrost на тестовой карте из GTA: San Andreas (Rockstar Games).",
    "parts": [
      [
        "Карта без края",
        "Можно перенести отдельный участок или замкнуть всю карту в двух направлениях. Для этого я перевожу координаты на карте в два угла. Один задает положение вдоль кольца, другой – вокруг оси трубы. Чтобы на стыках не появлялись ступени, высоты рельефа на противоположных краях должны совпадать.",
        "Эту идею я развиваю в MudNFrost, своем симуляторе бездорожья. Чтобы машины и самолеты плавно пересекали границы исходной карты, я разделил координаты карты и координаты движения. На стыке отсчет на карте начинается заново, а в физической модели траектория остается непрерывной."
      ],
      [
        "Город на изгибе",
        "На тестовой карте с городской застройкой хорошо заметна разница между дорогой и зданием. Дорога должна повторять изгиб земли. Если так же перенести каждую вершину дома, вместе с землей изогнутся стены и перекрытия.",
        "Поэтому в Blender я добавил режим для жестких объектов. На поверхность переношу опорную точку здания, а саму модель поворачиваю целиком по местной вертикали. Так дом сохраняет форму и размеры."
      ],
      [
        "Гравитация и местный горизонт",
        "Внутри тора направление «вниз» зависит от того, где вы находитесь. Проще всего это представить на примере двух машин. На противоположных сторонах трубы они обращены друг к другу крышами, а у каждого водителя дорога по-прежнему под колесами.",
        "Для каждого объекта я определяю местную вертикаль. Сила тяжести направлена от оси трубы к ее стенке, а плоскость горизонта перпендикулярна этой вертикали.",
        "В полете важен и сам изгиб мира. Если самолет летит по прямой, земля постепенно поднимается ему навстречу. Чтобы пилоту не приходилось постоянно корректировать тангаж, я поворачиваю корпус самолета и вектор скорости вместе с местным горизонтом."
      ],
      [
        "Как передать масштаб мира",
        "Чтобы передать расстояние между двумя берегами, я использовал облака. При наборе высоты город постепенно скрывается под ними. В середине перелета земля оказывается по обе стороны от самолета, а впереди сквозь облака уже проступают кварталы на другом берегу.",
        "За такой перелет самолет дважды проходит сквозь один и тот же облачный слой. Он повторяет изгиб трубы. При смене ракурса я пересчитываю порядок отрисовки полупрозрачных участков, чтобы ближние облака правильно перекрывали дальние."
      ]
    ]
  },
  {
    "id": "kadry",
    "name": "Кадры решают",
    "status": "В разработке",
    "type": "Браузерная игра",
    "groups": [
      "Игры",
      "Веб"
    ],
    "cover": "k1",
    "tech": [
      "Node.js",
      "JavaScript",
      "HTTP",
      "Server-Sent Events"
    ],
    "desc": "Игра для компании из 3–10 человек. На общем экране идет шуточное собеседование, а на смартфонах кандидаты собирают ответы из слов соперников и голосуют.",
    "lead": "В «Кадры решают» все претендуют на одну вакансию. Сначала игроки заполняют анкеты, а потом слова из их ответов достаются другим кандидатам. Из того, что попалось, надо составить убедительный ответ на вопрос ведущего. В финале каждый собирает свое резюме.",
    "gallery": [
      [
        "k1",
        "Ведущий встречает кандидатов в депо."
      ],
      [
        "round",
        "Первый раунд. На общем экране видны вопросы анкеты."
      ],
      [
        "form",
        "Участник заполняет анкету на смартфоне.",
        "mobile"
      ],
      [
        "kcell",
        "Игрок составляет ответ из личного набора слов.",
        "mobile"
      ],
      [
        "underwater",
        "Второй раунд проходит под водой."
      ],
      [
        "kmatch",
        "Голосование завершено. Общий экран показывает ответы и очки."
      ],
      [
        "resume",
        "В финальном раунде участники составляют резюме."
      ],
      [
        "phone-final",
        "Личный экран финального раунда",
        "mobile"
      ],
      [
        "winner",
        "Результаты собеседования"
      ]
    ],
    "parts": [
      [
        "Общий экран и личные пульты",
        "Я разработал два интерфейса для одной партии. На компьютере видны ведущий, задания и итоги голосования. Участник сканирует QR-код и открывает на смартфоне личный пульт. Там он видит свои слова и может составить ответ, пока остальные работают над своими."
      ],
      [
        "Синхронизация раундов",
        "Сервер на Node.js хранит состояние комнаты, следит за временем и считает очки. Смартфоны отправляют действия игроков по HTTP. Сервер формирует для каждого экрана свою часть данных и передает обновления через Server-Sent Events. Когда время на ответ истекает, сервер переводит всю комнату к следующему этапу."
      ]
    ]
  },
  {
    "id": "mud",
    "name": "MudNFrost",
    "status": "В разработке",
    "type": "Симулятор бездорожья",
    "groups": [
      "Игры",
      "3D"
    ],
    "cover": "winter-f0082",
    "video": "mud",
    "tech": [
      "JavaScript",
      "WebGL",
      "Web Workers"
    ],
    "desc": "Симулятор бездорожья с деформируемым грунтом. Под колесами внедорожника снег уплотняется, в грязи остается колея, а ветер постепенно заметает следы.",
    "lead": "MudNFrost – симулятор езды по снегу и грязи. На заснеженной дороге приходится выбирать между глубокой колеей и рыхлым снегом на обочине. В колее колеса могут добраться до льда и потерять сцепление, а в сугробе машине может не хватить тяги. Здесь пригодятся полный привод, понижающая передача и блокировка дифференциала.",
    "gallery": [
      [
        "winter-f0082",
        "Тестовый заезд по снегу и мягкому грунту"
      ],
      [
        "offroad-f0083",
        "Следы колес на мягком грунте"
      ],
      [
        "winter-f0082",
        "Заснеженный участок дороги"
      ]
    ],
    "parts": [
      [
        "Как колеса меняют дорогу",
        "На краю колеи одна часть шины опирается на плотный грунт, а другая проваливается в грязь. Я рассчитываю высоту и наклон опоры в нескольких точках под колесом. От этого зависит работа подвески, а от нагрузки на шину и пробуксовки – глубина колеи."
      ],
      [
        "Что меняется в пургу",
        "На зимнем маршруте снег накапливается, уплотняется под шинами и перемещается под действием ветра. По пути к цели можно накатать удобную колею. Но если начнется пурга, ветер может занести следы еще до возвращения машины."
      ],
      [
        "Следы прошлых поездок",
        "Когда игрок возвращается к заезду, он может узнать маршрут по собственным следам. Для каждого участка дороги я сохраняю глубину и плотность снега. Если в прошлый раз машина продавила колею почти до льда, на том же месте колеса снова могут потерять сцепление."
      ]
    ]
  },
  {
    "id": "war",
    "name": "War Tactics",
    "type": "Пошаговая стратегия",
    "status": "В разработке",
    "groups": [
      "Игры"
    ],
    "cover": "war-4",
    "tech": [
      "Unity",
      "C#"
    ],
    "desc": "Пошаговая стратегия с боями от третьего лица. На карте игрок командует армией, а на поле боя сам ведет в атаку пехоту и технику.",
    "lead": "В War Tactics я совмещаю пошаговую стратегию и тактические бои от третьего лица. Мне интересно, как меняется взгляд на операцию, когда сам ведешь в атаку отряд, которому только что отдал приказ на карте. Чтобы победить, нужно захватить штаб противника или уничтожить все его отряды.",
    "gallery": [
      [
        "war-1",
        "На стратегической карте игрок отдает приказы отрядам и выбирает место атаки."
      ],
      [
        "war-25",
        "Переход с карты на конкретный участок местности"
      ],
      [
        "war-4",
        "Позиция бойца в тактическом режиме"
      ],
      [
        "war-0",
        "Управление бронетехникой"
      ],
      [
        "war-29",
        "Воздушная техника"
      ]
    ],
    "parts": [
      [
        "Стратегическая карта",
        "На карте игрок борется за контроль над территорией, распределяет бюджет и организует снабжение. Города и заводы приносят доход каждый ход. На заводах можно покупать новые отряды, поэтому захват завода у линии фронта сокращает путь подкреплений.",
        "Например, за стоимость одного легкого танка можно купить отряд пехоты и артиллерию. Танк быстрее доберется до нужного участка, зато пехота может захватить город под прикрытием артиллерии."
      ],
      [
        "Тактический бой",
        "Когда отряды вступают в бой, игрок берет под управление бойца или машину. Теперь важно, с какой стороны подойти к цели, где укрыться от ответного огня и откуда поддержать атаку.",
        "Оба режима я связал общей моделью данных. Поле боя повторяет участок карты, где встретились отряды. Направление наступления и позиции соседних подразделений определяют расстановку сил. Потери и расход боеприпасов учитываются на стратегической карте."
      ],
      [
        "Несколько боев в одной операции",
        "Можно оставить пехоту в укрытии, вернуться на карту и начать наступление на другом участке. Для каждого боя я сохраняю позиции бойцов, оставшиеся действия и изменения местности. Если при первом штурме разрушили стену, при следующей атаке за ней уже не спрятаться."
      ]
    ]
  }
];
const filters=['Все','Игры','Веб','3D','Автоматизация'];
const imgUrl=name=>assets+name+'.webp?v='+(name==='interior'?6:2);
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
 $('#projects-grid').innerHTML=projects.filter(p=>f==='Все'||p.groups.includes(f)).map(p=>`<a class="card ${p.id}" href="#${p.id}"><div class="cover">${p.cover?'<img loading="lazy" src="'+imgUrl(p.cover)+'" alt="">':diagram()}${p.id==='torus'?'<span class="time">'+icon('cube')+'3D-модель</span>':''}${p.video?'<span class="time">'+icon('play')+'0:12</span>':''}</div>
 <div class="meta"><span>${p.type}</span><span class="status ${p.status===underway?'working':''}">${p.status}</span></div>
 <h3>${p.name}${icon('out')}</h3><p>${p.desc}</p></a>`).join('');
}

$('#filter').innerHTML=filters.map((n,i)=>'<button aria-pressed="'+(i===0)+'">'+n+'</button>').join('');
$('#filter').onclick=e=>{if(e.target.tagName!=='BUTTON')return;for(let b of $('#filter').children)b.setAttribute('aria-pressed',String(b===e.target));cards(e.target.textContent)};
cards();
$('#repo-list').innerHTML=archive.map(({name,tech,info,slug})=>`
 <a href="${gh+slug}" target="_blank" rel="noopener">
  <span class="repo-title">${name}</span>
  <small>${tech.map(t=>t.replaceAll(' ','&nbsp;')).join('&nbsp;· ')}</small>
  <span class="repo-info">${info}</span>${icon('out')}
 </a>`).join('');
// Изолированный пример для портфолио. Все данные и правила сверки вымышлены.
const incoming = [
 {source:'Комментарии к посту',text:'S-101 · опубликовано 8 из 12'},
 {source:'Подписки на канал',text:'S-102 · подтверждено 30/30'},
 {source:'Комментарии к видео',text:'S-103 · размещено 5 из 10'},
 {source:'Подписки на сообщество',text:'S-104 · подтверждено 20/20'}
];
const initialOrders = [
 ['S-101',{plan:12,status:'Принят'}],
 ['S-102',{plan:30,status:'В работе'}],
 ['S-103',{plan:10,status:'В работе'}],
 ['S-104',{plan:25,status:'В работе'}]
];
function compareOrders(records,orders){
 return records.map(({source,text})=>{
  const id=text.match(/S-\d+/)?.[0];
  const order=orders.get(id);
  const counts=text.match(/(\d+)\s*(?:из|\/)\s*(\d+)/i);
  const done=Number(counts?.[1]),total=Number(counts?.[2]);
  const before=order?.status,plan=order?.plan;
  let issue='';
  if(!order)issue='Нет такого заказа';
  else if(!counts||total<1||done>total)issue='Проверить отчет';
  else if(total!==plan)issue='Объем не совпал';
  const target=issue?null:done===total?'Выполнен':done===0?'Принят':'В работе';
  const result=issue?'review':before===target?'match':'change';
  return {source,text,id,before,plan,target,result,issue};
 });
}
function startDemo(){
 const root=$('.demo'),orders=new Map(initialOrders);
 const comparison=compareOrders(incoming,orders);
 const changes=comparison.filter(line=>line.result==='change');
 const render=(applied=false)=>{
  const details=comparison.map(({source,text,id,before,plan,target,result,issue})=>{
   const note=issue||(result==='match'?'Уже совпадает':applied?'Обновлен':'К обновлению');
   const shown=applied?orders.get(id)?.status:target;
   return '<tr class="'+result+'"><td><small>'+source+'</small>'+text+'</td>'+
    '<td><small>'+(applied?'До сверки':'В базе')+'</small>'+(before||'Нет заказа')+(plan?'<span>Заказано '+plan+'</span>':'')+'</td>'+
    '<td><small>'+(applied?'После сверки':'Результат сверки')+'</small><strong>'+
    (shown||'На проверку')+'</strong><span>'+note+'</span></td></tr>';
  }).join('');
  root.innerHTML='<div class="demo-label">Сверка отчетов по подпискам и комментариям</div>'+
   '<p>Данные и правила в демо вымышлены. Программа находит заказы по номеру, разбирает записи вида «8 из 12» и «30/30» и сверяет объем с базой.</p>'+
   '<div class="demo-data"><table aria-label="Сверка отчетов исполнителей с заказами"><thead><tr><th scope="col">Отчет исполнителя</th><th scope="col">'+(applied?'До сверки':'В базе')+'</th><th scope="col">'+(applied?'После сверки':'Результат сверки')+'</th></tr></thead><tbody>'+details+'</tbody></table></div>'+
   '<p class="conclusion">'+(applied?'Обновлены S-101 и S-102.':'Можно обновить S-101 и S-102.')+' У S-103 статус уже совпадает. По S-104 исполнитель отчитался о 20 подписках из 20, но заказано 25. До уточнения статус остается прежним.</p>'+
   (applied?'<button id="reset">Повторить пример</button>':'<button class="action" id="step">Обновить два заказа'+icon('right')+'</button>')+
   '<span class="local-only">Изменения остаются в браузере.</span>';
  root.querySelector('button').onclick=()=>{
   if(applied)startDemo();
   else{
    for(const {id,target} of changes)orders.set(id,{...orders.get(id),status:target});
    render(true);
   }
   root.querySelector('button').focus({preventScroll:true});
  };
 };
 render();
}

const modal=$('#detail');let slide=0,active,priorScroll=0,opener;
function gallery(navigate=false){
 const p=active, [cover,caption,device]=p.gallery[slide],video=slide===0&&p.video;
 $('.fig').className='fig '+p.id+(device?' phone':'');
 $('.fig').innerHTML=video?'<video controls playsinline preload="none" aria-label="'+caption+'" poster="'+imgUrl(cover)+'" src="'+assets+p.video+'.mp4"></video>':
  '<button class="open-photo" aria-haspopup="dialog" aria-label="Увеличить изображение. '+caption+'"><img src="'+imgUrl(cover)+'" alt="'+caption+'"></button>';
 $('.caption').textContent=caption;
 if($('.counter'))$('.counter').textContent=(slide+1)+' / '+p.gallery.length;
 document.querySelectorAll('.thumbs button').forEach((el,k)=>{el.setAttribute('aria-pressed',String(k===slide));if(k===slide)el.parentNode.scrollLeft=el.offsetLeft-(el.parentNode.clientWidth-el.clientWidth)/2});
 if(navigate){
  const fig=$('.fig').getBoundingClientRect(),top=$('.bar').getBoundingClientRect().bottom+10,bottom=modal.getBoundingClientRect().bottom-12;
  if(fig.top<top||fig.bottom>bottom)modal.scrollTop+=fig.top-top;
 }
}
function flip(d){slide=(slide+d+active.gallery.length)%active.gallery.length;gallery(true)}
let torusView;
function show(i){
 torusView?.dispose();torusView=null;
 if(!modal.open){opener=document.activeElement;priorScroll=window.scrollY}
 const p=projects[i],next=projects[(i+1)%projects.length];active=p;slide=0;
 $('#case-number').innerHTML=p.type+'<span class="status '+(p.status===underway?'working':'')+'">'+p.status+'</span>';
 const figs=p.demo?'<figure><button class="schematic" aria-haspopup="dialog" aria-label="Увеличить схему системы">'+diagram()+'</button><figcaption>Общая схема системы. Внутренние интерфейсы и данные компании закрыты.</figcaption></figure>':
 `<figure><div class="fig"></div><figcaption class="fig-nav">
 <span aria-live="polite" class="caption"></span>
 ${p.gallery.length>1?'<div class="move"><button aria-label="Предыдущий кадр" class="prev">'+icon('right')+'</button><span class="counter"></span><button class="forward" aria-label="Следующий кадр">'+icon('right')+'</button></div>':''}</figcaption>
 <div class="thumbs ${p.id}" role="group" aria-label="Выбрать кадр">${p.gallery.map(([img,t,d],n)=>'<button data-idx="'+n+'" aria-label="'+(n+1)+'. '+t+'" title="'+t+'"><img class="'+(d||'')+'" src="'+imgUrl(img)+'" alt="">'+(n===0&&p.video?icon("play"):'')+'</button>').join('')}</div>
 ${p.note?'<p class="note">'+p.note+'</p>':''}</figure>`;
 const narrative=p.parts.map(([title,...pars])=>'<section><h3>'+title+'</h3>'+pars.map(txt=>'<p>'+txt+'</p>').join('')+'</section>').join('');
 const demo=p.demo?`<aside><h3>${p.sideTitle}</h3><p>${p.side}</p><div role="region" aria-label="Пример обработки" class="demo" aria-live="polite"></div></aside>`:'';
 const lead='<p class="lead">'+p.lead+'</p>';
 $('#case-text').innerHTML=`<h2 id="project-title">${p.name}</h2><div class="stack">${p.tech.join(' &nbsp;·&nbsp; ')}</div>${lead}${figs}${narrative}${demo}
 ${p.external?'<a class="action" href="'+p.external+'" target="_blank" rel="noopener">Перейти на сайт'+icon('out')+'</a>':''}
 <a class="next" href="#${next.id}"><span>Следующий проект</span>${next.name}${icon('right')}</a>`;
 if(p.demo)startDemo();else{
  $('.thumbs').onclick=e=>{let b=e.target.closest('button');if(b){slide=Number(b.dataset.idx);gallery(true)}};
  if($('.prev')){$('.prev').onclick=()=>flip(-1);$('.forward').onclick=()=>flip(1)}
  let x=0,y=0;
  $('.fig').addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
  $('.fig').addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(e.target.tagName!=='VIDEO'&&Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)flip(dx<0?1:-1)},{passive:true});
 }
 if(!modal.open)modal.showModal();
 if(!p.demo)gallery();
 if(p.id==='torus' && window.createTorusView)torusView=window.createTorusView(modal,$('article figure'));
 modal.scrollTop=0;$('.close').focus({preventScroll:true});
}
function finish(){
 if(!modal.open)return;
 torusView?.dispose();torusView=null;
 modal.close();$('#case-text').replaceChildren();active=null;
 if(opener?.isConnected)opener.focus({preventScroll:true});window.scrollTo({top:priorScroll,behavior:'instant'})
}
function closeCase(){if(history.state?.caseLink)history.back();else{history.replaceState(null,'',location.pathname+location.search+'#projects');finish();$('#projects').scrollIntoView({behavior:'instant'})}}
function route(){$('#viewer')?.close();let i=projects.findIndex(p=>'#'+p.id===location.hash);if(i>=0)show(i);else finish()}
document.addEventListener('click',e=>{let a=e.target.closest('.card,.next');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();if(!modal.open)history.pushState({caseLink:true},'',a.hash);else history.replaceState(history.state,'',a.hash);route()});
modal.addEventListener('cancel',e=>{e.preventDefault();closeCase()});
modal.addEventListener('click',e=>{if(e.target===modal){const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closeCase()}});
modal.addEventListener('keydown',e=>{if(!torusView?.visible()&&e.target.tagName!=='VIDEO'&&active?.gallery?.length>1&&['ArrowLeft','ArrowRight'].includes(e.key))flip(e.key==='ArrowRight'?1:-1)});
$('.close').onclick=closeCase;
window.addEventListener('popstate',route);route();

$('.object').onclick=e=>viewImages(e.currentTarget);
modal.addEventListener('click',e=>{
 const button=e.target.closest('.open-photo,.schematic');
 if(button)viewImages(button,active,slide);
});

// Отдельное окно сохраняет положение страницы и открытого проекта.
function viewImages(trigger,p,start=0){
 if($('#viewer'))return;
 const viewer=$('#viewer-template').content.firstElementChild.cloneNode(true);
 const find=selector=>viewer.querySelector(selector);
 const stage=find('.v-stage'),frame=find('.v-frame'),label=find('.v-caption');
 const fromProject=modal.open,projectScroll=modal.scrollTop;
 const first=p?.video?1:0;
 const frames=p?.gallery?.slice(first)??(p
  ?[[null,'Схема системы управления заказами']]
  :[['knot',$('.object img').alt]]);
 let index=Math.max(0,start-first),scale=1,x=0,y=0,ratio=1;
 const pointers=new Map();
 let origin=null,moved=false;
 const clamp=(v,bound)=>Math.max(-bound,Math.min(bound,v));
 const scaleLabel=find('.v-scale');
 find('.v-title').textContent=p?.name||'Узел-трилистник';
 const prev=find('.v-prev'),next=find('.v-next');
 prev.hidden=next.hidden=frames.length<2;
 const count=find('.v-count');
 count.hidden=frames.length<2;
 function position(){
  const w=stage.clientWidth,h=stage.clientHeight;
  const width=Math.min(w,h*ratio),height=width/ratio;
  x=clamp(x,Math.max(0,(width*scale-w)/2));
  y=clamp(y,Math.max(0,(height*scale-h)/2));
  frame.style.width=width+'px';
  frame.style.height=height+'px';
  frame.style.transform='translate('+x+'px,'+y+'px) scale('+scale+')';
  stage.classList.toggle('magnified',scale>1);
  scaleLabel.textContent=scale>1?Math.round(scale*100)+'%':'';
 }
 function zoom(amount,point,offset={x:0,y:0}){
  const area=stage.getBoundingClientRect();
  const px=point?point.x-area.left-area.width/2:0,py=point?point.y-area.top-area.height/2:0;
  const target=Math.min(6,Math.max(1,amount)),factor=target/scale;
  x=px+(x-px)*factor+offset.x;
  y=py+(y-py)*factor+offset.y;
  scale=target;
  position();
 }
 function display(delta=0){
  index=(index+delta+frames.length)%frames.length;
  const [file,caption]=frames[index];
  count.textContent=(index+1)+' / '+frames.length;
  label.textContent=caption;
  pointers.clear();origin=null;scale=1;x=y=0;
  frame.classList.toggle('v-art',!file||file==='knot');
  frame.hidden=false;
  if(!file){
   frame.innerHTML=diagram();ratio=640/390;position();
  }else{
   const img=new Image();
   img.alt=caption;img.draggable=false;
   frame.hidden=true;
   img.onload=()=>{
    if(img!==frame.firstChild)return;
    ratio=img.naturalWidth/img.naturalHeight;
    frame.hidden=false;position();
   };
   img.onerror=()=>{if(img===frame.firstChild)label.textContent='Не удалось загрузить изображение.'};
   frame.replaceChildren(img);
   img.src=file==='knot'?$('.object img').src:imgUrl(file);
  }
  position();
 }
 const watcher=new ResizeObserver(position);
 viewer.addEventListener('close',()=>{
  watcher.disconnect();
  viewer.remove();
  if(fromProject&&(!modal.open||active!==p))return;
  if(fromProject&&p.gallery&&slide!==index+first){
   slide=index+first;gallery();
  }
  const back=trigger.isConnected?trigger:$('.open-photo');
  back?.focus({preventScroll:true});
  if(fromProject)modal.scrollTop=projectScroll;
 },{once:true});
 find('.v-close').onclick=()=>viewer.close();
 prev.onclick=()=>display(-1);next.onclick=()=>display(1);
 viewer.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey)return;
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
   if(frames.length>1)display(e.key==='ArrowRight'?1:-1);
  }else if(e.key==='+'||e.key==='=')zoom(scale*1.5);
  else if(e.key==='-')zoom(scale/1.5);
  else if(e.key==='0')zoom(1);
  else return;
  e.preventDefault();
 });
 const point=e=>({x:e.clientX,y:e.clientY});
 stage.addEventListener('wheel',e=>{
  e.preventDefault();
  zoom(scale*Math.exp(-clamp(e.deltaY*(e.deltaMode?16:1),160)*0.003),point(e));
 },{passive:false});
 // Масштабируем относительно курсора или середины между пальцами.
 function pinch(){
  const [a,b]=pointers.values();
  return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))};
 }
 stage.onpointerdown=e=>{
  if(e.button!==0||pointers.size>=2)return;
  stage.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId,point(e));
  if(pointers.size===1){origin=point(e);moved=false}
  else {origin=null;moved=true}
 };
 stage.onpointermove=e=>{
  const last=pointers.get(e.pointerId);if(!last)return;
  const prevPinch=pointers.size===2?pinch():null,now=point(e);
  pointers.set(e.pointerId,now);
  if(prevPinch){
   const current=pinch();
   zoom(scale*current.d/prevPinch.d,prevPinch,{x:current.x-prevPinch.x,y:current.y-prevPinch.y});
  }else{
   if(origin&&Math.hypot(now.x-origin.x,now.y-origin.y)>6)moved=true;
   if(scale>1&&moved){x+=now.x-last.x;y+=now.y-last.y;position()}
  }
 };
 stage.onpointercancel=stage.onlostpointercapture=e=>{
  if(pointers.delete(e.pointerId))origin=null;
 };
 stage.onpointerup=e=>{
  if(!pointers.delete(e.pointerId)||!origin)return;
  const dx=e.clientX-origin.x,dy=e.clientY-origin.y;
  origin=null;
  if(!moved&&Math.hypot(dx,dy)<7){
   const box=frame.getBoundingClientRect();
   if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)viewer.close();
   else zoom(scale>1?1:2.5,point(e));
  }else if(scale===1&&frames.length>1&&Math.abs(dx)>48&&Math.abs(dx)>1.4*Math.abs(dy))display(dx<0?1:-1);
 };
 document.body.append(viewer);
 viewer.showModal();display();watcher.observe(stage);
}

if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
 const area=$('.visual'),obj=$('.object');
 area.onpointermove=e=>{const b=area.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;obj.style.transform='perspective(900px) rotateY('+x*14+'deg) rotateX('+(-y*10)+'deg) rotateZ('+x*6+'deg) translate('+x*12+'px,'+y*12+'px)'};
 area.onpointerleave=()=>obj.style.transform='';
}

