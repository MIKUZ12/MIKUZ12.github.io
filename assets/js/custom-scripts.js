(function () {
  document.addEventListener('DOMContentLoaded', function () {
    const filters = document.querySelector('.pub-filters');
    if (!filters) return;

    const buttons = filters.querySelectorAll('button');
    const groups = document.querySelectorAll('[data-pub-group]');
    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        buttons.forEach(function (item) {
          item.setAttribute('aria-pressed', String(item === button));
        });
        groups.forEach(function (group) {
          group.hidden = button.value !== 'all' && button.value !== group.dataset.pubGroup;
        });
      });
    });
    filters.hidden = false;
  });
})();

(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var links = Array.prototype.slice.call(document.querySelectorAll('.site-nav__link[href*="#"]'));
    if (!links.length) return;

    var items = links.map(function (link) {
      var href = link.getAttribute('href') || '';
      var hash = href.split('#')[1];
      if (!hash) return null;
      var target = document.getElementById(hash);
      if (!target) return null;
      return { link: link, target: target };
    }).filter(Boolean);

    if (!items.length) return;

    function setActive(activeLink) {
      links.forEach(function (link) {
        link.classList.toggle('nav-active', link === activeLink);
      });
    }

    function updateActiveLink() {
      var viewportBottom = window.scrollY + window.innerHeight;
      if (viewportBottom >= document.documentElement.scrollHeight - 2) {
        setActive(items[items.length - 1].link);
        return;
      }

      var active = items[0].link;

      items.forEach(function (item) {
        if (item.target.getBoundingClientRect().top <= 120) {
          active = item.link;
        }
      });

      setActive(active);
    }

    links.forEach(function (link) {
      link.addEventListener('click', function () {
        setActive(link);
      });
    });

    window.addEventListener('scroll', updateActiveLink, { passive: true });
    updateActiveLink();
  });
})();

(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var socialLinks = Array.prototype.slice.call(document.querySelectorAll('.author__social-link'));
    if (!socialLinks.length) return;

    socialLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        socialLinks.forEach(function (item) {
          item.classList.remove('is-selected');
        });
        link.classList.add('is-selected');
      });
    });
  });
})();
