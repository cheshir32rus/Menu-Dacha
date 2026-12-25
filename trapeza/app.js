
(function () {
  'use strict';

  /* =========================================================
     ДАННЫЕ
     ========================================================= */

  var DISHES = [
    {
      id: 'seledka',
      name: 'Селёдочка',
      category: 'Холодная закуска',
      ttk: '1200',
      output: '100/50/40/30 г',
      description: 'Сельдь среднесолёная с гренками из бородинского хлеба, отварным картофелем, маринованным луком и зеленью.',
      composition: [
        { name: 'Сельдь среднесолёная', net: 100, brut: 104 },
        { name: 'Гренки из бородинского хлеба п/ф', net: 50, brut: 50 },
        { name: 'Картофель', net: 50, brut: 77 },
        { name: 'Лук маринованный п/ф', net: 30, brut: 30 },
        { name: 'Зелень укроп', net: 3.7, brut: 5 },
        { name: 'Зелень петрушка', net: 3.7, brut: 5 }
      ],
      process: [
        'Сельдь разделать на филе, удалить кожу и кости, нарезать ломтиками.',
        'Картофель отварить до готовности, охладить, нарезать.',
        'Гренки из бородинского хлеба подсушить.',
        'Лук маринованный откинуть на дуршлаг.',
        'Подать на охлаждённой тарелке: сельдь, картофель, гренки, лук, зелень.'
      ],
      serving: 'Подают на охлаждённой тарелке при +4…+6 °C, срок реализации — не более 2 часов.',
      organoleptic: {
        view: 'Ломтики сельди, картофель, гренки, лук и зелень разложены аккуратно.',
        color: 'Серебристая сельдь, золотистые гренки.',
        taste: 'Солёный, с кислинкой маринованного лука.',
        smell: 'Сельди, подсушенного хлеба, укропа.',
        texture: 'Сельдь мягкая, сочная, картофель рассыпчатый, гренки хрустящие.'
      }
    },
    {
      id: 'sup',
      name: 'Луковый суп',
      category: 'Супы',
      ttk: '1198',
      output: '285 г',
      description: 'Луковый суп с гренками из багета, пармезаном и микрозеленью.',
      composition: [
        { name: 'Луковый суп п/ф', net: 258, brut: 258 },
        { name: 'Гренки из багета', net: 20, brut: 20 },
        { name: 'Сыр Пармезан', net: 15, brut: 18 },
        { name: 'Микрозелень', net: 3, brut: 3.8 }
      ],
      process: [
        'Луковый суп п/ф довести до кипения и разлить в порционную посуду.',
        'Сверху выложить гренки из багета и тёртый пармезан.',
        'Запечь под грилем при 220–240 °C 3–5 минут до расплавления сыра.',
        'Украсить микрозеленью.'
      ],
      serving: 'Подают в горячем виде, температура отпуска не ниже +65 °C; срок реализации — не более 2 часов.',
      organoleptic: {
        view: 'Суп в порционной посуде, сырная корочка, гренки и микрозелень.',
        color: 'Золотисто-коричневый, сыр румяный.',
        taste: 'Сладковатый лук, насыщенный бульон, сливочная нота.',
        smell: 'Томлёного лука, пармезана, тимьяна.',
        texture: 'Суп густой, лук мягкий.'
      }
    },
    {
      id: 'ryabchik',
      name: 'Свиной рябчик',
      category: 'Горячее',
      ttk: '1195',
      output: '328 г',
      description: 'Свиной рябчик с картофельным пюре, луком криспи, микрозеленью и красным маслом.',
      composition: [
        { name: 'Свиной рябчик п/ф', net: 200, brut: 200 },
        { name: 'Картофельное пюре п/ф', net: 142, brut: 150 },
        { name: 'Лук криспи', net: 5, brut: 5 },
        { name: 'Микрозелень', net: 3, brut: 3.8 },
        { name: 'Красное масло', net: 5, brut: 5.2 }
      ],
      process: [
        'Свиной рябчик п/ф обжарить на сковороде до румяной корочки и довести до температуры 70 °C в центре, дать отдохнуть 2 минуты.',
        'Картофельное пюре прогреть.',
        'На тарелку выложить пюре, рядом — рябчик, лук криспи и микрозелень.',
        'Смазать красным маслом.'
      ],
      serving: 'Подают на подогретой тарелке при температуре не ниже +65 °C; срок реализации — не более 2 часов.',
      organoleptic: {
        view: 'Румяная корочка на мясе, пюре однородное, лук криспи и микрозелень сверху.',
        color: 'Золотисто-коричневый, масло с красноватым оттенком.',
        taste: 'Сочное мясо, сливочное пюре, пикантное масло с паприкой.',
        smell: 'Запечённой свинины, сливок, паприки.',
        texture: 'Мясо мягкое, сочное, пюре пышное, лук хрустящий.'
      }
    },
    {
      id: 'ravioli',
      name: 'Равиоли с креветками',
      category: 'Горячее',
      ttk: '1201',
      output: '200 г',
      description: 'Равиоли с начинкой из креветок в сливочно-чесночном соусе, с тигровыми креветками, шпинатом и пармезаном.',
      composition: [
        { name: 'Равиоли с креветками п/ф', net: 110, brut: 110 },
        { name: 'Креветки тигровые', net: 40, brut: 40 },
        { name: 'Соус сливочно-чесночный', net: 40, brut: 40 },
        { name: 'Шпинат', net: 10, brut: 10 },
        { name: 'Пармезан', net: 5, brut: 5 },
        { name: 'Масло оливковое', net: 3, brut: 3 },
        { name: 'Цедра лимона', net: 1, brut: 1 }
      ],
      process: [
        'Равиоли отварить в кипящей подсоленной воде 3–4 минуты до всплытия, откинуть.',
        'Креветки обжарить на оливковом масле с чесноком 1–2 минуты.',
        'Добавить сливочно-чесночный соус, прогреть, ввести шпинат и равиоли, аккуратно перемешать.',
        'Подать с пармезаном и цедрой лимона.'
      ],
      serving: 'Подают на подогретой тарелке при температуре не ниже +65 °C; срок реализации — не более 2 часов.',
      organoleptic: {
        view: 'Равиоли в соусе, креветки и шпинат, сверху пармезан и цедра.',
        color: 'Кремовый соус, розовые креветки, зелёный шпинат.',
        taste: 'Сливочный, с чесноком и лёгкой цитрусовой ноткой.',
        smell: 'Сливок, чеснока, креветок.',
        texture: 'Равиоли мягкие, начинка сочная, соус бархатистый.'
      }
    },
    {
      id: 'pizza',
      name: 'Пицца оливье',
      category: 'Пицца',
      ttk: '1197',
      output: '382 г',
      description: 'Пицца на тонком тесте с бешамелем, отварным картофелем, морковью, зелёным горошком, ветчиной и майонезом.',
      composition: [
        { name: 'Тесто для пиццы', net: 220, brut: 220 },
        { name: 'Бешамель', net: 40, brut: 40 },
        { name: 'Картофель отварной п/ф', net: 30, brut: 30 },
        { name: 'Морковь столовая свежая', net: 20, brut: 20 },
        { name: 'Горошек зелёный консервированный', net: 37.7, brut: 37.7 },
        { name: 'Ветчина особая', net: 29, brut: 30 },
        { name: 'Майонез Провансаль', net: 30, brut: 30 }
      ],
      process: [
        'Тесто раскатать в круг, выложить на пергамент и смазать бешамелем.',
        'Разложить отварной картофель, морковь, зелёный горошек и ветчину.',
        'Запекать при 250 °C 7–10 минут.',
        'Готовую пиццу оформить сеточкой из майонеза.'
      ],
      serving: 'Подают целиком или нарезанной на 6–8 сегментов, температура не ниже +65 °C; срок реализации — не более 2 часов.',
      organoleptic: {
        view: 'Круглая пицца с румяным бортом, начинка распределена равномерно, сеточка майонеза.',
        color: 'Золотистое тесто, кремовый бешамель, яркий горошек.',
        taste: 'Сливочный, с картофелем и ветчиной, знакомый вкус оливье.',
        smell: 'Запечённого теста, ветчины, бешамеля.',
        texture: 'Тесто тонкое, начинка сочная.'
      }
    }
  ];

  var PFS = [
    {
      id: '01', code: 'ПФ-01', name: 'Свиной рябчик п/ф', output: '200 г',
      composition: [
        { name: 'Свиная корейка б/к', qty: 230 },
        { name: 'Масло оливковое', qty: 10 },
        { name: 'Чеснок', qty: 3 },
        { name: 'Розмарин', qty: 1 },
        { name: 'Соль', qty: 2 },
        { name: 'Перец', qty: 1 }
      ],
      process: [
        'Корейку зачистить, замариновать с маслом, чесноком, розмарином, солью и перцем 2–4 часа.',
        'Обжарить до корочки и довести в духовке при 180 °C до 70 °C в центре.',
        'Охладить.'
      ],
      storage: '24 ч при +2…+4 °C.',
      organoleptic: 'Сочная свинина с золотистой корочкой.'
    },
    {
      id: '02', code: 'ПФ-02', name: 'Картофельное пюре п/ф', output: '1 кг',
      composition: [
        { name: 'Картофель очищенный', qty: 900 },
        { name: 'Сливки 33%', qty: 150 },
        { name: 'Масло сливочное', qty: 100 },
        { name: 'Соль', qty: 12 }
      ],
      process: [
        'Картофель отварить в подсоленной воде до готовности, слить и подсушить.',
        'Пробить с горячими сливками и маслом до однородности.'
      ],
      storage: '24 ч при +2…+4 °C.',
      organoleptic: 'Однородное пюре кремового цвета.'
    },
    {
      id: '03', code: 'ПФ-03', name: 'Лук криспи', output: '100 г',
      composition: [
        { name: 'Лук репчатый', qty: 400 },
        { name: 'Мука', qty: 20 },
        { name: 'Масло растительное', qty: 50 },
        { name: 'Соль', qty: 2 }
      ],
      process: [
        'Лук нарезать кольцами, обвалять в муке.',
        'Обжарить во фритюре при 170 °C 2–3 минуты до золотистого.',
        'Обсушить, посолить.'
      ],
      storage: '24 ч при +2…+4 °C.',
      organoleptic: 'Золотистые хрустящие кольца.'
    },
    {
      id: '04', code: 'ПФ-04', name: 'Красное масло', output: '200 г',
      composition: [
        { name: 'Масло сливочное 82,5%', qty: 200 },
        { name: 'Паприка сладкая', qty: 4 },
        { name: 'Соль', qty: 2 }
      ],
      process: [
        'Масло размягчить, взбить с паприкой и солью, охладить.'
      ],
      storage: '5 суток при +2…+4 °C.',
      organoleptic: 'Мягкое масло красно-оранжевого цвета с ароматом паприки.'
    },
    {
      id: '05', code: 'ПФ-05', name: 'Луковый суп п/ф', output: '1 кг',
      composition: [
        { name: 'Лук репчатый', qty: 600 },
        { name: 'Масло сливочное', qty: 80 },
        { name: 'Бульон телячий', qty: 800 },
        { name: 'Сливки 33%', qty: 100 },
        { name: 'Тимьян', qty: 1 },
        { name: 'Соль', qty: 10 },
        { name: 'Перец', qty: 1 }
      ],
      process: [
        'Лук нарезать и томить на сливочном масле 30–40 минут до карамельного цвета.',
        'Влить бульон, добавить тимьян и варить 20–30 минут.',
        'Ввести сливки, приправить, процедить.'
      ],
      storage: '24 ч при +2…+4 °C.',
      organoleptic: 'Густой коричневый суп со сладковатым луковым вкусом.'
    },
    {
      id: '06', code: 'ПФ-06', name: 'Тесто для пиццы п/ф', output: '850 г',
      composition: [
        { name: 'Мука', qty: 500 },
        { name: 'Вода', qty: 320 },
        { name: 'Дрожжи прессованные', qty: 5 },
        { name: 'Соль', qty: 10 },
        { name: 'Масло оливковое', qty: 20 },
        { name: 'Сахар', qty: 5 }
      ],
      process: [
        'Дрожжи растворить в воде, добавить муку, соль, сахар и масло, замесить 8–10 минут.',
        'Поставить в тепло на 60–90 минут до увеличения вдвое.'
      ],
      storage: '24 ч при +2…+4 °C (после обминки).',
      organoleptic: 'Эластичное тесто, увеличивается в объёме.'
    },
    {
      id: '07', code: 'ПФ-07', name: 'Бешамель п/ф', output: '1 кг',
      composition: [
        { name: 'Молоко', qty: 1000 },
        { name: 'Мука', qty: 100 },
        { name: 'Масло сливочное', qty: 100 },
        { name: 'Мускатный орех', qty: 1 },
        { name: 'Соль', qty: 10 }
      ],
      process: [
        'Масло растопить, обжарить муку 1–2 минуты.',
        'Влить молоко тонкой струйкой, помешивая.',
        'Варить до загустения, приправить мускатом и солью.'
      ],
      storage: '24 ч при +2…+4 °C.',
      organoleptic: 'Однородный белый соус средней густоты.'
    },
    {
      id: '08', code: 'ПФ-08', name: 'Картофель отварной п/ф', output: '700 г',
      composition: [
        { name: 'Картофель', qty: 1000 },
        { name: 'Соль', qty: 10 },
        { name: 'Вода', qty: 'для варки' }
      ],
      process: [
        'Картофель очистить, отварить в подсоленной воде до готовности, охладить.'
      ],
      storage: '24 ч при +2…+4 °C.',
      organoleptic: 'Целые клубни, рассыпчатые.'
    },
    {
      id: '09', code: 'ПФ-09', name: 'Гренки из бородинского хлеба п/ф', output: '200 г',
      composition: [
        { name: 'Хлеб бородинский', qty: 400 },
        { name: 'Масло оливковое', qty: 20 },
        { name: 'Чеснок', qty: 5 },
        { name: 'Соль', qty: 2 }
      ],
      process: [
        'Хлеб нарезать кубиками, сбрызнуть маслом, посыпать чесноком и солью.',
        'Подсушить в духовке при 160 °C 10–15 минут.'
      ],
      storage: '3 суток в сухом закрытом контейнере.',
      organoleptic: 'Тёмные хрустящие кубики с чесночным ароматом.'
    },
    {
      id: '10', code: 'ПФ-10', name: 'Лук маринованный п/ф', output: '600 г',
      composition: [
        { name: 'Лук красный', qty: 500 },
        { name: 'Вода', qty: 200 },
        { name: 'Уксус 9%', qty: 80 },
        { name: 'Сахар', qty: 30 },
        { name: 'Соль', qty: 10 },
        { name: 'Лавровый лист', qty: 1 }
      ],
      process: [
        'Лук нарезать, залить маринадом из воды, уксуса, сахара, соли и лавра.',
        'Выдержать 2–3 часа, охладить.'
      ],
      storage: '48 ч при +2…+4 °C.',
      organoleptic: 'Упругий лук с кисло-сладким вкусом.'
    },
    {
      id: '11', code: 'ПФ-11', name: 'Гренки из багета п/ф', output: '300 г',
      composition: [
        { name: 'Багет', qty: 400 },
        { name: 'Масло оливковое', qty: 40 },
        { name: 'Чеснок', qty: 5 },
        { name: 'Соль', qty: 2 }
      ],
      process: [
        'Багет нарезать ломтиками, смазать маслом с чесноком.',
        'Подсушить в духовке при 170 °C 8–10 минут.'
      ],
      storage: '3 суток в сухом закрытом контейнере.',
      organoleptic: 'Золотистые хрустящие ломтики.'
    },
    {
      id: '12', code: 'ПФ-12', name: 'Тесто для равиоли п/ф', output: '1 кг',
      composition: [
        { name: 'Мука', qty: 600 },
        { name: 'Яйцо', qty: 250 },
        { name: 'Вода', qty: 80 },
        { name: 'Масло оливковое', qty: 30 },
        { name: 'Соль', qty: 10 }
      ],
      process: [
        'Муку смешать с солью, добавить яйцо, воду и масло.',
        'Замесить 10 минут, убрать в холод на 30 минут.'
      ],
      storage: '24 ч при +2…+4 °C.',
      organoleptic: 'Эластичное, тонко раскатывается.'
    },
    {
      id: '13', code: 'ПФ-13', name: 'Начинка креветочная п/ф', output: '500 г',
      composition: [
        { name: 'Креветки очищенные', qty: 300 },
        { name: 'Сыр маскарпоне', qty: 120 },
        { name: 'Сливки 33%', qty: 50 },
        { name: 'Цедра лимона', qty: 5 },
        { name: 'Зелень', qty: 10 },
        { name: 'Соль', qty: 5 },
        { name: 'Перец', qty: 2 }
      ],
      process: [
        'Креветки мелко нарезать, смешать с маскарпоне, сливками, цедрой, зеленью, солью и перцем.',
        'Охладить.'
      ],
      storage: '24 ч при +2…+4 °C.',
      organoleptic: 'Пастообразная розовая масса с цитрусовым ароматом.'
    },
    {
      id: '14', code: 'ПФ-14', name: 'Равиоли с креветками п/ф', output: '1 кг',
      composition: [
        { name: 'Тесто для равиоли', qty: 600 },
        { name: 'Начинка креветочная', qty: 400 }
      ],
      process: [
        'Тесто раскатать в тонкий пласт 1–1,5 мм, выложить начинку порциями.',
        'Накрыть вторым пластом, вырезать и защипнуть края.'
      ],
      storage: '24 ч при +2…+4 °C или заморозка до 30 суток при −18 °C.',
      organoleptic: 'Аккуратные полумесяцы с плотным защипом.'
    },
    {
      id: '15', code: 'ПФ-15', name: 'Соус сливочно-чесночный', output: '250 г',
      composition: [
        { name: 'Сливки 33%', qty: 200 },
        { name: 'Масло сливочное', qty: 40 },
        { name: 'Чеснок', qty: 10 },
        { name: 'Пармезан', qty: 20 },
        { name: 'Лимонный сок', qty: 10 },
        { name: 'Соль', qty: 3 }
      ],
      process: [
        'Чеснок обжарить в масле, влить сливки, прогреть.',
        'Добавить пармезан, лимонный сок и соль, проварить 2–3 минуты.'
      ],
      storage: '24 ч при +2…+4 °C.',
      organoleptic: 'Гладкий кремовый соус с чесночным вкусом.'
    }
  ];

  var STOP_KEY = 'dacha_stoplist_v1';

  /* =========================================================
     УТИЛИТЫ
     ========================================================= */

  var view = document.getElementById('view');

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function fmtNum(n) {
    if (typeof n !== 'number') return String(n);
    var rounded = Math.round(n * 100) / 100;
    return String(rounded).replace('.', ',');
  }

  function fmtGrams(n) {
    return fmtNum(n) + ' г';
  }

  function findDish(id) {
    for (var i = 0; i < DISHES.length; i++) if (DISHES[i].id === id) return DISHES[i];
    return null;
  }

  function findPf(id) {
    for (var i = 0; i < PFS.length; i++) if (PFS[i].id === id) return PFS[i];
    return null;
  }

  /* =========================================================
     СТОП-ЛИСТ (localStorage)
     ========================================================= */

  function todayKey() {
    var d = new Date();
    var m = String(d.getMonth() + 1);
    var day = String(d.getDate());
    if (m.length < 2) m = '0' + m;
    if (day.length < 2) day = '0' + day;
    return d.getFullYear() + '-' + m + '-' + day;
  }

  function todayLabel() {
    var d = new Date();
    var s = d.toLocaleDateString('ru-RU', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    });
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  function loadStoplist() {
    var key = todayKey();
    var parsed = null;
    try {
      var raw = localStorage.getItem(STOP_KEY);
      if (raw) parsed = JSON.parse(raw);
    } catch (e) { parsed = null; }

    /* смена даты — список сбрасывается */
    if (!parsed || parsed.date !== key || !Array.isArray(parsed.stopped)) {
      parsed = { date: key, stopped: [] };
      saveStoplist(parsed);
    }
    return parsed;
  }

  function saveStoplist(state) {
    try {
      localStorage.setItem(STOP_KEY, JSON.stringify(state));
    } catch (e) { /* хранилище недоступно — работаем в памяти */ }
  }

  var stopState = null;

  function toggleStop(dishId) {
    stopState = loadStoplist();
    var idx = stopState.stopped.indexOf(dishId);
    if (idx === -1) stopState.stopped.push(dishId);
    else stopState.stopped.splice(idx, 1);
    saveStoplist(stopState);
    renderStop();
  }

  /* =========================================================
     ЭКРАНЫ
     ========================================================= */

  function renderMenu() {
    var html = '<div class="list">';
    DISHES.forEach(function (d) {
      html +=
        '<a class="card" href="#/dish/' + esc(d.id) + '">' +
          '<span class="kicker">' + esc(d.category) + '</span>' +
          '<h2 class="dish-name">' + esc(d.name) + '</h2>' +
          '<p class="desc">' + esc(d.description) + '</p>' +
          '<div class="card-foot">' +
            '<span class="weight">Выход: <b>' + esc(d.output) + '</b></span>' +
            '<span class="hint">Состав ›</span>' +
          '</div>' +
        '</a>';
    });
    html += '</div>';
    html += '<p class="footer-note">❦ Приятной трапезы ❦</p>';
    view.innerHTML = html;
  }

  function renderDish(id) {
    var d = findDish(id);
    if (!d) return renderNotFound('Блюдо не найдено', '#/menu', '← Меню');

    var html =
      '<a class="back" href="#/menu">← Меню</a>' +
      '<article class="sheet">' +
        '<span class="kicker">' + esc(d.category) + '</span>' +
        '<h2>' + esc(d.name) + '</h2>' +
        '<div class="meta-row">' +
          '<span class="chip accent">ТТК № ' + esc(d.ttk) + '</span>' +
          '<span class="chip sage">Выход: ' + esc(d.output) + '</span>' +
        '</div>' +
        '<p class="desc">' + esc(d.description) + '</p>' +
        '<div class="rule">✦</div>' +
        '<h3 class="section-title">Состав (нетто)</h3>' +
        '<ul class="ingredients">' +
          d.composition.map(function (c) {
            return '<li><span class="ing-name">' + esc(c.name) + '</span>' +
              '<span class="dots"></span>' +
              '<span class="ing-qty">' + esc(fmtGrams(c.net)) + '</span></li>';
          }).join('') +
        '</ul>' +
        '<a class="btn" href="#/ttk/' + esc(d.id) + '">Технологическая карта →</a>' +
      '</article>';
    view.innerHTML = html;
  }

  function ttkSection(num, title, body) {
    return '<section class="ttk-block">' +
      '<h3><span class="num">' + num + '.</span><span>' + esc(title) + '</span></h3>' +
      body + '</section>';
  }

  function renderTtkDish(id) {
    var d = findDish(id);
    if (!d) return renderNotFound('Техкарта не найдена', '#/ttk', '← Техкарты');

    var scope =
      '<p>Настоящая технологическая карта распространяется на блюдо «' + esc(d.name) +
      '» (ТТК № ' + esc(d.ttk) + '), вырабатываемое рестораном Гриль Парк «Дача» и реализуемое ' +
      'через предприятие общественного питания. Карта определяет рецептуру, технологию приготовления, ' +
      'требования к оформлению, отпуску и показателям качества блюда.</p>';

    var raw =
      '<p>Продовольственное сырьё, пищевые продукты и полуфабрикаты, используемые для приготовления блюда «' +
      esc(d.name) + '», должны соответствовать требованиям действующих нормативных документов (ГОСТ, ТУ), ' +
      'сопровождаться документами, подтверждающими их безопасность и качество, и находиться в пределах ' +
      'сроков годности и условий хранения. Полуфабрикаты собственного производства используются согласно ' +
      'действующим техническим картам предприятия.</p>';

    var rows = d.composition.map(function (c) {
      return '<tr>' +
        '<td>' + esc(c.name) + '</td>' +
        '<td class="num">' + esc(fmtNum(c.brut)) + '</td>' +
        '<td class="num">' + esc(fmtNum(c.net)) + '</td>' +
        '<td class="num">' + esc(fmtNum(c.net * 10)) + '</td>' +
      '</tr>';
    }).join('');

    var recipe =
      '<div class="table-wrap"><table class="recipe">' +
        '<thead><tr>' +
          '<th>Сырьё</th>' +
          '<th class="num">Брутто на 1 порцию, г</th>' +
          '<th class="num">Нетто на 1 порцию, г</th>' +
          '<th class="num">Нетто на 10 порций, г</th>' +
        '</tr></thead>' +
        '<tbody>' + rows +
          '<tr class="total">' +
            '<td>Выход</td>' +
            '<td class="num">—</td>' +
            '<td class="num" colspan="2">' + esc(d.output) + '</td>' +
          '</tr>' +
        '</tbody>' +
      '</table></div>';

    var steps =
      '<ol class="steps">' +
        d.process.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') +
      '</ol>';

    var serving = '<p>' + esc(d.serving) + '</p>';

    var o = d.organoleptic;
    var orgo =
      '<dl class="orgo">' +
        '<div><dt>Внешний вид</dt><dd>' + esc(o.view) + '</dd></div>' +
        '<div><dt>Цвет</dt><dd>' + esc(o.color) + '</dd></div>' +
        '<div><dt>Вкус</dt><dd>' + esc(o.taste) + '</dd></div>' +
        '<div><dt>Запах</dt><dd>' + esc(o.smell) + '</dd></div>' +
        '<div><dt>Консистенция</dt><dd>' + esc(o.texture) + '</dd></div>' +
      '</dl>';

    var safety =
      '<p>Показатели безопасности блюда «' + esc(d.name) + '» должны соответствовать требованиям ' +
      'ТР ТС 021/2011 «О безопасности пищевой продукции» и СанПиН 2.3/2.4.3590-20 ' +
      '«Санитарно-эпидемиологические требования к организации общественного питания населения».</p>';

    var html =
      '<a class="back" href="#/menu">← Меню</a>' +
      '<article class="sheet">' +
        '<span class="kicker">Технологическая карта · ' + esc(d.category) + '</span>' +
        '<h2>' + esc(d.name) + '</h2>' +
        '<div class="meta-row">' +
          '<span class="chip accent">ТТК № ' + esc(d.ttk) + '</span>' +
          '<span class="chip sage">Выход: ' + esc(d.output) + '</span>' +
        '</div>' +
        ttkSection(1, 'Область применения', scope) +
        ttkSection(2, 'Требования к сырью', raw) +
        ttkSection(3, 'Рецептура', recipe) +
        ttkSection(4, 'Технологический процесс', steps) +
        ttkSection(5, 'Требования к оформлению и реализации', serving) +
        ttkSection(6, 'Органолептические показатели', orgo) +
        ttkSection(7, 'Показатели безопасности', safety) +
        '<a class="btn" href="#/dish/' + esc(d.id) + '">← К блюду</a>' +
      '</article>';
    view.innerHTML = html;
  }

  function renderTtkList() {
    var dishes = DISHES.map(function (d) {
      return '<a class="row-card" href="#/ttk/' + esc(d.id) + '">' +
        '<span class="badge">№ ' + esc(d.ttk) + '</span>' +
        '<span class="row-main">' +
          '<span class="row-title">' + esc(d.name) + '</span>' +
          '<span class="row-sub">' + esc(d.category) + ' · выход ' + esc(d.output) + '</span>' +
        '</span>' +
        '<span class="row-arrow" aria-hidden="true">›</span>' +
      '</a>';
    }).join('');

    var pfs = PFS.map(function (p) {
      return '<a class="row-card" href="#/pf/' + esc(p.id) + '">' +
        '<span class="badge">' + esc(p.code) + '</span>' +
        '<span class="row-main">' +
          '<span class="row-title">' + esc(p.name) + '</span>' +
          '<span class="row-sub">Выход: ' + esc(p.output) + '</span>' +
        '</span>' +
        '<span class="row-arrow" aria-hidden="true">›</span>' +
      '</a>';
    }).join('');

    view.innerHTML =
      '<div class="block-head"><h2>Блюда</h2><span class="count">5 ТТК</span></div>' +
      '<div class="list">' + dishes + '</div>' +
      '<div class="block-head"><h2>Полуфабрикаты</h2><span class="count">15 ПФ</span></div>' +
      '<div class="pf-grid">' + pfs + '</div>' +
      '<p class="footer-note">❦ Технологические карты ❦</p>';
  }

  function renderPf(id) {
    var p = findPf(id);
    if (!p) return renderNotFound('Полуфабрикат не найден', '#/ttk', '← Техкарты');

    var html =
      '<a class="back" href="#/ttk">← Техкарты</a>' +
      '<article class="sheet">' +
        '<span class="kicker">Полуфабрикат · ' + esc(p.code) + '</span>' +
        '<h2>' + esc(p.name) + '</h2>' +
        '<div class="meta-row">' +
          '<span class="chip accent">ТК № ' + esc(p.code) + '</span>' +
          '<span class="chip sage">Выход: ' + esc(p.output) + '</span>' +
        '</div>' +
        '<h3 class="section-title">Состав</h3>' +
        '<ul class="ingredients">' +
          p.composition.map(function (c) {
            var qty = typeof c.qty === 'number' ? fmtGrams(c.qty) : String(c.qty);
            return '<li><span class="ing-name">' + esc(c.name) + '</span>' +
              '<span class="dots"></span>' +
              '<span class="ing-qty">' + esc(qty) + '</span></li>';
          }).join('') +
        '</ul>' +
        '<h3 class="section-title">Технология</h3>' +
        '<ol class="steps">' +
          p.process.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') +
        '</ol>' +
        '<h3 class="section-title">Срок хранения</h3>' +
        '<p class="pf-text">' + esc(p.storage) + '</p>' +
        '<h3 class="section-title">Органолептика</h3>' +
        '<p class="pf-text">' + esc(p.organoleptic) + '</p>' +
      '</article>';
    view.innerHTML = html;
  }

  function renderStop() {
    stopState = loadStoplist();
    var stoppedCount = stopState.stopped.length;
    var available = DISHES.length - stoppedCount;

    var items = DISHES.map(function (d) {
      var stopped = stopState.stopped.indexOf(d.id) !== -1;
      return '<div class="stop-item' + (stopped ? ' is-stopped' : '') + '">' +
        '<div class="stop-info">' +
          '<span class="stop-name">' + esc(d.name) + '</span>' +
          '<span class="stop-cat">' + esc(d.category) + ' · ' + esc(d.output) + '</span>' +
          (stopped ? '<span class="stop-flag">Стоп</span>' : '') +
        '</div>' +
        '<button type="button" class="toggle" role="switch" aria-checked="' + (stopped ? 'true' : 'false') + '"' +
          ' aria-label="' + esc(d.name) + ': ' + (stopped ? 'Стоп' : 'Есть') + '"' +
          ' data-dish="' + esc(d.id) + '">' +
          '<span class="knob"></span>' +
          '<span class="opt want">Есть</span>' +
          '<span class="opt stop">Стоп</span>' +
        '</button>' +
      '</div>';
    }).join('');

    view.innerHTML =
      '<p class="stop-date">' + esc(todayLabel()) + '</p>' +
      '<div class="counter">В наличии: <b>' + available + '</b> из ' + DISHES.length + '</div>' +
      '<div class="list">' + items + '</div>' +
      '<p class="footer-note">❦ Отмечайте блюда, которых нет в наличии ❦</p>';

    Array.prototype.forEach.call(view.querySelectorAll('.toggle'), function (btn) {
      btn.addEventListener('click', function () {
        toggleStop(btn.getAttribute('data-dish'));
      });
    });
  }

  function renderNotFound(message, href, label) {
    view.innerHTML =
      '<div class="sheet not-found">' +
        '<p>' + esc(message) + '</p>' +
        '<a class="btn ghost" href="' + esc(href) + '">' + esc(label) + '</a>' +
      '</div>';
  }

  /* =========================================================
     МАРШРУТИЗАТОР
     ========================================================= */

  function setActiveTab(tab) {
    Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (el) {
      el.classList.toggle('active', el.getAttribute('data-tab') === tab);
      if (el.getAttribute('data-tab') === tab) el.setAttribute('aria-current', 'page');
      else el.removeAttribute('aria-current');
    });
  }

  function parseHash() {
    var raw = location.hash.replace(/^#/, '');
    if (raw === '' || raw === '/') raw = '/menu';
    var parts = raw.split('/').filter(function (p) { return p !== ''; });
    return parts.map(function (p) { try { return decodeURIComponent(p); } catch (e) { return p; } });
  }

  function route() {
    var parts = parseHash();
    var section = parts[0] || 'menu';

    if (section === 'menu') {
      setActiveTab('menu');
      renderMenu();
    } else if (section === 'dish' && parts[1]) {
      setActiveTab('menu');
      renderDish(parts[1]);
    } else if (section === 'ttk') {
      setActiveTab('ttk');
      if (parts[1]) renderTtkDish(parts[1]);
      else renderTtkList();
    } else if (section === 'pf' && parts[1]) {
      setActiveTab('ttk');
      renderPf(parts[1]);
    } else if (section === 'stop') {
      setActiveTab('stop');
      renderStop();
    } else {
      setActiveTab('menu');
      renderNotFound('Страница не найдена', '#/menu', '← Меню');
    }
    window.scrollTo(0, 0);
  }

  function showFatal(err) {
    try {
      var msg = (err && (err.stack || err.message)) ? (err.stack || err.message) : String(err);
      if (view) view.innerHTML = '<div style="padding:16px;color:#9B3A22;font-family:monospace;font-size:13px;white-space:pre-wrap;word-break:break-word">Ошибка приложения:\n' + esc(msg) + '</div>';
    } catch (e) { /* ничего не остаётся */ }
  }

  window.onerror = function (message, source, line, col) {
    window.__err = String(message) + ' @' + line + ':' + col;
    showFatal(message + ' (строка ' + line + ', символ ' + col + ')');
  };

  function boot() {
    try { route(); } catch (e) { showFatal(e); }
  }

  window.addEventListener('hashchange', route);
  window.addEventListener('load', boot);
  document.addEventListener('DOMContentLoaded', boot);
  boot();
})();
