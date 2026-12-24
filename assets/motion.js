// Fountain City Strategy motion layer: scroll reveals, headline word reveals,
// staggered grids, counting stats, and a tightening nav.
(function(){
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;
  if (!('IntersectionObserver' in window)) return;
  root.classList.add('motion');

  // Split headlines into masked words
  function split(el){
    var i = 0;
    (function walk(node){
      Array.prototype.slice.call(node.childNodes).forEach(function(n){
        if (n.nodeType === 3){
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function(part){
            if (!part) return;
            if (/^\s+$/.test(part)){ frag.appendChild(document.createTextNode(part)); return; }
            var w = document.createElement('span'); w.className = 'w';
            var s = document.createElement('span'); s.textContent = part; s.style.setProperty('--i', i++);
            w.appendChild(s); frag.appendChild(w);
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1){ walk(n); }
      });
    })(el);
    el.classList.add('split');
  }

  var singles = '.label, h2, h3, p, .actions, .email, .social, .mark, .portrait, figure, .note, .brands p, .rule, .case, .cform';
  var groups = [
    '.services .grid', '.visibility ol', '.work .cards', '.principles .grid',
    '.facts', '.stats', '.mgrid', '.wins', '.evlist', '.pcards', '.proof .nums', '.terms', '.pains', '.altgrid', '.offer .steps'
  ];
  var targets = [];

  document.querySelectorAll('main section').forEach(function(sec){
    var hero = sec.classList.contains('hero');
    var step = 0;
    sec.querySelectorAll('h1').forEach(function(h){ split(h); h.style.setProperty('--d', '.1s'); targets.push(h); });
    sec.querySelectorAll(singles).forEach(function(el){
      if (el.closest('[data-reveal]') || groups.some(function(g){ return el.closest(g); })) return;
      el.setAttribute('data-reveal', '');
      el.style.setProperty('--d', ((hero ? .15 : 0) + Math.min(step, 3) * .04) + 's');
      step++;
      targets.push(el);
    });
    groups.forEach(function(g){
      sec.querySelectorAll(g).forEach(function(box){
        Array.prototype.forEach.call(box.children, function(child, n){
          child.setAttribute('data-reveal', '');
          child.style.setProperty('--d', (Math.min(n, 4) * .05) + 's');
          targets.push(child);
        });
      });
    });
  });

  // Count up big numbers on the Results page
  function countUp(el){
    var raw = el.textContent;
    var m = raw.match(/^([^\d]*)([\d,]+)(.*)$/);
    if (!m || reduce || /→|\//.test(raw) || /^[.]/.test(m[3]) || /\d/.test(m[3])) return;
    var end = parseInt(m[2].replace(/,/g, ''), 10), start = null, dur = 1400;
    function tick(t){
      if (!start) start = t;
      var p = Math.min((t - start) / dur, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = m[1] + Math.round(end * e).toLocaleString('en-US') + m[3];
      if (p < 1) requestAnimationFrame(tick); else el.textContent = raw;
    }
    requestAnimationFrame(tick);
  }

  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if (!en.isIntersecting) return;
      en.target.classList.add('in');
      en.target.querySelectorAll && en.target.querySelectorAll('.big, .mgrid strong, .wins strong, .evnum').forEach(countUp);
      if (en.target.matches('.big, .evnum')) countUp(en.target);
      io.unobserve(en.target);
    });
  }, { rootMargin: '0px 0px 10% 0px', threshold: 0 });
  void document.body.offsetHeight; // flush styles so the hidden state registers
  // Wait two frames so the hidden state paints before anything reveals
  requestAnimationFrame(function(){ requestAnimationFrame(function(){
    targets.forEach(function(t){ io.observe(t); });
  }); });

  // Nav tightens after the first scroll
  var nav = document.querySelector('header.nav');
  function onScroll(){ if (nav) nav.classList.toggle('scrolled', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
})();
