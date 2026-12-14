/* Katalog ve yönetim sayfasının ortak parçaları */
window.K = (() => {
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const okSrc = s => typeof s === 'string' && (/^img\/[\w-]+\.jpg$/.test(s) || /^https:\/\/lh3\.googleusercontent\.com\/d\/[\w-]+$/.test(s));
  const okCol = c => typeof c === 'string' && /^#[0-9a-f]{6}$/i.test(c);
  const COLS = [['#111111', 'Siyah'], ['#ffffff', 'Beyaz'], ['#8c8c8c', 'Gri'], ['#1b2a4a', 'Lacivert'], ['#2f6fd6', 'Mavi'], ['#c62828', 'Kırmızı'], ['#f4a6c0', 'Pembe'], ['#d8c3a5', 'Bej'], ['#6d4c35', 'Kahverengi'], ['#2e7d4f', 'Yeşil']];
  const cName = c => (COLS.find(x => x[0] === String(c).toLowerCase()) || [0, ''])[1];
  const FD = (cat, list) => list.map(([n, w, u, t]) => { const s = n.replace(/ /g, '+'); return [n, w === 400 ? s : s + ':wght@' + w, w, u, t, cat]; });
  const FONTS = [
    ...FD('Modern', [['Outfit', 700, 1, '-.055em'], ['Montserrat', 700, 1, '-.04em'], ['Poppins', 700, 1, '-.04em'], ['Raleway', 700, 1, '-.03em'], ['Josefin Sans', 700, 1, '-.02em'], ['Syne', 700, 1, '-.04em'], ['Unbounded', 700, 1, '-.05em'], ['Archivo Black', 400, 1, '-.03em'], ['Lexend', 700, 1, '-.04em'], ['Manrope', 800, 1, '-.04em'], ['Space Grotesk', 700, 1, '-.04em'], ['Sora', 700, 1, '-.04em'], ['Urbanist', 800, 1, '-.03em'], ['Red Hat Display', 800, 1, '-.04em'], ['Plus Jakarta Sans', 800, 1, '-.04em'], ['League Spartan', 800, 1, '-.03em'], ['Kanit', 700, 1, '-.02em'], ['Rubik', 700, 1, '-.03em']]),
    ...FD('Kalın / dar', [['Bebas Neue', 400, 1, '0'], ['Anton', 400, 1, '-.01em'], ['Oswald', 600, 1, '-.02em'], ['Big Shoulders Display', 800, 1, '0'], ['Teko', 600, 1, '0'], ['Barlow Condensed', 700, 1, '0'], ['Fjalla One', 400, 1, '0'], ['Russo One', 400, 1, '0'], ['Righteous', 400, 1, '0'], ['Bungee', 400, 1, '0']]),
    ...FD('Klasik / lüks', [['Playfair Display', 700, 0, '-.03em'], ['Cormorant Garamond', 600, 0, '-.02em'], ['Bodoni Moda', 700, 1, '-.03em'], ['Cinzel', 700, 1, '0'], ['Italiana', 400, 1, '.02em'], ['Marcellus', 400, 1, '0'], ['Prata', 400, 0, '-.02em'], ['Abril Fatface', 400, 0, '-.01em'], ['Libre Bodoni', 700, 1, '-.02em'], ['Lora', 700, 0, '-.02em'], ['Merriweather', 900, 0, '-.02em'], ['EB Garamond', 600, 0, '-.02em'], ['Gilda Display', 400, 1, '0'], ['Forum', 400, 1, '.02em'], ['Rozha One', 400, 0, '-.01em'], ['Yeseva One', 400, 0, '0'], ['DM Serif Display', 400, 0, '-.02em'], ['Bellefair', 400, 1, '.02em'], ['Fraunces', 800, 0, '-.03em'], ['Limelight', 400, 1, '0']]),
    ...FD('El yazısı', [['Great Vibes', 400, 0, '0'], ['Dancing Script', 700, 0, '0'], ['Pacifico', 400, 0, '0'], ['Satisfy', 400, 0, '0'], ['Allura', 400, 0, '0'], ['Parisienne', 400, 0, '0'], ['Sacramento', 400, 0, '0'], ['Alex Brush', 400, 0, '0'], ['Pinyon Script', 400, 0, '0'], ['Tangerine', 700, 0, '0'], ['Kaushan Script', 400, 0, '0'], ['Lobster', 400, 0, '0'], ['Yellowtail', 400, 0, '0'], ['Caveat', 700, 0, '0']]),
    ...FD('Dekoratif', [['Monoton', 400, 1, '0'], ['Poiret One', 400, 1, '.02em'], ['Cinzel Decorative', 700, 1, '0'], ['Orbitron', 800, 1, '0'], ['Syncopate', 700, 1, '0'], ['Michroma', 400, 1, '0'], ['Audiowide', 400, 1, '0'], ['Amatic SC', 700, 1, '.02em']])
  ];
  const getFont = n => FONTS.find(f => f[0] === n) || FONTS[0];
  const loadFonts = list => {
    const href = 'https://fonts.googleapis.com/css2?' + list.map(f => 'family=' + f[1]).join('&') + '&display=swap';
    if ([...document.querySelectorAll('link[data-lf]')].some(l => l.href === href)) return;
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; l.dataset.lf = '1'; document.head.appendChild(l);
  };
  const applyFont = n => {
    const f = getFont(n), st = document.documentElement.style; loadFonts([f]);
    st.setProperty('--lf', `"${f[0]}"`); st.setProperty('--lw', f[2]); st.setProperty('--lu', f[3] ? 'uppercase' : 'none'); st.setProperty('--lt', f[4]);
  };
  const clean = d => {
    d = d && typeof d === 'object' ? d : {};
    d.settings = Object.assign({ shop: 'Mağaza', sub: 'Katalog', cur: '₺', font: 'Outfit' }, d.settings || {});
    d.products = Array.isArray(d.products) ? d.products : [];
    return d;
  };
  const money = p => { const n = parseFloat(String(p).replace(/\./g, '').replace(',', '.')); return isNaN(n) ? null : n; };
  const price = (p, cur) => { if (!p.price) return ''; const n = money(p.price); return n === null ? p.price : n.toLocaleString('tr-TR') + ' ' + cur; };
  const api = {
    async get() {
      const r = await fetch(window.API_URL + '?t=' + Date.now());
      const d = await r.json(); if (d.hata) throw new Error(d.hata); return clean(d);
    },
    async post(body) {
      const r = await fetch(window.API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) });
      const d = await r.json(); if (d.hata) throw new Error(d.hata); return d;
    }
  };
  const waNum = v => { let d = String(v || '').replace(/\D/g, ''); if (d.startsWith('00')) d = d.slice(2); if (d.startsWith('0')) d = '90' + d.slice(1); if (d.length === 10 && d.startsWith('5')) d = '90' + d; return d.length >= 11 && d.length <= 15 ? d : ''; };
  const ANIMS = [['perde', 'Perde', 'Soldan sağa açılır, durur, kapanır'], ['harf', 'Harf harf', 'Harfler sırayla aşağıdan yükselir'], ['daktilo', 'Daktilo', 'Harfler tek tek yazılır, sonra silinir'], ['parilti', 'Parıltı', 'Yazının üzerinden ışık geçer'], ['dalga', 'Dalga', 'Harfler sırayla hafifçe zıplar'], ['nefes', 'Nefes', 'Harf aralığı yavaşça açılıp kapanır'], ['yok', 'Animasyon yok', 'Yazı sabit durur']];
  const title = (el, text, anim) => {
    anim = ANIMS.some(a => a[0] === anim) ? anim : 'perde';
    el.className = 'an-' + anim; el.setAttribute('aria-label', text);
    if (['harf', 'daktilo', 'dalga'].includes(anim)) {
      let i = 0;
      el.innerHTML = [...text].map(ch => ch === ' ' ? '<span class="sp" aria-hidden="true"> </span>' : `<span class="ch" aria-hidden="true" style="--i:${i++}">${esc(ch)}</span>`).join('');
      el.style.setProperty('--n', i);
    } else { el.textContent = text; }
  };
  return { ANIMS, title, waNum, esc, okSrc, okCol, COLS, cName, FONTS, getFont, loadFonts, applyFont, clean, price, api };
})();
