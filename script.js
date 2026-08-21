document.addEventListener('DOMContentLoaded', function () {
  var nav = document.getElementById('site-nav');
  var navLinks = document.querySelectorAll('#mainNav .nav-link');
  var sections = document.querySelectorAll('main section[id]');
  var navCollapse = document.getElementById('mainNav');

  function updateNavigation() {
    nav.classList.toggle('scrolled', window.scrollY > 30);
    var currentSection = 'home';
    sections.forEach(function (section) {
      if (window.scrollY >= section.offsetTop - 150) currentSection = section.id;
    });
    navLinks.forEach(function (link) {
      link.classList.toggle('active', link.getAttribute('href') === '#' + currentSection);
    });
  }

  window.addEventListener('scroll', updateNavigation);
  updateNavigation();

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      var collapse = bootstrap.Collapse.getInstance(navCollapse);
      if (collapse) collapse.hide();
    });
  });

  var revealItems = document.querySelectorAll('.reveal');
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(function (item) { observer.observe(item); });

  document.getElementById('current-year').textContent = new Date().getFullYear();
});
