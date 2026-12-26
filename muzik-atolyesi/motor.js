/* ═══════════════════════════════════════════════════════════
   MÜZİK ATÖLYESİ — SES MOTORU
   Proje verisini (P) Web Audio düğümlerine çevirir. Canlı çalma ve
   dosyaya aktarma aynı planla() fonksiyonunu kullanır; duyulan ile
   aktarılan bu yüzden aynıdır.

   Klip modeli (süreler saniye):
     bas   : zaman çizgisindeki başlangıç
     off   : kaynaktaki başlangıç          boy : kaynakta kullanılan uzunluk
     dongu : açıksa boy kadar parça, dsure boyunca tekrar eder
     faz   : döngünün neresinden başlandığı (döngülü klip bölününce)
     hiz / yari / tonKoru / ters / kazanc(dB) / gir / cik / yumusat
     gecis : önceki kliple örtüşmede kullanılan geçiş türü

   Bölümler (P.bolumler: {id, ad, renk, a, dongu, kez, sure}) çizgiyi başlangıçlarından ayırır;
   her bölüm bir sonrakinin başına kadar sürer. Çalma bir ya da daha çok "tur"dan oluşur: döngü
   dönüşü ve bölüm değiştirme, yeni bir tur başlatıp eskisini kısa süre üst üste bindirerek söndürür.
   ═══════════════════════════════════════════════════════════ */
'use strict';

const SR = 44100;
const kis = (v, a, b) => Math.min(b, Math.max(a, v));
const db = d => Math.pow(10, d / 20);
const AZ = 0.004;                      // tıklama önleyici en kısa geçiş

/* ── KLİP HESAPLARI ── */
const ksure = c => c.dongu ? c.dsure : c.boy / c.hiz;
const kson = c => c.bas + ksure(c);
/* klip içi t saniyesinin kaynaktaki yeri */
function kaynakYeri(c, t) {
  let p = t * c.hiz;
  if (c.dongu) p = (c.faz + p) % c.boy;
  return c.ters ? c.off + c.boy - p : c.off + p;
}

/* ── GEÇİŞLER ──
   u: 0→1 geçiş boyunca. cikan/giren = ses, alt/ust = filtre frekansı, bas = bas EQ (dB) */
const sinG = u => Math.sin(kis(u, 0, 1) * Math.PI / 2);
const cosG = u => Math.cos(kis(u, 0, 1) * Math.PI / 2);
const ara = (u, a, b) => kis((u - a) / (b - a), 0, 1);
const GECISLER = {
  yumusak: { ad: 'Yumuşak', acik: 'Eşit güçlü çapraz geçiş; ses seviyesi hiç çökmez.', cikan: cosG, giren: sinG },
  bas: { ad: 'Bas Takası', acik: 'İki parça üst üste biner, baslar tam ortada yer değiştirir.',
    cikan: u => cosG(ara(u, 0.55, 1)), giren: u => sinG(ara(u, 0, 0.45)),
    cBas: u => -30 * ara(u, 0.46, 0.54), gBas: u => -30 * (1 - ara(u, 0.46, 0.54)) },
  filtre: { ad: 'Filtre Süpürme', acik: 'Eski parça boğuklaşarak batar, yenisi inceden açılır.',
    cikan: u => cosG(ara(u, 0.35, 1)), giren: u => sinG(ara(u, 0, 0.65)),
    cAlt: u => 20000 * Math.pow(0.009, u), gUst: u => 2200 * Math.pow(0.0046, u) },
  yanki: { ad: 'Yankıyla Çıkış', acik: 'Eski parça kesilir, tempoya oturan yankısı sönerken yenisi girer.',
    cikan: u => 1 - ara(u, 0.28, 0.32), giren: u => sinG(ara(u, 0.25, 0.75)), yanki: true },
  salon: { ad: 'Salona Dağılma', acik: 'Eski parça uzak bir salonda eriyip kaybolur.',
    cikan: u => Math.pow(cosG(ara(u, 0, 0.5)), 1.5), giren: u => sinG(ara(u, 0.3, 0.9)), salon: true },
  plak: { ad: 'Plak Durdurma', acik: 'Eski parça duran bir plak gibi pesleşir, yenisi üstüne vurur.',
    cikan: u => 1 - ara(u, 0.5, 0.6), giren: u => ara(u, 0.58, 0.6), plak: 0.6 },
  ruzgar: { ad: 'Rüzgâr Yükselişi', acik: 'Yükselen bir uğultu gerilimi toplar, yeni parça zirvede girer.',
    cikan: u => cosG(ara(u, 0.2, 0.85)), giren: u => ara(u, 0.84, 0.87), ruzgar: 0.86 },
  nefes: { ad: 'Nefes', acik: 'Eski parça tamamen susar, kısa bir sessizlikten sonra yenisi girer.',
    cikan: u => cosG(ara(u, 0, 0.45)), giren: u => sinG(ara(u, 0.55, 1)) },
  kesme: { ad: 'Keskin Kesme', acik: 'Tam ortada tek hamlede geçer.',
    cikan: u => 1 - ara(u, 0.495, 0.505), giren: u => ara(u, 0.495, 0.505) }
};

/* Kanaldaki art arda örtüşen klipler → geçiş listesi. Tümüyle başka klibin içinde kalan
   kısa klip (şarkının üstüne konan efekt) geçiş sayılmaz, ikisi birlikte duyulur. */
function gecisleriBul(P, kid) {
  const k = P.klipler.filter(c => c.kanal === kid).sort((a, b) => a.bas - b.bas || kson(a) - kson(b));
  const g = [];
  let a = k[0];
  for (let i = 1; i < k.length; i++) {
    const b = k[i], son = kson(a);
    if (kson(b) <= son + 1e-6) continue;
    if (b.bas > a.bas && b.bas < son - 0.005) g.push({ a, b, bas: b.bas, son, tur: GECISLER[b.gecis] ? b.gecis : 'yumusak' });
    a = b;
  }
  return g;
}

/* a biter bitmez b aynı müziği kaldığı yerden mi sürdürüyor? (bölünmüş ama taşınmamış klip) */
function suruyor(a, b) {
  if (a === b || a.kanal !== b.kanal || a.src !== b.src || a.sus || b.sus || Math.abs(kson(a) - b.bas) > 1e-4) return false;
  if (['hiz', 'yari', 'tonKoru', 'ters', 'kazanc', 'dongu'].some(k => a[k] !== b[k]) || a.cik > 0 || b.gir > 0) return false;
  if (!a.dongu) return Math.abs(a.ters ? a.off - b.off - b.boy : a.off + a.boy - b.off) < 1e-4;
  if (a.off !== b.off || a.boy !== b.boy || a.yumusat !== b.yumusat) return false;
  const f = Math.abs((a.faz + a.dsure * a.hiz) % a.boy - b.faz);
  return f < 1e-4 || a.boy - f < 1e-4;
}

/* Klibin t anındaki zarfı (0–1): kenar yumuşatma × geçiş. go/gi = çıkan/giren geçiş */
function zarf(c, t, go, gi, acikBas, acikSon) {
  const s = c.bas, e = kson(c);
  let v = 1;
  if (gi) v *= GECISLER[gi.tur].giren(kis((t - gi.bas) / (gi.son - gi.bas), 0, 1));
  else if (c.gir > 0) v *= sinG((t - s) / c.gir);
  if (go) v *= GECISLER[go.tur].cikan(kis((t - go.bas) / (go.son - go.bas), 0, 1));
  else if (c.cik > 0) v *= sinG((e - t) / c.cik);
  return v * (acikBas ? 1 : kis((t - s) / AZ, 0, 1)) * (acikSon ? 1 : kis((e - t) / AZ, 0, 1));
}

/* Bölümler, bitişleriyle birlikte sırayla */
const projeSonu = P => P.klipler.reduce((m, c) => Math.max(m, kson(c)), 0);
function bolumListe(P) {
  const l = [...(P.bolumler || [])].sort((x, y) => x.a - y.a), son = projeSonu(P);
  return l.map((x, i) => ({ ...x, i, b: i + 1 < l.length ? l[i + 1].a : Math.max(son, x.a) })).filter(x => x.b - x.a > 0.04);
}
/* Bölüm art arda kaç kez çalınacak */
const turSayisi = x => x.dongu === 'sonsuz' ? Infinity : x.dongu === 'kez' ? Math.max(1, x.kez || 1) : x.dongu === 'sure' ? Math.max(1, Math.round((x.sure || 0) / (x.b - x.a))) : 1;
const SINLER = Float32Array.from({ length: 65 }, (_, i) => sinG(i / 64)), COSLAR = Float32Array.from({ length: 65 }, (_, i) => cosG(i / 64));

/* Otomasyon eğrisinin t anındaki değeri */
function otoDeger(n, t) {
  if (!n || !n.length) return 1;
  if (t <= n[0].t) return n[0].v;
  for (let i = 1; i < n.length; i++) {
    if (t <= n[i].t) {
      const a = n[i - 1], b = n[i];
      return b.t - a.t < 1e-6 ? b.v : a.v + (b.v - a.v) * (t - a.t) / (b.t - a.t);
    }
  }
  return n[n.length - 1].v;
}

/* ── İŞÇİ HAVUZU ── */
const isciler = [], bekleyen = new Map();
let isNo = 0;
function isciyeVer(is, buf, { ilerle, ...ek } = {}) {
  if (!isciler.length) {
    for (let i = 0; i < 2; i++) {
      const w = new Worker('isci.js');
      w.onmessage = o => {
        const b = bekleyen.get(o.data.no);
        if (o.data.yuzde !== undefined) { if (b && b.ilerle) b.ilerle(o.data.yuzde); return; }
        bekleyen.delete(o.data.no);
        if (!b) return;
        if (o.data.hata) b.red(new Error(o.data.hata)); else b.tamam(o.data);
      };
      w.onerror = () => { bekleyen.forEach(b => b.red(new Error('İşçi çalışmadı'))); bekleyen.clear(); };
      isciler.push(w);
    }
  }
  return new Promise((tamam, red) => {
    const no = ++isNo;
    bekleyen.set(no, { tamam, red, ilerle });
    const L = buf.getChannelData(0).slice(), R = buf.numberOfChannels > 1 ? buf.getChannelData(1).slice() : null;
    isciler[no % isciler.length].postMessage({ no, is, L, R, sr: buf.sampleRate, ...ek }, R ? [L.buffer, R.buffer] : [L.buffer]);
  });
}

/* ── MOTOR ── */
const TINILAR = {   // ana çıkış tınıları: bas, orta, tiz (dB), sıkıştırma (0–1), doygunluk
  ham: { ad: 'Olduğu gibi', e: [0, 0, 0], s: 0, d: 0 },
  sinematik: { ad: 'Sinematik', e: [3, -1, 2], s: 0.35, d: 0 },
  sicak: { ad: 'Sıcak', e: [2.5, 0.5, -2.5], s: 0.25, d: 0.35 },
  parlak: { ad: 'Parlak', e: [-1, 0, 4], s: 0.2, d: 0 },
  guclu: { ad: 'Güçlü', e: [2, 1, 1.5], s: 0.75, d: 0.2 }
};
const MEKANLAR = {
  oda: { ad: 'Taş Oda', sure: 0.9, karart: 0.35, on: 0.006 },
  salon: { ad: 'Büyük Salon', sure: 2.2, karart: 0.5, on: 0.018 },
  magara: { ad: 'Mağara', sure: 3.8, karart: 0.8, on: 0.04 },
  katedral: { ad: 'Katedral', sure: 6, karart: 0.55, on: 0.03 }
};
const yankiBellek = new Map();
function mekanYap(ad) {
  if (yankiBellek.has(ad)) return yankiBellek.get(ad);
  const m = MEKANLAR[ad] || MEKANLAR.salon, n = Math.floor(SR * m.sure);
  const b = new AudioBuffer({ numberOfChannels: 2, length: n, sampleRate: SR });
  let tohum = 7919;
  const rast = () => { tohum = (tohum * 16807) % 2147483647; return tohum / 1073741823.5 - 1; };
  for (let k = 0; k < 2; k++) {
    const x = b.getChannelData(k), on = Math.floor(m.on * SR);
    let a = 0;
    for (let i = on; i < n; i++) {
      const t = (i - on) / (n - on);
      const suz = kis(1 - m.karart * (0.35 + 1.1 * t), 0.03, 1);   // kuyruk uzadıkça kararır
      a += (rast() - a) * suz;
      x[i] = a * Math.pow(10, -3 * t) * Math.min(1, (i - on) / 200) / Math.sqrt(suz);
    }
    for (let j = 0; j < 9; j++) {                                  // ilk yansımalar
      const p = on + Math.floor((0.004 + 0.055 * Math.abs(rast())) * SR);
      if (p < n) x[p] += 2.5 * rast() * (1 - j / 10);
    }
  }
  yankiBellek.set(ad, b);
  return b;
}
let gurultuB = null;
function gurultu() {
  if (!gurultuB) {
    gurultuB = new AudioBuffer({ numberOfChannels: 2, length: SR * 3, sampleRate: SR });
    for (let k = 0; k < 2; k++) { const x = gurultuB.getChannelData(k); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; }
  }
  return gurultuB;
}
function egri(f) {
  const n = 2049, x = new Float32Array(n);
  for (let i = 0; i < n; i++) x[i] = f(i / (n - 1) * 2 - 1);
  return x;
}
/* son emniyet: 0.85'e kadar dokunmaz, üstünü yumuşakça 1'in altında tutar */
const EMNIYET = egri(x => { const a = Math.abs(x); return Math.sign(x) * (a < 0.85 ? a : 0.85 + 0.13 * Math.tanh((a - 0.85) / 0.13)); });

class Motor {
  constructor() {
    this.ctx = null; this.cizge = null;
    this.S = {};                    // yüklü kaynaklar: {buf, mn, mx, sure, ...}
    this.islenmis = new Map();      // esnetilmiş/ters tamponlar
    this.donguler = new Map();      // dikişsiz döngü tamponları
    this.suren = new Map();         // süren esnetme işleri
    this.caliyor = false; this.A = null; this.hizalar = new Map();
    this.imlec = 0; this.sayac = null;
    this.metronom = false;
    this.degisti = () => {};        // arka plan işi bitince arayüz yeniden çizer
    this.durdu = () => {};
  }

  baglam() {
    if (!this.ctx) {
      this.ctx = new AudioContext({ sampleRate: SR, latencyHint: 'playback' });
      this.cizge = this.cizgeKur(this.ctx);
    }
    return this.ctx;
  }

  /* ── TAMPONLAR ── */
  bul(id) { return this.S[id]; }

  tampon(c) {
    const s = this.S[c.src];
    if (!s || !s.buf) return null;
    const perde = c.tonKoru ? Math.pow(2, c.yari / 12) : 1;
    const es = c.tonKoru ? Math.round(perde / c.hiz * 1e4) / 1e4 : 1;
    let b = s.buf, e = 1, oran = c.hiz;
    if (c.tonKoru) {
      if (Math.abs(es - 1) < 5e-4) oran = perde;
      else {
        const an = c.src + '|' + es, v = this.islenmis.get(an);
        if (v) { b = v; e = es; oran = perde; } else this.esnetmeIste(c.src, es);
      }
    }
    if (c.ters) {
      const an = c.src + '|' + e + '|ters';
      let v = this.islenmis.get(an);
      if (!v) {
        v = new AudioBuffer({ numberOfChannels: b.numberOfChannels, length: b.length, sampleRate: b.sampleRate });
        for (let k = 0; k < b.numberOfChannels; k++) v.getChannelData(k).set(b.getChannelData(k).slice().reverse());
        this.islenmis.set(an, v);
      }
      b = v;
    }
    // oran×(1/e) her durumda c.hiz'e eşittir: klibin süresi değişmez
    return { buf: b, e, oran, kbas: c.ters ? s.sure - c.off - c.boy : c.off };
  }

  esnetmeIste(src, es) {
    const an = src + '|' + es;
    if (this.suren.has(an)) return this.suren.get(an);
    const s = this.S[src];
    const p = isciyeVer('esnet', s.buf, { oran: es }).then(v => {
      const b = new AudioBuffer({ numberOfChannels: 2, length: v.L.length, sampleRate: s.buf.sampleRate });
      b.copyToChannel(v.L, 0); b.copyToChannel(v.R, 1);
      this.islenmis.set(an, b);
    }).finally(() => { this.suren.delete(an); this.degisti(); });
    this.suren.set(an, p);
    p.catch(() => {});
    return p;
  }
  isleniyor(c) {
    if (!c.tonKoru) return false;
    const es = Math.round(Math.pow(2, c.yari / 12) / c.hiz * 1e4) / 1e4;
    return this.suren.has(c.src + '|' + es);
  }
  async hepsiHazir(P) {
    P.klipler.forEach(c => this.tampon(c));
    while (this.suren.size) await Promise.all([...this.suren.values()]);
  }
  temizle(P) {   // artık kullanılmayan büyük tamponları bırak
    if (this.islenmis.size > 6) {
      const k = new Set();
      P.klipler.forEach(c => {
        const es = c.tonKoru ? Math.round(Math.pow(2, c.yari / 12) / c.hiz * 1e4) / 1e4 : 1;
        k.add(c.src + '|' + es); k.add(c.src + '|' + es + '|ters'); k.add(c.src + '|1|ters');
      });
      [...this.islenmis.keys()].forEach(a => { if (!k.has(a)) this.islenmis.delete(a); });
    }
    while (this.donguler.size > 10) this.donguler.delete(this.donguler.keys().next().value);
  }

  /* Döngü ek yerini gizleyen tampon: parçanın devamı, başlangıcının altına karıştırılır */
  donguTampon(c, t) {
    const x = Math.min(c.yumusat || 0, c.boy / 2);
    if (x < 0.002) return { buf: t.buf, a: t.kbas * t.e, b: (t.kbas + c.boy) * t.e, x: 0, taban: t.kbas * t.e };
    const an = [c.src, t.e, c.ters, c.off, c.boy, x].map(v => typeof v === 'number' ? v.toFixed(4) : v).join('|');
    let b = this.donguler.get(an);
    const sr = t.buf.sampleRate, n0 = Math.round(t.kbas * t.e * sr), n = Math.round(c.boy * t.e * sr), nx = Math.round(x * t.e * sr);
    if (!b) {
      b = new AudioBuffer({ numberOfChannels: t.buf.numberOfChannels, length: n + nx, sampleRate: sr });
      for (let k = 0; k < t.buf.numberOfChannels; k++) {
        const g = t.buf.getChannelData(k), o = b.getChannelData(k);
        o.set(g.subarray(Math.max(0, n0), Math.min(g.length, n0 + n)));
        for (let i = 0; i < nx; i++) {
          const u = i / nx;
          o[n + i] = (g[n0 + n + i] || 0) * cosG(u) + (g[n0 + i] || 0) * sinG(u);
        }
      }
      this.donguler.set(an, b);
    }
    return { buf: b, a: nx / sr, b: (n + nx) / sr, x: nx / sr, taban: 0 };
  }

  /* ── ÇİZGE: kanallar → gönderimler → ana çıkış ── */
  cizgeKur(ctx) {
    const G = { ctx, kanallar: {} };
    G.toplam = ctx.createGain();
    // Sıkıştırıcılar kapalı başlayıp ~150 ms'de açılır ve sessizlikte uyur. Duyulmaz bir
    // sabit akım onları uyanık tutar; yoksa ilk vuruş yutulur.
    G.uyanik = new ConstantSourceNode(ctx, { offset: 1e-6 });
    G.uyanik.start(); G.uyanik.connect(G.toplam);
    G.mAlt = new BiquadFilterNode(ctx, { type: 'lowshelf', frequency: 120 });
    G.mOrta = new BiquadFilterNode(ctx, { type: 'peaking', frequency: 1200, Q: 0.6 });
    G.mUst = new BiquadFilterNode(ctx, { type: 'highshelf', frequency: 6500 });
    G.mSik = new DynamicsCompressorNode(ctx, { threshold: 0, ratio: 1, knee: 12, attack: 0.02, release: 0.25 });
    G.mDoy = new WaveShaperNode(ctx, { oversample: '2x' });
    G.mSes = ctx.createGain();
    G.kisik = ctx.createGain();       // canlı modda efekt girince müziği kısar
    G.efekt = ctx.createGain();       // canlı mod efektleri müzik ayarlarından etkilenmez
    G.sinir = new DynamicsCompressorNode(ctx, { threshold: -3, ratio: 20, knee: 0, attack: 0.001, release: 0.12 });
    G.emniyet = new WaveShaperNode(ctx, { curve: EMNIYET });
    G.olcer = new AnalyserNode(ctx, { fftSize: 1024 });
    G.toplam.connect(G.mAlt).connect(G.mOrta).connect(G.mUst).connect(G.mSik).connect(G.mDoy)
      .connect(G.mSes).connect(G.kisik).connect(G.sinir).connect(G.emniyet).connect(G.olcer).connect(ctx.destination);
    G.efekt.connect(G.sinir);
    // mekân (reverb)
    G.mekan = new ConvolverNode(ctx); G.mekanAd = '';
    G.mekan.connect(G.toplam);
    // yankı (delay)
    G.yanki = new DelayNode(ctx, { maxDelayTime: 3, delayTime: 0.4 });
    G.yGeri = new GainNode(ctx, { gain: 0.42 });
    G.ySuz = new BiquadFilterNode(ctx, { type: 'lowpass', frequency: 3200 });
    G.yanki.connect(G.ySuz).connect(G.yGeri).connect(G.yanki);
    G.ySuz.connect(G.toplam);
    G.tik = new GainNode(ctx, { gain: 0.35 }); G.tik.connect(ctx.destination);
    return G;
  }
  kanalKur(G, id) {
    if (G.kanallar[id]) return G.kanallar[id];
    const c = G.ctx, k = {};
    k.giris = c.createGain();
    k.alt = new BiquadFilterNode(c, { type: 'lowshelf', frequency: 220 });
    k.orta = new BiquadFilterNode(c, { type: 'peaking', frequency: 1000, Q: 0.8 });
    k.ust = new BiquadFilterNode(c, { type: 'highshelf', frequency: 4000 });
    k.ag = new BiquadFilterNode(c, { type: 'lowpass', frequency: 20000, Q: 0.8 });
    k.yg = new BiquadFilterNode(c, { type: 'highpass', frequency: 10, Q: 0.8 });
    k.sik = new DynamicsCompressorNode(c, { threshold: 0, ratio: 1, knee: 10, attack: 0.01, release: 0.2 });
    k.ses = c.createGain(); k.pan = c.createStereoPanner(); k.sus = c.createGain();
    k.olcer = new AnalyserNode(c, { fftSize: 1024 });
    k.mek = new GainNode(c, { gain: 0 }); k.yan = new GainNode(c, { gain: 0 });
    G.uyanik.connect(k.giris);
    k.giris.connect(k.alt).connect(k.orta).connect(k.ust).connect(k.ag).connect(k.yg).connect(k.sik)
      .connect(k.ses).connect(k.pan).connect(k.sus);
    k.sus.connect(k.olcer); k.sus.connect(G.toplam);
    k.sus.connect(k.mek).connect(G.mekan); k.sus.connect(k.yan).connect(G.yanki);
    return G.kanallar[id] = k;
  }

  /* Ayarları düğümlere yazar. anında=false iken kısa kaydırmayla (cızırtısız) */
  uygula(P, G = this.cizge, aninda = false) {
    if (!G) return;
    const t = G.ctx.currentTime;
    const yaz = (p, v) => { if (aninda) p.value = v; else p.setTargetAtTime(v, t, 0.02); };
    const solo = P.kanallar.some(k => k.solo), var_ = new Set();
    P.kanallar.forEach(k => {
      const n = this.kanalKur(G, k.id); var_.add(k.id);
      yaz(n.alt.gain, k.alt); yaz(n.orta.gain, k.orta); yaz(n.ust.gain, k.ust);
      yaz(n.ag.frequency, k.filtre < 0 ? 20000 * Math.pow(0.008, -k.filtre) : 20000);
      yaz(n.yg.frequency, k.filtre > 0 ? 20 * Math.pow(200, k.filtre) : 10);
      yaz(n.sik.threshold, -36 * k.sik); yaz(n.sik.ratio, 1 + 5 * k.sik);
      yaz(n.ses.gain, k.ses); yaz(n.pan.pan, k.pan);
      yaz(n.mek.gain, k.mekan * 1.4); yaz(n.yan.gain, k.yanki);
      yaz(n.sus.gain, k.sustur || (solo && !k.solo) ? 0 : 1);
    });
    Object.keys(G.kanallar).forEach(id => {
      if (!var_.has(id)) { const n = G.kanallar[id]; n.sus.disconnect(); G.uyanik.disconnect(n.giris); n.giris.disconnect(); delete G.kanallar[id]; }
    });
    const m = TINILAR[P.ana.tini] || TINILAR.ham;
    yaz(G.mAlt.gain, m.e[0]); yaz(G.mOrta.gain, m.e[1]); yaz(G.mUst.gain, m.e[2]);
    yaz(G.mSik.threshold, -28 * m.s); yaz(G.mSik.ratio, 1 + 3 * m.s);
    if (G.doyAd !== P.ana.tini) {
      const d = m.d;
      G.mDoy.curve = d ? egri(x => Math.tanh(x * (1 + 1.6 * d)) / Math.tanh(1 + 1.6 * d)) : null;
      G.doyAd = P.ana.tini;
    }
    yaz(G.mSes.gain, P.ana.ses);
    if (G.mekanAd !== P.ana.mekan) { G.mekan.buffer = mekanYap(P.ana.mekan); G.mekanAd = P.ana.mekan; }
    yaz(G.yanki.delayTime, kis(60 / P.bpm * 0.75, 0.05, 2.9));
  }

  /* ── PLANLAYICI ──
     [bas, son] aralığını `an` bağlam zamanına yerleştirir. y: tur; kapıları turun tümünü açıp kapatır,
     haric'teki klipler (geçişle bitmekte olan önceki şarkı) bu turda çalınmaz. */
  planla(G, P, bas, son, an, canta, tik, y) {
    const ctx = G.ctx, Z = t => an + (t - bas), EK = 0.008;
    /* fn(t) eğrisini parametreye doğru parçalarıyla yazar */
    const cizdir = (param, fn, a, b, isaret, N = 28) => {
      const m = [a, ...isaret.filter(x => x > a + 1e-4 && x < b - 1e-4).sort((x, y) => x - y), b];
      param.setValueAtTime(fn(a), Z(a));
      for (let i = 0; i + 1 < m.length; i++) {
        const x = m[i], y = m[i + 1], v0 = fn(x), v1 = fn((x + y) / 2), v2 = fn(y);
        const adim = Math.abs(v0 - v1) + Math.abs(v1 - v2) < 1e-6 ? 1 : (y - x < 0.02 ? 2 : N);
        for (let j = 1; j <= adim; j++) { const t = x + (y - x) * j / adim; param.linearRampToValueAtTime(fn(t), Z(t)); }
      }
    };

    const kapi = hedef => {
      const k = { oto: ctx.createGain(), gir: ctx.createGain(), cik: ctx.createGain() };
      k.oto.connect(k.gir).connect(k.cik).connect(hedef); y.kapilar.push(k); return k.oto;
    };
    P.kanallar.forEach(k => {
      const giris = kapi(this.kanalKur(G, k.id).giris), oto = giris.gain;
      if (k.oto && k.oto.length) cizdir(oto, t => otoDeger(k.oto, t), bas, son, k.oto.map(n => n.t), 1);
      else oto.setValueAtTime(1, Z(bas));

      const gec = gecisleriBul(P, k.id).filter(q => !y.haric.has(q.a.id));
      P.klipler.filter(c => c.kanal === k.id && !c.sus && !y.haric.has(c.id)).forEach(c => {
        const cs = kson(c);
        if (cs <= bas || c.bas >= son) return;
        const t = this.tampon(c);
        if (!t) return;
        const a = Math.max(bas, c.bas), b = Math.min(son + EK, cs);
        const go = gec.find(g => g.a === c), gi = gec.find(g => g.b === c);

        const s = ctx.createBufferSource();
        s.playbackRate.value = t.oran;
        const yer = (a - c.bas) * c.hiz;
        let ofs;
        if (c.dongu) {
          const d = this.donguTampon(c, t), top = c.faz + yer;
          const tur = Math.floor(top / c.boy), p = (top - tur * c.boy) * t.e;
          s.buffer = d.buf; s.loop = true; s.loopStart = d.a; s.loopEnd = d.b;
          ofs = d.taban + (tur > 0 && p < d.x ? c.boy * t.e + p : p);
        } else { s.buffer = t.buf; ofs = (t.kbas + yer) * t.e; }

        const g = ctx.createGain(), kes = ctx.createGain();
        const kz = db(c.kazanc);
        const sb = P.klipler.some(k => suruyor(k, c)), ss = P.klipler.some(k => suruyor(c, k));
        const isaret = [c.bas + AZ, cs - AZ, c.bas + c.gir, cs - c.cik];
        [go, gi].forEach(x => { if (x) for (let i = 0; i <= 20; i++) isaret.push(x.bas + (x.son - x.bas) * i / 20); });
        if (go && go.tur === 'kesme' || gi && gi.tur === 'kesme') {
          [go, gi].forEach(x => { if (x) isaret.push(x.bas + (x.son - x.bas) * 0.495, x.bas + (x.son - x.bas) * 0.505); });
        }
        if (a > c.bas) isaret.push(a + EK);
        if (b < cs) isaret.push(son);
        // aralık kenarında kısa çapraz geçiş: bölge döngüsü dikişsiz döner
        const kenar = x => (a > c.bas ? sinG((x - a) / EK) : 1) * (b < cs && x > son ? cosG((x - son) / EK) : 1);
        cizdir(g.gain, x => kz * zarf(c, x, go, gi, sb, ss) * kenar(x), a, b, isaret);

        let u = s.connect(g);
        const G1 = go && GECISLER[go.tur], G2 = gi && GECISLER[gi.tur];
        const un = (x, w) => kis((x - w.bas) / (w.son - w.bas), 0, 1);
        const suzgec = (tip, param, deger, fn, w) => {
          const f = new BiquadFilterNode(ctx, { type: tip, frequency: tip === 'lowshelf' ? 180 : deger, Q: 0.8 });
          cizdir(f[param], x => fn(un(x, w)), a, b, [w.bas, w.son]);
          u = u.connect(f);
        };
        if (G1 && G1.cAlt) suzgec('lowpass', 'frequency', 20000, G1.cAlt, go);
        if (G2 && G2.gUst) suzgec('highpass', 'frequency', 10, G2.gUst, gi);
        if (G1 && G1.cBas) suzgec('lowshelf', 'gain', 0, G1.cBas, go);
        if (G2 && G2.gBas) suzgec('lowshelf', 'gain', 0, G2.gBas, gi);
        u.connect(kes).connect(giris);
        canta.push({ s, kes, bit: Z(b) });

        if (G1 && G1.plak && b > go.bas) {        // hız doğrusal olarak sıfıra iner
          const D = (go.son - go.bas) * G1.plak, r = x => t.oran * kis(1 - (x - go.bas) / D, 0, 1);
          cizdir(s.playbackRate, r, a, b, [go.bas, go.bas + D], 1);
          if (a > go.bas && !c.dongu) { const q = Math.min(a - go.bas, D); ofs -= ((a - go.bas) - (q - q * q / (2 * D))) * c.hiz * t.e; }
        }
        if (G1 && (G1.yanki || G1.salon) && b > go.bas) {
          const gon = ctx.createGain(), donus = ctx.createGain(), L = go.son - go.bas;
          g.connect(gon);
          const a2 = Math.max(a, go.bas);
          gon.gain.setValueAtTime(0, Z(a));
          cizdir(gon.gain, x => G1.yanki ? 0.9 * ara(un(x, go), 0, 0.12) : 1.5 * ara(un(x, go), 0, 0.3), a2, b, []);
          cizdir(donus.gain, x => cosG(ara(un(x, go), 0.45, 1)), a2, Math.min(son, go.son), []);
          let ic;
          if (G1.yanki) {
            const ad = new DelayNode(ctx, { maxDelayTime: 3, delayTime: kis(60 / P.bpm * 0.75, 0.08, Math.max(0.1, L / 4)) });
            const gb = new GainNode(ctx, { gain: 0.62 }), lp = new BiquadFilterNode(ctx, { type: 'lowpass', frequency: 3000 });
            gon.connect(ad).connect(lp).connect(donus); lp.connect(gb).connect(ad); ic = [ad, gb];
          } else {
            const cv = new ConvolverNode(ctx, { buffer: mekanYap('katedral') });
            gon.connect(cv).connect(donus); ic = [cv];
          }
          const k2 = ctx.createGain();
          donus.connect(k2).connect(giris);
          canta.push({ kes: k2, bit: Z(go.son) + 0.1, ic });
        }
        if (G2 && G2.ruzgar && b > gi.bas) {
          const L = gi.son - gi.bas, tepe = gi.bas + L * G2.ruzgar, bitis = Math.min(son, tepe + 0.12);
          if (a < tepe && bitis > a) {
            const n = new AudioBufferSourceNode(ctx, { buffer: gurultu(), loop: true });
            const bp = new BiquadFilterNode(ctx, { type: 'bandpass', Q: 1.6 }), ng = ctx.createGain(), k3 = ctx.createGain();
            const w = x => kis((x - gi.bas) / (tepe - gi.bas), 0, 1);
            cizdir(bp.frequency, x => 220 * Math.pow(22, Math.pow(w(x), 1.4)), a, bitis, [tepe]);
            cizdir(ng.gain, x => x > tepe ? 0.5 * (1 - ara(x, tepe, tepe + 0.12)) : 0.5 * Math.pow(w(x), 2.2), a, bitis, [tepe]);
            n.connect(bp).connect(ng).connect(k3).connect(giris);
            n.start(Z(a)); n.stop(Z(bitis));
            canta.push({ s: n, kes: k3, bit: Z(bitis) });
          }
        }
        s.start(Z(a), Math.max(0, ofs));
        s.stop(Z(b));
      });
    });

    if (tik) {
      const v = 60 / P.bpm, tg = kapi(G.tik); son = Math.min(son, bas + 1200);
      for (let i = Math.ceil(bas / v - 1e-6); i * v < son; i++) {
        const o = new OscillatorNode(ctx, { frequency: i % 4 === 0 ? 1600 : 1000 }), g = ctx.createGain(), z = Z(i * v);
        g.gain.setValueAtTime(i % 4 === 0 ? 1 : 0.55, z); g.gain.exponentialRampToValueAtTime(0.001, z + 0.05);
        o.connect(g).connect(tg); o.start(z); o.stop(z + 0.06);
        canta.push({ s: o, kes: g, bit: z + 0.1 });
      }
    }
  }

  /* ── AKIŞ ──
     A.l: turlar. Son tur geleceği taşır; `gec` anına kadar kulak öncekini duyar.
     tur: {bas, an, gec, bit, ...}  içerik `bas`, bağlam zamanı `an`da başlar, `bit`te susar. */
  akisKur(G, P, ek) { return { G, P, l: [], don: null, kal: null, kuru: false, son: 0, ...ek }; }
  sonu(P) { return projeSonu(P); }
  turKur(A, bas, an, gec, ek) {
    const y = { bas, an, gec, bit: Infinity, haric: new Set(), canta: [], kapilar: [], tur: 1, pre: 0, don0: A.don, ...ek };
    y.son = A.son || Math.max(this.sonu(A.P), bas) + (this.kayitta && !A.kuru ? 3600 : 0);
    if (!A.kuru && y.son > bas) {
      this.planla(A.G, A.P, bas, y.son, an, y.canta, A.tik && this.metronom, y);
      if (y.pre > 0.01) y.kapilar.forEach(k => k.gir.gain.setValueCurveAtTime(SINLER, an, y.pre));
    }
    A.l.push(y); return y;
  }
  /* p konumundan sonra dönülecek ilk aralık */
  donguBak(A, p) {
    const P = A.P, B = P.bolge;
    if (B.acik && B.b - B.a > 0.15 && p < B.b - 0.005) return { id: 'bolge', a: B.a, b: B.b, kez: Infinity };
    for (const x of bolumListe(P)) {
      if (x.b <= p + 0.005 || (A.don && A.don.id === x.id && A.don.birak)) continue;
      let kez = A.kal === x.id ? Infinity : turSayisi(x);
      if (kez === Infinity && A.birKez) kez = 1;
      if (kez > 1) return { ...x, kez };
    }
    return null;
  }
  /* a anında başlayan klibin altında sönmekte olan önceki klipler */
  altta(P, a) {
    const h = new Set();
    P.kanallar.forEach(k => gecisleriBul(P, k.id).forEach(q => { if (Math.abs(q.bas - a) < 0.06) h.add(q.a.id); }));
    return h;
  }
  /* Son turdan a konumuna, bağlam saati tS'de tam geçmiş olacak biçimde yumuşak atlar */
  atla(A, tS, a, X, simdi, ek) {
    const P = A.P, s = A.l[A.l.length - 1], ay = P.gecisAyar || { hizala: true };
    X = Math.max(0.01, X);
    const haric = this.altta(P, a); let engel = 0;   // giriş payı başka bir klibin sesine taşmasın
    P.klipler.forEach(c => {
      if (c.sus) return;
      const e = kson(c);
      if (c.bas <= a + 0.03 && c.bas > engel && !P.klipler.some(k => suruyor(k, c))) engel = c.bas;
      if (e <= a + 0.03 && e > engel && !haric.has(c.id) && !P.klipler.some(k => suruyor(c, k))) engel = e;
    });
    if (ek && ek.elle && ek.hemen) { const y = a - engel < 0.05 ? 0 : Math.min(X, a - engel); tS = simdi + 0.04 + y; }   // beklemeden
    const d = ay.hizala ? this.hizala(P, s.bas + tS - s.an, a, haric) : 0;
    let pre = 0;
    if (a - engel < 0.05) tS = Math.max(simdi + 0.03, tS - d);            // şarkı başı: içerik değil, an kayar
    else { a = Math.max(engel, a + d); pre = Math.min(X, a - engel, tS - simdi - 0.02); if (pre < 0.05) pre = 0; }
    const an = tS - pre, sure = Math.max(0.01, X);
    s.kapilar.forEach(k => k.cik.gain.setValueCurveAtTime(COSLAR, an, sure));
    s.bit = an + sure;
    if (A.kati) s.canta.forEach(c => { if (c.s) try { c.s.stop(Math.min(c.bit, s.bit + 0.05)); } catch (e) { /* bitmiş */ } });
    return this.turKur(A, a - pre, an, tS, { pre, haric, ...ek });
  }
  /* Ufka kadar gereken döngü dönüşlerini planlar */
  ilerlet(A, simdi, ufuk, enCok = 40) {
    for (let i = 0; i < enCok; i++) {
      const s = A.l[A.l.length - 1], p = s.bas + Math.max(simdi, s.gec) - s.an, L = this.donguBak(A, p);
      if (!L) return;
      const tb = s.an + L.b - s.bas, X = Math.min((A.P.gecisAyar || { sure: 1 }).sure, (L.b - L.a) * 0.45);
      if (tb - X > ufuk) return;
      const tur = A.don && A.don.id === L.id ? A.don.kez : 1;
      if (tur >= L.kez) { A.don = { id: L.id, birak: true }; continue; }
      const don0 = A.don; A.don = { id: L.id, kez: tur + 1 };
      this.atla(A, tb, L.a, X, simdi, { tur: tur + 1, don0 });
    }
  }
  sok(y) {
    y.canta.forEach(c => { if (c.s) try { c.s.stop(); } catch (e) { /* hiç başlamadı */ } c.kes.disconnect(); (c.ic || []).forEach(n => n.disconnect()); });
    y.kapilar.forEach(k => { k.oto.disconnect(); k.gir.disconnect(); k.cik.disconnect(); }); y.canta = [];
  }
  /* Henüz duyulmaya başlamamış turları geri alır */
  iptal(A, elleDe) {
    const t = this.ctx.currentTime + 0.03;
    while (A.l.length > 1) {
      const y = A.l[A.l.length - 1], s = A.l[A.l.length - 2];
      if (y.an <= t || (y.elle && !elleDe)) return;
      this.sok(y); A.l.pop(); A.don = y.don0; s.bit = Infinity;
      s.kapilar.forEach(k => { k.cik.gain.cancelScheduledValues(0); k.cik.gain.setValueAtTime(1, t); });
    }
  }
  /* Karışımın kaba ses zarfı (256 örneklik adım) */
  zarfOku(P, bas, n, haric) {
    const H = 256 / SR, o = new Float32Array(n);
    P.klipler.forEach(c => {
      const s = this.S[c.src], k = P.kanallar.find(k => k.id === c.kanal), cs = kson(c);
      if (!s || c.sus || !k || k.sustur || haric && haric.has(c.id) || cs <= bas || c.bas >= bas + n * H) return;
      const g = db(c.kazanc) * k.ses;
      for (let i = Math.max(0, Math.ceil((c.bas - bas) / H)), e = Math.min(n, Math.floor((cs - bas) / H)); i < e; i++) {
        const j = Math.floor(kaynakYeri(c, bas + i * H - c.bas) / H); o[i] += g * ((s.mx[j] || 0) - (s.mn[j] || 0));
      }
    });
    return o;
  }
  /* p'den a'ya atlarken vuruşların üst üste gelmesi için a'nın kayması gereken süre (en çok ±0,35 sn) */
  hizala(P, p, a, haric) {
    const an = p.toFixed(3) + '|' + a.toFixed(3); if (this.hizalar.has(an)) return this.hizalar.get(an);
    const H = 256 / SR, ON = Math.round(3 / H), N = 2 * ON, R = Math.round(0.35 / H), son = this.sonu(P);
    const vurus = v => { const o = new Float32Array(v.length); for (let i = 2; i < v.length; i++) o[i] = Math.max(0, Math.log1p(8 * v[i]) - Math.log1p(4 * (v[i - 1] + v[i - 2]))); for (let i = 1; i + 1 < o.length; i++) v[i] = o[i - 1] + 2 * o[i] + o[i + 1]; v[0] = v[1] = v[v.length - 1] = 0; return v; };
    const x = vurus(this.zarfOku(P, p - 3, N)), y = vurus(this.zarfOku(P, a - 3 - R * H, N + 2 * R, haric));
    const i0 = Math.max(0, Math.ceil((3 - p) / H), Math.ceil((3 - a) / H) + R) + 2, i1 = Math.min(N, Math.floor((son - p + 3) / H), Math.floor((son - a + 3) / H) - R);
    let d = 0;
    if (i1 - i0 > 200) {
      let iyi = -1, sifir = 0, yer = 0;
      for (let r = -R; r <= R; r++) {
        let c = 0, ex = 0, ey = 0;
        for (let i = i0; i < i1; i++) { const u = x[i], w = y[i + r + R]; c += u * w; ex += u * u; ey += w * w; }
        const k = c / Math.sqrt(ex * ey + 1e-12) - 0.12 * Math.abs(r) / R;
        if (!r) sifir = k; if (k > iyi) { iyi = k; yer = r; }
      }
      if (iyi > 0.2 && iyi > sifir + 0.04) d = yer * H;
    }
    this.hizalar.set(an, d); return d;
  }

  /* ── TAŞIMA ── */
  async cal(P, nereden = this.imlec, kal = null) {
    const soguk = !this.ctx, ctx = this.baglam();
    if (ctx.state !== 'running') await ctx.resume();
    this.P = P;
    this.uygula(P); clearTimeout(this.susZ); this.kisikYaz(0.01);
    this.bosalt();
    const B = P.bolge;
    if (B.acik && B.b - B.a > 0.15 && nereden >= B.b - 0.01) nereden = B.a;
    else if (!this.kayitta && nereden >= this.sonu(P) - 0.02) nereden = 0;
    this.imlec = nereden; this.caliyor = true; this.imzaSon = this.imza(P);
    this.basla(nereden, ctx.currentTime + (soguk ? 0.3 : 0.06), kal, null, !!kal);
    clearInterval(this.sayac);
    this.sayac = setInterval(() => this.surdur(), 120);
  }
  basla(bas, an, kal, don, temiz) {
    this.hizalar.clear();
    this.A = this.akisKur(this.cizge, this.P, { kal, don, tik: true });
    this.turKur(this.A, bas, an, an, { haric: temiz ? this.altta(this.P, bas) : new Set(), tur: don && don.kez || 1 });
    this.ilerlet(this.A, this.ctx.currentTime, this.ctx.currentTime + 2.5);
  }
  surdur() {
    if (!this.caliyor) return;
    const t = this.ctx.currentTime, A = this.A;
    this.ilerlet(A, t, t + 2.5);   // sekme arka plandayken zamanlayıcı seyrekleşir; 2.5 sn öteyi planla
    this.imlec = this.konum();
    A.l = A.l.filter(y => {        // sönmüş turları ve bitmiş klipleri sök
      if (t > y.bit + 0.15) { this.sok(y); return false; }
      y.canta = y.canta.filter(c => { if (c.bit > t - 0.2) return true; c.kes.disconnect(); (c.ic || []).forEach(n => n.disconnect()); return false; });
      return true;
    });
    const s = A.l[A.l.length - 1];
    if (t > s.an + s.son - s.bas + 0.1) { this.dur(); this.imlec = 0; this.durdu(); }
  }
  simdikiTur() { const t = this.ctx.currentTime; let y = this.A.l[0]; for (const x of this.A.l) if (x.gec <= t) y = x; return y; }
  konum() {
    if (!this.caliyor) return this.imlec;
    const y = this.simdikiTur();
    return kis(y.bas + Math.max(0, this.ctx.currentTime - y.an), y.bas, y.son);
  }
  bosalt(an) {
    if (!this.ctx || !this.A) return;
    const t = an || this.ctx.currentTime, l = this.A.l; this.A = null;
    l.forEach(y => {
      y.canta.forEach(c => {
        c.kes.gain.cancelScheduledValues(t);
        c.kes.gain.setTargetAtTime(0, t, 0.004);
        if (c.s) { try { c.s.stop(t + 0.04); } catch (e) { /* hiç başlamadı */ } }
      });
      setTimeout(() => this.sok(y), 120 + (t - this.ctx.currentTime) * 1000);
    });
  }
  dur() {
    this.imlec = this.konum();
    this.caliyor = false; clearInterval(this.sayac); clearTimeout(this.susZ);
    this.bosalt();
  }
  /* Sesi değiştiren her şey; aynıysa çalma kesilmeden sürer */
  imza(P) { return JSON.stringify([P.klipler, P.kanallar.map(k => [k.id, k.oto]), P.bpm, this.metronom, P.klipler.map(c => !!this.S[c.src]), this.islenmis.size]); }
  /* Çalarken yapılan düzenleme: gerekiyorsa kaldığı yerden yeni planla sürdür */
  yenile(P) {
    this.P = P;
    this.uygula(P);
    if (!this.caliyor) return;
    const im = this.imza(P), A = this.A;
    if (im === this.imzaSon) {     // yalnız bölüm/döngü ayarı değişti
      A.P = P; this.iptal(A); this.ilerlet(A, this.ctx.currentTime, this.ctx.currentTime + 2.5); return;
    }
    this.imzaSon = im;
    const an = this.ctx.currentTime + 0.03, y = this.simdikiTur(); let bas = this.konum() + 0.03;
    const don = y.tur > 1 ? { id: (this.donguBak(A, bas) || {}).id, kez: y.tur } : null, kal = A.kal;
    this.bosalt(an);
    if (P.bolge.acik && P.bolge.b - P.bolge.a > 0.15 && bas >= P.bolge.b) bas = P.bolge.a;
    this.basla(bas, an, kal, don);
  }
  git(t) {
    this.imlec = Math.max(0, t);
    if (this.caliyor) this.cal(this.P, this.imlec);
  }
  /* Bölüme yumuşak geçiş. bitince: şimdiki bölümün sonunu bekler. kal: başka seçim yapılana dek döner */
  bolumeGec(P, id, { bitince = false, kal = false } = {}) {
    const x = bolumListe(P).find(x => x.id === id); if (!x) return Promise.resolve();
    if (!this.caliyor) return this.cal(P, x.a, kal ? id : null);
    clearTimeout(this.susZ); this.kisikYaz(0.1);
    const A = this.A; A.P = P; this.iptal(A, true);
    const t = this.ctx.currentTime, s = A.l[A.l.length - 1], p = s.bas + Math.max(t, s.gec) - s.an, X = Math.min((P.gecisAyar || { sure: 1 }).sure, (x.b - x.a) * 0.45);
    const su = bolumListe(P).find(z => p >= z.a - 0.01 && p < z.b), son = su && s.an + su.b - s.bas;
    const bekle = bitince && son > t + 0.15, don0 = A.don;
    A.don = null; A.kal = kal ? id : null;
    this.atla(A, son, x.a, X, Math.max(t, s.an), { elle: true, hemen: !bekle, hedef: id, don0 });
    this.ilerlet(A, t, t + 2.5);
    return Promise.resolve();
  }
  /* Şimdiki döngüden çık: bölüm sonuna kadar çalar, sonra akış devam eder */
  donguBirak() {
    if (!this.caliyor) return; const A = this.A; this.iptal(A, true);
    const L = this.donguBak(A, this.konum()); A.kal = null; if (L) A.don = { id: L.id, birak: true };
    this.ilerlet(A, this.ctx.currentTime, this.ctx.currentTime + 2.5);
  }
  /* Arayüz için: hangi bölüm çalıyor, kaçıncı tur, sırada ne var */
  durum() {
    if (!this.caliyor) return null;
    const t = this.ctx.currentTime, k = this.konum(), y = this.simdikiTur(), x = bolumListe(this.P).find(x => k >= x.a - 0.02 && k < x.b), L = this.donguBak(this.A, k);
    const bek = this.A.l.find(z => z.gec > t && z.elle);
    return { konum: k, bolum: x || null, tur: y.tur, dongu: L && k >= L.a - 0.4 && !(bek) ? L : null, bekleyen: bek ? bek.hedef : null };
  }

  /* ── CANLI MOD ── */
  kisikYaz(tc) { if (this.cizge) this.cizge.kisik.gain.setTargetAtTime((this.canliSes === undefined ? 1 : this.canliSes) * (this.kisma || 1), this.ctx.currentTime, tc); }
  async efektCal(id, { ses = 1, dongu = false, kis: kisilsin = true, bitti = () => {} } = {}) {
    const ctx = this.baglam(); if (ctx.state !== 'running') await ctx.resume();
    const s = new AudioBufferSourceNode(ctx, { buffer: this.S[id].buf, loop: dongu }), g = new GainNode(ctx, { gain: dongu ? 0 : ses });
    if (dongu) g.gain.setTargetAtTime(ses, ctx.currentTime, 0.25);
    s.connect(g).connect(this.cizge.efekt); s.start();
    if (kisilsin && !dongu) {   // müzik efekt boyunca alçalır
      this.kisma = 0.4; this.kisikYaz(0.05); clearTimeout(this.kisZ);
      this.kisZ = setTimeout(() => { this.kisma = 1; this.kisikYaz(0.35); }, Math.min(6000, this.S[id].sure * 1000 * 0.8));
    }
    s.onended = () => { g.disconnect(); bitti(); };
    return { dur: (tc = 0.25) => { g.gain.setTargetAtTime(0, ctx.currentTime, tc); s.stop(ctx.currentTime + tc * 6); }, ses: v => g.gain.setTargetAtTime(v, ctx.currentTime, 0.05) };
  }
  /* Müziği yavaşça susturup durdurur */
  sustur(sn = 3) {
    if (!this.caliyor) return; const g = this.cizge.kisik.gain, t = this.ctx.currentTime;
    g.cancelScheduledValues(t); g.setTargetAtTime(0, t, sn / 4);
    clearTimeout(this.susZ); this.susZ = setTimeout(() => { if (this.caliyor) { this.dur(); this.durdu(); } this.kisikYaz(0.01); }, sn * 1000 + 200);
  }

  /* ── DOSYAYA AKTAR ──
     Bölümlerin kez/süre döngüleri dosyaya işlenir; "durdurana kadar" dönenler bir kez geçer. */
  aktarSure(P) {
    const A = this.akisKur(null, { ...P, bolge: { acik: false, a: 0, b: 0 } }, { kuru: true, birKez: true, kati: true });
    this.turKur(A, 0, 0, 0); this.ilerlet(A, 0, Infinity, 2000);
    const s = A.l[A.l.length - 1]; return s.an + s.son - s.bas;
  }
  async aktar(P, a, b, dongulu, ilerle) {
    const sr = SR, ISIN = 0.4;
    await this.hepsiHazir(P); this.hizalar.clear();
    const tum = !dongulu && a === 0 && b >= this.sonu(P) - 1e-6;
    P = { ...P, bolge: { acik: dongulu, a, b }, bolumler: tum ? P.bolumler : [] };
    // döngülü aktarımda üç tur kurulur, ikincisi alınır: geçiş ve yankı kuyruğu başa sarar
    const kur = (G, kuru) => {
      const A = this.akisKur(G, P, { kuru, birKez: true, kati: true, son: tum || dongulu ? 0 : b });
      this.turKur(A, a, ISIN, ISIN); this.ilerlet(A, 0, Infinity, dongulu ? 2 : 2000); return A.l;
    };
    const l = kur(null, true), e = l[l.length - 1], t0 = dongulu ? l[1].gec : ISIN, boy = dongulu ? l[2].gec - t0 : e.an + e.son - e.bas - ISIN;
    const top = t0 + boy + (dongulu ? 0.1 : 3.5);
    const off = new OfflineAudioContext(2, Math.ceil(top * sr), sr);
    const G = this.cizgeKur(off);
    this.uygula(P, G, true);
    kur(G, false);
    const z = setInterval(() => ilerle(kis(off.currentTime / top, 0, 1)), 150);
    let r;
    try { r = await off.startRendering(); } finally { clearInterval(z); }
    // üç sıkıştırıcının 6'şar ms'lik gecikmesi de baştan atılır
    const i0 = Math.round((t0 + 0.018) * sr);
    let n = dongulu ? Math.round(boy * sr) : r.length - i0;
    const K = [r.getChannelData(0).subarray(i0), r.getChannelData(1).subarray(i0)];
    if (!dongulu) {   // sondaki sessizliği at
      while (n > boy * sr && Math.abs(K[0][n - 1]) < 2e-4 && Math.abs(K[1][n - 1]) < 2e-4) n--;
    }
    return K.map(x => x.slice(0, n));
  }
}

/* ── DÖNGÜ NOKTASI BULUCU ──
   Bitişin çevresinde, başlangıca en çok benzeyen anı arar (normalize çapraz ilinti). */
function donguBul(buf, off, boy, aralik) {
  const D = 8, sr = buf.sampleRate / D, x = buf.getChannelData(0), y = buf.numberOfChannels > 1 ? buf.getChannelData(1) : x;
  const oku = (bas, n) => {
    const o = new Float32Array(n), i0 = Math.round(bas * buf.sampleRate);
    for (let i = 0; i < n; i++) { let s = 0; for (let k = 0; k < D; k++) { const p = i0 + i * D + k; s += (x[p] || 0) + (y[p] || 0); } o[i] = s; }
    return o;
  };
  const T = Math.min(0.6, boy / 3), nT = Math.floor(T * sr), sablon = oku(off, nT);
  let es = 0; for (const v of sablon) es += v * v;
  if (es < 1e-6) return null;
  const a = Math.max(off + Math.max(0.3, boy / 2), off + boy - aralik), b = Math.min(buf.duration - T, off + boy + aralik);
  if (b <= a) return null;
  const n = Math.floor((b - a) * sr), alan = oku(a, n + nT);
  let en = 0; for (let i = 0; i < nT; i++) en += alan[i] * alan[i];
  let iyi = -2, yer = 0;
  for (let p = 0; p < n; p++) {
    let c = 0;
    for (let i = 0; i < nT; i += 2) c += sablon[i] * alan[p + i];
    const k = 2 * c / Math.sqrt(es * en + 1e-9) - 0.03 * Math.abs(a + p / sr - off - boy) / aralik;
    if (k > iyi) { iyi = k; yer = p; }
    en += alan[p + nT] * alan[p + nT] - alan[p] * alan[p];
  }
  return { boy: a + yer / sr - off, benzer: kis(iyi, 0, 1) };
}

/* ── DOSYA BİÇİMLERİ ── */
function wavYap(K, sr) {
  const n = K[0].length, d = new DataView(new ArrayBuffer(44 + n * 4));
  const yaz = (o, s) => { for (let i = 0; i < s.length; i++) d.setUint8(o + i, s.charCodeAt(i)); };
  yaz(0, 'RIFF'); d.setUint32(4, 36 + n * 4, true); yaz(8, 'WAVEfmt ');
  d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 2, true);
  d.setUint32(24, sr, true); d.setUint32(28, sr * 4, true); d.setUint16(32, 4, true); d.setUint16(34, 16, true);
  yaz(36, 'data'); d.setUint32(40, n * 4, true);
  for (let i = 0, o = 44; i < n; i++) for (let k = 0; k < 2; k++, o += 2) {
    d.setInt16(o, Math.round(kis(K[k][i], -1, 1) * 32767), true);
  }
  return new Blob([d.buffer], { type: 'audio/wav' });
}

const OGG_CRC = (() => {
  const t = new Uint32Array(256);
  for (let i = 0; i < 256; i++) { let r = i << 24; for (let j = 0; j < 8; j++) r = r & 0x80000000 ? (r << 1) ^ 0x04c11db7 : r << 1; t[i] = r >>> 0; }
  return t;
})();
/* MP3 (lamejs, işçide). K: iki kanal */
async function mp3Yap(K, sr, ilerle) {
  const v = await isciyeVer('mp3', { getChannelData: k => K[k], numberOfChannels: 2, sampleRate: sr }, { ilerle });
  return new Blob([v.veri], { type: 'audio/mpeg' });
}
async function oggVarMi() {
  if (!window.AudioEncoder) return false;
  try { return (await AudioEncoder.isConfigSupported({ codec: 'opus', sampleRate: 48000, numberOfChannels: 2, bitrate: 160000 })).supported; }
  catch (e) { return false; }
}
async function hizCevir(K, hedef) {
  const b = new AudioBuffer({ numberOfChannels: 2, length: K[0].length, sampleRate: SR });
  K.forEach((x, i) => b.copyToChannel(x, i));
  const o = new OfflineAudioContext(2, Math.ceil(b.duration * hedef), hedef);
  const s = new AudioBufferSourceNode(o, { buffer: b });
  s.connect(o.destination); s.start();
  const r = await o.startRendering();
  return [r.getChannelData(0), r.getChannelData(1)];
}
/* 48 kHz stereo → Ogg/Opus. Kodlama tarayıcınındır, kap burada yazılır. */
async function oggYap(K, ilerle) {
  const paket = []; let hata = null;
  const e = new AudioEncoder({
    output: p => { const u = new Uint8Array(p.byteLength); p.copyTo(u); paket.push({ u, s: Math.round((p.duration || 20000) * 0.048) }); },
    error: h => { hata = h; }
  });
  e.configure({ codec: 'opus', sampleRate: 48000, numberOfChannels: 2, bitrate: 160000 });
  const n = K[0].length, B = 48000;
  for (let i = 0; i < n; i += B) {
    const m = Math.min(B, n - i), d = new Float32Array(m * 2);
    d.set(K[0].subarray(i, i + m), 0); d.set(K[1].subarray(i, i + m), m);
    const a = new AudioData({ format: 'f32-planar', sampleRate: 48000, numberOfFrames: m, numberOfChannels: 2, timestamp: Math.round(i / 0.048), data: d });
    e.encode(a); a.close();
    while (e.encodeQueueSize > 20) await new Promise(r => setTimeout(r, 5));
    ilerle(i / n);
  }
  await e.flush(); e.close();
  if (hata) throw hata;
  const cikti = [], seri = (Math.random() * 0x7fffffff) | 0; let sira = 0;
  const sayfa = (paketler, gran, bayrak) => {
    const lac = [];
    paketler.forEach(p => { let l = p.length; while (l >= 255) { lac.push(255); l -= 255; } lac.push(l); });
    const govde = paketler.reduce((s, p) => s + p.length, 0), u = new Uint8Array(27 + lac.length + govde), d = new DataView(u.buffer);
    u.set([79, 103, 103, 83, 0, bayrak]);
    d.setUint32(6, gran >>> 0, true); d.setUint32(10, Math.floor(gran / 4294967296), true);
    d.setUint32(14, seri, true); d.setUint32(18, sira++, true);
    u[26] = lac.length; u.set(lac, 27);
    let o = 27 + lac.length; paketler.forEach(p => { u.set(p, o); o += p.length; });
    let c = 0; for (const b of u) c = ((c << 8) ^ OGG_CRC[(c >>> 24) ^ b]) >>> 0;
    d.setUint32(22, c, true);
    cikti.push(u);
  };
  const ON = 312, bas = new Uint8Array(19), bd = new DataView(bas.buffer);
  bas.set(new TextEncoder().encode('OpusHead')); bas[8] = 1; bas[9] = 2; bd.setUint16(10, ON, true); bd.setUint32(12, 48000, true);
  sayfa([bas], 0, 2);
  const im = new TextEncoder().encode('Aiwelen'), et = new Uint8Array(16 + im.length), ed = new DataView(et.buffer);
  et.set(new TextEncoder().encode('OpusTags')); ed.setUint32(8, im.length, true); et.set(im, 12);
  sayfa([et], 0, 0);
  let grup = [], seg = 0, gran = 0;
  paket.forEach((p, i) => {
    const s = Math.floor(p.u.length / 255) + 1;
    if (seg + s > 255 || grup.length >= 50) { sayfa(grup, gran, 0); grup = []; seg = 0; }
    grup.push(p.u); seg += s; gran += p.s;
    if (i === paket.length - 1) sayfa(grup, Math.min(gran, n + ON), 4);
  });
  return new Blob(cikti, { type: 'audio/ogg' });
}
