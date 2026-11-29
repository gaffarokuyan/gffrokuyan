// "Ez dixwim!" — Dersa 22 (tahta dersi): xwarin / vexwarin fiillerinin şimdiki zamanı.
// Komedi: Ronî her şahsı "örneklemek" için bir şey yer; kedi pastasını yer; sonunda on bardak çay içer. Haydar yok.
// Sesler: ElevenLabs eleven_v4 (Berfîn = Ülgen, Ronî = Yunus C). Örnek cümleler Latin, diğerleri Arap harfli.
(function () {
  const INKC = '#1f1b16';
  const LAND = /[?&]land=1/.test(location.search);
  const SAFE = H => (id, f = 0) => (H.TL.marks[id] ? H.T(id, f) : NaN);
  const TEACH = { pose: 'show', expr: 'happy' }, LAUGH = { pose: 'face', expr: 'happy' };
  const B = (id, ku, tr, tts, o = {}) => ({ id, who: 'B', ku, tr, tts, gap: .45, s: TEACH, ...o });
  const R = (id, ku, tr, tts, o = {}) => ({ id, who: 'R', ku, tr, tts, gap: .45, s: { pose: 'point', expr: 'happy' }, ...o });
  const HA = (id, ku, tr, tts, o = {}) => B(id, ku, tr, tts, { laugh: true, s: LAUGH, then: [{ f: .35, s: { pose: 'point', expr: 'happy' } }], l: { pose: 'idle', expr: 'wide' }, ...o });
  const TEA = `<ellipse cy="30" rx="34" ry="8" fill="#fff" stroke="#1f1b16" stroke-width="5"/><path d="M-15 -24q8 22 -2 50h34q-10 -28 -2 -50z" fill="#D9531E"/><path d="M-17 -34q12 30 -3 62h40q-15 -32 -3 -62z" fill="none" stroke="#1f1b16" stroke-width="5"/>`;
  const S5 = `stroke="#1f1b16" stroke-width="5" stroke-linejoin="round"`;
  const NAN = (b = 0) => `<g><path d="M-48 -8q0 -26 48 -26t48 26v22h-96z" fill="#E7B66A" ${S5}/><path d="M-48 14h96" ${S5}/><path d="M-30 -14q6 -8 12 0M-4 -16q6 -8 12 0M22 -14q6 -8 12 0" fill="none" stroke="#B8823A" stroke-width="4"/>${b ? `<circle cx="48" cy="-6" r="${10 + b * 34}" fill="#F6ECD6"/>` : ''}</g>`;
  const SEV = (b = 0) => `<g><circle r="30" fill="#E53935" ${S5}/><path d="M0 -30q4 -14 14 -18" fill="none" ${S5}/><path d="M4 -40q14 -8 22 2q-12 8 -22 -2z" fill="#43A047" ${S5}/>${b ? `<circle cx="30" cy="-6" r="${8 + b * 26}" fill="#F6ECD6"/>` : ''}</g>`;
  const PASTA = (k = 1) => `<g><rect x="-50" y="${-50 * k}" width="${100 * k}" height="${50 * k}" rx="6" fill="#F8BBD0" ${S5}/><path d="M-50 ${-34 * k}h${100 * k}" stroke="#fff" stroke-width="8"/>${k > .5 ? `<circle cx="0" cy="${-60 * k}" r="10" fill="#E53935" ${S5}/>` : ''}<ellipse cy="4" rx="70" ry="12" fill="#fff" ${S5}/></g>`;
  const CAT = (t, eat) => `<g><ellipse cy="-30" rx="46" ry="30" fill="#FF9F43" ${S5}/><path d="M40 -40q34 -20 26 -60" fill="none" stroke="#1f1b16" stroke-width="12" stroke-linecap="round"/><path d="M40 -40q34 -20 26 -60" fill="none" stroke="#FF9F43" stroke-width="5" stroke-linecap="round"/><g transform="translate(-48 ${-52 + (eat ? Math.abs(Math.sin(t * 14)) * 10 : 0)})"><circle r="28" fill="#FF9F43" ${S5}/><path d="M-22 -14l-6 -26l20 12zM22 -14l6 -26l-20 12z" fill="#FF9F43" ${S5}/><path d="M-12 -4q4 -5 8 0M4 -4q4 -5 8 0" fill="none" stroke="#1f1b16" stroke-width="4"/><path d="M-6 10q6 6 12 0" fill="none" stroke="#1f1b16" stroke-width="4"/></g><path d="M-30 -4v26M-10 -2v24M14 -2v24M34 -4v26" ${S5} stroke-width="9" stroke-linecap="round"/></g>`;

  const SEQ = [
    // ---------- giriş ----------
    B('a01', 'Silav! Îro em fêrî lêkera *xwarinê* dibin.', 'Merhaba! Bugün "xwarin" (yemek) fiilini öğreniyoruz.', '[cheerful, warm] سلاڤ! ئیرۆ ئەم فێری لێکەرا Xwarinê دبن.', { gap: .2, write: 1, s: { pose: 'wave', expr: 'happy' } }),
    R('a02', '*Xwarin*?! Ev dersa herî baş e!', 'Yemek mi?! Bu en güzel ders!', '[overjoyed, excited] Xwarin?! ئەڤ دەرسا هەری باشە!', { s: { pose: 'cheer', expr: 'happy', hop: 26 } }),
    HA('a03', 'Hi hi! Ronî, em tenê *dinivîsin*, naxwin!', 'Hi hi! Ronî, sadece yazıyoruz, yemiyoruz!', '[giggles] Hi hi! رۆنی، ئەم تەنێ دنڤیسن، ناخۆن!'),

    // ---------- EZ ----------
    B('b01', 'Ez *dixwim*. Ez nan dixwim.', 'Ben yiyorum. Ben ekmek yiyorum.', '[clearly, teaching] Ez dixwim. Ez nan dixwim.', { write: 1 }),
    R('b02', 'Baş e, ez jî nîşan didim: Ez… *dixwim*!', 'Tamam, ben de göstereyim: Ben… yiyorum!', '[sly, then triumphant] باشە، ئەز ژی نیشان ددم: Ez… dixwim!', { s: { pose: 'point', expr: 'smug' }, then: [{ f: .6, s: { pose: 'cheer', expr: 'happy' } }] }),
    B('b03', 'Ronî! Ew nanê *min* bû!', 'Ronî! O benim ekmeğimdi!', '[shocked, outraged] رۆنی! ئەو نانێ من بوو!', { gap: .3, s: { pose: 'up', expr: 'angry', red: .5 }, l: { pose: 'idle', expr: 'happy' } }),
    R('b04', 'Ders bû, ders! Ez dixwim… nan *xweş* e!', 'Ders içindi, ders! Yiyorum… ekmek güzel!', '[mouth full, happy] دەرس بوو، دەرس! Ez dixwim… نان خۆشە!', { s: { pose: 'idle', expr: 'happy' } }),

    // ---------- TU ----------
    B('c01', 'Tu *dixwî*. Ronî, tu çi dixwî?', 'Sen yiyorsun. Ronî, ne yiyorsun?', '[teaching, a bit suspicious] Tu dixwî. رۆنی، Tu çi dixwî?', { write: 1, s: { pose: 'show', expr: 'smug' } }),
    R('c02', 'Tu sêvê dixwî? …Na! *Ez* dixwim!', 'Elmayı sen mi yiyorsun? …Hayır! Ben yiyorum!', '[innocent, then grabbing] Tu sêvê dixwî? … نا! Ez dixwim!', { s: { pose: 'think', expr: 'normal' }, then: [{ f: .55, s: { pose: 'cheer', expr: 'smug' } }] }),
    HA('c03', 'Hi hi hi! Ronî, tu *her tiştî* dixwî!', 'Hi hi hi! Ronî, her şeyi yiyorsun!', '[laughing helplessly] Hi hi hi! رۆنی، تو هەر تشتی دخۆی!'),

    // ---------- EW ----------
    B('d01', 'Ew *dixwe*. Binêre: pisîk dixwe.', 'O yiyor. Bak: kedi yiyor.', '[teaching, pointing] Ew dixwe. بنێرە: Pisîk dixwe.', { write: 1, s: { pose: 'point', expr: 'happy', look: 1 } }),
    R('d02', 'Ew… pasta *min* dixwe?! Naaa!', 'O… benim pastamı yiyor?! Hayııır!', '[horrified, then wailing] ئەو… پاستا من دخۆت؟! نااا!', { gap: .3, s: { pose: 'up', expr: 'wide' }, then: [{ f: .5, s: { pose: 'down', expr: 'sad', tear: true } }] }),
    B('d03', 'Aferîn, Ronî! Hevok rast e: *Pisîk pastayê dixwe.*', 'Aferin Ronî! Cümle doğru: Kedi pastayı yiyor.', '[cheerful, oblivious] ئافەرین، رۆنی! هەڤۆک راستە: Pisîk pastayê dixwe.', { write: 1, s: { pose: 'cheer', expr: 'happy' }, l: { pose: 'down', expr: 'sad', tear: true } }),
    R('d04', 'Hevok rast e… lê dilê min *şikest*.', 'Cümle doğru… ama kalbim kırıldı.', '[sobbing, dramatic] هەڤۆک راستە… لێ دلێ من شکەست.', { s: { pose: 'face', expr: 'sad', tear: true } }),

    // ---------- EM · HÛN · EW ----------
    B('e01', 'Niha pirjimar: *Em dixwin. Hûn dixwin. Ew dixwin.*', 'Şimdi çoğul: Biz yiyoruz. Siz yiyorsunuz. Onlar yiyor.', '[clearly, teaching] نها پرژمار: Em dixwin. Hûn dixwin. Ew dixwin.', { write: 1 }),
    R('e02', 'Hêsan e! Em *dixwim*!', 'Kolay! Biz yiyorum!', '[overconfident] هێسانە! Em dixwim!', { s: { pose: 'hips', expr: 'smug' } }),
    HA('e03', 'Hi hi hi! Na! Em *dixwin*! "Dixwim" tenê ji bo *ez* e.', 'Hi hi hi! Hayır! "Em dixwin"! "Dixwim" sadece "ez" için.', '[giggles, then gently correcting] Hi hi hi! نا! Em dixwin! Dixwim… تەنێ ژ بۆ Ez ە.'),
    R('e04', 'Baş e… Em dixwin! Hûn dixwin! Ew dixwin! …Lê ez? Tiştek *nemaye*!', 'Tamam… Biz yiyoruz! Siz yiyorsunuz! Onlar yiyor! …Ama ben? Hiçbir şey kalmadı!', '[reciting fast, then sad realization] باشە… Em dixwin! Hûn dixwin! Ew dixwin! … لێ ئەز؟ تشتەک نەمایە!', { s: { pose: 'cheer', expr: 'happy' }, then: [{ f: .7, s: { pose: 'shrug', expr: 'sad' } }] }),

    // ---------- RÊZIMAN (dilbilgisi kartı) ----------
    B('g01', 'Niha *rêziman*! Binêre: *di* + kok + *paşgir*.', 'Şimdi dilbilgisi! Bak: di + kök + şahıs eki.', '[enthusiastic teacher] نها رێزمان! بنێرە: Di… kok… paşgir.', { gap: .7, s: { pose: 'show', expr: 'happy' } }),
    B('g02', 'Ez di-xw-*im*, tu di-xw-*î*, ew di-xw-*e*.', 'Ben yiyorum, sen yiyorsun, o yiyor.', '[clearly, rhythmic, teaching] Ez dixwim… tu dixwî… ew dixwe.', { s: { pose: 'point', expr: 'happy' } }),
    B('g03', 'Em, hûn, ew: hemû di-xw-*in*.', 'Biz, siz, onlar: hepsi "dixwin".', '[clearly, teaching] Em, hûn, ew: هەمی Dixwin.', { s: { pose: 'show', expr: 'happy' } }),
    R('g04', 'Ooo… wek *pizzayê* ye: bingeh heman e, ser diguhere!', 'Ooo… pizza gibi: hamur aynı, malzeme değişiyor!', '[amazed, discovering, delighted] ئۆۆۆ… وەک پیززایێ یە: بنگەه هەمان ە، سەر دگوهەرە!', { s: { pose: 'think', expr: 'normal' }, then: [{ f: .35, s: { pose: 'cheer', expr: 'happy' } }] }),
    HA('g05', 'Hi hi hi! Erê Ronî, *rast* e!', 'Hi hi hi! Evet Ronî, doğru!', '[giggles, proud] Hi hi hi! ئەرێ رۆنی، راستە!'),
    B('g06', 'Neyînî: *di* dibe *na*. Ez *naxwim*.', 'Olumsuz: "di", "na" olur. Ben yemiyorum.', '[clearly, teaching] نەیینی: Di… dibe… Na. Ez naxwim.', { s: { pose: 'point', expr: 'happy' } }),
    R('g07', 'Ez *naxwim*?! Ev hevok ji bo min *tune* ye!', 'Ben yemiyor muyum?! Bu cümle benim için yok!', '[outraged, comic disbelief] Ez naxwim?! ئەڤ هەڤۆک ژ بۆ من تونە یە!', { s: { pose: 'up', expr: 'angry', shake: 1 } }),

    // ---------- VEXWARIN ----------
    B('f01', 'Ronî, xem neke. Çay heye. Tu çayê *vedixwî*?', 'Ronî, üzülme. Çay var. Çay içer misin?', '[kind, comforting] رۆنی، خەم نەکە. چای هەیە. Tu çayê vedixwî?', { write: 1, s: { pose: 'show', expr: 'happy' } }),
    R('f02', 'Erê!!! Ez çayê *vedixwim*! Deh qedeh!', 'Eveeet!!! Çay içiyorum! On bardak!', '[ecstatic, shouting with joy] ئەرێ!!! Ez çayê vedixwim! دەه قەدەح!', { gap: .3, write: 1, s: { pose: 'cheer', expr: 'happy', hop: 30 } }),
    HA('f03', 'Hi hi hi! Deh?! Ronî, *bes* e!', 'Hi hi hi! On mu?! Ronî, yeter!', '[laughing, amazed] Hi hi hi! دەه؟! رۆنی، بەسە!', { gap: 1.2 }),
    R('f04', 'Bes nîne! Çay *dil* e, çay *jiyan* e!', 'Yetmez! Çay gönüldür, çay hayattır!', '[dramatic, poetic, very serious] بەس نینە! چای دلە، چای ژیانە!', { s: { pose: 'show', expr: 'happy' } }),

    // ---------- DORA TE ----------
    B('q01', 'Niha dora *te* ye! Ez nan… ___ ?', 'Şimdi sıra sende! Ben ekmek… ?', '[cheerful, inviting] نها دۆرا تە یە! Ez nan… çi?', { gap: .5, s: { pose: 'show', expr: 'happy' } }),
    { id: 'qa', wait: 3.6 },
    B('q02', 'Bersiv: *dixwim*! Ez nan dixwim. Aferîn!', 'Cevap: dixwim! Ben ekmek yiyorum. Aferin!', '[happy] بەرسڤ: Dixwim! Ez nan dixwim. ئافەرین!', { gap: .2, s: { pose: 'cheer', expr: 'happy' } }),
    B('q03', 'Pirsa *duyem*: Em çayê… ___ ?', 'İkinci soru: Biz çay… ?', '[curious] پرسا دویەم: Em çayê… çi?', { gap: .5, s: { pose: 'show', expr: 'happy' } }),
    { id: 'qb', wait: 3.6 },
    R('q04', 'Ez dizanim! Lê *nabêjim*! Bersiva xwe di *şîroveyan* de binivîse!', 'Biliyorum! Ama söylemem! Cevabını yorumlara yaz!', '', { gap: .2, s: { pose: 'point', expr: 'smug' } }),
    { id: 'qz', wait: 1.0 },
  ];

  // ---------- tahta ----------
  const W_ = '#fff', Y_ = '#FFE14D', P_ = '#FF9EC4', G_ = '#9BE59B';
  const PAGES = [
    ['a01', 'XWARIN = yemek', [['a01', .6, '*xwarin* → *dixw*-'], ['a03', .3, '*nan* · *sêv* · *çay*', P_]]],
    ['b01', 'EZ', [['b01', .05, 'Ez *dixwim*.'], ['b01', .5, 'Ez nan *dixwim*.']]],
    ['c01', 'TU', [['c01', .05, 'Tu *dixwî*.'], ['c01', .55, 'Tu çi *dixwî*?']]],
    ['d01', 'EW', [['d01', .05, 'Ew *dixwe*.'], ['d03', .5, 'Pisîk pastayê *dixwe*.', G_]]],
    ['e01', 'EM · HÛN · EW', [['e01', .2, 'Em *dixwin*.'], ['e01', .5, 'Hûn *dixwin*.'], ['e01', .78, 'Ew *dixwin*.']]],
    ['f01', 'VEXWARIN = içmek', [['f01', .2, 've + *di* + xw + *im*', P_], ['f01', .6, 'Tu çayê *vedixwî*?'], ['f02', .3, 'Ez çayê *vedixwim*!', Y_]]],
  ];
  const BD = LAND ? { x: -105, y: 600, w: 540, h: 440 } : { x: 46, y: 372, w: 988, h: 392 };
  const FS = LAND ? 46 : 58, LH = LAND ? 84 : 76, TOP = LAND ? 140 : 124;
  const CPS = 15;
  const plain = x => x.replace(/\*/g, '');
  const WDL = L => Math.max(.45, plain(L[2]).replace(/\s+/g, ' ').length / CPS);
  function partial(txt, n) { let o = '', k = 0, hl = false; for (const ch of txt) { if (ch === '*') { o += hl ? '</tspan>' : '<tspan fill="#FFE14D">'; hl = !hl; continue; } if (k >= n) break; o += ch.replace('&', '&amp;').replace('<', '&lt;'); k++; } if (hl) o += '</tspan>'; return o; }
  function curPage(t, H) { let k = 0; PAGES.forEach((p, i) => { if (t >= H.T(p[0], 0)) k = i; }); return k; }
  function writing(t, H) { const pg = PAGES[curPage(t, H)]; for (const L of pg[2]) { const a = H.T(L[0], L[1]), d = WDL(L); if (t >= a && t < a + d) return { who: L[4] || 'B', u: (t - a) / d }; } return null; }

  // DORA TE soruları
  const QZ = [
    { a: 'q01', w: 'qa', rev: 'q02', end: 'q03', sent: ['Ez nan', 'dixwim', 'Ben ekmek yiyorum.'], opts: ['dixwim', 'dixwî', 'dixwe'], note: 'ez → dixwim  ·  Ez nan dixwim' },
    { a: 'q03', w: 'qb', end: 'qz', sent: ['Em çayê', 'vedixwin', 'Biz çay içiyoruz.'], opts: ['vedixwim', 'vedixwin', 'vedixwe'], hint: 'İpucu: em = biz (çoğul)' },
  ];

  window.EP = {
    title: 'EZ DIXWIM!',
    tag: 'Kurdî A1 · Dersa 22',
    noClock: true,
    noTable: true,
    seq: SEQ,
    tail: 2.0,
    bubbles: [],
    icons: {
      tu: H => `<circle cy="-14" r="18" fill="#2F7DE1" ${H.S} stroke-width="5"/><path d="M-30 36q0 -34 30 -34t30 34z" fill="#2F7DE1" ${H.S} stroke-width="5"/>`,
      ez: H => `<circle cy="-14" r="18" fill="#F06A9B" ${H.S} stroke-width="5"/><path d="M-30 36q0 -34 30 -34t30 34z" fill="#F06A9B" ${H.S} stroke-width="5"/>`,
      em: H => `<circle cx="-18" cy="-14" r="15" fill="#F06A9B" ${H.S} stroke-width="5"/><circle cx="18" cy="-14" r="15" fill="#2F7DE1" ${H.S} stroke-width="5"/><path d="M-42 36q0 -30 24 -30q12 0 18 10q6 -10 18 -10q24 0 24 30z" fill="#C9A24D" ${H.S} stroke-width="5"/>`,
      pisik: H => `<g transform="translate(0 14) scale(.6)">${CAT(0, false)}</g>`,
      nan: H => `<g transform="scale(.8)">${NAN()}</g>`,
      sev: H => `<g transform="scale(.9)">${SEV()}</g>`,
      tea: H => `<g transform="scale(.9)">${TEA}</g>`,
    },
    outro: { id: 'zz', laugh: 'zl', ku: 'Gundîno, xatirê we hemiyan!', tr: '' },
    subscribe: { id: 'zs' },
    coverWords: [['dixwim', 'yiyorum'], ['dixwî', 'yiyorsun'], ['dixwe', 'yiyor'], ['dixwin', 'yiyoruz'], ['vexwarin', 'içmek'], ['nan', 'ekmek'], ['sêv', 'elma']],
    vocab: [
      ['Ez dixwim.', 'Ben yiyorum.'],
      ['Tu dixwî.', 'Sen yiyorsun.'],
      ['Ew dixwe.', 'O yiyor.'],
      ['Em dixwin.', 'Biz yiyoruz.'],
      ['Hûn dixwin.', 'Siz yiyorsunuz.'],
      ['Ew dixwin.', 'Onlar yiyor.'],
      ['xwarin', 'yemek (yemek yemek)'],
      ['vexwarin', 'içmek'],
      ['nan', 'ekmek'],
      ['sêv', 'elma'],
    ],
    vocabIcons: ['ez', 'tu', 'pisik', 'em', 'em', 'em', 'nan', 'tea', 'nan', 'sev'],
    vocabTts: {
      ku: ['Ez dixwim', 'Tu dixwî', 'Ew dixwe', 'Em dixwin', 'Hûn dixwin', 'Ew dixwin', 'Xwarin', 'Vexwarin', 'Nan', 'Sêv'],
      tr: ['Ben yiyorum', 'Sen yiyorsun', 'O yiyor', 'Biz yiyoruz', 'Siz yiyorsunuz', 'Onlar yiyor', 'yemek', 'içmek', 'ekmek', 'elma'],
    },

    sfx(H) {
      const T = SAFE(H), out = [];
      for (const l of SEQ) if (l.laugh) out.push({ type: 'rise', at: T(l.id, 0) });
      for (const p of PAGES) { if (p[0] !== 'a01') out.push({ type: 'sweep', at: T(p[0], 0) - .25 }); for (const L of p[2]) { const a = T(L[0], L[1]), d = WDL(L); for (let k = 0; k * .13 < d; k++) out.push({ type: 'tek', at: a + k * .13 }); } }
      out.push({ type: 'boing', at: T('a02', .1) });
      out.push({ type: 'whoosh', at: T('b02', .55) }, { type: 'pop', at: T('b02', .75) });
      for (let k = 0; k < 6; k++) out.push({ type: 'tek', at: T('b02', .8) + k * .32 });
      out.push({ type: 'whoosh', at: T('c02', .5) }, { type: 'pop', at: T('c02', .7) }, { type: 'pop', at: T('c02', .85) });
      out.push({ type: 'boing', at: T('d01', .3) }, { type: 'rise', at: T('d02', .05) }, { type: 'thud', at: T('d02', .55) });
      out.push({ type: 'cross', at: T('e02', .6) }, { type: 'ding', at: T('e04', .55) }, { type: 'thud', at: T('e04', .8) });
      for (let k = 0; k < 10; k++) out.push({ type: 'pop', at: T('f02', .45) + k * .22 });
      out.push({ type: 'chime', at: T('f04', .6) });
      out.push({ type: 'whoosh', at: T('g01', 0) - .35 }); for (const f of [.38, .55, .75]) out.push({ type: 'dum', at: T('g01', f) + .1 });
      for (const f of [.02, .36, .7]) out.push({ type: 'pop', at: T('g02', f) }); for (const f of [.05, .2, .35]) out.push({ type: 'pop', at: T('g03', f) });
      out.push({ type: 'boing', at: T('g04', .2) }, { type: 'sweep', at: T('g06', .25) }, { type: 'cross', at: T('g07', .1) });
      for (const q of ['qa', 'qb']) for (let k = 0; k < 3; k++) out.push({ type: 'tek', at: T(q, 0) + .3 + k * 1.1 });
      out.push({ type: 'whoosh', at: T('q01', 0) }, { type: 'ding', at: T('q02', 0) }, { type: 'rise', at: T('q02', .05) }, { type: 'whoosh', at: T('q03', 0) - .3 }, { type: 'pop', at: T('q04', .5) });
      return out;
    },

    tweak(t, P, H) {
      const T = SAFE(H), Rr = P.R, Bb = P.B;
      const w = writing(t, H);
      if (w) { const wob = Math.sin(t * 30) * 8; if (LAND) { Bb.look = -1; Bb.la = [96 + wob * .5, 100 + wob]; } else { Bb.la = [150 + wob * .4, 172 + wob]; } }
      // Berfîn yiyeceği tutar (sağ el önde)
      if ((t > T('b01', 0) && t < T('b02', .6)) || (t > T('c01', 0) && t < T('c02', .55))) Bb.ra = [60, 40];
      // Ronî çiğner
      const chew = (t > T('b02', .75) && t < T('b04', 1)) || (t > T('c02', .75) && t < T('c03', 1));
      if (chew && !(Rr.mouth > .15)) { Rr.mouth = .25 + .25 * Math.abs(Math.sin(t * 16)); Rr.expr = 'happy'; }
      if (chew) Rr.la = [100, 150];
      // pasta yenirken Ronî çöker, hıçkırır
      if (t > T('d02', .5) && t < T('d04', 1)) { Rr.dy = Math.abs(Math.sin(t * 9)) * 6 + 10; }
      // çay: her yudumda el ağza
      if (t > T('f02', .4) && t < T('f04', 0)) { const k = (t - T('f02', .4)) % .44 < .22; Rr.la = k ? [150, 175] : [100, 140]; Rr.expr = 'happy'; Rr.dy = -Math.abs(Math.sin(t * 9)) * 8; }
      // gülme
      const L = SEQ.find(l => l.laugh && t >= T(l.id, 0) - .05 && t < T(l.id, .4));
      if (L) Bb.dy = -Math.abs(Math.sin((t - T(L.id, 0)) * 16)) * 12;
    },

    back(t, P, H) {
      const S = H.S, T = SAFE(H);
      let s = '';
      if (!LAND) s += `<rect x="6" y="490" width="408" height="400" fill="#F6ECD6"/>`; else s += `<rect x="-10" y="440" width="450" height="170" fill="#F6ECD6"/>`;
      const { x, y, w, h } = BD, pi = curPage(t, H), pg = PAGES[pi], p0 = T(pg[0], 0);
      if (LAND) s += `<path d="M${x + 90} ${y + h}l-50 ${H.FLOOR - y - h - 10}M${x + w - 90} ${y + h}l50 ${H.FLOOR - y - h - 10}" ${S} stroke-width="14"/>`;
      s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="#8D5A2B" ${S} stroke-width="8"/><rect x="${x + 18}" y="${y + 18}" width="${w - 36}" height="${h - 36}" rx="6" fill="#1F4D3A" ${S} stroke-width="5"/>`;
      s += `<rect x="${x + 30}" y="${y + h - 16}" width="${w - 60}" height="16" rx="6" fill="#A56F38" ${S} stroke-width="5"/><rect x="${x + w - 190}" y="${y + h - 30}" width="60" height="16" rx="4" fill="#fff" ${S} stroke-width="3"/><rect x="${x + w - 110}" y="${y + h - 34}" width="70" height="22" rx="5" fill="#B0BEC5" ${S} stroke-width="3"/>`;
      const wipe = pi > 0 ? H.seg(t, p0 - .3, p0 + .15) : 1, fade = pi > 0 ? H.seg(t, p0, p0 + .3) : 1;
      s += `<g opacity="${fade}" font-family="Baloo,sans-serif">`;
      s += `<text x="${x + w / 2}" y="${y + (LAND ? 92 : 78)}" text-anchor="middle" font-size="${LAND ? 46 : 44}" font-weight="800" fill="#FFE14D" letter-spacing="2">${pg[1]}</text><path d="M${x + 60} ${y + (LAND ? 112 : 94)}h${w - 120}" stroke="#ffffff55" stroke-width="4" stroke-dasharray="14 10"/>`;
      pg[2].forEach((L, i) => {
        const a = T(L[0], L[1]); if (!(t >= a)) return;
        const ly = y + TOP + i * LH + FS * .8, lx = x + 60, col = L[3] || W_, txt = L[2];
        const d = WDL(L), N = plain(txt).length, u = H.seg(t, a, a + d), n = u >= 1 ? N : Math.floor(N * (u * u * .35 + u * .65));
        s += `<text x="${lx}" y="${ly}" font-size="${FS}" font-weight="800" fill="${col}" xml:space="preserve">${partial(txt, n)}${u < 1 ? `<tspan dx="3" dy="${Math.sin(t * 40) * 4}" fill="#fff" opacity=".8" font-size="${FS * .5}">●</tspan>` : ''}</text>`;
      });
      s += `</g>`;
      if (wipe > 0 && wipe < 1) s += `<rect x="${x + 18 + (w - 150) * wipe}" y="${y + 30}" width="110" height="${h - 70}" rx="10" fill="#B0BEC5" ${S} stroke-width="5" opacity=".9"/>`;
      // Ronî'nin pastası (yerde, sehpa üstünde) — kedi d sahnesinde yer
      { const px = LAND ? 1290 : H.RX + 160, py = H.FLOOR - 120, eaten = H.seg(t, T('d01', .55), T('d02', .9)), gone = t > T('d02', .9);
        s += `<path d="M${px - 70} ${py}h140M${px - 50} ${py}v120M${px + 50} ${py}v120" ${S} stroke-width="12" stroke-linecap="round"/>`;
        if (!gone) s += `<g transform="translate(${px} ${py - 6})">${PASTA(1 - eaten * .85)}</g>`; else s += `<g transform="translate(${px} ${py - 6})"><ellipse cy="4" rx="70" ry="12" fill="#fff" ${S5}/><circle cx="-20" cy="-4" r="5" fill="#F8BBD0"/><circle cx="14" cy="-2" r="4" fill="#F8BBD0"/></g>`; }
      return s;
    },

    front(t, P, H) {
      const T = SAFE(H), Rr = P.R, Bb = P.B, S = H.S;
      let s = '';
      const LL = SEQ.find(l => l.laugh && t >= T(l.id, 0) && t < T(l.id, 0) + 1);
      if (LL) { const u = t - T(LL.id, 0); s += `<text x="${Bb.x - 190}" y="${H.FLOOR - 470 - u * 30}" font-family="Baloo,sans-serif" font-size="50" font-weight="800" fill="#E0407B" opacity="${1 - u * .8}" transform="rotate(-8 ${Bb.x - 190} ${H.FLOOR - 470})">hi hi hi!</text>`; }
      const w = writing(t, H);
      if (w) { const [hx, hy] = H.hand(Bb, -1); s += `<rect x="${hx - 6}" y="${hy - 26}" width="12" height="30" rx="4" fill="#fff" ${S} stroke-width="3" transform="rotate(${LAND ? -60 : -20} ${hx} ${hy})"/>`; }
      const txt = (x, y, str, col, fs = 54, rot = -8, op = 1) => `<text x="${x}" y="${y}" font-family="Baloo,sans-serif" font-size="${fs}" font-weight="800" fill="${col}" stroke="#fff" stroke-width="7" paint-order="stroke" opacity="${op}" transform="rotate(${rot} ${x} ${y})">${str}</text>`;
      // EKMEK: Berfîn'de → Ronî kapar (yay çizerek uçar) → ısırıklarla küçülür
      { const a = T('b01', 0), fly = H.seg(t, T('b02', .55), T('b02', .72)), bite = H.seg(t, T('b02', .75), T('b04', .9));
        if (t > a && t < T('b04', 1) && bite < 1) { const [bx, by] = H.hand(Bb, 1), [rx, ry] = H.hand(Rr, -1), e = H.eio(fly);
          const x = H.lerp(bx, rx, e), y = H.lerp(by, ry, e) - Math.sin(e * Math.PI) * 140;
          s += `<g transform="translate(${x} ${y - 20}) rotate(${fly > 0 && fly < 1 ? fly * 360 : 0}) scale(${1 - bite * .7})">${NAN(Math.min(1, bite * 1.5))}</g>`;
          if (bite > 0) for (let k = 0; k < 3; k++) { const ph = (t * 1.7 + k * .33) % 1; s += `<circle cx="${rx + 20 + k * 14}" cy="${ry - 10 + ph * 140}" r="5" fill="#E7B66A" opacity="${1 - ph}"/>`; }
          if (fly >= 1 && bite < .9) s += txt(Rr.x + 90, H.FLOOR - 560, 'hamm!', '#D9531E', 48, -6, .5 + .5 * Math.abs(Math.sin(t * 6))); } }
      // ELMA
      { const a = T('c01', 0), fly = H.seg(t, T('c02', .5), T('c02', .66)), bite = H.seg(t, T('c02', .7), T('c03', 1));
        if (t > a && t < T('c03', 1) + .2 && bite < 1) { const [bx, by] = H.hand(Bb, 1), [rx, ry] = H.hand(Rr, -1), e = H.eio(fly);
          const x = H.lerp(bx, rx, e), y = H.lerp(by, ry, e) - Math.sin(e * Math.PI) * 120;
          s += `<g transform="translate(${x} ${y - 20}) scale(${1 - bite * .6})">${SEV(Math.min(1, bite * 1.4))}</g>`;
          if (bite > 0 && bite < .9) s += txt(Rr.x + 80, H.FLOOR - 560, 'kirç!', '#C62828', 50, 6); } }
      // KEDİ: sağdan girer, pastayı yer, dudaklarını yalar
      { const a = T('d01', .25), b = T('d04', 1) + .6;
        if (t > a && t < b + 1.2) { const px = (LAND ? 1290 : H.RX + 160) + 90, inn = H.eio(H.seg(t, a, a + .9)), out = H.eio(H.seg(t, b, b + 1.2)), cx = H.lerp(1600, px, inn) + out * 900, eat = t > T('d01', .55) && t < T('d02', .9);
          s += `<g transform="translate(${cx} ${H.FLOOR}) scale(${inn < 1 || out > 0 ? -1 : -1} 1)">${CAT(t, eat)}</g>`;
          if (eat) s += txt(cx - 40, H.FLOOR - 160, 'ham ham', '#E65100', 40, 4);
          if (t > T('d03', 0) && t < T('d04', 1)) s += txt(cx - 60, H.FLOOR - 170, 'miyaw ♥', '#E0407B', 44, -4); } }
      // "Naaa!" büyük yazı
      if (t > T('d02', .45) && t < T('d02', 1)) { const u = H.back(H.seg(t, T('d02', .45), T('d02', .6))); s += `<g transform="translate(${Rr.x} ${H.FLOOR - 640}) scale(${u})">${txt(-110, 0, 'NAAA!', '#C62828', 90, -6)}</g>`; }
      // kırık kalp
      if (t > T('d04', .3) && t < T('d04', 1) + .4) { const u = H.seg(t, T('d04', .3), T('d04', .6)), sp = 8 + u * 26; s += `<g transform="translate(${Rr.x + 110} ${H.FLOOR - 560})"><path transform="translate(${-sp} 0) rotate(-12)" d="M0 30C-50 0 -36 -40 0 -18V30Z" fill="#E53935" ${S5}/><path transform="translate(${sp} 0) rotate(12)" d="M0 30C50 0 36 -40 0 -18V30Z" fill="#E53935" ${S5}/></g>`; }
      // yanlış çekim: kırmızı çarpı
      if (t > T('e02', .6) && t < T('e03', .5)) { const u = H.back(H.seg(t, T('e02', .6), T('e02', .8))); s += `<g transform="translate(${Rr.x + 120} ${H.FLOOR - 560}) scale(${u})"><path d="M-40 -40L40 40M40 -40L-40 40" stroke="#E53935" stroke-width="18" stroke-linecap="round"/></g>`; }
      // "Tiştek nemaye": boş tabak + mide guruldaması
      if (t > T('e04', .7) && t < T('f01', .3)) { s += txt(Rr.x + 70, H.FLOOR - 300, 'gurrr…', '#6D4C41', 44, 8, .6 + .4 * Math.sin(t * 10)); }
      // ÇAY: on bardak birikir
      { const a = T('f02', .45); if (t > a && t < T('f04', 1) + .8) { const n = Math.min(10, Math.floor((t - a) / .22) + 1), bx = Rr.x + 150, rows = [4, 3, 2, 1]; let k = 0;
          rows.forEach((c, r) => { for (let j = 0; j < c; j++) { if (k++ >= n) return; const x = bx + j * 52 + r * 26, y = H.FLOOR - 4 - r * 62; s += `<g transform="translate(${x} ${y - 30}) scale(.55)">${TEA}</g>`; } });
          if (t < T('f04', 0)) { const [hx, hy] = H.hand(Rr, -1); s += `<g transform="translate(${hx} ${hy - 26}) scale(.6)">${TEA}</g>`; s += txt(Rr.x - 40, H.FLOOR - 580, 'hûrp!', '#D9531E', 46, -6, .5 + .5 * Math.abs(Math.sin(t * 7))); }
          s += `<g transform="translate(${bx + 120} ${H.FLOOR - 330})"><circle r="44" fill="#FFD23F" ${S5}/><text y="16" text-anchor="middle" font-family="Baloo,sans-serif" font-size="46" font-weight="800" fill="${INKC}">${n}</text></g>`; } }
      // "Çay dil e, çay jiyan e": kalpler
      if (t > T('f04', .4) && t < T('f04', 1) + .6) { const u = H.seg(t, T('f04', .4), T('f04', 1) + .6); for (let k = 0; k < 4; k++) { const x = Rr.x - 60 + k * 50, y = H.FLOOR - 560 - u * 160 - k * 20; s += `<path transform="translate(${x} ${y}) scale(.7)" d="M0 18C-40 -10 -28 -40 0 -22C28 -40 40 -10 0 18Z" fill="#E53935" opacity="${1 - u}" ${S5}/>`; } }

      // ---------- RÊZIMAN kartı ----------
      { const a = T('g01', 0) - .35, e = T('g07', 1) + .4;
        if (t >= a && t < e) {
          const p = H.back(H.seg(t, a, a + .45)) * (1 - H.eio(H.seg(t, e - .35, e))), neg = H.seg(t, T('g06', .25), T('g06', .45));
          const CX = 540, CY = LAND ? 815 : 760, CW = LAND ? 1280 : 980, CH = LAND ? 600 : 720, F = 'font-family="Baloo,sans-serif" font-weight="800"';
          s += `<rect x="-600" y="0" width="3200" height="2400" fill="#0b2318" opacity="${.5 * Math.min(1, p)}"/>`;
          s += `<g transform="translate(${CX} ${CY}) scale(${p})" text-anchor="middle">`;
          s += `<rect x="${-CW / 2 + 10}" y="${-CH / 2 + 14}" width="${CW}" height="${CH}" rx="34" fill="#000" opacity=".25"/><rect x="${-CW / 2}" y="${-CH / 2}" width="${CW}" height="${CH}" rx="34" fill="#FBF5E6" stroke="#173D2A" stroke-width="10"/><rect x="${-CW / 2 + 16}" y="${-CH / 2 + 16}" width="${CW - 32}" height="${CH - 32}" rx="24" fill="none" stroke="#C9A227" stroke-width="4"/>`;
          s += `<rect x="-260" y="${-CH / 2 - 38}" width="520" height="76" rx="38" fill="#173D2A"/><text y="${-CH / 2 + 14}" ${F} font-size="40" fill="#FFD23F" letter-spacing="3">RÊZIMAN · DEMA NIHA</text>`;
          // formül blokları: [di|na] + [xw] + [im]
          const blk = (x, w, txt, col, at, flip = 0) => { const u = H.back(H.seg(t, at, at + .25)), dx = (1 - H.eio(H.seg(t, at, at + .35))) * (x < 0 ? -120 : x > 0 ? 120 : 0), sy = 1 - 2 * Math.min(flip, 1 - flip) * 0;
            return `<g transform="translate(${x + dx} ${-CH / 2 + 125}) scale(${u} ${Math.abs(Math.cos(flip * Math.PI)) * u + .001})"><rect x="${-w / 2}" y="-46" width="${w}" height="92" rx="20" fill="${col}" stroke="#173D2A" stroke-width="5"/><text y="20" ${F} font-size="58" fill="#fff">${txt}</text></g>`; };
          const fl = neg, pre = fl < .5 ? 'di' : 'na', pcol = fl < .5 ? '#1E63B5' : '#C62828';
          s += blk(-250, 160, pre, pcol, T('g01', .38), fl) + `<text x="-140" y="${-CH / 2 + 145}" ${F} font-size="54" fill="#173D2A" opacity="${H.seg(t, T('g01', .5), T('g01', .6))}">+</text>` + blk(0, 160, 'xw', '#C9A227', T('g01', .55)) + `<text x="140" y="${-CH / 2 + 145}" ${F} font-size="54" fill="#173D2A" opacity="${H.seg(t, T('g01', .7), T('g01', .8))}">+</text>` + blk(250, 180, 'ek', '#D81B60', T('g01', .75));
          s += `<text y="${-CH / 2 + 215}" font-family="Baloo,sans-serif" font-weight="700" font-size="32" fill="#7a6a3a" opacity="${H.seg(t, T('g01', .85), T('g01', 1))}">${fl < .5 ? 'ön ek  +  kök  +  şahıs eki' : 'olumsuz:  di → na'}</text>`;
          // çekim tablosu (iki sütun)
          const row = (x, y, pron, end, at, tr) => { const u = H.back(H.seg(t, at, at + .25)); if (u <= 0) return '';
            return `<g transform="translate(${x} ${y}) scale(${u})" text-anchor="start"><rect x="-20" y="-50" width="${LAND ? 560 : 430}" height="74" rx="18" fill="#fff" stroke="#E6D8B5" stroke-width="3"/><text x="0" y="2" ${F} font-size="${LAND ? 50 : 44}" fill="#173D2A" xml:space="preserve">${pron} <tspan fill="${pcol}">${pre}</tspan><tspan fill="#B8860B">xw</tspan><tspan fill="#D81B60">${end}</tspan></text><text x="${LAND ? 520 : 395}" y="0" text-anchor="end" font-family="Baloo,sans-serif" font-weight="700" font-size="28" fill="#8A6D1E">${fl < .5 ? tr[0] : tr[1]}</text></g>`; };
          const L0 = LAND ? -560 : -440, L1 = LAND ? 40 : 30, Y0 = -CH / 2 + 300, DY = 92;
          s += row(L0, Y0, 'Ez', 'im', T('g02', .02), ['yiyorum', 'yemiyorum']) + row(L0, Y0 + DY, 'Tu', 'î', T('g02', .36), ['yiyorsun', 'yemiyorsun']) + row(L0, Y0 + DY * 2, 'Ew', 'e', T('g02', .7), ['yiyor', 'yemiyor']);
          s += row(L1, Y0, 'Em', 'in', T('g03', .05), ['yiyoruz', 'yemiyoruz']) + row(L1, Y0 + DY, 'Hûn', 'in', T('g03', .2), ['yiyorsunuz', 'yemiyorsunuz']) + row(L1, Y0 + DY * 2, 'Ew', 'in', T('g03', .35), ['yiyorlar', 'yemiyorlar']);
          if (t > T('g03', .1)) s += `<text x="${L1 + (LAND ? 270 : 200)}" y="${Y0 - 64}" ${F} font-size="30" fill="#D81B60" opacity="${H.seg(t, T('g03', .5), T('g03', .7))}">çoğulda hep  -in  ✓</text>`;
          s += `<text x="${L0 + (LAND ? 270 : 200)}" y="${Y0 - 64}" ${F} font-size="30" fill="#1E63B5" opacity="${H.seg(t, T('g02', 0), T('g02', .2))}">tekil</text>`;
          // Ronî'nin pizzası: hamur aynı, malzeme değişir
          if (t > T('g04', .2) && t < T('g05', 1)) { const u = H.back(H.seg(t, T('g04', .2), T('g04', .4))), c = ['#E53935', '#43A047', '#FFB300'][Math.floor(t * 2.5) % 3];
            s += `<g transform="translate(${CW / 2 - 100} ${-CH / 2 + 110}) scale(${u * .85}) rotate(${t * 40})"><circle r="78" fill="#F3C26B" stroke="#173D2A" stroke-width="6"/><circle r="62" fill="#E57373"/>${[0, 1, 2, 3, 4].map(i => `<circle cx="${Math.cos(i * 1.26) * 36}" cy="${Math.sin(i * 1.26) * 36}" r="11" fill="${c}"/>`).join('')}</g>`; }
          s += `</g>`;
        } }
      // ---------- DORA TE kartı ----------
      for (const [qi, Q] of QZ.entries()) {
        const a = T(Q.a, 0) - .2, e = T(Q.end, qi === 0 ? 0 : 1) - (qi === 0 ? .35 : 0); if (!(t >= a && t < e)) continue;
        const p = H.back(H.seg(t, a, a + .4)) * (1 - H.eio(H.seg(t, e - .3, e)));
        const CX = LAND ? 600 : 540, CY = LAND ? 830 : 760, CW = LAND ? 1100 : 980, CH = 640, rev = Q.rev && t >= T(Q.rev, 0), qa0 = T(Q.w, 0), qa1 = T(Q.w, 1);
        s += `<rect x="-600" y="0" width="3200" height="2400" fill="#0b2318" opacity="${.45 * Math.min(1, p)}"/>`;
        s += `<g transform="translate(${CX} ${CY}) scale(${p})" font-family="Baloo,sans-serif" text-anchor="middle">`;
        s += `<rect x="${-CW / 2}" y="${-CH / 2}" width="${CW}" height="${CH}" rx="28" fill="#FBF5E6" stroke="#173D2A" stroke-width="10"/><rect x="${-CW / 2 + 16}" y="${-CH / 2 + 16}" width="${CW - 32}" height="${CH - 32}" rx="18" fill="none" stroke="#C9A227" stroke-width="4"/>`;
        s += `<rect x="-200" y="${-CH / 2 - 36}" width="400" height="72" rx="36" fill="#173D2A"/><text y="${-CH / 2 + 14}" font-size="40" font-weight="800" fill="#FFD23F" letter-spacing="2">DORA TE! ✎</text>`;
        s += `<text y="${-CH / 2 + 92}" font-size="30" font-weight="700" fill="#8A6D1E">SIRA SENDE · BOŞLUĞU DOLDUR</text>`;
        const fs = LAND ? 76 : 70, r = rev ? H.back(H.seg(t, T(Q.rev, 0), T(Q.rev, .15))) : 0;
        const blank = rev ? `<tspan fill="#2E7D32" text-decoration="underline" font-size="${fs * (.6 + .4 * r)}">${Q.sent[1]}</tspan>` : `<tspan fill="#C9A227">_____</tspan>`;
        s += `<text y="-10" font-size="${fs}" font-weight="800" fill="#173D2A" xml:space="preserve">${Q.sent[0]} ${blank} .</text><text y="62" font-size="40" font-weight="700" fill="#5B4A1E">${Q.sent[2]}</text>`;
        Q.opts.forEach((o, i) => { const ox = (i - 1) * 290, ok = rev && o === Q.sent[1], dim = rev && !ok;
          s += `<g transform="translate(${ox} 150)" opacity="${dim ? .35 : 1}"><rect x="-130" y="-44" width="260" height="80" rx="40" fill="${ok ? '#2E7D32' : '#fff'}" stroke="#173D2A" stroke-width="5"/><text y="12" font-size="42" font-weight="800" fill="${ok ? '#fff' : '#173D2A'}">${ok ? '✓ ' : ''}${o}</text></g>`; });
        if (t >= qa0 && t < qa1) { const k = Math.max(1, 3 - Math.floor((t - qa0 - .3) / 1.1)), f = ((t - qa0 - .3) % 1.1) / 1.1, sc = 1 + (1 - Math.min(1, f * 3)) * .4;
          s += `<g transform="translate(${CW / 2 - 70} ${-CH / 2 + 70}) scale(${sc})"><circle r="52" fill="#E53935" stroke="#173D2A" stroke-width="6"/><text y="20" font-size="60" font-weight="800" fill="#fff">${k}</text></g>`; }
        if (rev && Q.note) s += `<text y="${CH / 2 - 52}" font-size="38" font-weight="800" fill="#2E7D32">${Q.note}</text>`;
        if (Q.hint && t >= qa1) s += `<text y="${CH / 2 - 92}" font-size="34" font-weight="700" fill="#8A6D1E">${Q.hint}</text><g transform="translate(0 ${CH / 2 - 42})"><rect x="-330" y="-34" width="660" height="60" rx="30" fill="#E53935"/><text y="9" font-size="34" font-weight="800" fill="#fff">Cevabını yorumlara yaz!</text></g>`;
        s += `</g>`;
      }
      return s;
    },
  };
})();
