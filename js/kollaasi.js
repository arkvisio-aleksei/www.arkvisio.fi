// ============================================================
//  ETUSIVUN KOHDEKOLLAASI: kohdekuvat liukuvat sarakkeina,
//  vuorotellen ylös ja alas, jokainen sarake omaan tahtiinsa.
//  Kuvat tulevat data/referenssit.js:stä (kohteet, joilla on kuva).
//  Pienet kuvat: <nimi>-560-web.jpg kohteen kuvan vierestä.
// ============================================================

(function () {
  const el = document.querySelector('[data-kollaasi]');
  const kohteet = (window.REFERENSSIT || []).filter(k => /-web\.jpg$/.test(k.kuva || ''));
  if (!el || !kohteet.length) return;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tunnus = k => k.kuva.split('/').pop().replace(/-web\.jpg$/, '');

  // Kierrosajat sekunteina: parilliset sarakkeet ylös, parittomat alas
  const AJAT = [26, 56, 70, 36, 46];
  const KUVIA = 6;
  const ruutu = k => `<a class="kollaasi-ruutu" href="kohteet.html#${esc(tunnus(k))}" tabindex="-1">`
    + `<img src="${esc(k.kuva.replace(/-web\.jpg$/, '-560-web.jpg'))}" alt="" loading="lazy" decoding="async" width="560" height="312">`
    + `<span>${esc(k.paikka.split(',')[0])}</span></a>`;

  el.innerHTML = AJAT.map((aika, i) => {
    // Siirto sarakkeittain, jotta vierekkäin ei ole samaa kuvaa
    const kuvat = Array.from({ length: KUVIA }, (_, j) => ruutu(kohteet[(i * 5 + j * 3) % kohteet.length])).join('');
    const viive = (i * 7.3 % 1 * aika).toFixed(1);
    return `<div class="kollaasi-sarake${i % 2 ? ' alas' : ''}"><div class="kollaasi-nauha" style="--aika:${aika}s;animation-delay:-${viive}s">${kuvat}${kuvat}</div></div>`;
  }).join('');
})();
