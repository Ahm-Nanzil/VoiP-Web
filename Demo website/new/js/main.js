(function(){
  'use strict';

  /* ---- nav scroll state ---- */
  var nav = document.querySelector('.nav');
  var lastY = window.scrollY;
  function onScroll(){
    if(window.scrollY > 40){ nav.classList.add('is-scrolled'); }
    else{ nav.classList.remove('is-scrolled'); }
    lastY = window.scrollY;
  }
  window.addEventListener('scroll', onScroll, { passive:true });
  onScroll();

  /* ---- mobile nav toggle ---- */
  var toggle = document.querySelector('.nav__toggle');
  var mobileMenu = document.querySelector('.mobile-menu');
  if(toggle && mobileMenu){
    toggle.addEventListener('click', function(){
      var open = toggle.classList.toggle('is-open');
      mobileMenu.classList.toggle('is-open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
    mobileMenu.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', function(){
        toggle.classList.remove('is-open');
        mobileMenu.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---- rates: destination search filter ---- */
  var searchInput = document.querySelector('#rateSearch');
  var rateItems = document.querySelectorAll('.rate');
  if(searchInput){
    searchInput.addEventListener('input', function(){
      var q = searchInput.value.trim().toLowerCase();
      rateItems.forEach(function(item){
        var name = (item.getAttribute('data-country') || '').toLowerCase();
        item.style.display = (!q || name.indexOf(q) !== -1) ? '' : 'none';
      });
    });
  }

  /* ---- smooth in-page anchor scroll offset for fixed nav ---- */
  document.querySelectorAll('a[href^="#"]').forEach(function(link){
    link.addEventListener('click', function(e){
      var id = link.getAttribute('href');
      if(id.length < 2) return;
      var target = document.querySelector(id);
      if(!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  /* ---- simple number counters (e.g. destinations covered) ---- */
  var counters = document.querySelectorAll('[data-count-to]');
  if('IntersectionObserver' in window && counters.length){
    var counterObserver = new IntersectionObserver(function(entries, obs){
      entries.forEach(function(entry){
        if(!entry.isIntersecting) return;
        var el = entry.target;
        if(el.hasAttribute('data-counted')) return;
        el.setAttribute('data-counted','true');
        var to = parseInt(el.getAttribute('data-count-to'), 10) || 0;
        var suffix = el.getAttribute('data-count-suffix') || '';
        var dur = 1200;
        var start = null;
        function step(ts){
          if(!start) start = ts;
          var p = Math.min((ts - start) / dur, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(eased * to) + suffix;
          if(p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        obs.unobserve(el);
      });
    }, { threshold:.6 });
    counters.forEach(function(c){ counterObserver.observe(c); });
  }

  /* ---- year in footer ---- */
  var yearEl = document.querySelector('#year');
  if(yearEl){ yearEl.textContent = new Date().getFullYear(); }

})();