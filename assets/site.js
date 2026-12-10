// Phone menu and contact form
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

  // Contact form: posts to the form service once its address is set.
  // Until then it opens a pre-filled email so no message is lost.
  document.querySelectorAll('form.cform').forEach(function(f){
    f.addEventListener('submit', function(e){
      var action = f.getAttribute('action') || '';
      var data = new FormData(f);
      if (action.indexOf('FORM_ID') !== -1){
        e.preventDefault();
        var body = 'Name: ' + (data.get('name')||'') + '\nEmail: ' + (data.get('email')||'') +
          '\nBudget: ' + (data.get('budget')||'Not sure yet') + '\n\n' + (data.get('message')||'');
        location.href = 'mailto:matt@fountaincitystrategy.com?subject=' + encodeURIComponent('New inquiry from ' + (data.get('name')||'the website')) + '&body=' + encodeURIComponent(body);
        return;
      }
      e.preventDefault();
      fetch(action, { method: 'POST', body: data, headers: { 'Accept': 'application/json' } })
        .then(function(r){ if (!r.ok) throw 0; f.reset(); f.classList.add('done'); if (window.dataLayer) dataLayer.push({event:'contact_form_sent'}); })
        .catch(function(){ location.href = 'mailto:matt@fountaincitystrategy.com'; });
    });
  });
})();
