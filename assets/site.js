// Phone menu
(function(){
  var btn = document.querySelector('.menubtn'), nav = document.getElementById('mainnav');
  if (btn && nav){
    btn.addEventListener('click', function(){
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('open', !open);
    });
    nav.addEventListener('click', function(e){
      if (e.target.closest('a')){ btn.setAttribute('aria-expanded','false'); nav.classList.remove('open'); }
    });
    document.addEventListener('keydown', function(e){
      if (e.key === 'Escape' && nav.classList.contains('open')){ btn.setAttribute('aria-expanded','false'); nav.classList.remove('open'); btn.focus(); }
    });
  }

  // Copy a link to one case study
  document.querySelectorAll('[data-share]').forEach(function(a){
    a.addEventListener('click', function(e){
      e.preventDefault();
      var url = location.origin + location.pathname + a.getAttribute('href');
      var done = function(){ var t = a.textContent; a.textContent = 'Link copied'; setTimeout(function(){ a.textContent = t; }, 2000); };
      if (navigator.clipboard){ navigator.clipboard.writeText(url).then(done, function(){ location.hash = a.getAttribute('href'); }); }
      else { location.hash = a.getAttribute('href'); }
    });
  });
})();
