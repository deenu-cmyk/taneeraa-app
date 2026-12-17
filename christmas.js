/* ============ TANEERAA — CHRISTMAS SALE SCRIPT ============
   Add before </body>:  <script src="christmas.js"></script>
   Change SALE_END to the exact moment the sale finishes. */
(function () {
  var SALE_END = new Date('2026-12-26T00:00:00+05:30');   // ends midnight after Christmas Day (IST)
  var CODE = 'XMAS';

  /* ---- Countdown ---- */
  var d = document.getElementById('xcD'), h = document.getElementById('xcH'),
      m = document.getElementById('xcM'), s = document.getElementById('xcS'),
      banner = document.getElementById('xmasBanner'), timer;
  function pad(n) { return String(n).padStart(2, '0'); }
  function tick() {
    var left = SALE_END - new Date();
    if (left <= 0) { endSale(); return; }
    if (!d) return;
    d.textContent = pad(Math.floor(left / 864e5));
    h.textContent = pad(Math.floor(left / 36e5) % 24);
    m.textContent = pad(Math.floor(left / 6e4) % 60);
    s.textContent = pad(Math.floor(left / 1e3) % 60);
  }
  function endSale() {
    clearInterval(timer);
    if (banner) {
      banner.classList.add('xmas-ended');
      var t = banner.querySelector('.xmas-copy h2'); if (t) t.innerHTML = 'Christmas Sale <em>has ended</em>';
      var p = banner.querySelector('.xmas-copy p'); if (p) p.textContent = 'Thank you for celebrating with Taneeraa. Happy holidays!';
    }
    var snow = document.getElementById('xmasSnow'); if (snow) snow.remove();
  }
  tick(); timer = setInterval(tick, 1000);

  /* ---- Copy code ---- */
  window.copyXmasCode = function () {
    var done = function () { (window.showToast || alert)('Code ' + CODE + ' copied! Apply it at checkout 🎄'); };
    if (navigator.clipboard) navigator.clipboard.writeText(CODE).then(done, done); else done();
  };

  /* ---- Snow (skipped for reduced-motion users / after sale ends) ---- */
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || new Date() >= SALE_END) return;
  var box = document.createElement('div'); box.id = 'xmasSnow'; box.setAttribute('aria-hidden', 'true');
  var count = window.innerWidth < 700 ? 18 : 34;
  for (var i = 0; i < count; i++) {
    var f = document.createElement('span');
    f.textContent = i % 3 ? '❄' : '•';
    f.style.left = Math.random() * 100 + 'vw';
    f.style.fontSize = (8 + Math.random() * 14) + 'px';
    f.style.opacity = (0.45 + Math.random() * 0.5).toFixed(2);
    f.style.animationDuration = (9 + Math.random() * 11) + 's';
    f.style.animationDelay = (-Math.random() * 18) + 's';
    f.style.setProperty('--dx', (Math.random() * 120 - 60) + 'px');
    box.appendChild(f);
  }
  document.body.appendChild(box);
})();
