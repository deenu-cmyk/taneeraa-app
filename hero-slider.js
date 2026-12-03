/* Taneeraa hero slider  -  Mystery Jewellery Jar (Christmas) + Festive Earrings
   ---------------------------------------------------------------------------
   HOW TO USE (one line, just before </body> in index.html):
       <script src="hero-slider.js"></script>

   This file REPLACES the slider that is already built into index.html, so you will
   not get two sliders. It keeps id="home" so your "Home" menu link still works.

   IMAGES (put them in the "assets" folder):
     assets/slide-jar.jpg       -> photo of the Mystery Jewellery Jar (square works best)
     assets/slide-earrings.jpg  -> photo of the earrings
   If a picture is missing, a gold placeholder is shown instead, so nothing breaks.

   Want different text, dates or a code? Edit the SLIDES section in the HTML below.
*/
(function () {
  function init() {
    if (document.getElementById('tnSlider')) return; // already loaded

    /* ---------- fonts (script font for the Christmas title) ---------- */
    var fl = document.createElement('link');
    fl.rel = 'stylesheet';
    fl.href = 'https://fonts.googleapis.com/css2?family=Great+Vibes&family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Jost:wght@400;500;600&display=swap';
    document.head.appendChild(fl);

    /* ---------- styles ---------- */
    var css = `
    .tn{padding:22px 0 8px;background:#FFF8F5}
    .tn-wrap{max-width:1280px;margin:0 auto;padding:0 20px}
    .tn-frame{position:relative;height:520px;border-radius:28px;overflow:hidden;box-shadow:0 24px 56px rgba(40,20,28,.22);background:#14472E}
    .tn-slide{position:absolute;inset:0;display:grid;grid-template-columns:1.05fr .95fr;align-items:center;opacity:0;visibility:hidden;transition:opacity .9s ease,visibility .9s}
    .tn-slide.on{opacity:1;visibility:visible;z-index:1}
    .tn-text{position:relative;z-index:3;padding:0 20px 0 68px}
    .tn-art{position:relative;z-index:2;height:100%;display:flex;align-items:center;justify-content:center;padding:26px 56px 30px 10px}

    /* ===== Slide 1: Christmas Mystery Jar ===== */
    .tn-xmas{color:#FBEFD5;font-family:'Jost',sans-serif;
      background:
        radial-gradient(620px 380px at 82% 18%,rgba(246,215,154,.26),transparent 65%),
        radial-gradient(520px 420px at 0% 105%,rgba(178,34,52,.32),transparent 62%),
        linear-gradient(135deg,#0E3623 0%,#1C5738 55%,#13442C 100%)}
    .tn-xmas::before{content:"";position:absolute;inset:0;z-index:0;pointer-events:none;opacity:.9;
      background:
        radial-gradient(circle at 12% 22%,rgba(255,226,150,.55) 0 3px,transparent 4px),
        radial-gradient(circle at 30% 82%,rgba(255,226,150,.4) 0 2px,transparent 3px),
        radial-gradient(circle at 55% 12%,rgba(255,226,150,.5) 0 2.5px,transparent 3.5px),
        radial-gradient(circle at 64% 70%,rgba(255,226,150,.35) 0 2px,transparent 3px),
        radial-gradient(circle at 92% 46%,rgba(255,226,150,.5) 0 3px,transparent 4px),
        radial-gradient(circle at 74% 92%,rgba(255,226,150,.4) 0 2px,transparent 3px)}
    .tn-snow{position:absolute;inset:0;z-index:1;pointer-events:none;overflow:hidden}
    .tn-snow i{position:absolute;top:-12px;border-radius:50%;background:rgba(255,255,255,.85);animation:tnFall linear infinite}
    @keyframes tnFall{to{transform:translate3d(var(--dx,20px),560px,0)}}
    .tn-eyebrow{display:inline-flex;align-items:center;gap:10px;font-size:12px;font-weight:600;letter-spacing:.26em;text-transform:uppercase;color:#F2D58F;margin-bottom:6px}
    .tn-eyebrow::before,.tn-eyebrow::after{content:"";width:26px;height:1px;background:rgba(242,213,143,.7)}
    .tn-script{font-family:'Great Vibes','Brush Script MT',cursive;font-weight:400;font-size:76px;line-height:.98;margin:2px 0 8px;
      background:linear-gradient(180deg,#FBE7AE 0%,#E4B55E 100%);-webkit-background-clip:text;background-clip:text;color:transparent;
      filter:drop-shadow(0 3px 10px rgba(0,0,0,.28))}
    .tn-script span{display:block}
    .tn-tagline{font-family:'Cormorant Garamond',serif;font-size:23px;font-style:italic;color:#FBEFD5;margin-bottom:16px}
    .tn-feats{display:flex;flex-direction:column;gap:11px;margin-bottom:22px}
    .tn-feats li{display:flex;align-items:center;gap:13px;font-size:14.5px;color:#F6E6BF;list-style:none}
    .tn-feats .ico{width:38px;height:38px;border-radius:50%;border:1.5px solid rgba(242,213,143,.75);display:grid;place-items:center;flex-shrink:0;background:rgba(255,255,255,.05)}
    .tn-feats svg{width:19px;height:19px;fill:none;stroke:#F2D58F;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
    .tn-row{display:flex;align-items:center;gap:18px;flex-wrap:wrap}
    .tn-btn{display:inline-flex;align-items:center;gap:9px;border:none;cursor:pointer;font-family:'Jost',sans-serif;font-weight:600;font-size:13px;letter-spacing:.14em;text-transform:uppercase;padding:16px 32px;border-radius:40px;transition:transform .2s,box-shadow .2s,filter .2s}
    .tn-btn:hover{transform:translateY(-2px)}
    .tn-btn svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
    .tn-btn-gold{background:linear-gradient(135deg,#F7DE9E,#D9A646);color:#3A1C12;box-shadow:0 12px 26px rgba(0,0,0,.35)}
    .tn-btn-gold:hover{filter:brightness(1.06);box-shadow:0 16px 32px rgba(0,0,0,.42)}
    .tn-chip{font-size:13px;color:#F6E6BF;border:1px dashed rgba(242,213,143,.6);border-radius:30px;padding:9px 16px;background:rgba(255,255,255,.05)}
    .tn-chip b{color:#F7DE9E;letter-spacing:.06em}

    .tn-jar{position:relative;height:100%;max-height:420px;aspect-ratio:1/1.08;border-radius:210px 210px 26px 26px;border:5px solid #EBCB84;overflow:hidden;
      background:linear-gradient(160deg,#2B6B47,#123E28);box-shadow:0 28px 60px rgba(0,0,0,.45)}
    .tn-jar img{width:100%;height:100%;object-fit:cover;display:block}
    .tn-ring{position:absolute;height:100%;max-height:420px;aspect-ratio:1/1.08;border-radius:210px 210px 26px 26px;border:1.5px solid rgba(242,213,143,.7);transform:translate(16px,16px);pointer-events:none}
    .tn-artbox{position:relative;height:100%;max-height:430px;display:flex;align-items:center;justify-content:center}
    .tn-note{position:absolute;left:-54px;top:26px;z-index:4;width:178px;background:#FFF6E4;color:#9A1B2C;border-radius:8px;padding:14px 12px 12px;text-align:center;transform:rotate(-6deg);
      box-shadow:0 14px 28px rgba(0,0,0,.35);font-family:'Great Vibes',cursive;font-size:23px;line-height:1.05;border-top:6px solid #B3202F}
    .tn-note small{display:block;font-family:'Jost',sans-serif;font-size:10px;letter-spacing:.18em;text-transform:uppercase;color:#7A5A44;margin-top:6px}
    .tn-badge{position:absolute;right:-26px;bottom:34px;z-index:4;width:112px;height:112px;border-radius:50%;background:radial-gradient(circle at 30% 25%,#D93A4B,#9E1627);border:3px solid #EBCB84;color:#FFF3D6;
      display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;box-shadow:0 14px 30px rgba(0,0,0,.4);transform:rotate(8deg)}
    .tn-badge b{font-family:'Cormorant Garamond',serif;font-size:40px;line-height:1;font-weight:700}
    .tn-badge span{font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;font-weight:600;margin-top:2px}

    /* ===== Slide 2: Festive earrings (rose theme) ===== */
    .tn-rose{color:#3B1F2B;font-family:'Jost',sans-serif;
      background:radial-gradient(520px 320px at 82% 15%,rgba(255,255,255,.85),transparent 65%),linear-gradient(110deg,#FFF3F1 0%,#FADBD9 45%,#F2B3B1 100%)}
    .tn-rose .tn-eyebrow{color:#A8645C}
    .tn-rose .tn-eyebrow::before,.tn-rose .tn-eyebrow::after{background:rgba(168,100,92,.6)}
    .tn-h2{font-family:'Cormorant Garamond',serif;font-weight:600;font-size:56px;line-height:1.05;margin:4px 0 12px;color:#3B1F2B}
    .tn-h2 em{color:#B0606C}
    .tn-desc{font-size:15.5px;line-height:1.7;color:#5E4350;max-width:450px;margin-bottom:22px}
    .tn-offer{display:inline-block;min-width:140px;text-align:center;overflow:hidden;border-radius:20px;padding:12px 20px 0;color:#F6D79A;background:linear-gradient(150deg,#5B2A45,#8E3F66);box-shadow:0 12px 28px rgba(91,42,69,.32)}
    .tn-offer small{display:block;font-size:11.5px;letter-spacing:.22em;text-transform:uppercase;font-weight:600;color:#F4D9A6}
    .tn-offer b{display:block;font-family:'Cormorant Garamond',serif;font-size:52px;line-height:1;color:#F6D79A}
    .tn-offer b sup{font-size:24px;vertical-align:top;position:relative;top:5px}
    .tn-offer span{display:block;margin:10px -20px 0;padding:7px 10px;background:linear-gradient(90deg,#E4B65E,#F8E0A0,#E4B65E);color:#4A2B38;font-weight:700;letter-spacing:.07em;font-size:11px;text-transform:uppercase}
    .tn-btn-dark{background:#4A2B38;color:#FFF3EE;box-shadow:0 10px 24px rgba(74,43,56,.3)}
    .tn-btn-dark:hover{background:#2E1822}
    .tn-pic{height:100%;max-height:420px;aspect-ratio:1/1.05;border-radius:210px 210px 26px 26px;border:6px solid #fff;overflow:hidden;background:linear-gradient(160deg,#F7D5D2,#E9A9A8);box-shadow:0 26px 56px rgba(120,60,70,.3)}
    .tn-pic img{width:100%;height:100%;object-fit:cover;display:block}

    /* ===== Controls ===== */
    .tn-arrow{position:absolute;top:50%;transform:translateY(-50%);z-index:6;width:48px;height:48px;border-radius:50%;border:none;background:rgba(255,255,255,.9);box-shadow:0 8px 22px rgba(0,0,0,.25);display:grid;place-items:center;cursor:pointer;transition:background .2s,transform .2s}
    .tn-arrow:hover{background:#fff;transform:translateY(-50%) scale(1.08)}
    .tn-arrow svg{width:22px;height:22px;fill:none;stroke:#3B1F2B;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
    .tn-prev{left:16px}.tn-next{right:16px}
    .tn-dots{position:absolute;left:0;right:0;bottom:16px;z-index:6;display:flex;justify-content:center;gap:9px;pointer-events:none}
    .tn-dots button{width:10px;height:10px;border-radius:10px;border:none;background:rgba(255,255,255,.5);cursor:pointer;padding:0;pointer-events:auto;transition:width .3s,background .3s}
    .tn-dots button.on{width:30px;background:#F2D58F}
    .tn :focus-visible{outline:2px solid #F2D58F;outline-offset:3px}

    /* ===== Tablet ===== */
    @media(max-width:1000px){
      .tn-text{padding-left:44px}
      .tn-script{font-size:60px}
      .tn-h2{font-size:44px}
      .tn-art{padding-right:40px}
      .tn-note{left:-30px;width:150px;font-size:20px}
      .tn-badge{right:-14px;width:96px;height:96px}
      .tn-badge b{font-size:34px}
    }
    /* ===== Mobile ===== */
    @media(max-width:760px){
      .tn{padding-top:14px}
      .tn-frame{height:740px;border-radius:20px}
      .tn-slide{display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start}
      .tn-text{padding:26px 22px 0;text-align:center}
      .tn-eyebrow{font-size:10.5px;letter-spacing:.2em}
      .tn-eyebrow::before,.tn-eyebrow::after{width:16px}
      .tn-script{font-size:50px}
      .tn-tagline{font-size:19px;margin-bottom:12px}
      .tn-feats{gap:8px;margin-bottom:16px;align-items:center}
      .tn-feats li{font-size:13px}
      .tn-feats .ico{width:32px;height:32px}
      .tn-feats svg{width:16px;height:16px}
      .tn-row{justify-content:center;gap:12px}
      .tn-btn{padding:14px 26px;font-size:12px}
      .tn-chip{display:none}
      .tn-h2{font-size:36px}
      .tn-desc{font-size:14px;line-height:1.6;margin:0 auto 16px}
      .tn-offer b{font-size:40px}
      .tn-art{flex:1;min-height:0;padding:14px 20px 44px;height:auto}
      .tn-artbox{max-height:none}
      .tn-jar,.tn-pic,.tn-ring{max-height:100%}
      .tn-note{left:-8px;top:14px;width:118px;font-size:16px;padding:9px 8px 8px}
      .tn-note small{display:none}
      .tn-badge{right:-4px;bottom:12px;width:76px;height:76px;border-width:2px}
      .tn-badge b{font-size:26px}.tn-badge span{font-size:8.5px}
      .tn-arrow{width:38px;height:38px;top:62%}
      .tn-arrow:hover{transform:translateY(-50%) scale(1.06)}
      .tn-prev{left:10px}.tn-next{right:10px}
      .tn-dots{bottom:16px}
    }
    @media(max-width:400px){.tn-frame{height:790px}}
    @media(prefers-reduced-motion:reduce){.tn-slide{transition:none}.tn-snow{display:none}}`;

    /* ---------- icons ---------- */
    var ic = {
      gift: '<svg viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13"/><path d="M12 8C10 4 6 4.5 7 7c.5 1.2 3 1 5 1zM12 8c2-4 6-3.5 5-1-.5 1.2-3 1-5 1z"/></svg>',
      gem: '<svg viewBox="0 0 24 24"><path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M9 3l3 6 3-6M12 21L9 9M12 21l3-12"/></svg>',
      smile: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8 14.5c1 1.6 2.4 2.4 4 2.4s3-.8 4-2.4M9 9.5h.01M15 9.5h.01"/></svg>',
      arrow: '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
      left: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
      right: '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>'
    };

    /* ---------- SLIDES (edit text here) ---------- */
    var html = `
    <div class="tn-wrap">
     <div class="tn-frame" id="tnFrame" role="region" aria-roledescription="carousel" aria-label="Featured offers">

      <!-- SLIDE 1: Christmas Mystery Jewellery Jar -->
      <article class="tn-slide tn-xmas on" aria-hidden="false" aria-label="Slide 1 of 2">
        <div class="tn-snow" aria-hidden="true"></div>
        <div class="tn-text">
          <span class="tn-eyebrow">Christmas Special</span>
          <h2 class="tn-script"><span>Mystery</span><span>Jewellery Jar</span></h2>
          <p class="tn-tagline">A surprise filled with sparkle &amp; joy!</p>
          <ul class="tn-feats">
            <li><span class="ico">${ic.gift}</span>Perfect for Secret Santa</li>
            <li><span class="ico">${ic.gem}</span>A blend of elegant jewellery</li>
            <li><span class="ico">${ic.smile}</span>A gift that brings a smile</li>
          </ul>
          <div class="tn-row">
            <button type="button" class="tn-btn tn-btn-gold" data-go="jar">Shop the Jar ${ic.arrow}</button>
            <span class="tn-chip">Make this Christmas extra special!</span>
          </div>
        </div>
        <div class="tn-art">
          <div class="tn-artbox">
            <div class="tn-ring" aria-hidden="true"></div>
            <div class="tn-jar"><img src="assets/slide-jar.jpg" alt="Mystery Jewellery Jar filled with sparkling handmade jewellery, tied with a red ribbon" width="1000" height="1000"></div>
            <div class="tn-note" aria-hidden="true">Gift your Secret Santa something truly special!</div>
            <div class="tn-badge" aria-hidden="true"><b>20</b><span>Pieces</span></div>
          </div>
        </div>
      </article>

      <!-- SLIDE 2: Festive earrings -->
      <article class="tn-slide tn-rose" aria-hidden="true" aria-label="Slide 2 of 2">
        <div class="tn-text">
          <span class="tn-eyebrow">Festive Season Special</span>
          <h2 class="tn-h2">Elegant earrings,<br><em>made by hand</em></h2>
          <p class="tn-desc">Golden finishes, sparkling stones and pearl drops, crafted with love, beautifully packed and ready to gift.</p>
          <div class="tn-row">
            <div class="tn-offer"><small>Flat</small><b>10<sup>%</sup></b><span>Use code FEST</span></div>
            <button type="button" class="tn-btn tn-btn-dark" data-go="products">Shop Now ${ic.arrow}</button>
          </div>
        </div>
        <div class="tn-art">
          <div class="tn-pic"><img src="assets/slide-earrings.jpg" alt="Handmade golden earrings with pearl drops" width="1000" height="1000" loading="lazy"></div>
        </div>
      </article>

      <button type="button" class="tn-arrow tn-prev" aria-label="Previous slide">${ic.left}</button>
      <button type="button" class="tn-arrow tn-next" aria-label="Next slide">${ic.right}</button>
      <div class="tn-dots" role="tablist" aria-label="Choose slide">
        <button type="button" class="on" role="tab" aria-label="Slide 1"></button>
        <button type="button" role="tab" aria-label="Slide 2"></button>
      </div>
     </div>
    </div>`;

    /* ---------- put it on the page (replaces the old built-in slider) ---------- */
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    var sec = document.createElement('section');
    sec.className = 'tn';
    sec.id = 'tnSlider';
    sec.innerHTML = html;

    var old = document.getElementById('home');
    if (old && old.parentNode) {
      old.parentNode.insertBefore(sec, old);
      old.parentNode.removeChild(old);
    } else {
      var hdr = document.querySelector('header');
      if (hdr && hdr.parentNode) hdr.parentNode.insertBefore(sec, hdr.nextSibling);
      else document.body.insertBefore(sec, document.body.firstChild);
    }
    sec.id = 'home'; // keeps the "Home" menu link working
    sec.setAttribute('data-tn', '1');

    var frame = sec.querySelector('.tn-frame');
    var slides = Array.prototype.slice.call(frame.querySelectorAll('.tn-slide'));
    var dots = Array.prototype.slice.call(frame.querySelectorAll('.tn-dots button'));
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- missing-picture fallback ---------- */
    Array.prototype.forEach.call(frame.querySelectorAll('.tn-jar img,.tn-pic img'), function (img) {
      img.addEventListener('error', function () { img.style.display = 'none'; });
    });

    /* ---------- falling snow (Christmas slide only) ---------- */
    if (!reduce) {
      var snow = frame.querySelector('.tn-snow');
      for (var s = 0; s < 22; s++) {
        var f = document.createElement('i');
        var size = 3 + Math.random() * 4;
        f.style.cssText = 'left:' + (Math.random() * 100).toFixed(1) + '%;width:' + size.toFixed(1) + 'px;height:' + size.toFixed(1) +
          'px;opacity:' + (0.35 + Math.random() * 0.5).toFixed(2) + ';animation-duration:' + (7 + Math.random() * 8).toFixed(1) +
          's;animation-delay:-' + (Math.random() * 12).toFixed(1) + 's;--dx:' + (Math.random() * 60 - 30).toFixed(0) + 'px';
        snow.appendChild(f);
      }
    }

    /* ---------- slider logic ---------- */
    var cur = 0, timer = null;
    function go(n) {
      cur = (n + slides.length) % slides.length;
      slides.forEach(function (sl, k) {
        sl.classList.toggle('on', k === cur);
        sl.setAttribute('aria-hidden', k === cur ? 'false' : 'true');
      });
      dots.forEach(function (d, k) {
        d.classList.toggle('on', k === cur);
        d.setAttribute('aria-selected', k === cur ? 'true' : 'false');
      });
      var nx = slides[(cur + 1) % slides.length].querySelector('img');
      if (nx) nx.loading = 'eager';
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function start() { if (reduce) return; stop(); timer = setInterval(function () { go(cur + 1); }, 6500); }

    frame.querySelector('.tn-prev').addEventListener('click', function () { go(cur - 1); start(); });
    frame.querySelector('.tn-next').addEventListener('click', function () { go(cur + 1); start(); });
    dots.forEach(function (d, k) { d.addEventListener('click', function () { go(k); start(); }); });
    frame.addEventListener('mouseenter', stop);
    frame.addEventListener('mouseleave', start);
    frame.addEventListener('focusin', stop);
    frame.addEventListener('focusout', start);
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
    frame.setAttribute('tabindex', '0');
    frame.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { go(cur - 1); start(); }
      if (e.key === 'ArrowRight') { go(cur + 1); start(); }
    });
    var x0 = null;
    frame.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; stop(); }, { passive: true });
    frame.addEventListener('touchend', function (e) {
      if (x0 !== null) {
        var dx = e.changedTouches[0].clientX - x0;
        if (Math.abs(dx) > 40) go(dx < 0 ? cur + 1 : cur - 1);
      }
      x0 = null; start();
    });

    /* ---------- buttons ---------- */
    function toProducts() {
      var p = document.getElementById('products');
      if (p) p.scrollIntoView({ behavior: 'smooth' });
    }
    Array.prototype.forEach.call(frame.querySelectorAll('[data-go]'), function (b) {
      b.addEventListener('click', function () {
        var t = b.getAttribute('data-go');
        if (t === 'jar') {
          // searches products with "jar" in the name/description (works for "Mystery Jewellery Jar")
          if (window.slideSearch) window.slideSearch('jar');
          else if (window.filterByCategory) window.filterByCategory('Jewellery Jars');
          else toProducts();
        } else {
          toProducts();
        }
      });
    });

    start();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
