(function () {
  if (document.getElementById('rc-fx-style')) return;

  var style = document.createElement('style');
  style.id = 'rc-fx-style';
  style.textContent =
    '#bgAsciiCanvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;opacity:.22}' +
    'main,footer{position:relative;z-index:1}' +
    '.rc-cursor{position:fixed;top:0;left:0;z-index:9999;pointer-events:none;transform:translate3d(-100px,-100px,0);display:none;align-items:center;justify-content:center;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:999px;background:var(--app,#12a58a);color:#000;font-family:var(--font-mono,"Geist Mono",ui-monospace,monospace);font-size:9px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;transition:width .24s cubic-bezier(.16,1,.3,1),height .24s cubic-bezier(.16,1,.3,1),margin .24s cubic-bezier(.16,1,.3,1),background-color .2s ease}' +
    '.rc-cursor.has-label{width:68px;height:28px;margin:-14px 0 0 -34px;background:var(--invert-bg,#101014);color:var(--invert-fg,#f2f1ee);border:1px solid var(--line-strong,rgba(128,128,128,.4))}' +
    '@media (hover:hover) and (pointer:fine){.rc-cursor{display:flex}}' +
    '@media (prefers-reduced-motion:reduce){#bgAsciiCanvas,.rc-cursor{display:none!important}}';
  document.head.appendChild(style);

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  /* Living ASCII Art Web Background */
  if (!document.getElementById('bgAsciiCanvas')) {
    var bg = document.createElement('canvas');
    bg.id = 'bgAsciiCanvas';
    bg.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(bg, document.body.firstChild);

    var ctx = bg.getContext('2d');
    var bw = 0, bh = 0, cols = 0, rows = 0;
    var chars = ['R', 'C', '0', 'x', ':', '/', '.', '+', '{', '}', '[', ']', '-'];
    function resizeBg() {
      bw = bg.width = window.innerWidth;
      bh = bg.height = window.innerHeight;
      cols = Math.ceil(bw / 28);
      rows = Math.ceil(bh / 28);
    }
    resizeBg();
    window.addEventListener('resize', resizeBg);
    var tick = 0;
    setInterval(function () {
      tick++;
      ctx.clearRect(0, 0, bw, bh);
      var t = document.documentElement.dataset.theme;
      var isDark = t === 'dark' || (!t && window.matchMedia('(prefers-color-scheme: dark)').matches);
      ctx.font = '11px "Geist Mono", ui-monospace, monospace';
      for (var r = 0; r < rows; r++) {
        for (var c = 0; c < cols; c++) {
          var wave = Math.sin((c * 0.35) + (r * 0.25) - tick * 0.12);
          if (wave > 0.35) {
            var ch = chars[(c * 3 + r * 7 + Math.floor(tick * 0.2)) % chars.length];
            var a = (wave - 0.35) * 0.38;
            ctx.fillStyle = (c + r + tick) % 29 === 0
              ? 'rgba(18, 165, 138, ' + Math.min(0.5, a * 1.5) + ')'
              : (isDark ? 'rgba(242,241,238,' + a + ')' : 'rgba(16,16,20,' + a + ')');
            ctx.fillText(ch, c * 28 + 8, r * 28 + 18);
          }
        }
      }
    }, 140);
  }

  /* Desktop Contextual Cursor */
  if (!document.getElementById('cursor') && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    var cursor = document.createElement('div');
    cursor.className = 'rc-cursor';
    cursor.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cursor);

    var mx = -100, my = -100, cx = -100, cy = -100;
    window.addEventListener('pointermove', function (e) { mx = e.clientX; my = e.clientY; });
    (function animCursor() {
      cx += (mx - cx) * 0.22;
      cy += (my - cy) * 0.22;
      cursor.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0)';
      requestAnimationFrame(animCursor);
    })();

    var links = document.querySelectorAll('a, button');
    for (var i = 0; i < links.length; i++) {
      (function (el) {
        var label = el.dataset.cursor;
        if (!label) {
          if (el.classList.contains('gcard') || el.classList.contains('card')) label = 'VIEW';
          else if (el.classList.contains('pcell')) label = 'OPEN';
          else if (el.classList.contains('btn')) label = 'GO';
          else if (el.classList.contains('navlink')) label = 'NAV';
          else if (el.tagName === 'A') label = 'OPEN';
        }
        if (!label) return;
        el.addEventListener('pointerenter', function () { cursor.textContent = label; cursor.classList.add('has-label'); });
        el.addEventListener('pointerleave', function () { cursor.textContent = ''; cursor.classList.remove('has-label'); });
      })(links[i]);
    }
  }
})();
