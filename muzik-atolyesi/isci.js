/* ═══════════════════════════════════════════════════════════
   MÜZİK ATÖLYESİ — ARKA PLAN İŞÇİSİ (Web Worker)
   Ağır hesaplar burada yapılır, arayüz donmaz:
     analiz : dalga tepeleri, ses yüksekliği, tempo (BPM), ton
     esnet  : tonu bozmadan süre değiştirme (faz kilitli vocoder)
     mp3    : lame.min.js (lamejs, LGPL-3.0) ile MP3 yazma
   ═══════════════════════════════════════════════════════════ */
'use strict';

/* ── FFT (radix-2, yerinde, karmaşık) ── */
function fftYap(n) {
  const cos = new Float32Array(n / 2), sin = new Float32Array(n / 2);
  for (let i = 0; i < n / 2; i++) {
    cos[i] = Math.cos(2 * Math.PI * i / n);
    sin[i] = Math.sin(2 * Math.PI * i / n);
  }
  const ters = new Uint32Array(n);
  const bit = Math.log2(n);
  for (let i = 0; i < n; i++) {
    let r = 0;
    for (let b = 0; b < bit; b++) if (i & (1 << b)) r |= 1 << (bit - 1 - b);
    ters[i] = r;
  }
  return function (re, im) {
    for (let i = 0; i < n; i++) {
      const j = ters[i];
      if (j > i) {
        let t = re[i]; re[i] = re[j]; re[j] = t;
        t = im[i]; im[i] = im[j]; im[j] = t;
      }
    }
    for (let boy = 2; boy <= n; boy <<= 1) {
      const yari = boy >> 1, adim = n / boy;
      for (let i = 0; i < n; i += boy) {
        for (let k = 0, w = 0; k < yari; k++, w += adim) {
          const a = i + k, b = a + yari;
          const c = cos[w], s = sin[w];
          const xr = re[b] * c + im[b] * s;
          const xi = im[b] * c - re[b] * s;
          re[b] = re[a] - xr; im[b] = im[a] - xi;
          re[a] += xr; im[a] += xi;
        }
      }
    }
  };
}

function hann(n) {
  const w = new Float32Array(n);
  for (let i = 0; i < n; i++) w[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / n);
  return w;
}

/* ── SÜRE ESNETME ──
   L ve R tek karmaşık FFT'ye paketlenir. Faz dönüşü ikisinin toplamından
   hesaplanıp iki kanala birden uygulanır; böylece stereo görüntü dağılmaz. */
function esnet(L, R, oran) {
  const N = 4096, H = N / 4, Y = N / 2;
  const fft = fftYap(N), w = hann(N);
  const giris = L.length;
  const cikis = Math.max(1, Math.round(giris * oran));
  const oL = new Float32Array(cikis), oR = new Float32Array(cikis);
  const re = new Float32Array(N), im = new Float32Array(N);
  const hr = new Float32Array(N), hi = new Float32Array(N);
  const yr = new Float32Array(Y + 1), yi = new Float32Array(Y + 1);   // önceki sentez (toplam)
  const mr = new Float32Array(Y + 1), mi = new Float32Array(Y + 1);
  const guc = new Float32Array(Y + 1);
  const tepe = new Int32Array(Y + 1);
  const olcek = 1 / (1.5 * N);
  const kareSay = Math.ceil((cikis + N) / H) + 1;

  for (let k = 0; k < kareSay; k++) {
    const cPos = k * H - Y;                       // çıkıştaki kare başlangıcı
    if (cPos >= cikis) break;
    const gPos = Math.round((k * H) / oran) - Y;  // girişteki karşılığı
    for (let i = 0; i < N; i++) {
      const p = gPos + i, q = p - H;
      const a = p >= 0 && p < giris, b = q >= 0 && q < giris;
      re[i] = a ? L[p] * w[i] : 0;
      im[i] = a ? R[p] * w[i] : 0;
      hr[i] = b ? (L[q] + R[q]) * w[i] : 0;
      hi[i] = 0;
    }
    fft(re, im);
    fft(hr, hi);

    // Toplam kanalın tayfı: X = Lf + Rf (paketten ayrıştırılır)
    let artis = 0, onceki = 1e-9;
    for (let b = 0; b <= Y; b++) {
      const c = (N - b) & (N - 1);
      const lr = 0.5 * (re[b] + re[c]), li = 0.5 * (im[b] - im[c]);
      const rr = 0.5 * (im[b] + im[c]), ri = 0.5 * (re[c] - re[b]);
      mr[b] = lr + rr; mi[b] = li + ri;
      guc[b] = mr[b] * mr[b] + mi[b] * mi[b];
      const m = Math.sqrt(guc[b]), e = Math.sqrt(hr[b] * hr[b] + hi[b] * hi[b]);
      if (m > e) artis += m - e;
      onceki += e;
    }
    const vurus = k === 0 || artis / onceki > 1.1;   // ani vuruşta fazı sıfırla, darbe keskin kalsın

    let ts = 0;
    if (!vurus) {
      for (let b = 2; b < Y - 1; b++) {
        const g = guc[b];
        if (g > guc[b - 1] && g > guc[b - 2] && g >= guc[b + 1] && g >= guc[b + 2]) tepe[ts++] = b;
      }
    }
    if (ts === 0) {
      for (let b = 0; b <= Y; b++) { yr[b] = mr[b]; yi[b] = mi[b]; }
    } else {
      let bas = 0;
      for (let t = 0; t < ts; t++) {
        const p = tepe[t];
        const son = t === ts - 1 ? Y : (p + tepe[t + 1]) >> 1;
        // dönüş = önceki sentez × eşlenik(bir adım önceki analiz)
        let dr = yr[p] * hr[p] + yi[p] * hi[p];
        let di = yi[p] * hr[p] - yr[p] * hi[p];
        const boy = Math.hypot(dr, di);
        if (boy > 1e-12) { dr /= boy; di /= boy; } else { dr = 1; di = 0; }
        for (let b = bas; b <= son; b++) {
          // L ve R paketli olduğundan b ve N-b birlikte döndürülür
          const c = (N - b) & (N - 1);
          const ar = re[b], ai = im[b];
          if (b === 0 || b === Y) {
            // gerçek kalması gereken uçlar
          } else {
            const br = re[c], bi = im[c];
            re[b] = ar * dr - ai * di; im[b] = ar * di + ai * dr;
            re[c] = br * dr + bi * di; im[c] = bi * dr - br * di;
          }
          yr[b] = mr[b] * dr - mi[b] * di;
          yi[b] = mr[b] * di + mi[b] * dr;
        }
        bas = son + 1;
      }
    }
    // Ters FFT: re/im yer değiştirerek ileri FFT
    fft(im, re);
    for (let i = 0; i < N; i++) {
      const p = cPos + i;
      if (p < 0 || p >= cikis) continue;
      const g = w[i] * olcek;
      oL[p] += re[i] * g;
      oR[p] += im[i] * g;
    }
  }
  return [oL, oR];
}

/* ── TEPELER ── */
function tepeler(x, adim) {
  const n = Math.ceil(x.length / adim);
  const mn = new Float32Array(n), mx = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    let a = 0, b = 0;
    const son = Math.min(x.length, (i + 1) * adim);
    for (let j = i * adim; j < son; j++) { const v = x[j]; if (v < a) a = v; if (v > b) b = v; }
    mn[i] = a; mx[i] = b;
  }
  return [mn, mx];
}

/* ── ORTALAMA SES YÜKSEKLİĞİ (sessiz yerler sayılmaz) ── */
function yukseklik(L, R, sr) {
  const blok = Math.max(1, Math.floor(sr * 0.4)), gucler = [];
  for (let i = 0; i < L.length; i += blok) {
    const son = Math.min(L.length, i + blok);
    let s = 0;
    for (let j = i; j < son; j += 2) s += L[j] * L[j] + R[j] * R[j];
    gucler.push(s / Math.max(1, son - i));
  }
  const ort = a => a.reduce((x, y) => x + y, 0) / Math.max(1, a.length);
  let g = gucler.filter(v => v > 1e-6);
  if (!g.length) return -70;
  const esik = ort(g) * 0.1;
  g = g.filter(v => v > esik);
  return 10 * Math.log10(ort(g));
}

/* ── TEMPO ── */
function tempo(x, sr) {
  const N = 1024, H = 512, fft = fftYap(N), w = hann(N);
  const enCok = Math.min(x.length, sr * 300);
  const n = Math.floor((enCok - N) / H);
  if (n < 400) return { bpm: 0, vurus: 0 };
  const re = new Float32Array(N), im = new Float32Array(N);
  let once = new Float32Array(N / 2), simdi = new Float32Array(N / 2);
  const o = new Float32Array(n);
  for (let k = 0; k < n; k++) {
    for (let i = 0; i < N; i++) { re[i] = x[k * H + i] * w[i]; im[i] = 0; }
    fft(re, im);
    let f = 0;
    for (let b = 1; b < N / 2; b++) {
      const m = Math.log1p(20 * Math.hypot(re[b], im[b]));
      simdi[b] = m;
      const d = m - once[b];
      if (d > 0) f += d;
    }
    o[k] = k ? f : 0;
    const t = once; once = simdi; simdi = t;
  }
  // yerel ortalamayı çıkar
  const fr = sr / H, pen = Math.round(fr * 0.5), z = new Float32Array(n);
  let top = 0;
  for (let i = 0; i < Math.min(n, pen); i++) top += o[i];
  for (let i = 0; i < n; i++) {
    if (i + pen < n) top += o[i + pen];
    if (i - pen - 1 >= 0) top -= o[i - pen - 1];
    const say = Math.min(n - 1, i + pen) - Math.max(0, i - pen) + 1;
    z[i] = Math.max(0, o[i] - top / say);
  }
  const maxG = Math.ceil(fr * 60 / 50 * 4) + 2, ac = new Float32Array(maxG);
  for (let g = 1; g < maxG; g++) {
    let s = 0;
    for (let i = g; i < n; i++) s += z[i] * z[i - g];
    ac[g] = s / (n - g);
  }
  const al = g => { const i = Math.floor(g), f = g - i; return i + 1 < maxG ? ac[i] * (1 - f) + ac[i + 1] * f : 0; };
  let eniyi = 0, bpm = 0;
  for (let b = 55; b <= 185; b += 0.25) {
    const g = fr * 60 / b;
    const s = (al(g) + 0.6 * al(2 * g) + 0.4 * al(4 * g)) * Math.exp(-0.5 * Math.pow(Math.log2(b / 105) / 0.8, 2));
    if (s > eniyi) { eniyi = s; bpm = b; }
  }
  if (!bpm) return { bpm: 0, vurus: 0 };
  // ince ayar: uzun tarak ile en iyi periyot ve faz
  let ei = -1, eb = bpm, ef = 0;
  for (let b = bpm - 1; b <= bpm + 1; b += 0.05) {
    const g = fr * 60 / b, say = Math.min(Math.floor(n / g), 160);
    for (let f = 0; f < g; f += 1) {
      let s = 0;
      for (let j = 0; j < say; j++) {
        const p = Math.round(f + j * g);
        if (p < n) s += z[p] + 0.5 * (z[p + 1] || 0) + 0.5 * (z[p - 1] || 0);
      }
      s /= say;
      if (s > ei) { ei = s; eb = b; ef = f; }
    }
  }
  return { bpm: Math.round(eb * 10) / 10, vurus: (ef * H + N / 2) / sr };
}

/* ── TON (Krumhansl profilleri) ── */
function ton(x, sr) {
  const N = 8192, fft = fftYap(N), w = hann(N), kr = new Float64Array(12);
  const re = new Float32Array(N), im = new Float32Array(N);
  const adim = Math.max(N, Math.floor(x.length / 900));
  for (let p = 0; p + N < x.length; p += adim) {
    for (let i = 0; i < N; i++) { re[i] = x[p + i] * w[i]; im[i] = 0; }
    fft(re, im);
    const kare = new Float64Array(12);
    let top = 0;
    const g = b => re[b] * re[b] + im[b] * im[b];
    for (let b = Math.ceil(80 * N / sr); b < 2000 * N / sr; b++) {
      const v = g(b);
      if (v > g(b - 1) && v >= g(b + 1)) {
        const a = Math.sqrt(v), nota = 69 + 12 * Math.log2(b * sr / N / 440);
        const s = ((Math.round(nota) % 12) + 12) % 12;
        kare[s] += a; top += a;
      }
    }
    if (top > 0.5) for (let i = 0; i < 12; i++) kr[i] += kare[i] / top;
  }
  const maj = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88];
  const min = [6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17];
  const kor = (p, k) => {
    let mp = 0, mk = 0;
    for (let i = 0; i < 12; i++) { mp += p[i] / 12; mk += kr[i] / 12; }
    let a = 0, b = 0, c = 0;
    for (let i = 0; i < 12; i++) {
      const u = p[i] - mp, v = kr[(i + k) % 12] - mk;
      a += u * v; b += u * u; c += v * v;
    }
    return a / Math.sqrt(b * c + 1e-12);
  };
  let e = -1, s = null;
  for (let k = 0; k < 12; k++) {
    const a = kor(maj, k), b = kor(min, k);
    if (a > e) { e = a; s = { k, min: false }; }
    if (b > e) { e = b; s = { k, min: true }; }
  }
  return e > 0.35 ? s : null;
}

self.onmessage = function (olay) {
  const { no, is, L, R, sr, oran } = olay.data;
  try {
    if (is === 'esnet') {
      const [a, b] = esnet(L, R || L, oran);
      self.postMessage({ no, L: a, R: b }, [a.buffer, b.buffer]);
      return;
    }
    if (is === 'mp3') {
      if (!self.lamejs) importScripts('lame.min.js');
      const e = new lamejs.Mp3Encoder(2, sr, 192), l = [], N = 1152, ON = new Int16Array(N), ONR = new Int16Array(N);
      const cev = (x, i, o) => { for (let j = 0; j < N; j++) { const v = x[i + j] || 0; o[j] = Math.max(-32768, Math.min(32767, Math.round(v * 32767))); } };
      for (let i = 0, n = 0; i < L.length; i += N, n++) {
        cev(L, i, ON); cev(R, i, ONR); const p = e.encodeBuffer(ON, ONR); if (p.length) l.push(new Uint8Array(p));
        if (n % 200 === 0) self.postMessage({ no, yuzde: i / L.length });
      }
      const p = e.flush(); if (p.length) l.push(new Uint8Array(p));
      const top = l.reduce((t, x) => t + x.length, 0), veri = new Uint8Array(top); let o = 0; l.forEach(x => { veri.set(x, o); o += x.length; });
      self.postMessage({ no, veri }, [veri.buffer]); return;
    }
    const r = R || L, m = new Float32Array(L.length);
    for (let i = 0; i < m.length; i++) m[i] = 0.5 * (L[i] + r[i]);
    const [mn, mx] = tepeler(m, 256);
    const lufs = yukseklik(L, r, sr);
    const t = tempo(m, sr);
    self.postMessage({ no, mn, mx, lufs, bpm: t.bpm, vurus: t.vurus, ton: ton(m, sr) }, [mn.buffer, mx.buffer]);
  } catch (h) {
    self.postMessage({ no, hata: String(h && h.message || h) });
  }
};
