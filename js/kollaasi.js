// ============================================================
//  ETUSIVUN KOHDEKOLLAASI: kohdekuvat leijuvat kahdessa kerroksessa.
//  Takana pienet, sumennetut kuvat, edessä terävät eri kokoiset kortit.
//  Pinta liukuu itsestään hitaasti vasemmalle, ja sitä voi raahata
//  hiirellä tai sormella. Takakerros liikkuu puolella nopeudella,
//  jolloin syntyy syvyysvaikutelma. Sivun vieritys ei liikuta kuvia.
//  Kuvat tulevat data/referenssit.js:stä (kohteet, joilla on kuva).
//  Pienet kuvat: <nimi>-560-web.jpg kohteen kuvan vierestä.
// ============================================================

(function () {
  const el = document.querySelector('[data-kollaasi]');
  const kohteet = (window.REFERENSSIT || []).filter(k => /-web\.jpg$/.test(k.kuva || ''));
  if (!el || !kohteet.length) return;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tunnus = k => k.kuva.split('/').pop().replace(/-web\.jpg$/, '');
  const pieni = k => k.kuva.replace(/-web\.jpg$/, '-560-web.jpg');
  const hiljaa = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const NOPEUS = 7;        // oma liuku, px/s (etukerros)
  const TAUSTA = 0.5;      // takakerroksen liike suhteessa etukerrokseen
  const PYSTY = 50;        // raahattaessa pinta voi siirtyä pystysuunnassa tämän verran

  // Toistuva satunnaisluku, jotta asettelu on joka latauksella sama
  let siemen = 7;
  const satunnainen = () => ((siemen = (siemen * 16807) % 2147483647) - 1) / 2147483646;

  // Sijoittelee kuvat jakson leveydelle (P) niin, etteivät ne mene päällekkäin
  function sijoittele(P, K, maara, minL, maxL, rako) {
    const paikat = [];
    for (let yritys = 0; paikat.length < maara && yritys < maara * 60; yritys++) {
      const w = minL + satunnainen() * (maxL - minL);
      const h = w * 0.625;
      const x = satunnainen() * P;
      const y = rako + satunnainen() * (K - h - 2 * rako);
      // Tarkistetaan myös jakson saumojen yli (x ± P)
      const osuu = paikat.some(p => [-P, 0, P].some(d =>
        x + d < p.x + p.w + rako && x + d + w + rako > p.x && y < p.y + p.h + rako && y + h + rako > p.y));
      if (!osuu) paikat.push({ x, y, w, h });
    }
    return paikat;
  }

  let kerrokset = [];
  function rakenna() {
    siemen = 7;
    const H = el.clientHeight, W = el.clientWidth;
    const mobiili = W < 700;
    const K = H + 2 * PYSTY;                          // pystyvara raahausta varten
    const P = Math.max(W * 1.6, mobiili ? 820 : 1400); // jakson leveys, sama kuvio toistuu
    const ala = (P / 1000) * (K / 600);
    const tausta = sijoittele(P, K, Math.round((mobiili ? 26 : 20) * ala), mobiili ? 55 : 80, mobiili ? 95 : 150, 10);
    const etu = sijoittele(P, K, Math.round((mobiili ? 13 : 9) * ala), mobiili ? 120 : 170, mobiili ? 190 : 330, 16);

    let n = 0;
    const kuva = () => kohteet[(n++ * 7) % kohteet.length];
    const tauluTausta = tausta.map(p => {
      const k = kuva();
      return `<span class="kollaasi-tausta-kuva" style="left:${p.x.toFixed(0)}px;top:${p.y.toFixed(0)}px;width:${p.w.toFixed(0)}px;height:${p.h.toFixed(0)}px">`
        + `<img src="${esc(pieni(k))}" alt="" loading="lazy" decoding="async" draggable="false"></span>`;
    }).join('');
    n = 3;
    const tauluEtu = etu.map(p => {
      const k = kuva();
      return `<a class="kollaasi-kortti" href="kohteet.html#${esc(tunnus(k))}" tabindex="-1" draggable="false" style="left:${p.x.toFixed(0)}px;top:${p.y.toFixed(0)}px;width:${p.w.toFixed(0)}px;height:${p.h.toFixed(0)}px">`
        + `<img src="${esc(pieni(k))}" alt="" loading="lazy" decoding="async" draggable="false"><span>${esc(k.paikka.split(',')[0])}</span></a>`;
    }).join('');

    // Jokainen kerros sisältää kuvion kahdesti, joten siirto jakson verran jatkuu saumatta
    const kerros = (luokka, sisalto) => `<div class="kollaasi-kerros ${luokka}" style="top:${-PYSTY}px;width:${2 * P}px;height:${K}px">`
      + `<div class="kollaasi-jakso" style="width:${P}px">${sisalto}</div><div class="kollaasi-jakso" style="left:${P}px;width:${P}px">${sisalto}</div></div>`;
    el.innerHTML = kerros('tausta', tauluTausta) + kerros('etu', tauluEtu);
    const [t, e] = el.querySelectorAll('.kollaasi-kerros');
    kerrokset = [{ el: t, P, k: TAUSTA }, { el: e, P, k: 1 }];
    piirra();
  }

  // Tila: x kertyy liukumisesta ja raahauksesta, y vain raahauksesta
  let x = 0, y = 0, vx = 0, vy = 0, raahaa = null, nakyvissa = false, kaynnissa = false, edellinen = 0;
  const jakso = (v, P) => ((v % P) + P) % P;
  function piirra() {
    for (const k of kerrokset) {
      k.el.style.transform = `translate3d(${(-jakso(-x * k.k, k.P)).toFixed(1)}px,${(y * k.k).toFixed(1)}px,0)`;
    }
  }
  function silmukka(nyt) {
    if (!nakyvissa) { kaynnissa = false; return; }
    const dt = edellinen ? Math.min((nyt - edellinen) / 1000, 0.1) : 0;
    edellinen = nyt;
    if (!raahaa) {
      // Raahauksen jälkeen vauhti hiipuu ja palaa omaan hitaaseen liukuun
      vx += (-NOPEUS - vx) * Math.min(dt * 2.2, 1);
      x += vx * dt;
      vy *= Math.pow(0.04, dt);
      y = Math.max(-PYSTY, Math.min(PYSTY, y + vy * dt));
    }
    piirra();
    requestAnimationFrame(silmukka);
  }
  function kaynnista() {
    if (hiljaa || kaynnissa || !nakyvissa) return;
    kaynnissa = true; edellinen = 0;
    requestAnimationFrame(silmukka);
  }

  // Raahaus hiirellä tai sormella. Puhelimessa pystypyyhkäisy vierittää sivua normaalisti.
  let siirtyi = false;
  el.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    raahaa = { id: e.pointerId, x: e.clientX, y: e.clientY, aika: performance.now() };
    siirtyi = false; vx = 0; vy = 0;
  });
  el.addEventListener('pointermove', e => {
    if (!raahaa || e.pointerId !== raahaa.id) return;
    const dx = e.clientX - raahaa.x, dy = e.clientY - raahaa.y;
    if (!siirtyi && Math.hypot(dx, dy) < 6) return;
    if (!siirtyi) { siirtyi = true; el.setPointerCapture(e.pointerId); el.classList.add('raahataan'); }
    const nyt = performance.now(), dt = Math.max((nyt - raahaa.aika) / 1000, 0.001);
    x += dx; y = Math.max(-PYSTY, Math.min(PYSTY, y + dy * (e.pointerType === 'mouse' ? 1 : 0)));
    vx = vx * 0.6 + (dx / dt) * 0.4; vy = vy * 0.6 + (dy / dt) * 0.4 * (e.pointerType === 'mouse' ? 1 : 0);
    raahaa.x = e.clientX; raahaa.y = e.clientY; raahaa.aika = nyt;
    if (hiljaa) piirra();
  });
  const lopeta = () => { raahaa = null; el.classList.remove('raahataan'); };
  el.addEventListener('pointerup', lopeta);
  el.addEventListener('pointercancel', lopeta);
  // Raahauksen jälkeen ei avata kohdetta vahingossa
  el.addEventListener('click', e => { if (siirtyi) { e.preventDefault(); siirtyi = false; } }, true);

  rakenna();
  new IntersectionObserver(([m]) => { nakyvissa = m.isIntersecting; kaynnista(); }).observe(el);

  let leveys = el.clientWidth;
  addEventListener('resize', () => {
    if (Math.abs(el.clientWidth - leveys) < 80) return;
    leveys = el.clientWidth; rakenna();
  });
})();
