$(document).ready(function() {
  var $nav = $('.navbar'),
      $body = $('body'),
      $window = $(window),
      navOffsetTop = $nav.length ? $nav.offset().top : 0;

  function init() {
    $window.on('scroll', onScroll);
    $window.on('resize', resize);
    initProjectsToggle();
    onScroll();
  }

  function resize() {
    $body.removeClass('has-docked-nav');
    navOffsetTop = $nav.length ? $nav.offset().top : 0;
    onScroll();
  }

  function onScroll() {
    if (!$nav.length || $window.width() < 750) {
      $body.removeClass('has-docked-nav');
      return;
    }
    if (navOffsetTop < $window.scrollTop() && !$body.hasClass('has-docked-nav')) {
      $body.addClass('has-docked-nav');
    }
    if (navOffsetTop >= $window.scrollTop() && $body.hasClass('has-docked-nav')) {
      $body.removeClass('has-docked-nav');
    }
  }

  function initProjectsToggle() {
    var btn = document.getElementById('projects-toggle');
    var more = document.getElementById('projects-more');
    if (!btn || !more) return;

    btn.addEventListener('click', function() {
      var isHidden = more.hasAttribute('hidden');
      if (isHidden) {
        more.removeAttribute('hidden');
        btn.setAttribute('aria-expanded', 'true');
        btn.textContent = 'Show fewer \u2191';
      } else {
        more.setAttribute('hidden', '');
        btn.setAttribute('aria-expanded', 'false');
        btn.textContent = 'Show all 12 projects \u2193';
      }
    });
  }

  init();
});
