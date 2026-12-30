(function(){
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isTouch = window.matchMedia('(hover:none)').matches;

  /* ---- scroll reveal via IntersectionObserver ---- */
  if(!reduceMotion && 'IntersectionObserver' in window){
    var revealTargets = document.querySelectorAll('[data-reveal], [data-reveal-group]');
    var revealObserver = new IntersectionObserver(function(entries, obs){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold:.15, rootMargin:'0px 0px -8% 0px' });
    revealTargets.forEach(function(el){ revealObserver.observe(el); });
  } else {
    document.querySelectorAll('[data-reveal], [data-reveal-group]').forEach(function(el){
      el.classList.add('is-visible');
    });
  }

  /* ---- hero subtle parallax (desktop pointer only) ---- */
  if(!reduceMotion && !isTouch){
    var scene = document.querySelector('.hero__scene');
    var hero = document.querySelector('.hero');
    if(scene && hero){
      var raf = null;
      hero.addEventListener('mousemove', function(e){
        var rect = hero.getBoundingClientRect();
        var x = (e.clientX - rect.left) / rect.width - .5;
        var y = (e.clientY - rect.top) / rect.height - .5;
        if(raf) cancelAnimationFrame(raf);
        raf = requestAnimationFrame(function(){
          scene.style.transform = 'rotateY(' + (x*3) + 'deg) rotateX(' + (-y*3) + 'deg)';
        });
      });
      hero.addEventListener('mouseleave', function(){
        scene.style.transform = 'rotateY(0deg) rotateX(0deg)';
      });
    }
  }

  /* ---- lazy loading for images marked data-src ---- */
  var lazyImgs = document.querySelectorAll('img[data-src]');
  if('IntersectionObserver' in window && lazyImgs.length){
    var imgObserver = new IntersectionObserver(function(entries, obs){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          var img = entry.target;
          img.src = img.getAttribute('data-src');
          img.removeAttribute('data-src');
          obs.unobserve(img);
        }
      });
    }, { rootMargin:'200px' });
    lazyImgs.forEach(function(img){ imgObserver.observe(img); });
  }

})();