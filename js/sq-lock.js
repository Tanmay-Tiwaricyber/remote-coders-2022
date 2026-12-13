(function () {
  'use strict';

  var UNLOCK_AT = new Date(2027, 0, 1, 0, 0, 0, 0).getTime();
  if (Date.now() >= UNLOCK_AT) return;

  var main = document.getElementById('main') || document.querySelector('main');
  if (!main) return;

  var h1 = main.querySelector('h1');
  var roomTitle = (h1 && h1.textContent.trim()) || document.title.split('—')[0].trim() || 'Sidequest Writeup';
  var thmAnchor = document.querySelector('a[href*="tryhackme.com/room/"]');
  var thmUrl = thmAnchor ? thmAnchor.href : '';

  var style = document.createElement('style');
  style.textContent = [
    '.sq-lock-wrap{max-width:1280px;margin:0 auto;border-left:1px solid var(--line);border-right:1px solid var(--line);min-height:calc(100vh - 140px);display:flex;align-items:center;justify-content:center;padding:48px 24px}',
    '.sq-lock-card{width:100%;max-width:720px;border:1px solid var(--line-strong);background:var(--bg-raised,var(--bg));padding:36px 28px;text-align:center}',
    '@media(min-width:768px){.sq-lock-card{padding:52px 44px}}',
    '.sq-lock-pill{display:inline-flex;align-items:center;gap:8px;font-family:var(--font-mono);font-size:11px;font-weight:700;letter-spacing:.15em;text-transform:uppercase;padding:5px 12px;border:1px solid color-mix(in srgb,var(--app,#12a58a) 45%,transparent);background:color-mix(in srgb,var(--app,#12a58a) 12%,transparent);color:var(--app-ink,#12a58a)}',
    '.sq-lock-title{margin-top:20px;font-family:var(--font-display);font-weight:600;font-size:clamp(28px,4vw,44px);line-height:1.08;letter-spacing:-.03em;color:var(--ink-strong)}',
    '.sq-lock-desc{margin:14px auto 0;max-width:520px;font-size:15px;line-height:1.65;color:var(--muted)}',
    '.sq-lock-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:var(--line);border:1px solid var(--line);margin-top:28px}',
    '.sq-lock-cell{background:var(--bg);padding:18px 8px}',
    '.sq-lock-num{font-family:var(--font-mono);font-size:clamp(24px,4vw,38px);font-weight:700;line-height:1;color:var(--ink-strong)}',
    '.sq-lock-lbl{margin-top:8px;font-family:var(--font-mono);font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:var(--faint)}',
    '.sq-lock-actions{margin-top:28px;display:flex;flex-wrap:wrap;gap:12px;justify-content:center}'
  ].join('\n');
  document.head.appendChild(style);

  var prevDisplay = main.style.display;
  main.style.display = 'none';

  var wrap = document.createElement('section');
  wrap.className = 'sq-lock-wrap';
  wrap.setAttribute('aria-live', 'polite');
  wrap.innerHTML = [
    '<div class="sq-lock-card">',
    '  <span class="sq-lock-pill">',
    '    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    '    Writeup Locked &middot; Unlocks 1 Jan 2027',
    '  </span>',
    '  <h2 class="sq-lock-title"></h2>',
    '  <p class="sq-lock-desc">To keep Advent of Cyber 2026 Sidequests fair during the live event, this writeup is locked until <strong>1 January 2027 (00:00)</strong> and will open automatically when the timer reaches zero.</p>',
    '  <div class="sq-lock-grid">',
    '    <div class="sq-lock-cell"><div class="sq-lock-num" id="sqDays">00</div><div class="sq-lock-lbl">Days</div></div>',
    '    <div class="sq-lock-cell"><div class="sq-lock-num" id="sqHours">00</div><div class="sq-lock-lbl">Hours</div></div>',
    '    <div class="sq-lock-cell"><div class="sq-lock-num" id="sqMins">00</div><div class="sq-lock-lbl">Minutes</div></div>',
    '    <div class="sq-lock-cell"><div class="sq-lock-num" id="sqSecs">00</div><div class="sq-lock-lbl">Seconds</div></div>',
    '  </div>',
    '  <div class="sq-lock-actions">',
    '    <a class="btn btn-primary" href="../aocsidequest2026.html">&larr; Back to Sidequests Hub</a>',
    thmUrl ? '    <a class="btn btn-outline" href="' + thmUrl + '" target="_blank" rel="noopener">Open TryHackMe Room &#8599;</a>' : '',
    '  </div>',
    '</div>'
  ].join('');
  wrap.querySelector('.sq-lock-title').textContent = roomTitle;

  main.parentNode.insertBefore(wrap, main);

  function pad(n) { return n < 10 ? '0' + n : String(n); }
  var dEl = document.getElementById('sqDays');
  var hEl = document.getElementById('sqHours');
  var mEl = document.getElementById('sqMins');
  var sEl = document.getElementById('sqSecs');

  function tick() {
    var diff = UNLOCK_AT - Date.now();
    if (diff <= 0) {
      clearInterval(timer);
      wrap.remove();
      main.style.display = prevDisplay;
      return;
    }
    var totalSec = Math.floor(diff / 1000);
    var days = Math.floor(totalSec / 86400);
    var hours = Math.floor((totalSec % 86400) / 3600);
    var mins = Math.floor((totalSec % 3600) / 60);
    var secs = totalSec % 60;
    dEl.textContent = pad(days);
    hEl.textContent = pad(hours);
    mEl.textContent = pad(mins);
    sEl.textContent = pad(secs);
  }

  tick();
  var timer = setInterval(tick, 1000);
})();
