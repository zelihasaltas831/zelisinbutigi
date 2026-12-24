/* Katalog ve yönetim sayfasının ortak parçaları */
window.K = (() => {
  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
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
  // Eski telefonlar ve uygulama içi tarayıcılar için: zaman aşımı, bir kez yeniden deneme ve son iyi verinin yedeği
  const CK = 'zb_katalog_v1';
  const getOnce = () => new Promise((res, rej) => {
    const ctl = typeof AbortController === 'function' ? new AbortController() : null;
    const t = setTimeout(() => { if (ctl) ctl.abort(); rej(new Error('zaman aşımı')); }, 20000);
    fetch(window.API_URL + '?t=' + Date.now(), ctl ? { signal: ctl.signal, credentials: 'omit' } : { credentials: 'omit' })
      .then(r => r.text())
      .then(tx => { clearTimeout(t); const d = JSON.parse(tx); if (d && d.hata) throw new Error(d.hata); res(d); })
      .catch(e => { clearTimeout(t); rej(e); });
  });
  const api = {
    async get(useCache) {
      let d;
      try { d = await getOnce(); }
      catch (e) {
        try { d = await getOnce(); }
        catch (e2) {
          if (useCache) { try { const c = localStorage.getItem(CK); if (c) return clean(JSON.parse(c)); } catch (e3) {} }
          throw e2;
        }
      }
      if (useCache) { try { localStorage.setItem(CK, JSON.stringify(d)); } catch (e) {} }
      return clean(d);
    },
    cached() { try { const c = localStorage.getItem(CK); return c ? clean(JSON.parse(c)) : null; } catch (e) { return null; } },
    async post(body) {
      const r = await fetch(window.API_URL, { method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) });
      const d = await r.json(); if (d.hata) throw new Error(d.hata); return d;
    }
  };
  const waNum = v => { let d = String(v || '').replace(/\D/g, ''); if (d.startsWith('00')) d = d.slice(2); if (d.startsWith('0')) d = '90' + d.slice(1); if (d.length === 10 && d.startsWith('5')) d = '90' + d; return d.length >= 11 && d.length <= 15 ? d : ''; };
  const ANIMS = [['perde', 'Perde', 'Soldan sağa açılır, durur, kapanır'], ['harf', 'Harf harf', 'Harfler sırayla aşağıdan yükselir'], ['daktilo', 'Daktilo', 'Harfler tek tek yazılır, sonra silinir'], ['parilti', 'Parıltı', 'Yazının üzerinden ışık geçer'], ['dalga', 'Dalga', 'Harfler sırayla hafifçe zıplar'], ['nefes', 'Nefes', 'Harf aralığı yavaşça açılıp kapanır'], ['yok', 'Animasyon yok', 'Yazı sabit durur']];
  const title = (el, text, anim) => {
    anim = ANIMS.some(a => a[0] === anim) ? anim : 'dalga';
    el.className = 'an-' + anim; el.setAttribute('aria-label', text);
    if (['harf', 'daktilo', 'dalga'].includes(anim)) {
      let i = 0;
      el.innerHTML = [...text].map(ch => ch === ' ' ? '<span class="sp" aria-hidden="true"> </span>' : `<span class="ch" aria-hidden="true" style="--i:${i++}">${esc(ch)}</span>`).join('');
      el.style.setProperty('--n', i);
    } else { el.textContent = text; }
  };
  const THEMES = [
    ['lacivert', 'Lacivert', 'Şu anki görünüm: lacivert çerçeve, beyaz sayfa', 'Marcellus', 'Outfit', ['#0b1a36', '#ffffff', '#eef1f6']],
    ['atelier', 'Atelier', 'Krem zemin, siyah yazı, geniş 3 sütun, sade ve ferah', 'Cormorant Garamond', 'Jost', ['#f4efe7', '#1a1714', '#e8e0d4']],
    ['pudra', 'Pudra', 'Pudra pembesi tonlar, yumuşak köşeli fotoğraflar', 'Playfair Display', 'Lato', ['#f7ece9', '#8a4b5a', '#efdcd7']],
    ['noir', 'Noir', 'Siyah zemin, altın detaylar, gece lüksü', 'Bodoni Moda', 'Montserrat', ['#0f0f0f', '#c9a96e', '#1c1c1c']],
    ['zeytin', 'Zeytin', 'Adaçayı yeşili, kemer şeklinde fotoğraflar', 'Fraunces', 'Outfit', ['#eceee4', '#3d4a2e', '#dde2d0']],
    ['galeri', 'Galeri', 'Bembeyaz, çerçevesiz, uzun fotoğraflar, müze sadeliği', 'Italiana', 'Jost', ['#ffffff', '#111111', '#f2f2f2']],
    ['bordo', 'Bordo', 'Şarap rengi çerçeve, fildişi sayfa, klasik', 'Cinzel', 'Lato', ['#3f0d1a', '#faf6f0', '#efe7dc']],
    ['kum', 'Kum', 'Bej tonlar, paspartulu (çerçeveli) fotoğraflar', 'Marcellus', 'Raleway', ['#efe6da', '#5b4636', '#ffffff']],
    ['tas', 'Taş', 'Dergi düzeni: sola hizalı başlık, ilk ürün büyük', 'DM Serif Display', 'Inter', ['#ecebe8', '#22211f', '#dcdad5']],
    ['lavanta', 'Lavanta', 'Lila tonlar, ince zarif başlık, romantik', 'Bellefair', 'Lato', ['#f0ecf6', '#4b3a6b', '#e2dbee']]
  ];
  const getTheme = id => THEMES.find(t => t[0] === id) || THEMES[0];
  const applyTheme = id => {
    const t = getTheme(id); document.documentElement.dataset.tema = t[0];
    const href = 'https://fonts.googleapis.com/css2?family=' + t[4].replace(/ /g, '+') + ':wght@300;400;500;600&display=swap';
    if (![...document.querySelectorAll('link[data-bf]')].some(l => l.href === href)) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; l.dataset.bf = '1'; document.head.appendChild(l); }
    document.documentElement.style.setProperty('--bf', `"${t[4]}"`);
    return t;
  };
  const YB = [['yok', 'Kapalı', 'Süs yok'], ['kar', 'Kar yağışı', 'Sayfanın üstüne yavaşça kar yağar'], ['isik', 'Işık zinciri', 'Üst kenarda yanıp sönen renkli ampuller'], ['susler', 'Asılı süsler', 'İplere asılı, hafifçe sallanan yılbaşı topları'], ['altin', 'Altın pırıltı', 'Başlığın etrafında parlayan altın yıldızlar'], ['celenk', 'Çam çelengi', 'Üst kenarda kırmızı meyveli çam dalı ve fiyonklar'], ['havai', 'Havai fişek', 'Başlığın iki yanında patlayan havai fişekler'], ['kartanesi', 'Kar taneleri', 'Köşelerde yavaşça dönen büyük kar taneleri'], ['pankart', 'Mutlu Yıllar', 'Başlığın üstünde "Mutlu Yıllar" kurdelesi'], ['hediye', 'Hediye kurdelesi', 'Üstte kırmızı kurdele ve altın fiyonk'], ['sayac', 'Geri sayım', 'Başlığın altında yeni yıla kalan süre'], ['kutlama', 'Kurdele + geri sayım', 'Üstte Mutlu Yıllar kurdelesi, altta yeni yıla geri sayım'], ['senlik', 'Yılbaşı şöleni', 'Çam çelengi, asılı süsler, kar, kurdele ve altın sayaç bir arada']];
  const R = (a, b) => a + Math.random() * (b - a);
  const flake = '<svg viewBox="-50 -50 100 100"><g stroke="currentColor" stroke-width="4" stroke-linecap="round" fill="none">' + [0, 60, 120, 180, 240, 300].map(a => `<g transform="rotate(${a})"><path d="M0 0V-44M0-30l-10-10M0-30l10-10M0-16l-8-8M0-16l8-8"/></g>`).join('') + '</g></svg>';
  const newYear = () => { const d = new Date(); return d.getMonth() === 11 ? d.getFullYear() + 1 : d.getFullYear(); };
  let ybTimer = null;
  const PARTS = { kutlama: ['sn', 'stars', 'pankart', 'sayac'], senlik: ['susler', 'celenk', 'sn', 'stars', 'pankart', 'sayac'] };
  const decor = (type, page, hero) => {
    const has = k => type === k || (PARTS[type] || []).includes(k);
    page.querySelectorAll('.yb,.yb-in').forEach(e => e.remove()); clearInterval(ybTimer);
    page.className = page.className.replace(/\s?ybt-\w+/g, '');
    if (!YB.some(y => y[0] === type) || type === 'yok') return;
    page.classList.add('ybt-' + type);
    const ov = document.createElement('div'); ov.className = 'yb yb-' + type; ov.setAttribute('aria-hidden', 'true');
    let h = '';
    if (type === 'kar') for (let i = 0; i < 48; i++) h += `<i style="left:${R(0, 100)}%;--s:${R(3, 8).toFixed(1)}px;animation-duration:${R(7, 14).toFixed(1)}s;animation-delay:-${R(0, 14).toFixed(1)}s;--x:${R(-40, 40).toFixed(0)}px"></i>`;
    if (type === 'isik') {
      const sw = 8, n = 41, cols = ['#e63946', '#f4c542', '#2a9d8f', '#4d7cfe', '#f28c28'];
      h = `<svg class="wire" viewBox="0 0 1000 70" preserveAspectRatio="none"><path d="M0 10${Array.from({length: sw}, (_, i) => ` Q${(i + .5) * 1000 / sw} 90 ${(i + 1) * 1000 / sw} 10`).join('')}" fill="none" stroke="#24382b" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`;
      for (let i = 1; i < n - 1; i++) { const x = i / (n - 1), f = (x * sw) % 1; if (f < .08 || f > .92) continue; const y = 10 + 160 * f * (1 - f); h += `<b style="left:${x * 100}%;top:${y}px;--c:${cols[i % cols.length]};animation-delay:${(i % 3) * .6}s"></b>`; }
    }
    if (has('susler')) {
      const s = [[3, 70, 34, '#b3122e'], [9, 125, 26, '#c9a24a'], [15, 45, 30, '#1f3b73'], [21, 95, 22, '#b3122e'], [79, 100, 24, '#1f3b73'], [85, 55, 32, '#c9a24a'], [91, 130, 26, '#b3122e'], [97, 75, 30, '#c9a24a']];
      h += s.map(([x, l, d, c], i) => `<span class="orn" style="left:${x}%;--l:${l}px;--d:${d}px;--c:${c};animation-duration:${(2.6 + i % 3 * .5).toFixed(1)}s;animation-delay:-${i * .4}s"><em></em></span>`).join('');
    }
    if (has('sn')) for (let i = 0; i < 44; i++) h += `<u class="sn" style="left:${R(0, 100)}%;--s:${R(3, 8).toFixed(1)}px;animation-duration:${R(7, 14).toFixed(1)}s;animation-delay:-${R(0, 14).toFixed(1)}s;--x:${R(-40, 40).toFixed(0)}px"></u>`;
    if (type === 'altin' || type === 'sayac' || has('stars')) for (let i = 0; i < (type === 'altin' ? 24 : 12); i++) { let x = R(3, 97); if (x > 30 && x < 70 && Math.random() < .7) x = x < 50 ? R(3, 28) : R(72, 97); h += `<i style="left:${x}%;top:${R(10, 300)}px;--s:${R(8, 20).toFixed(0)}px;animation-delay:-${R(0, 3).toFixed(1)}s;animation-duration:${R(2, 3.6).toFixed(1)}s"></i>`; }
    if (has('celenk')) {
      const sw = 6; let p = '', nd = '', br = '', bw = '';
      for (let k = 0; k < sw; k++) {
        const x0 = k * 1000 / sw, x1 = (k + 1) * 1000 / sw, cx = (x0 + x1) / 2;
        p += `M${x0} 8Q${cx} 70 ${x1} 8`;
        for (let t = 0; t <= 1; t += 1 / 34) { const x = (1 - t) ** 2 * x0 + 2 * t * (1 - t) * cx + t * t * x1, y = (1 - t) ** 2 * 8 + 2 * t * (1 - t) * 70 + t * t * 8; for (const a of [-55, 0, 55]) { const r = a * Math.PI / 180 + Math.sin(x) * .3; nd += `M${x.toFixed(1)} ${y.toFixed(1)}l${(Math.sin(r) * 11).toFixed(1)} ${(Math.cos(r) * 11).toFixed(1)}`; } }
        const by = 39; br += [[-7, 2], [2, -3], [7, 4], [-1, 7]].map(([dx, dy]) => `<circle cx="${cx + dx}" cy="${by + dy}" r="4.2"/>`).join('');
        bw += `<g transform="translate(${x1} 12)"><path d="M0 0L-18-10L-16 10ZM0 0L18-10L16 10Z" fill="#c9a24a"/><path d="M-3 3L-9 26M3 3L9 26" stroke="#c9a24a" stroke-width="4"/><circle r="5" fill="#a9822f"/></g>`;
      }
      h += `<svg viewBox="0 0 1000 64" preserveAspectRatio="xMidYMin slice"><path d="${nd}" stroke="#1e4d2b" stroke-width="3" stroke-linecap="round"/><path d="${p}" stroke="#2f6b3a" stroke-width="5" fill="none"/><g fill="#c1121f">${br}</g>${bw}</svg>`;
    }
    if (type === 'havai') {
      const fw = [[9, 70, '#c9a24a', 0], [91, 60, '#b3122e', 1.1], [5, 250, '#4d7cfe', 2], [95, 240, '#c9a24a', .6], [24, 20, '#b3122e', 1.6], [76, 28, '#4d7cfe', 2.4]];
      h = fw.map(([x, y, c, dl]) => `<span class="fw" style="left:${x}%;top:${y}px;--c:${c};animation-delay:${dl}s">${Array.from({length: 14}, (_, i) => `<i style="transform:rotate(${i * 360 / 14}deg)"></i>`).join('')}</span>`).join('');
    }
    if (type === 'kartanesi') {
      const f = [[-3, -20, 150, 40], [86, -30, 170, 55], [12, 170, 54, 24], [80, 190, 46, 30], [30, 20, 34, 18], [66, 30, 40, 22], [92, 260, 30, 16], [4, 280, 36, 20]];
      h = f.map(([x, y, s, d], i) => `<span class="kf" style="left:${x}%;top:${y}px;width:${s}px;animation-duration:${d}s;${i % 2 ? 'animation-direction:reverse' : ''}">${flake}</span>`).join('');
    }
    if (type === 'hediye') h = `<div class="rb"></div><svg class="bow" viewBox="0 0 160 110"><path d="M80 40C60 0 10 -2 14 30C18 58 62 52 80 40ZM80 40C100 0 150 -2 146 30C142 58 98 52 80 40Z" fill="#c1121f" stroke="#8d0c17" stroke-width="2"/><path d="M76 44L48 104L62 96L70 108L82 50ZM84 44L112 104L98 96L90 108L78 50Z" fill="#a50f1d"/><ellipse cx="80" cy="42" rx="13" ry="11" fill="#d42230" stroke="#8d0c17" stroke-width="2"/><path d="M30 24C40 18 56 22 70 34M130 24C120 18 104 22 90 34" stroke="#f3c969" stroke-width="2" fill="none" opacity=".7"/></svg>`;
    ov.innerHTML = h; page.appendChild(ov);
    if (has('pankart')) { const d = document.createElement('div'); d.className = 'yb-in yb-pk'; d.innerHTML = `<i>✦</i><span>Mutlu Yıllar ${newYear()}</span><i>✦</i>`; hero.insertBefore(d, hero.firstChild); }
    if (has('sayac')) {
      const d = document.createElement('div'); d.className = 'yb-in yb-sy'; const sub = hero.querySelector('#sub'); sub.after(d);
      const tick = () => { const ny = new Date(newYear(), 0, 1), ms = ny - new Date();
        if (ms <= 0 || ms > 40 * 864e5) { d.innerHTML = `<b class="ok">Mutlu Yıllar ${new Date().getFullYear()} ✦</b>`; return; }
        const v = [Math.floor(ms / 864e5), Math.floor(ms / 36e5) % 24, Math.floor(ms / 6e4) % 60, Math.floor(ms / 1e3) % 60];
        d.innerHTML = `<small>Yeni yıla</small><div>${v.map((n, i) => `<span><b>${String(n).padStart(2, '0')}</b><em>${['gün', 'saat', 'dakika', 'saniye'][i]}</em></span>`).join('')}</div>`; };
      tick(); ybTimer = setInterval(tick, 1000);
    }
  };
  const TS0 = { sz: 1, lh: 1.3, ls: null, gap: 6 };
  const applyTS = ts => { const t = Object.assign({}, TS0, ts || {}), st = document.documentElement.style;
    st.setProperty('--tsz', t.sz); st.setProperty('--tlh', t.lh); st.setProperty('--tgap', t.gap + 'px');
    if (t.ls === null || t.ls === undefined || t.ls === '') st.removeProperty('--tls'); else st.setProperty('--tls', t.ls + 'em'); };
  return { TS0, applyTS, YB, decor, THEMES, getTheme, applyTheme, ANIMS, title, waNum, esc, okSrc, okCol, COLS, cName, FONTS, getFont, loadFonts, applyFont, clean, price, api };
})();
