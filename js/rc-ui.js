(function(){
  function $(s, c){ return (c||document).querySelector(s); }
  function $$(s, c){ return Array.prototype.slice.call((c||document).querySelectorAll(s)); }
  function icon(name){
    var icons = {
      moon:'<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>',
      sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
      menu:'<path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>',
      x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'
    };
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[name]+'</svg>';
  }

  /* Theme toggle */
  var themeBtns = $$('.theme-btn');
  function effTheme(){
    var t = document.documentElement.dataset.theme;
    return t || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }
  function paintThemeBtns(){
    var dark = effTheme() === 'dark';
    themeBtns.forEach(function(b){ b.innerHTML = icon(dark ? 'sun' : 'moon'); });
  }
  themeBtns.forEach(function(b){
    b.addEventListener('click', function(){
      var next = effTheme() === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try{ localStorage.setItem('rc-theme', next); }catch(e){}
      paintThemeBtns();
    });
  });
  paintThemeBtns();

  /* Mobile menu */
  var menuBtn = $('#menuBtn'), mmenu = $('#mmenu');
  if(menuBtn && mmenu){
    function setMenu(open){
      mmenu.classList.toggle('open', open);
      mmenu.hidden = !open;
      menuBtn.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', open);
      menuBtn.innerHTML = icon(open ? 'x' : 'menu');
      document.body.style.overflow = open ? 'hidden' : '';
    }
    menuBtn.addEventListener('click', function(){ setMenu(!mmenu.classList.contains('open')); });
    $$('#mmenu a').forEach(function(a){ a.addEventListener('click', function(){ setMenu(false); }); });
  }

  /* Reveal observer */
  var revealEls = $$('[data-reveal]');
  if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
    }, {threshold:.06, rootMargin:'0px 0px -4% 0px'});
    revealEls.forEach(function(el){ io.observe(el); });
  }else{
    revealEls.forEach(function(el){ el.classList.add('in'); });
  }

  /* Filterable grid (blogs.html & tryhackme.html) */
  var searchEl = $('#search');
  var tagBtns = $$('.tag-btn');
  var cards = $$('[data-filter-card]');
  var activeTag = '';
  function applyFilters(){
    if(!cards.length) return;
    var q = searchEl ? searchEl.value.trim().toLowerCase() : '';
    cards.forEach(function(card){
      var text = (card.textContent + ' ' + (card.dataset.tags || '')).toLowerCase();
      var tags = (card.dataset.tags || '').toLowerCase();
      var matchQ = !q || text.indexOf(q) !== -1;
      var matchT = !activeTag || tags.indexOf(activeTag) !== -1;
      card.classList.toggle('is-hidden', !(matchQ && matchT));
    });
  }
  if(searchEl) searchEl.addEventListener('input', applyFilters);
  tagBtns.forEach(function(btn){
    btn.addEventListener('click', function(){
      var t = btn.dataset.tag || '';
      activeTag = (activeTag === t) ? '' : t;
      tagBtns.forEach(function(b){ b.classList.toggle('active', b.dataset.tag === activeTag); });
      applyFilters();
    });
  });

  /* Copy buttons */
  function doCopy(val, btn){
    if(!val) return;
    var done = function(){
      var old = btn.textContent;
      btn.textContent = 'Copied';
      setTimeout(function(){ btn.textContent = old; }, 1400);
    };
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(val).then(done);
    }else{
      var ta = document.createElement('textarea');
      ta.value = val; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try{ document.execCommand('copy'); }catch(e){}
      document.body.removeChild(ta); done();
    }
  }
  $$('[data-copy-val]').forEach(function(btn){
    btn.addEventListener('click', function(){ doCopy(btn.getAttribute('data-copy-val'), btn); });
  });
  $$('[data-copy]').forEach(function(btn){
    btn.addEventListener('click', function(){
      var sel = btn.getAttribute('data-copy');
      var target = sel ? document.querySelector(sel) : null;
      if(target) doCopy(target.textContent.trim(), btn);
    });
  });

  /* Prose View-image buttons (cs_shortnotes) & generic Copy buttons */
  $$('.prose button[data-src]').forEach(function(btn){
    btn.addEventListener('click', function(){
      var src = btn.getAttribute('data-src');
      if(src) window.open(src, '_blank', 'noopener');
    });
  });
  $$('.prose button').forEach(function(btn){
    if(btn.hasAttribute('data-copy') || btn.hasAttribute('data-copy-val') || btn.hasAttribute('data-src')) return;
    if(btn.textContent.trim().toLowerCase() === 'copy'){
      btn.addEventListener('click', function(){
        var box = btn.closest('div, article, section');
        var code = box ? box.querySelector('pre, code') : null;
        if(code) doCopy(code.textContent.trim(), btn);
      });
    }
  });
})();
