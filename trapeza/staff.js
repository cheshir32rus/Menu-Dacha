(function () {
  'use strict';

  var DB = 'https://dacha-trapeza-menu-default-rtdb.europe-west1.firebasedatabase.app/trapeza';
  var AUTH = 'https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=AIzaSyD302jlCwsRpQI1Ov1uZAPD4DuUh18x67s';

  var view = document.getElementById('view');
  var token = sessionStorage.getItem('trapeza_token') || '';
  var email = sessionStorage.getItem('trapeza_email') || '';
  var menu = null;
  var state = { date: '', stopped: {} };
  var es = null;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function todayKey() {
    var d = new Date();
    var m = d.getMonth() + 1;
    var day = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' + m : m) + '-' + (day < 10 ? '0' + day : day);
  }

  function todayLabel() {
    var d = new Date();
    var s = d.toLocaleDateString('ru-RU', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    });
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  function dishList() {
    if (!menu) return [];
    return Object.keys(menu).map(function (id) {
      var d = menu[id] || {};
      d.id = id;
      return d;
    }).sort(function (a, b) { return (a.order || 99) - (b.order || 99); });
  }

  function clearToken() {
    token = '';
    sessionStorage.removeItem('trapeza_token');
    if (es) { try { es.close(); } catch (e) {} es = null; }
    renderLogin();
  }

  function renderLogin() {
    view.innerHTML =
      '<div class="sheet">' +
        '<span class="kicker">Служебный вход</span>' +
        '<h2>Стоп-лист</h2>' +
        '<p class="desc">Вход для персонала: почта и пароль смены.</p>' +
        '<form id="login-form">' +
          '<label class="label" for="lg-email">Почта</label>' +
          '<input class="field" id="lg-email" type="email" autocomplete="username" placeholder="smena@dacha-trapeza.ru" value="' + esc(email || 'smena@dacha-trapeza.ru') + '">' +
          '<label class="label" for="lg-pass">Пароль</label>' +
          '<input class="field" id="lg-pass" type="password" autocomplete="current-password" placeholder="пароль смены">' +
          '<p class="err" id="lg-err"></p>' +
          '<button class="btn" type="submit">Войти</button>' +
        '</form>' +
      '</div>' +
      '<p class="footer-note">❦ Только для персонала ❦</p>';

    document.getElementById('login-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var em = document.getElementById('lg-email').value.trim();
      var pw = document.getElementById('lg-pass').value;
      document.getElementById('lg-err').textContent = '';
      fetch(AUTH, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: em, password: pw, returnSecureToken: true })
      }).then(function (r) { return r.json(); }).then(function (j) {
        if (!j.idToken) {
          document.getElementById('lg-err').textContent = 'Неверная почта или пароль.';
          return;
        }
        token = j.idToken;
        email = em;
        sessionStorage.setItem('trapeza_token', token);
        sessionStorage.setItem('trapeza_email', email);
        start();
      }).catch(function () {
        document.getElementById('lg-err').textContent = 'Нет связи. Попробуйте ещё раз.';
      });
    });
  }

  function normalize(data) {
    if (data && data.date === todayKey() && data.stopped) {
      return { date: data.date, stopped: data.stopped };
    }
    return { date: todayKey(), stopped: {} };
  }

  function renderStop() {
    var list = dishList();
    var stoppedCount = Object.keys(state.stopped || {}).length;
    var available = list.length - stoppedCount;

    var items = list.map(function (d) {
      var stopped = !!(state.stopped && state.stopped[d.id]);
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
      '<div class="counter">В наличии: <b>' + available + '</b> из ' + list.length + '</div>' +
      '<div class="list">' + items + '</div>' +
      '<p class="err" id="save-err"></p>' +
      '<button type="button" class="logout" id="logout">Выйти</button>' +
      '<p class="footer-note">❦ Отметки видны гостям сразу ❦</p>';

    Array.prototype.forEach.call(view.querySelectorAll('.toggle'), function (btn) {
      btn.addEventListener('click', function () {
        toggle(btn.getAttribute('data-dish'));
      });
    });
    document.getElementById('logout').addEventListener('click', function () {
      clearToken();
    });
  }

  function save() {
    return fetch(DB + '/stoplist.json?auth=' + encodeURIComponent(token), {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(state)
    }).then(function (r) {
      if (r.status === 401 || r.status === 403) {
        throw { auth: true };
      }
      if (!r.ok) throw { auth: false };
    });
  }

  function toggle(id) {
    if (!state.stopped) state.stopped = {};
    if (state.stopped[id]) delete state.stopped[id];
    else state.stopped[id] = true;
    state.date = todayKey();
    renderStop();
    save().catch(function (e) {
      if (e && e.auth) { clearToken(); return; }
      var el = document.getElementById('save-err');
      if (el) el.textContent = 'Не удалось сохранить. Проверьте интернет.';
    });
  }

  function loadState() {
    return fetch(DB + '/stoplist.json', { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        state = normalize(data);
        renderStop();
      });
  }

  function subscribe() {
    if (typeof EventSource === 'undefined') return;
    try {
      es = new EventSource(DB + '/stoplist.json');
      es.addEventListener('put', function () { loadState(); });
      es.addEventListener('patch', function () { loadState(); });
    } catch (e) {}
  }

  function start() {
    fetch(DB + '/menu.json', { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        menu = data || {};
        return loadState();
      })
      .then(function () { subscribe(); })
      .catch(function () {
        renderLogin();
        var el = document.getElementById('lg-err');
        if (el) el.textContent = 'Нет связи с базой. Попробуйте ещё раз.';
      });
  }

  if (token) start(); else renderLogin();
})();
