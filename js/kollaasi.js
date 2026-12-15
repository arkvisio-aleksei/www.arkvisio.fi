// ============================================================
//  ETUSIVUN KOHDEKOLLAASI: kohdekuvat leijuvat kahdessa kerroksessa.
//  Takana pienet, sumennetut kuvat, edessä terävät eri kokoiset kortit.
//  Kerrokset liukuvat vaakasuunnassa eri nopeuksilla ja seuraavat
//  kevyesti hiirtä, jolloin syntyy syvyysvaikutelma.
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
    const K = el.clientHeight * 1.3;                 // kallistuksen takia piirtoalue on korkeampi
    const mobiili = el.clientWidth < 700;
    const P = Math.max(el.clientWidth * 1.6, mobiili ? 820 : 1400);  // jakson leveys, sama kuvio toistuu
    const tausta = sijoittele(P, K, mobiili ? 30 : 50, mobiili ? 55 : 80, mobiili ? 95 : 150, 10);
    const etu = sijoittele(P, K, mobiili ? 14 : 22, mobiili ? 120 : 170, mobiili ? 190 : 330, 16);

    let n = 0;
    const kuva = () => kohteet[(n++ * 7) % kohteet.length];
    const tauluTausta = tausta.map(p => {
      const k = kuva();
      return `<span class="kollaasi-tausta-kuva" style="left:${p.x.toFixed(0)}px;top:${p.y.toFixed(0)}px;width:${p.w.toFixed(0)}px;height:${p.h.toFixed(0)}px">`
        + `<img src="${esc(pieni(k))}" alt="" loading="lazy" decoding="async"></span>`;
    }).join('');
    n = 3;
    const tauluEtu = etu.map(p => {
      const k = kuva();
      return `<a class="kollaasi-kortti" href="kohteet.html#${esc(tunnus(k))}" tabindex="-1" style="left:${p.x.toFixed(0)}px;top:${p.y.toFixed(0)}px;width:${p.w.toFixed(0)}px;height:${p.h.toFixed(0)}px">`
        + `<img src="${esc(pieni(k))}" alt="" loading="lazy" decoding="async"><span>${esc(k.paikka.split(',')[0])}</span></a>`;
    }).join('');

    // Jokainen kerros sisältää kuvion kahdesti, joten siirto jakson verran jatkuu saumatta
    const kerros = (luokka, sisalto) => `<div class="${luokka}" style="width:${2 * P}px;height:${K}px">`
      + `<div class="kollaasi-jakso">${sisalto}</div><div class="kollaasi-jakso" style="left:${P}px">${sisalto}</div></div>`;
    el.innerHTML = `<div class="kollaasi-lava" style="height:${K}px;margin-top:${(-K / 2).toFixed(0)}px">`
      + kerros('kollaasi-kerros tausta', tauluTausta) + kerros('kollaasi-kerros etu', tauluEtu) + '</div>';

    const [t, e] = el.querySelectorAll('.kollaasi-kerros');
    kerrokset = [
      { el: t, P, nopeus: 9, syvyys: 10 },   // px/s ja hiiren seurannan voimakkuus
      { el: e, P, nopeus: 22, syvyys: 26 },
    ];
    piirra(0);
  }

  // Liike: kerrokset liukuvat vasemmalle, hiiri siirtää niitä eri määrät
  let aika = 0, edellinen = 0, kaynnissa = false, nakyvissa = false, tauko = false;
  let hx = 0, hy = 0, tx = 0, ty = 0;
  function piirra(dt) {
    if (!tauko) aika += dt;
    hx += (tx - hx) * 0.06; hy += (ty - hy) * 0.06;
    for (const k of kerrokset) {
      const x = -((aika * k.nopeus) % k.P) + hx * k.syvyys;
      k.el.style.transform = `translate3d(${x.toFixed(1)}px,${(hy * k.syvyys).toFixed(1)}px,0)`;
    }
  }
  function silmukka(nyt) {
    if (!nakyvissa) { kaynnissa = false; return; }
    const dt = edellinen ? Math.min((nyt - edellinen) / 1000, 0.1) : 0;
    edellinen = nyt;
    piirra(dt);
    requestAnimationFrame(silmukka);
  }
  function kaynnista() {
    if (hiljaa || kaynnissa || !nakyvissa) return;
    kaynnissa = true; edellinen = 0;
    requestAnimationFrame(silmukka);
  }

  rakenna();
  new IntersectionObserver(([m]) => { nakyvissa = m.isIntersecting; kaynnista(); }).observe(el);

  if (matchMedia('(hover: hover)').matches) {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      tx = -((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = -((e.clientY - r.top) / r.height - 0.5) * 2;
    });
    el.addEventListener('pointerleave', () => { tx = 0; ty = 0; tauko = false; });
    // Liuku pysähtyy kortin kohdalla, jotta kohteen nimen ehtii lukea
    el.addEventListener('pointerover', e => { tauko = !!e.target.closest('.kollaasi-kortti'); });
  }

  let leveys = el.clientWidth;
  addEventListener('resize', () => {
    if (Math.abs(el.clientWidth - leveys) < 80) return;
    leveys = el.clientWidth; rakenna();
  });
})();
