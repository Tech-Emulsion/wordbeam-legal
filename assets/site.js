// Contents list: open beside the text on wide screens, and mark the section being read.
(function () {
  var toc = document.querySelector('.toc');
  if (!toc) return;
  if (matchMedia('(min-width: 960px)').matches) toc.open = true;

  var links = {};
  toc.querySelectorAll('a[href^="#"]').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
  if (!('IntersectionObserver' in window)) return;

  var current = null;
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      if (current) current.removeAttribute('aria-current');
      current = links[entry.target.id] || null;
      if (current) current.setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-30% 0px -60% 0px' });
  document.querySelectorAll('article section[id]').forEach(function (s) { observer.observe(s); });
})();
