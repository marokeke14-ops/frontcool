'use strict';
(() => {
  /** @typedef {Record<string, string>} CharMap */
  const U = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', L = 'abcdefghijklmnopqrstuvwxyz', N = '0123456789';

  /** @param {number} s
   *  @param {number} i
   *  @returns {string} */
  const cp = (s, i) => String.fromCodePoint(s + i);

  /** Peta huruf dari blok Unicode: besar, kecil, angka, + pengecualian
   *  @param {number} u
   *  @param {number | null} l
   *  @param {number | null} n
   *  @param {CharMap} [ex]
   *  @returns {CharMap} */
  const block = (u, l, n, ex = {}) => {
    /** @type {CharMap} */
    const m = {};
    for (let i = 0; i < 26; i++) { m[U[i]] = cp(u, i); m[L[i]] = cp(l === null ? u : l, i); }
    if (n !== null) for (let i = 0; i < 10; i++) m[N[i]] = cp(n, i);
    return Object.assign(m, ex);
  };

  /** Peta dari daftar 26 huruf kecil
   *  @param {string} s
   *  @returns {CharMap} */
  const table = s => {
    const a = Array.from(s);
    /** @type {CharMap} */
    const m = {};
    for (let i = 0; i < 26; i++) { m[L[i]] = a[i]; m[U[i]] = a[i]; }
    return m;
  };

  /** @param {CharMap} m
   *  @returns {(t: string) => string} */
  const conv = m => t => Array.from(t, c => m[c] ?? c).join('');

  /** @param {string} ch
   *  @returns {(t: string) => string} */
  const mark = ch => t => Array.from(t, c => c === ' ' ? c : c + ch).join('');

  const circled = Object.fromEntries(Array.from(N, d => [d, d === '0' ? '\u24EA' : cp(0x2460, +d - 1)]));
  const mix = [block(0x1D4D0, 0x1D4EA, null), block(0x1D538, 0x1D552, 0x1D7D8, { C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ' }), block(0x1D56C, 0x1D586, null), block(0x1D670, 0x1D68A, 0x1D7F6)];
  const full = block(0xFF21, 0xFF41, 0xFF10, { ' ': '\u3000' });
  const flip = table('ɐqɔpǝɟƃɥᴉɾʞlɯuodbɹsʇnʌʍxʎz');

  /** @type {Array<[string, (t: string) => string]>} */
  const styles = [
    ['Bold', conv(block(0x1D400, 0x1D41A, 0x1D7CE))],
    ['Italic', conv(block(0x1D434, 0x1D44E, null, { h: '\u210E' }))],
    ['Bold Italic', conv(block(0x1D468, 0x1D482, null))],
    ['Script', conv(block(0x1D49C, 0x1D4B6, null, { B: 'ℬ', E: 'ℰ', F: 'ℱ', H: 'ℋ', I: 'ℐ', L: 'ℒ', M: 'ℳ', R: 'ℛ', e: 'ℯ', g: 'ℊ', o: 'ℴ' }))],
    ['Bold Script', conv(block(0x1D4D0, 0x1D4EA, null))],
    ['Fraktur', conv(block(0x1D504, 0x1D51E, null, { C: 'ℭ', H: 'ℌ', I: 'ℑ', R: 'ℜ', Z: 'ℨ' }))],
    ['Bold Fraktur', conv(block(0x1D56C, 0x1D586, null))],
    ['Double Struck', conv(block(0x1D538, 0x1D552, 0x1D7D8, { C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ' }))],
    ['Sans', conv(block(0x1D5A0, 0x1D5BA, 0x1D7E2))],
    ['Sans Bold', conv(block(0x1D5D4, 0x1D5EE, 0x1D7EC))],
    ['Sans Italic', conv(block(0x1D608, 0x1D622, null))],
    ['Sans Bold Italic', conv(block(0x1D63C, 0x1D656, null))],
    ['Monospace', conv(block(0x1D670, 0x1D68A, 0x1D7F6))],
    ['Wide', conv(full)],
    ['Bubble', conv(block(0x24B6, 0x24D0, null, circled))],
    ['Black Bubble', conv(block(0x1F150, null, null))],
    ['Square', conv(block(0x1F130, null, null))],
    ['Black Square', conv(block(0x1F170, null, null))],
    ['Small Caps', conv(table('ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ'))],
    ['Superscript', conv(table('ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖqʳˢᵗᵘᵛʷˣʸᶻ'))],
    ['Terbalik', t => Array.from(t.toLowerCase(), c => flip[c] ?? c).reverse().join('')],
    ['Coret', mark('\u0336')],
    ['Garis Bawah', mark('\u0332')],
    ['Hati', t => Array.from(t).join('♥')],
    ['Spasi Lebar', t => Array.from(t).join(' ')],
    ['Aesthetic', conv(table('卂乃匚刀乇下厶卄工丁长乚从𠘨口尸㔿尺丂丅凵リ山乂丫乙'))],
    ['Canadian', conv(table('ᗩᗷᑕᗪᗴᖴᘜᕼᓰᒎᛕᒪᗰᑎᗝᑭᑫᖇᔕTᑌᐯᗯ᙭Yᘔ'))],
    ['Mata Uang', conv(table('₳฿₵ĐɆ₣₲ⱧłJ₭Ⱡ₥₦Ø₱QɌ₴₮ɄV₩ӾɎⱫ'))],
    ['Vintage', conv(table('ąცƈɖɛʄɠɧıʝƙƖɱŋơ℘ҩɾʂɬų۷ῳҳყʐ'))],
    ['Stylish', conv(table('αႦƈԃҽϝɠԋιʝƙʅɱɳσρϙɾʂƚυʋɯxყȥ'))],
    ['Rusia', conv(table('ДБҀↁЄƑԌЊЇЈЌЛМИФРQЯЅГЦѴЩЖЧZ'))],
    ['Kurung', conv(block(0x249C, null, null))],
    ['Subscript', t => conv({ a: 'ₐ', e: 'ₑ', h: 'ₕ', i: 'ᵢ', j: 'ⱼ', k: 'ₖ', l: 'ₗ', m: 'ₘ', n: 'ₙ', o: 'ₒ', p: 'ₚ', r: 'ᵣ', s: 'ₛ', t: 'ₜ', u: 'ᵤ', v: 'ᵥ', x: 'ₓ' })(t.toLowerCase())],
    ['Garis Atas', mark('\u0305')],
    ['Garis Ganda', mark('\u0333')],
    ['Garis Miring', mark('\u0338')],
    ['Invisible Ink', mark('\u0489')],
    ['Gantian', t => Array.from(t, (c, i) => i % 2 ? c.toLowerCase() : c.toUpperCase()).join('')],
    ['Titik', t => Array.from(t).join('•')],
    ['Bintang Sela', t => Array.from(t).join('★')],
    ['Campur', t => Array.from(t, (c, i) => mix[i % mix.length][c] ?? c).join('')]
  ];

  // Kombinasi: gaya populer + hiasan di kiri-kanan teks
  const byName = new Map(styles);
  const wraps = [['Bintang', '★彡 ', ' 彡★'], ['Hati', '♥ ', ' ♥'], ['Kilau', '✨ ', ' ✨'], ['Sayap', '꧁༺ ', ' ༻꧂'],
    ['Kotak', '【', '】'], ['Siku', '「', '」'], ['Garis', '━━ ', ' ━━']];
  /** @type {Array<[string, (t: string) => string]>} */
  const bases = [['Biasa', t => t]];
  ['Bold', 'Script', 'Bold Script', 'Fraktur', 'Double Struck', 'Monospace', 'Bubble', 'Wide', 'Small Caps'].forEach(n => {
    const f = byName.get(n);
    if (f) bases.push([n, f]);
  });
  bases.forEach(([bn, f]) => wraps.forEach(([wn, a, b]) => styles.push([bn + ' + ' + wn, t => a + f(t) + b])));

  /** @param {string} id
   *  @returns {any} */
  const $ = id => document.getElementById(id);
  const input = $('in'), list = $('list'), toast = $('toast');
  let timer;

  /** @param {string} text */
  const copy = async text => {
    try { await navigator.clipboard.writeText(text); }
    catch {
      // cadangan untuk browser lama / halaman non-HTTPS
      const doc = /** @type {any} */ (document);
      const t = document.createElement('textarea');
      t.value = text; t.setAttribute('readonly', '');
      document.body.append(t); t.select(); doc.execCommand('copy'); t.remove();
    }
    toast.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('show'), 1500);
  };

  // Semua teks dimasukkan lewat textContent (bukan innerHTML) => aman dari XSS
  const PAGE = 20;
  let shown = PAGE;
  const more = $('more');
  const rows = styles.map(([name, fn], i) => {
    const li = document.createElement('li');
    li.hidden = i >= PAGE;
    const label = document.createElement('span'); label.className = 'name'; label.textContent = name;
    const out = document.createElement('span'); out.className = 'out';
    const btn = document.createElement('button'); btn.type = 'button'; btn.textContent = 'Salin';
    btn.addEventListener('click', () => copy(out.textContent || ''));
    li.append(label, out, btn); list.append(li);
    return { fn, out, li };
  });

  const render = () => {
    const v = input.value.slice(0, 100).trim() || 'XDFAMILY';
    rows.forEach(r => { r.out.textContent = r.fn(v); });
  };
  more.hidden = rows.length <= PAGE;
  more.addEventListener('click', () => {
    shown += PAGE;
    rows.forEach((r, i) => { r.li.hidden = i >= shown; });
    more.hidden = shown >= rows.length;
  });
  input.addEventListener('input', render);

  // Musik latar: tombol putar/jeda + mulai otomatis saat layar pertama kali disentuh
  const bgm = $('bgm'), mbtn = $('music'), vid = document.querySelector('video');
  let userPaused = false;
  const sync = () => {
    const on = !bgm.paused;
    mbtn.setAttribute('aria-pressed', String(on));
    mbtn.classList.toggle('on', on);
    mbtn.textContent = on ? '❚❚ Jeda musik' : '♪ Putar musik';
  };
  const play = () => bgm.play().then(sync, sync);   // kalau diblokir browser, tidak error
  bgm.volume = 0.5;
  mbtn.addEventListener('click', () => {
    if (bgm.paused) { userPaused = false; play(); } else { userPaused = true; bgm.pause(); sync(); }
  });
  /** @param {any} e */
  const first = e => {
    if (mbtn.contains(e.target)) return;
    removeEventListener('pointerdown', first);
    if (vid && vid.paused) vid.play().catch(() => {});   // jaga-jaga kalau autoplay video diblokir
    if (!userPaused && bgm.paused) play();
  };
  addEventListener('pointerdown', first);

  render();
})();
