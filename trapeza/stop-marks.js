(function () {
  'use strict';

  var KEY = 'dacha_stoplist_v1';

  function todayKey() {
    var d = new Date();
    var m = d.getMonth() + 1;
    var day = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' + m : m) + '-' + (day < 10 ? '0' + day : day);
  }

  function stoppedList() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return [];
      var p = JSON.parse(raw);
      if (p && p.date === todayKey() && Array.isArray(p.stopped)) return p.stopped;
    } catch (e) { /* хранилище недоступно */ }
    return [];
  }

  function dec(s) {
    try { return decodeURIComponent(s); } catch (e) { return s; }
  }

  function apply() {
    var view = document.getElementById('view');
    if (!view) return;
    var stopped = stoppedList();

    var cards = view.querySelectorAll('a.card');
    Array.prototype.forEach.call(cards, function (card) {
      var m = /^#\/dish\/(.+)$/.exec(card.getAttribute('href') || '');
      var id = m ? dec(m[1]) : '';
      var off = stopped.indexOf(id) !== -1;
      card.classList.toggle('is-stopped', off);
      var ribbon = card.querySelector('.stop-ribbon');
      if (off && !ribbon) {
        ribbon = document.createElement('span');
        ribbon.className = 'stop-ribbon';
        ribbon.textContent = 'Стоп';
        card.appendChild(ribbon);
      } else if (!off && ribbon) {
        ribbon.parentNode.removeChild(ribbon);
      }
    });

    var sheet = view.querySelector('article.sheet');
    var mm = /^#\/dish\/(.+)$/.exec(location.hash || '');
    if (sheet && mm) {
      var did = dec(mm[1]);
      var isOff = stopped.indexOf(did) !== -1;
      sheet.classList.toggle('is-stopped', isOff);
      var note = sheet.querySelector('.stop-note');
      if (isOff && !note) {
        note = document.createElement('p');
        note.className = 'stop-note';
        note.textContent = 'Блюдо отмечено в стоп-листе на сегодня — сейчас его нет в наличии.';
        var meta = sheet.querySelector('.meta-row');
        if (meta && meta.parentNode) meta.parentNode.insertBefore(note, meta.nextSibling);
        else sheet.appendChild(note);
      } else if (!isOff && note && note.parentNode) {
        note.parentNode.removeChild(note);
      }
    }
  }

  var timer = null;
  function schedule() {
    if (timer) clearTimeout(timer);
    timer = setTimeout(apply, 30);
  }

  function init() {
    var view = document.getElementById('view');
    if (view && window.MutationObserver) {
      new MutationObserver(schedule).observe(view, { childList: true });
    }
    window.addEventListener('hashchange', schedule);
    document.addEventListener('click', schedule, true);
    window.addEventListener('storage', schedule);
    schedule();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
