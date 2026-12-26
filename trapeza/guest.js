(function () {
  'use strict';

  var DB = 'https://dacha-trapeza-menu-default-rtdb.europe-west1.firebasedatabase.app/trapeza';

  var view = document.getElementById('view');
  var menu = null;
  var stopped = [];

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function fmtNum(n) {
    var r = Math.round(Number(n) * 100) / 100;
    return String(r).replace('.', ',');
  }

  function todayKey() {
    var d = new Date();
    var m = d.getMonth() + 1;
    var day = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' + m : m) + '-' + (day < 10 ? '0' + day : day);
  }

  function dishList() {
    if (!menu) return [];
    return Object.keys(menu).map(function (id) {
      var d = menu[id] || {};
      d.id = id;
      return d;
    }).sort(function (a, b) { return (a.order || 99) - (b.order || 99); });
  }

  function compList(d) {
    var c = (d && d.composition) || {};
    return Object.keys(c).map(function (k) { return c[k]; });
  }

  function renderMenu() {
    var list = dishList();
    var html = '<div class="list">';
    list.forEach(function (d) {
      var off = stopped.indexOf(d.id) !== -1;
      html +=
        '<a class="card' + (off ? ' is-stopped' : '') + '" href="#/dish/' + esc(d.id) + '">' +
          (off ? '<span class="stop-ribbon">Стоп</span>' : '') +
          '<span class="kicker">' + esc(d.category) + '</span>' +
          '<h2 class="dish-name">' + esc(d.name) + '</h2>' +
          '<p class="desc">' + esc(d.description) + '</p>' +
          '<div class="card-foot">' +
            '<span class="weight">Выход: <b>' + esc(d.output) + '</b></span>' +
            '<span class="hint">Состав ›</span>' +
          '</div>' +
        '</a>';
    });
    html += '</div><p class="footer-note">❦ Приятной трапезы ❦</p>';
    view.innerHTML = html;
  }

  function renderDish(id) {
    var d = menu ? menu[id] : null;
    if (!d) {
      view.innerHTML = '<div class="sheet not-found"><p>Блюдо не найдено</p>' +
        '<a class="btn ghost" href="#/menu">← Меню</a></div>';
      return;
    }
    var off = stopped.indexOf(id) !== -1;
    var rows = compList(d).map(function (c) {
      return '<li><span class="ing-name">' + esc(c.name) + '</span>' +
        '<span class="dots"></span>' +
        '<span class="ing-qty">' + esc(fmtNum(c.net)) + ' г</span></li>';
    }).join('');

    view.innerHTML =
      '<a class="back" href="#/menu">← Меню</a>' +
      '<article class="sheet' + (off ? ' is-stopped' : '') + '">' +
        '<span class="kicker">' + esc(d.category) + '</span>' +
        '<h2>' + esc(d.name) + '</h2>' +
        '<div class="meta-row"><span class="chip sage">Выход: ' + esc(d.output) + '</span></div>' +
        (off ? '<p class="stop-note">Блюдо отмечено в стоп-листе на сегодня — сейчас его нет в наличии.</p>' : '') +
        '<p class="desc">' + esc(d.description) + '</p>' +
        '<div class="rule">✦</div>' +
        '<h3 class="section-title">Состав (нетто)</h3>' +
        '<ul class="ingredients">' + rows + '</ul>' +
      '</article>';
  }

  function route() {
    var m = /^#\/dish\/(.+)$/.exec(location.hash || '');
    if (m) {
      var id = m[1];
      try { id = decodeURIComponent(id); } catch (e) {}
      renderDish(id);
    } else {
      renderMenu();
    }
    window.scrollTo(0, 0);
  }

  function applyStopdate(data) {
    stopped = [];
    if (data && data.date === todayKey() && data.stopped) {
      stopped = Object.keys(data.stopped);
    }
    if (menu) route();
  }

  function loadStoplist() {
    fetch(DB + '/stoplist.json', { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(applyStopdate)
      .catch(function () {});
  }

  function subscribeStoplist() {
    if (typeof EventSource === 'undefined') {
      setInterval(loadStoplist, 15000);
      return;
    }
    try {
      var es = new EventSource(DB + '/stoplist.json');
      es.onmessage = loadStoplist;
      es.addEventListener('put', loadStoplist);
      es.addEventListener('patch', loadStoplist);
    } catch (e) {
      setInterval(loadStoplist, 15000);
    }
  }

  function boot() {
    fetch(DB + '/menu.json', { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        menu = data || {};
        route();
        loadStoplist();
        subscribeStoplist();
      })
      .catch(function () {
        view.innerHTML = '<div class="sheet not-found"><p>Не удалось загрузить меню. Проверьте интернет и обновите страницу.</p></div>';
      });
  }

  window.addEventListener('hashchange', route);
  boot();
})();
