// ============================================================
//  ETUSIVUN KOHDEKOLLAASI: kohdekuvat leijuvat kahdessa kerroksessa.
//  Takana pienet, sumennetut kuvat, edessä terävät eri kokoiset kortit.
//  Kuvat liikkuvat vain sivua vieritettäessä: kerrokset kulkevat eri
//  nopeuksilla ja seuraavat kevyesti hiirtä, jolloin syntyy syvyysvaikutelma.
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

  // Sijoittelee kuvat alueelle P × K niin, etteivät ne mene päällekkäin
  function sijoittele(P, K, maara, minL, maxL, rako) {
    const paikat = [];
    for (let yritys = 0; paikat.length < maara && yritys < maara * 60; yritys++) {
      const w = minL + satunnainen() * (maxL - minL);
      const h = w * 0.625;
      const x = -0.3 * w + satunnainen() * (P - 0.4 * w);  // reunoilla kuvat saavat jatkua yli
      const y = rako + satunnainen() * (K - h - 2 * rako);
      const osuu = paikat.some(p => [0].some(d =>
        x + d < p.x + p.w + rako && x + d + w + rako > p.x && y < p.y + p.h + rako && y + h + rako > p.y));
      if (!osuu) paikat.push({ x, y, w, h });
    }
    return paikat;
  }

  // Vierityksen syvyysvaikutelma: kertoimen verran kerros jää jälkeen (+) tai
  // kulkee sivua nopeammin (-). Takakerros jää jälkeen, etukerros kiirehtii.
  const KERTOIMET = { tausta: 0.32, etu: -0.18 };
  let kerrokset = [];
  function rakenna() {
    siemen = 7;
    const H = el.clientHeight, W = el.clientWidth;
    const mobiili = W < 700;
    // Kerros on korkeampi kuin näkyvä alue, jotta vieritettäessä reunat eivät paljastu
    const matka = (innerHeight + H) / 2;
    const lisa = matka * Math.max(...Object.values(KERTOIMET).map(Math.abs)) + 20;
    const K = H + 2 * lisa;
    const P = W;
    const ala = (P / 1000) * (K / 600);   // kuvien määrä skaalautuu pinta-alan mukaan
    const tausta = sijoittele(P, K, Math.round((mobiili ? 26 : 20) * ala), mobiili ? 55 : 80, mobiili ? 95 : 150, 10);
    const etu = sijoittele(P, K, Math.round((mobiili ? 13 : 9) * ala), mobiili ? 120 : 170, mobiili ? 190 : 330, 16);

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

    const kerros = (luokka, sisalto) => `<div class="kollaasi-kerros ${luokka}" style="top:${(-lisa).toFixed(0)}px;height:${K.toFixed(0)}px">${sisalto}</div>`;
    el.innerHTML = kerros('tausta', tauluTausta) + kerros('etu', tauluEtu);
    const [t, e] = el.querySelectorAll('.kollaasi-kerros');
    kerrokset = [{ el: t, k: KERTOIMET.tausta, hiiri: 8 }, { el: e, k: KERTOIMET.etu, hiiri: 20 }];
    y = kohde(); piirra();
  }

  // Kollaasin keskikohdan etäisyys näkymän keskeltä (px)
  const kohde = () => { const r = el.getBoundingClientRect(); return r.top + r.height / 2 - innerHeight / 2; };
  let y = 0, hx = 0, hy = 0, tx = 0, ty = 0, kaynnissa = false;
  function piirra() {
    for (const k of kerrokset) {
      k.el.style.transform = `translate3d(${(hx * k.hiiri).toFixed(1)}px,${(y * k.k + hy * k.hiiri).toFixed(1)}px,0)`;
    }
  }
  // Pehmennetty seuranta: liike jatkuu hetken vierityksen jälkeen ja pysähtyy itsestään
  function silmukka() {
    const ty_ = kohde();
    y += (ty_ - y) * 0.14; hx += (tx - hx) * 0.08; hy += (ty - hy) * 0.08;
    piirra();
    if (Math.abs(ty_ - y) > 0.3 || Math.abs(tx - hx) > 0.005 || Math.abs(ty - hy) > 0.005) requestAnimationFrame(silmukka);
    else kaynnissa = false;
  }
  function herata() {
    if (hiljaa || kaynnissa) return;
    kaynnissa = true; requestAnimationFrame(silmukka);
  }

  rakenna();
  addEventListener('scroll', herata, { passive: true });

  if (matchMedia('(hover: hover)').matches) {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      tx = -((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = -((e.clientY - r.top) / r.height - 0.5) * 2;
      herata();
    });
    el.addEventListener('pointerleave', () => { tx = 0; ty = 0; herata(); });
  }

  let leveys = el.clientWidth;
  addEventListener('resize', () => {
    if (Math.abs(el.clientWidth - leveys) < 80) return;
    leveys = el.clientWidth; rakenna();
  });
})();
