// Мобильное меню (бургер)
(function () {
  var bar = document.querySelector('.topbar');
  var btn = bar && bar.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (!bar || !btn || !nav) return;

  var mq = window.matchMedia('(max-width: 720px)');

  function isOpen() {
    return btn.getAttribute('aria-expanded') === 'true';
  }

  function setOpen(open) {
    bar.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  }

  btn.addEventListener('click', function () {
    setOpen(!isOpen());
  });

  // закрыть после выбора пункта
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });

  // закрыть по Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && isOpen()) {
      setOpen(false);
      btn.focus();
    }
  });

  // закрыть по клику вне меню
  document.addEventListener('click', function (e) {
    if (isOpen() && !bar.contains(e.target)) setOpen(false);
  });

  // сбросить состояние при переходе на десктоп
  var onChange = function () { setOpen(false); };
  if (mq.addEventListener) mq.addEventListener('change', onChange);
  else mq.addListener(onChange);
})();
