/* ═══════════════════════════════════════════════════════════
   MÜZİK ATÖLYESİ — ARAYÜZ
   Proje verisi (P), zaman çizgisi tuvali, ayar panelleri, kayıt.
   Ses tarafı motor.js'tedir.
   ═══════════════════════════════════════════════════════════ */
'use strict';

/* ── SİTEDEKİ MÜZİKLER ── Yeni müzik eklenince buraya yolunu yaz. */
const KITAPLIK = [
  ['Campaign 1 — Carpe Diem', '../campaigns/campaign1/oyuncu-karakterleri/', [
    'armani/Mage Tower - Sorastro.mp3', 'bob/Wanderer.mp3', 'damian/Baldurs Gate 3 The Legacy of Bhaal.mp3',
    'daynore/Woodland Realm - Mark Sidebotham.mp3', 'john/John the Revelator.mp3', 'ruven/Damaged.mp3', 'seid/Nippon.mp3',
    "sirius/Realm's Gate - Sorastro.mp3", 'toji/The Shire.mp3', "uther/Knight's Respite.mp3"]],
  ['Campaign 5 — Karakterler', '../campaigns/campaign5/oyuncu-karakterleri/', [
    'cecilia/Cecilia Theme.mp3', 'cecilia/Neabaz Theme.mp3', 'exodus/Exodus Theme.mp3', 'ilyndar/Ilyndar Theme.mp3',
    'neryssa/Neryssa Snow, the Exiled Rogue Noble.mp3', 'orv/Orv Bezmadan, the Lone Smith.mp3', 'rin/Rin Theme.mp3',
    'thane/Thane Theme.mp3', 'theron/Theron, the Shadow Slayer.mp3', 'theron/Mordain Blackthorne Battle Theme.mp3',
    'zephyr/Zephyr, the Steel Saint.mp3']],
  ['Campaign 5 — NPC’ler', '../campaigns/campaign5/onemli-npcler/music/', [
    'Belzes, the Hellish Astronomer.mp3', 'Luwanna, the Scourge Hunter.mp3', 'Moldrak Whitmore, Void Spreader.mp3',
    'Stephen, the Whispering Talon.mp3', 'Theresia, the Matriarch Reaper.mp3']],
  ['Campaign 6 — The Dark Path', '../campaigns/campaign6/the-hamlet/', ['Darkest Dungeon II OST - The Inn (2023) HQ Official.mp3']],
  ['Mühür ve Vicdan', '../campaigns/one-shots/muhur-ve-vicdan/oyuncu-karakterleri/', [
    'baelor/Baelor Theme.mp3', 'nox/Nox Theme.mp3', 'vespera/Vespera Theme.mp3', 'yeri/Yeri Theme.mp3']],
  ['Ses efektleri', '../campaigns/', [
    'one-shots/muhur-ve-vicdan/oyuncu-karakterleri/yeri/Yağmur Sesi.mp3', 'one-shots/muhur-ve-vicdan/ses/Thunder Sesi.mp3',
    'one-shots/muhur-ve-vicdan/ses/Cinematic Impact.mp3', 'one-shots/muhur-ve-vicdan/ses/Dark Magic Sesi.mp3',
    'one-shots/muhur-ve-vicdan/ses/Flame Strike.mp3', 'one-shots/muhur-ve-vicdan/ses/Flintlock Ateş Sesi.mp3',
    'one-shots/muhur-ve-vicdan/ses/Sword Hit Metal Sesi.mp3', 'one-shots/muhur-ve-vicdan/ses/Sword Woosh Sesi.mp3',
    'one-shots/muhur-ve-vicdan/ses/Ağır Kesik.mp3', 'one-shots/muhur-ve-vicdan/ses/Scythe Hit.mp3',
    'one-shots/muhur-ve-vicdan/ses/Tahta Darbe.mp3', 'one-shots/muhur-ve-vicdan/ses/Kalem Karalama.mp3',
    'one-shots/muhur-ve-vicdan/ses/Kağıt Hışırtısı.mp3', 'one-shots/muhur-ve-vicdan/ses/Ripping Paper.mp3',
    'campaign5/oyuncu-karakterleri/cecilia/Rain of Fire A.wav', 'campaign5/oyuncu-karakterleri/ilyndar/Tarantula Walk.mp3',
    'campaign5/oyuncu-karakterleri/theron/Enraptify.mp3', 'campaign6/the-hamlet/Token Sound Effect.mp3']]
];

/* Kitaplıkta görünen süreler (saniye). Yeni müzikte yazmak şart değil; yoksa süre görünmez. */
const SURELER = {
  'Mage Tower - Sorastro': 226, 'Wanderer': 271, 'Baldurs Gate 3 The Legacy of Bhaal': 524, 'Woodland Realm - Mark Sidebotham': 382,
  'John the Revelator': 335, 'Damaged': 292, 'Nippon': 151, "Realm's Gate - Sorastro": 224, 'The Shire': 150, "Knight's Respite": 218,
  'Cecilia Theme': 192, 'Neabaz Theme': 120, 'Exodus Theme': 286, 'Ilyndar Theme': 200, 'Neryssa Snow, the Exiled Rogue Noble': 227,
  'Orv Bezmadan, the Lone Smith': 198, 'Rin Theme': 206, 'Thane Theme': 884, 'Theron, the Shadow Slayer': 145, 'Mordain Blackthorne Battle Theme': 551,
  'Zephyr, the Steel Saint': 160, 'Belzes, the Hellish Astronomer': 207, 'Luwanna, the Scourge Hunter': 235, 'Moldrak Whitmore, Void Spreader': 250,
  'Stephen, the Whispering Talon': 155, 'Theresia, the Matriarch Reaper': 198, 'Darkest Dungeon II OST - The Inn (2023) HQ Official': 353,
  'Baelor Theme': 141, 'Nox Theme': 103, 'Vespera Theme': 161, 'Yeri Theme': 188, 'Yağmur Sesi': 40, 'Thunder Sesi': 5, 'Cinematic Impact': 4,
  'Dark Magic Sesi': 4, 'Flame Strike': 2, 'Flintlock Ateş Sesi': 2, 'Sword Hit Metal Sesi': 2, 'Sword Woosh Sesi': 2, 'Ağır Kesik': 2, 'Scythe Hit': 2,
  'Tahta Darbe': 1, 'Kalem Karalama': 1, 'Kağıt Hışırtısı': 1, 'Ripping Paper': 1, 'Rain of Fire A': 8, 'Tarantula Walk': 8, 'Enraptify': 10, 'Token Sound Effect': 2
};
const EFEKT = new Set(KITAPLIK.filter(g => g[0] === 'Ses efektleri').flatMap(g => g[2].map(y => 's:' + g[1] + y)));   // tempo ve ton gösterilmez

/* Ruh hali etiketleri: siteyle gelenler burada, ziyaretçinin kendi verdikleri tarayıcısında durur */
const ETIKETLER = ['Savaş', 'Gerilim', 'Taverna', 'Yolculuk', 'Hüzün', 'Sakin'];
const SITE_ETIKET = {
  'Mordain Blackthorne Battle Theme': ['Savaş'], 'Darkest Dungeon II OST - The Inn (2023) HQ Official': ['Taverna']
};

/* Kanal hazır sesleri: alt, orta, ust (dB), filtre, mekan, yanki, sik */
const HAZIR = {
  duz: { ad: 'Olduğu gibi', v: [0, 0, 0, 0, 0, 0, 0] },
  duvar: { ad: 'Duvar ardı', v: [3, -4, -12, -0.62, 0.12, 0, 0] },
  zindan: { ad: 'Zindan', v: [2, -2, -4, -0.2, 0.55, 0.12, 0.2] },
  uzak: { ad: 'Uzaktan', v: [-8, 0, -6, -0.35, 0.7, 0, 0] },
  sualti: { ad: 'Su altı', v: [5, -6, -14, -0.78, 0.3, 0.15, 0] },
  boru: { ad: 'Boru', v: [-14, 8, -9, 0.42, 0.08, 0, 0.5] },
  ruya: { ad: 'Rüya', v: [-3, -1, 3, 0.15, 0.65, 0.4, 0.1] },
  savas: { ad: 'Savaş', v: [4, 1, 3, 0, 0.1, 0, 0.7] }
};
const RENKLER = ['#f0c05a', '#ff8a73', '#6fb7ff', '#6fd6a0', '#b79bff', '#ffa25c', '#5fd4cf', '#f58fc0'];
const ESKI_RENK = ['#c9a84c', '#b4523f', '#6fa3b8', '#87a05a', '#9a7ab5', '#c98352', '#5f9c8c', '#b87a92'];   // eski projeler açılınca yenisine çevrilir
const NOTALAR = ['Do', 'Do♯', 'Re', 'Mi♭', 'Mi', 'Fa', 'Fa♯', 'Sol', 'La♭', 'La', 'Si♭', 'Si'];

const $ = s => document.querySelector(s);
const kac = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const yeniNo = () => Math.random().toString(36).slice(2, 10);
const simge = a => `<svg class="i" aria-hidden="true"><use href="#s-${a}"/></svg>`;
const virgul = (v, n = 1) => v.toFixed(n).replace('.', ',');
function sureYaz(t, k = 1) {
  t = Math.max(0, t);
  const o = Math.pow(10, k), y = Math.floor(t * o + 1e-6) / o, d = Math.floor(y / 60);
  return d + ':' + (y - d * 60).toFixed(k).padStart(k ? 3 + k : 2, '0');
}
const tonYaz = t => t ? NOTALAR[t.k] + (t.min ? ' minör' : ' majör') : 'belirsiz';

const dokunma = matchMedia('(pointer: coarse)').matches;
const GERIAL = dokunma ? ' Geri al düğmesiyle dönebilirsin.' : ' Ctrl+Z ile geri alabilirsin.';
const M = new Motor();
let P, secim = [], pano = [], secKanal = null;
const V = { pps: 20, sol: 0, ust: 0, w: 0, h: 0, miknatis: true, olcu: false, sekme: 'klip' };
const RUL = 40, CET = 72, BAS = 23;   // cetvel, cetvel + bölüm şeridi, klip başlığı yüksekliği (index.html'de de geçer)
let SERIT = 96;            // şerit yüksekliği; yer varsa büyür
const YAZI = 'Geist, system-ui, sans-serif';

/* ══════════════ PROJE ══════════════ */
const GECIS_AYAR = { sure: 1, hizala: true, bitince: false };   // bölümler arası yumuşak geçiş
const kanalYap = (ad, i) => ({ id: yeniNo(), ad, renk: RENKLER[i % RENKLER.length], ses: 0.85, pan: 0, sustur: false, solo: false,
  alt: 0, orta: 0, ust: 0, filtre: 0, mekan: 0, yanki: 0, sik: 0, hazir: 'duz', oto: null, otoAcik: false });
const projeYap = () => ({ s: 1, id: yeniNo(), ad: 'Adsız Proje', bpm: 100,
  kanallar: [kanalYap('Müzik', 0), kanalYap('Ortam', 1), kanalYap('Efekt', 2)],
  klipler: [], kaynak: {}, isaretler: [], bolge: { acik: false, a: 0, b: 0 }, ana: { ses: 0.9, tini: 'ham', mekan: 'salon' },
  bolumler: [], gecisAyar: { ...GECIS_AYAR }, canli: { efekt: null, kis: true } });
const klipYap = (src, kanal, bas) => ({ id: yeniNo(), src, kanal, bas, off: 0, boy: M.S[src].sure, dongu: false, dsure: 0, faz: 0, yumusat: 0.05,
  hiz: 1, yari: 0, tonKoru: true, ters: false, kazanc: 0, gir: 0, cik: 0, gecis: 'yumusak', sus: false });

const gecmis = { d: [], i: -1 };
function geriDugme() { $('#geri').disabled = gecmis.i <= 0; $('#ileri').disabled = gecmis.i >= gecmis.d.length - 1; }
/* Her değişikliğin sonunda çağrılır: geçmişe yazar, sesi ve ekranı tazeler */
function isle(panelYap = true) {
  const j = JSON.stringify(P);
  if (gecmis.d[gecmis.i] !== j) {
    gecmis.d.splice(gecmis.i + 1); gecmis.d.push(j);
    if (gecmis.d.length > 150) gecmis.d.shift();
    gecmis.i = gecmis.d.length - 1;
    saklaSonra();
  }
  tazele(panelYap);
}
function tazele(panelYap = true) {
  secim = secim.filter(id => P.klipler.some(c => c.id === id));
  if (!P.kanallar.some(k => k.id === secKanal)) secKanal = P.kanallar[0] && P.kanallar[0].id;
  P.klipler.forEach(c => M.tampon(c));
  M.temizle(P); M.yenile(P);
  $('#proje-ad').value = P.ad; $('#bpm').value = P.bpm;
  $('#toplam').textContent = ' / ' + sureYaz(M.sonu(P), 0);
  $('#bos-sahne').hidden = P.klipler.length > 0;
  if (panelYap) { basliklar(); panel(); }
  dugmeler(); geriDugme(); sinirla(); ciz(); if (canliAcik()) canliCiz();
}
function geriAl(y) {
  const i = gecmis.i + y;
  if (i < 0 || i >= gecmis.d.length) return;
  gecmis.i = i; P = JSON.parse(gecmis.d[i]);
  saklaSonra(); tazele();
}
const secili = () => P.klipler.filter(c => secim.includes(c.id));
const kanalIdx = id => P.kanallar.findIndex(k => k.id === id);

/* ══════════════ SAKLAMA (IndexedDB) ══════════════ */
let vt = null;
function vtAc() {
  return vt || (vt = new Promise((t, r) => {
    const a = indexedDB.open('aiwelen-atolye', 2);
    a.onupgradeneeded = () => ['dosya', 'proje', 'analiz'].forEach(x => { if (!a.result.objectStoreNames.contains(x)) a.result.createObjectStore(x); });
    a.onsuccess = () => { a.result.onversionchange = () => a.result.close(); t(a.result); }; a.onerror = () => r(a.error);
  }));
}
async function vtIs(depo, kip, is) {
  const d = await vtAc();
  return new Promise((t, r) => {
    const x = d.transaction(depo, kip), i = is(x.objectStore(depo));
    x.oncomplete = () => t(i && i.result); x.onerror = () => r(x.error); x.onabort = () => r(x.error);
  });
}
let saklaZ = null, saklaUyari = false;
const durumYaz = m => { $('#kayit-durum').textContent = m; };
function saklaSonra() { durumYaz('Kaydediliyor…'); clearTimeout(saklaZ); saklaZ = setTimeout(sakla, 500); }
async function sakla() {
  clearTimeout(saklaZ);
  try {
    await vtIs('proje', 'readwrite', s => s.put({ id: P.id, ad: P.ad, an: Date.now(), veri: JSON.stringify(P) }, P.id));
    localStorage.setItem('atolye-son', P.id); durumYaz('Kaydedildi');
  } catch (e) {
    durumYaz('Kaydedilemedi');
    if (!saklaUyari) bildir('Tarayıcı projeyi saklayamıyor. Kaybetmemek için Projeler’den dosya olarak indir.');
    saklaUyari = true;
  }
}
window.addEventListener('pagehide', () => { if (P) sakla(); });

/* ══════════════ KAYNAKLAR ══════════════ */
let bilZ = null;
function bildir(m, sn = 4) {
  const b = $('#bildirim'); b.textContent = m; b.classList.add('gor');
  clearTimeout(bilZ); bilZ = setTimeout(() => b.classList.remove('gor'), sn * 1000);
}
const adCikar = y => y.split('/').pop().replace(/\.[^.]+$/, '');
const yukleniyor = new Map(), onBellek = {};   // onBellek: ses çözülmeden çizilebilen eski dalga formları
async function onOku(id) { if (!onBellek[id]) try { const a = await vtIs('analiz', 'readonly', s => s.get(id)); if (a) onBellek[id] = a; } catch (e) { /* saklama yok */ } return onBellek[id]; }
function kaynakYukle(id, ad) {
  if (M.S[id]) return Promise.resolve(M.S[id]);
  if (yukleniyor.has(id)) return yukleniyor.get(id);
  const is = (async () => {
    let ab;
    if (id.startsWith('s:')) {
      const r = await fetch(id.slice(2).split('/').map(encodeURIComponent).join('/').replace(/%2E%2E/g, '..'));
      if (!r.ok) throw new Error('Dosya bulunamadı');
      ab = await r.arrayBuffer();
    } else {
      const b = await vtIs('dosya', 'readonly', s => s.get(id));
      if (!b) throw new Error('Dosya bu tarayıcıda yok');
      ab = await b.blob.arrayBuffer();
    }
    const buf = await new OfflineAudioContext(2, 1, SR).decodeAudioData(ab);
    let a = await onOku(id);
    if (!a || a.uz !== buf.length) { a = { ...await isciyeVer('analiz', buf), uz: buf.length }; vtIs('analiz', 'readwrite', s => s.put(a, id)).catch(() => {}); }
    M.S[id] = { buf, sure: buf.duration, mn: a.mn, mx: a.mx, an: a };
    return M.S[id];
  })().finally(() => { yukleniyor.delete(id); kitCiz(); ciz(); });
  yukleniyor.set(id, is); kitCiz();
  return is;
}
function kaynakYaz(id, ad) {
  const a = M.S[id].an;
  if (!P.kaynak[id]) P.kaynak[id] = { ad, bpm: a.bpm, vurus: a.vurus, ton: a.ton, lufs: a.lufs };
}
async function dosyaEkle(dosya, ad) {
  const id = 'f:' + yeniNo();
  try { await vtIs('dosya', 'readwrite', s => s.put({ ad: ad || adCikar(dosya.name), blob: dosya }, id)); }
  catch (e) { throw new Error('Tarayıcının saklama alanı dolu'); }
  benim.push({ id, ad: ad || adCikar(dosya.name) });
  kitCiz();
  return id;
}
function dosyaSil(id) { benim = benim.filter(x => x.id !== id); ['dosya', 'analiz'].forEach(x => vtIs(x, 'readwrite', s => s.delete(id)).catch(() => {})); kitCiz(); }
/* Kısa seslerde ve efektlerde tempo/ton tahmini anlamsızdır */
const efektMi = id => EFEKT.has(id) || (M.S[id] && M.S[id].sure < 15);
/* Kaynağı yükler ve çizgiye koyar. yer yoksa seçili kanalın sonuna, istenirse geçişle ekler. */
async function klipEkle(id, ad, yer) {
  try { await kaynakYukle(id, ad); }
  catch (e) {
    if (id.startsWith('f:') && e.name === 'EncodingError') { dosyaSil(id); return bildir(`“${ad}” açılamadı. Dosya bozuk ya da tarayıcının tanımadığı bir ses biçimi.`); }
    bildir(location.protocol === 'file:' ? 'Site dosyadan açılınca müzikler okunamaz. Sayfayı sunucudan ya da yayındaki siteden aç.' : `“${ad}” açılamadı. ${e.message || 'Bağlantını kontrol edip yeniden dene'}.`);
    return null;
  }
  kaynakYaz(id, ad);
  let kanal, bas;
  if (yer) {
    kanal = yer.kanal; bas = yer.bas;
    if (!kanal) { const k = kanalYap('Kanal ' + (P.kanallar.length + 1), P.kanallar.length); P.kanallar.push(k); kanal = k.id; }
  } else {
    kanal = secKanal || P.kanallar[0].id;
    const son = P.klipler.filter(c => c.kanal === kanal).sort((a, b) => kson(b) - kson(a))[0];
    bas = son ? kson(son) : 0;
    if (son && $('#gecisle').checked) bas -= Math.min(4, ksure(son) / 3, M.S[id].sure / 3);
  }
  const c = klipYap(id, kanal, Math.max(0, bas));
  if (!P.klipler.length && P.kaynak[id].bpm && !efektMi(id)) P.bpm = Math.round(P.kaynak[id].bpm * 10) / 10;   // ilk parça projenin temposunu belirler
  const ilk = !P.klipler.length;
  P.klipler.push(c); secim = [c.id]; secKanal = kanal;
  if (V.sekme === 'kanal') sekmeAc('klip', false);
  isle();
  if (ilk || kson(c) > V.sol + V.w / V.pps) sigdir();
  return c;
}

/* ══════════════ KİTAPLIK ══════════════ */
let benim = [];
const onDinle = new Audio(); let onId = null;
onDinle.addEventListener('ended', () => { onId = null; kitCiz(); });
let kitTur = 'muzik', kitEtiket = null, etiketAcik = null, etiketim = {};
try { etiketim = JSON.parse(localStorage.getItem('atolye-etiket')) || {}; } catch (e) { /* bozuk kayıt */ }
const etiketi = (id, ad) => etiketim[id] || SITE_ETIKET[ad] || [];
function etiketDegis(id, ad, e) {
  const l = etiketi(id, ad); etiketim[id] = l.includes(e) ? l.filter(x => x !== e) : ETIKETLER.filter(x => x === e || l.includes(x));
  try { localStorage.setItem('atolye-etiket', JSON.stringify(etiketim)); } catch (h) { bildir('Tarayıcı etiketi saklayamadı.'); }
  if (kitEtiket && !etiketVar().has(kitEtiket)) kitEtiket = null;
  kitCiz();
}
const hepsiKit = () => [...benim.map(x => [x.id, x.ad]), ...KITAPLIK.flatMap(([, kok, l]) => l.map(y => ['s:' + kok + y, adCikar(y)]))];
const etiketVar = () => new Set(hepsiKit().flatMap(([id, ad]) => etiketi(id, ad)));
const kisaSure = s => s === undefined ? '' : s < 60 ? Math.max(1, Math.round(s)) + ' sn' : sureYaz(s, 0);
function kitCiz() {
  const q = $('#ara').value.toLocaleLowerCase('tr').trim(), uy = a => a.toLocaleLowerCase('tr').includes(q);
  const uyar = (id, ad, bas = '') => kitEtiket ? etiketi(id, ad).includes(kitEtiket) && uy(ad) : uy(ad) || uy(bas) || etiketi(id, ad).some(uy), genel = q || kitEtiket;
  const sat = (id, ad) => { const cal = onId === id, sure = M.S[id] ? M.S[id].sure : SURELER[ad], et = etiketi(id, ad), ac = etiketAcik === id;
    return `<div class="parca${yukleniyor.has(id) ? ' mesgul' : ''}" draggable="true" data-id="${kac(id)}" data-ad="${kac(ad)}" title="${kac(ad)}">
    <button class="kapak${cal ? ' ac' : ''}" data-dinle aria-label="${kac(ad)}: ${cal ? 'durdur' : 'dinle'}">${simge(cal ? 'dur' : 'cal')}</button>
    <span class="ad"><b>${kac(ad)}</b><small>${yukleniyor.has(id) ? 'Hazırlanıyor…' : [kisaSure(sure), ...et].filter(Boolean).join(' · ')}</small></span>
    <button class="btn sade simge etk${ac ? ' ac' : ''}" data-etk aria-expanded="${ac}" title="Ruh hali etiketi ver" aria-label="${kac(ad)}: ruh hali etiketi ver">${simge('etiket')}</button>
    ${id.startsWith('f:') ? `<button class="btn sade simge tehlike" data-dsil title="Kitaplıktan sil" aria-label="${kac(ad)}: kitaplıktan sil">${simge('sil')}</button>` : ''}<button class="btn sade simge" data-ekle title="Sıraya ekle" aria-label="${kac(ad)}: sıraya ekle">${simge('arti')}</button>${ac ? `<div class="cipler">${ETIKETLER.map(x => `<button class="cip" data-et="${x}" aria-pressed="${et.includes(x)}">${x}</button>`).join('')}</div>` : ''}</div>`; };
  let h = '';
  // arama bütün türlerde yapılır; arama yokken yalnız seçili tür görünür
  const b = benim.filter(x => uyar(x.id, x.ad));
  if (b.length && (genel || kitTur === 'benim')) h += '<h2>Kendi dosyaların</h2>' + b.map(x => sat(x.id, x.ad)).join('');
  KITAPLIK.forEach(([baslik, kok, l]) => {
    if (!genel && kitTur !== (baslik === 'Ses efektleri' ? 'efekt' : 'muzik')) return;
    const u = l.filter(y => uyar('s:' + kok + y, adCikar(y), baslik));
    if (u.length) h += `<h2>${kac(baslik)}</h2>` + u.map(y => sat('s:' + kok + y, adCikar(y))).join('');
  });
  document.querySelectorAll('#kit-tur button').forEach(d => d.setAttribute('aria-pressed', !genel && d.dataset.tur === kitTur));
  const ev = etiketVar(); $('#kit-etiket').hidden = !ev.size;
  $('#kit-etiket').innerHTML = ETIKETLER.filter(x => ev.has(x)).map(x => `<button class="cip" data-sec="${x}" aria-pressed="${x === kitEtiket}">${x}</button>`).join('');
  const l = $('#kit-liste'), s = l.scrollTop, od = l.contains(document.activeElement) && document.activeElement.closest('.parca');
  const sira = od && [od.dataset.id, [...od.querySelectorAll('button')].indexOf(document.activeElement)];
  l.innerHTML = h || `<div class="bos-not">${genel ? 'Bu ad ya da etiketle müzik yok. Bir müziğe kendi etiketini vermek için satırındaki etiket simgesine bas.' : 'Bilgisayarından eklediğin müzikler burada durur.'}</div>`;
  if (sira) { const p = [...l.querySelectorAll('.parca')].find(p => p.dataset.id === sira[0]), b = p && p.querySelectorAll('button')[sira[1]]; if (b) b.focus({ preventScroll: true }); }   // odak yerinde kalsın
  l.scrollTop = s;
}
$('#kit-tur').addEventListener('click', o => { const b = o.target.closest('[data-tur]'); if (b) { kitTur = b.dataset.tur; kitEtiket = null; $('#ara').value = ''; kitCiz(); $('#kit-liste').scrollTop = 0; } });
$('#ara').addEventListener('input', kitCiz);
$('#kit-etiket').addEventListener('click', o => { const b = o.target.closest('[data-sec]'); if (b) { kitEtiket = kitEtiket === b.dataset.sec ? null : b.dataset.sec; kitCiz(); $('#kit-liste').scrollTop = 0; } });
$('#kit-liste').addEventListener('click', async o => {
  const p = o.target.closest('.parca'); if (!p) return;
  const { id, ad } = p.dataset;
  const et = o.target.closest('[data-et]'); if (et) return etiketDegis(id, ad, et.dataset.et);
  if (o.target.closest('[data-etk]')) { etiketAcik = etiketAcik === id ? null : id; return kitCiz(); }
  if (o.target.closest('[data-ekle]')) { $('#kit').classList.remove('acik'); klipEkle(id, ad); }
  else if (o.target.closest('[data-dsil]')) {
    const b = o.target.closest('[data-dsil]');
    if (P.klipler.some(c => c.src === id)) return bildir('Bu dosya bu projede kullanılıyor. Önce kliplerini sil.');
    if (!b.dataset.emin) { b.dataset.emin = 1; b.classList.add('ac'); return bildir('Dosya kalıcı olarak silinecek; onu kullanan başka projelerin de sesi gider. Emin isen yeniden bas.'); }
    dosyaSil(id);
  }
  else if (o.target.closest('[data-dinle]')) {
    if (onId === id) { onDinle.pause(); onId = null; }
    else {
      if (M.caliyor) calDur();
      if (id.startsWith('s:')) onDinle.src = encodeURI(id.slice(2));
      else { const b = await vtIs('dosya', 'readonly', s => s.get(id)); onDinle.src = URL.createObjectURL(b.blob); }
      onId = id; onDinle.volume = 0.8;
      onDinle.play().catch(() => { onId = null; kitCiz(); bildir('Önizleme açılamadı.'); });
    }
    kitCiz();
  }
});
$('#kit-liste').addEventListener('dragstart', o => {
  const p = o.target.closest('.parca'); if (!p) return;
  o.dataTransfer.setData('text/atolye', JSON.stringify([p.dataset.id, p.dataset.ad])); o.dataTransfer.effectAllowed = 'copy';
});
$('#yukle').onclick = () => $('#dosya').click();
$('#dosya').onchange = async o => { const l = [...o.target.files]; o.target.value = ''; await dosyalar(l); };
async function dosyalar(l, yer) {
  for (const f of l) {
    if (!/^audio\/|^video\/(mp4|webm)/.test(f.type) && !/\.(mp3|wav|ogg|m4a|flac|aac|opus|webm)$/i.test(f.name)) { bildir(`“${f.name}” bir ses dosyası değil.`); continue; }
    try { const id = await dosyaEkle(f); await klipEkle(id, adCikar(f.name), yer); } catch (e) { bildir(e.message); }
    yer = undefined;
  }
}
$('#kit-ac').onclick = () => $('#kit').classList.toggle('acik');
document.addEventListener('pointerdown', o => { if (!o.target.closest('#kit, #kit-ac, [data-tikla=kit-ac]')) $('#kit').classList.remove('acik'); });
document.addEventListener('click', o => { const b = o.target.closest('[data-tikla]'); if (b) $('#' + b.dataset.tikla).click(); });

/* ══════════════ ÇİZİM ══════════════ */
const tuval = $('#tuval'), ustT = $('#ust-tuval'), ozT = $('#ozet-tuval');
const X = t => (t - V.sol) * V.pps, T = x => V.sol + x / V.pps;
let kirli = true;
const ciz = () => { kirli = true; };
let birak = null;   // sürüklenen parçanın düşeceği yer

function olculeri() {
  const r = $('#sahne').getBoundingClientRect(), o = $('#ozet').getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
  V.w = r.width; V.h = r.height; V.d = d; V.ow = o.width; V.oh = o.height;
  [tuval, ustT].forEach(t => { t.width = Math.round(r.width * d); t.height = Math.round(r.height * d); });
  ozT.width = Math.round(o.width * d); ozT.height = Math.round(o.height * d);
  const ar = $('#araclar'); ar.classList.toggle('tasan', ar.scrollWidth > ar.clientWidth + 2);
  sinirla(); ciz();
}
new ResizeObserver(olculeri).observe($('#sahne'));

function izgara() {   // yakınlığa göre cetvel aralığı (saniye)
  if (V.olcu) {
    const v = 60 / P.bpm;
    for (const k of [0.25, 0.5, 1, 2, 4, 8, 16, 32, 64, 128, 256]) if (v * k * V.pps >= 13) return { kucuk: v * k, buyuk: v * Math.max(4, k * 4) };
    return { kucuk: v * 512, buyuk: v * 2048 };
  }
  for (const [k, b] of [[0.01, 0.1], [0.05, 0.25], [0.1, 0.5], [0.2, 1], [0.5, 2], [1, 5], [2, 10], [5, 30], [10, 60], [30, 120], [60, 300], [120, 600]]) if (b * V.pps >= 66) return { kucuk: k, buyuk: b };
  return { kucuk: 300, buyuk: 1200 };
}
function yapis(t, haric = [], ek = []) {
  if (!V.miknatis) return t;
  const y = [0, M.imlec, ...ek, ...P.isaretler.map(i => i.t)];
  if (P.bolge.b > P.bolge.a) y.push(P.bolge.a, P.bolge.b);
  P.bolumler.forEach(z => { if (!haric.includes(z.id)) y.push(z.a); });
  P.klipler.forEach(c => { if (!haric.includes(c.id)) y.push(c.bas, kson(c)); });
  let e = 8 / V.pps, s = t;
  y.forEach(a => { if (Math.abs(a - t) < e) { e = Math.abs(a - t); s = a; } });
  if (s === t) { const g = izgara().kucuk, a = Math.round(t / g) * g; if (Math.abs(a - t) * V.pps < 6) s = a; }
  return s;
}

function dalga(g, c, x0, x1, y, h, gec) {
  const s = M.S[c.src] || onBellek[c.src];
  if (!s) { g.font = '400 13px ' + YAZI; g.textBaseline = 'middle'; g.fillText('Hazırlanıyor…', Math.max(x0, 0) + 9, y + h / 2); return; }
  const go = gec.find(k => k.a === c), gi = gec.find(k => k.b === c);
  const orta = y + h / 2, kz = db(c.kazanc) * h * 0.48, n = s.mn.length, bs = SR / 256;
  const adimT = 1 / V.pps, bin = Math.max(1, c.hiz * adimT * bs);
  // uzaktan yuvarlak çubuklar, yakından piksel piksel ayrıntı
  const ad_ = V.pps > 160 ? 1 : 3, kal = ad_ === 1 ? 1 : 2, bin2 = bin * ad_;
  g.beginPath();
  for (let x = Math.floor(Math.max(0, x0) / ad_) * ad_; x < Math.min(V.w, x1); x += ad_) {
    const t = Math.max(0, T(x) - c.bas);
    const p = kaynakYeri(c, t) * bs;
    let i = Math.floor(c.ters ? p - bin2 : p), son = Math.min(n, i + Math.ceil(bin2)), a = 0, b = 0;
    i = Math.max(0, i); const ad = Math.max(1, Math.floor((son - i) / 16));
    for (; i < son; i += ad) { if (s.mn[i] < a) a = s.mn[i]; if (s.mx[i] > b) b = s.mx[i]; }
    const z = kz * zarf(c, c.bas + t, go, gi), u = Math.min(h / 2 - 1, b * z) + 0.7, l = Math.min(h / 2 - 1, -a * z) + 0.7;
    if (ad_ === 1) g.rect(x, orta - u, 1, u + l); else g.roundRect(x, orta - u, kal, u + l, 1);
  }
  g.fill();
}

function tuvalCiz() {
  const g = tuval.getContext('2d'); g.setTransform(V.d, 0, 0, V.d, 0, 0);
  g.clearRect(0, 0, V.w, V.h);
  const iz = izgara(), altY = Math.min(V.h, CET + P.kanallar.length * SERIT - V.ust);
  // şeritler ve ızgara
  P.kanallar.forEach((k, i) => {
    const y = CET + i * SERIT - V.ust;
    if (k.id === secKanal) { g.fillStyle = 'rgba(255,255,255,0.025)'; g.fillRect(0, y, V.w, SERIT); }
    g.fillStyle = 'rgba(255,255,255,0.07)'; g.fillRect(0, y + SERIT - 1, V.w, 1);
  });
  for (let n = Math.floor(V.sol / iz.kucuk); n * iz.kucuk < T(V.w); n++) {
    const t = n * iz.kucuk, b = Math.abs(t / iz.buyuk - Math.round(t / iz.buyuk)) < 1e-4;
    if (!b && !V.olcu) continue;
    g.fillStyle = b ? 'rgba(255,255,255,0.055)' : 'rgba(255,255,255,0.022)'; g.fillRect(Math.round(X(t)), CET, 1, altY - CET);
  }
  // klipler
  P.kanallar.forEach((k, i) => {
    const y = CET + i * SERIT - V.ust; if (y > V.h || y + SERIT < CET) return;
    const gec = gecisleriBul(P, k.id), ky = y + 5, kh = SERIT - 11;
    P.klipler.filter(c => c.kanal === k.id).sort((a, b) => a.bas - b.bas).forEach(c => {
      const x0 = X(c.bas), x1 = X(kson(c)), gn = x1 - x0; if (x1 < 0 || x0 > V.w) return;
      const s = secim.includes(c.id);
      g.save(); g.globalAlpha = c.sus || k.sustur ? 0.35 : 1;
      g.beginPath(); g.roundRect(x0 + 0.5, ky, Math.max(2, gn - 1), kh, Math.min(8, gn / 3));
      g.fillStyle = '#15161a'; g.fill(); g.fillStyle = k.renk + (s ? '30' : '1f'); g.fill();
      g.save(); g.clip();
      g.fillStyle = k.renk + (s ? 'ff' : 'c4'); dalga(g, c, x0, x1, ky + BAS + 3, kh - BAS - 7, gec);
      if (c.dongu) {   // tekrar sınırları
        const ilk = (c.boy - c.faz) / c.hiz, ad = c.boy / c.hiz;
        g.fillStyle = '#ffffffb0'; if (ad * V.pps > 5) for (let t = ilk; t < c.dsure - 0.01; t += ad) { const x = X(c.bas + t); if (x > 0 && x < V.w) g.fillRect(x, ky + BAS, 1, kh); }
      }
      g.fillStyle = k.renk + (s ? 'ff' : '38'); g.fillRect(x0, ky, gn, BAS);   // başlık: klibin tutma yeri
      if (gn > 26) {
        g.beginPath(); g.rect(Math.max(x0, 0) + 4, ky, x1 - Math.max(x0, 0) - (s ? 26 : 10), BAS); g.clip();
        g.fillStyle = s ? '#141414' : '#f2f2f4'; g.font = '500 12.5px ' + YAZI; g.textBaseline = 'middle';
        const ek = [c.dongu && 'döngü ×' + virgul(c.dsure * c.hiz / c.boy).replace(',0', ''), c.hiz !== 1 && virgul(c.hiz * 100, 0) + '%', c.yari && c.tonKoru && (c.yari > 0 ? '+' : '') + c.yari, c.ters && 'ters', M.isleniyor(c) && 'işleniyor…'].filter(Boolean).join(' · ');
        g.fillText(((P.kaynak[c.src] || {}).ad || '') + (ek ? '  ·  ' + ek : ''), Math.max(x0, 0) + 9, ky + BAS / 2 + 0.5);
      }
      g.restore();
      if (s && gn > 40) {
        const go = gec.some(q => q.a === c), gi = gec.some(q => q.b === c), hy = ky + BAS + 8;
        g.strokeStyle = k.renk; g.lineWidth = 1.5; g.beginPath(); g.roundRect(x0 + 1.25, ky + 0.75, gn - 2.5, kh - 1.5, 7.5); g.stroke();
        g.fillStyle = '#fff'; g.strokeStyle = '#141414'; g.lineWidth = 1.5;
        if (!gi) { g.beginPath(); g.arc(x0 + c.gir * V.pps + 8, hy, 5, 0, 7); g.fill(); g.stroke(); }
        if (!go) { g.beginPath(); g.arc(x1 - c.cik * V.pps - 8, hy, 5, 0, 7); g.fill(); g.stroke(); }
        g.beginPath(); g.roundRect(x0 + 4, ky + kh * 0.6, 3, kh * 0.27, 1.5); g.roundRect(x1 - 7, ky + kh * 0.6, 3, kh * 0.27, 1.5); g.fill();
        g.strokeStyle = '#141414'; g.lineWidth = 1.6; const rx = x1 - 14, ry = ky + BAS / 2;   // döngü tutamağı
        g.beginPath(); g.arc(rx, ry, 4.5, -0.9, 4.2); g.stroke(); g.fillStyle = '#141414'; g.beginPath(); g.moveTo(rx + 0.5, ry - 6.5); g.lineTo(rx + 6, ry - 4.6); g.lineTo(rx + 1.8, ry - 0.8); g.fill();
      }
      g.restore();
    });
    // geçişler
    gec.forEach(q => {
      const a = X(q.bas), b = X(q.son); if (b < 0 || a > V.w) return;
      g.fillStyle = 'rgba(255,255,255,0.09)'; g.fillRect(a, ky + BAS, b - a, kh - BAS);
      g.strokeStyle = '#fff'; g.lineWidth = 1.5;
      if (b - a > 5) for (const f of [GECISLER[q.tur].cikan, GECISLER[q.tur].giren]) {
        g.beginPath(); for (let j = 0; j <= 30; j++) { const u = j / 30, yy = ky + kh - 3 - (kh - BAS - 7) * f(u); j ? g.lineTo(a + (b - a) * u, yy) : g.moveTo(a, yy); } g.stroke();
      }
      g.font = '500 12px ' + YAZI; const ad = GECISLER[q.tur].ad, w = g.measureText(ad).width + 16, mx = (a + b) / 2;
      if (w < b - a + 90) { g.fillStyle = '#f2f2f4'; g.beginPath(); g.roundRect(mx - w / 2, ky + kh - 25, w, 20, 10); g.fill(); g.fillStyle = '#141414'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(ad, mx, ky + kh - 14.5); g.textAlign = 'left'; }
    });
    // ses eğrisi
    if (k.otoAcik) {
      const n = k.oto || [], yy = v => y + SERIT - 8 - v / 1.25 * (SERIT - 32);
      g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(0, yy(otoDeger(n, V.sol)));
      n.forEach(p => g.lineTo(X(p.t), yy(p.v))); g.lineTo(V.w, yy(otoDeger(n, T(V.w)))); g.stroke();
      n.forEach(p => { g.fillStyle = '#fff'; g.beginPath(); g.arc(X(p.t), yy(p.v), 5, 0, 7); g.fill(); g.strokeStyle = '#141414'; g.stroke(); });
    }
  });
  if (birak) {
    const y = CET + birak.i * SERIT - V.ust, x = X(birak.t); g.fillStyle = 'rgba(240,192,90,0.2)'; g.beginPath(); g.roundRect(x, y + 5, 170, SERIT - 11, 8); g.fill(); g.fillStyle = '#f0c05a'; g.fillRect(x, y + 5, 2, SERIT - 11);
  }
  // cetvel
  g.fillStyle = '#131418'; g.fillRect(0, 0, V.w, CET);
  const B = P.bolge, sec = B.b > B.a;
  if (sec) {
    const a = X(B.a), w = X(B.b) - a, r = B.acik ? '240,192,90' : '255,255,255';
    g.fillStyle = `rgba(${r},0.13)`; g.fillRect(a, 0, w, altY);
    g.fillStyle = `rgba(${r},0.9)`; g.fillRect(a, 0, 1.5, altY); g.fillRect(a + w - 1.5, 0, 1.5, altY);
    g.beginPath(); g.roundRect(a - 3, 11, 7, 18, 3.5); g.roundRect(a + w - 4, 11, 7, 18, 3.5); g.fill();
  }
  g.font = '400 12px ' + YAZI; g.textBaseline = 'middle';
  for (let n = Math.floor(V.sol / iz.buyuk); n * iz.buyuk < T(V.w); n++) {
    const t = n * iz.buyuk, x = X(t); g.fillStyle = 'rgba(255,255,255,0.16)'; g.fillRect(Math.round(x), RUL - 10, 1, 10);
    g.fillStyle = '#a3a7b2'; g.fillText(V.olcu ? String(Math.round(t * P.bpm / 240) + 1) : sureYaz(t, iz.buyuk < 1 ? 2 : 0), x + 6, 28);
  }
  P.isaretler.forEach(i => {
    const x = X(i.t); if (x < -200 || x > V.w) return;
    g.fillStyle = '#ff8a73'; g.fillRect(x, 0, 1.5, altY); g.font = '500 12px ' + YAZI;
    const w = g.measureText(i.ad).width + 14; g.beginPath(); g.roundRect(x, 0, w, 18, [0, 6, 6, 0]); g.fill(); g.fillStyle = '#230704'; g.fillText(i.ad, x + 7, 9.5);
  });
  seritCiz(g, altY);
  g.fillStyle = 'rgba(255,255,255,0.07)'; g.fillRect(0, CET - 1, V.w, 1);
  $('#baslik-ic').style.transform = `translateY(${-V.ust}px)`;
  // aralık çubuğu
  const cb = $('#aralik'); cb.hidden = !sec || !P.klipler.length;
  if (sec) {
    $('#aralik-sure').innerHTML = `<b>${sureYaz(B.b - B.a)}</b><small>${sureYaz(B.a)} – ${sureYaz(B.b)}</small>`;
    $('#aralik-dongu').classList.toggle('ac', B.acik); $('#aralik-dongu').setAttribute('aria-pressed', B.acik);
  }
  $('#bolge-dongu').classList.toggle('ac', B.acik || P.bolumler.some(z => z.dongu));
  ozetCiz();
}
/* Bölüm şeridi: cetvelin altında, her bölüm bir kutu; sağ ucunda döngü düğmesi */
const donguSimge = (g, x, y) => { g.lineWidth = 1.6; g.beginPath(); g.arc(x, y, 5, -0.9, 4.2); g.stroke(); g.beginPath(); g.moveTo(x + 0.5, y - 7.5); g.lineTo(x + 6.5, y - 5.2); g.lineTo(x + 2, y - 1); g.fill(); };
const donguX = z => { const a = Math.max(0, X(z.a)), b = Math.min(V.w, X(z.b)); return b - a > 44 ? b - 17 : null; };
function seritCiz(g, altY) {
  const l = bolumListe(P); g.textBaseline = 'middle';
  if (!l.length) {
    if (P.klipler.length) { g.fillStyle = '#a3a7b2'; g.font = '400 13px ' + YAZI; g.fillText(dokunma ? 'Bölmek istediğin yere dokun' : 'Müziği bölümlere ayırmak için bölmek istediğin yere tıkla', 12, RUL + 15); }
    return;
  }
  l.forEach(z => {
    const x0 = X(z.a), x1 = X(z.b), a = Math.max(-10, x0), w = Math.min(V.w + 10, x1) - a; if (x1 < 0 || x0 > V.w) return;
    const cal_ = durumSon && durumSon.bolum === z.id, bek = durumSon && durumSon.bekleyen === z.id;
    g.fillStyle = z.dongu ? '#f0c05a' : cal_ ? '#4a4e59' : '#25282f'; g.beginPath(); g.roundRect(a + 1, RUL + 1, Math.max(2, w - 2), CET - RUL - 7, 6); g.fill();
    if (bek) { g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.stroke(); }
    if (z.i) { g.fillStyle = 'rgba(255,255,255,0.22)'; g.fillRect(Math.round(x0), CET, 1, altY - CET); }
    const yazi = z.dongu ? '#17120a' : '#f2f2f4', dx = donguX(z), sol = Math.max(x0, 0) + 9, son = dx === null ? Math.min(V.w, x1) - 6 : dx - 12;
    if (son - sol > 8) { g.save(); g.beginPath(); g.rect(sol, RUL, son - sol, CET - RUL); g.clip(); g.fillStyle = yazi; g.font = '500 13px ' + YAZI; const ad = bolumAd(z), ek = z.dongu === 'kez' ? '  ×' + z.kez : z.dongu === 'sure' ? '  ' + sureYaz(z.sure, 0) : ''; g.fillText(x0 >= 0 && g.measureText(ad).width > son - sol ? String(z.i + 1) : ad + ek, sol, RUL + 14); g.restore(); }
    if (dx !== null) { g.strokeStyle = g.fillStyle = z.dongu ? '#17120a' : '#a3a7b2'; donguSimge(g, dx, RUL + 14); }
  });
}
const ozetSure = () => Math.max(M.sonu(P) * 1.05, T(V.w), 10);
function ozetCiz() {
  const g = ozT.getContext('2d'); g.setTransform(V.d, 0, 0, V.d, 0, 0); g.clearRect(0, 0, V.ow, V.oh);
  const o = V.ow / ozetSure(), n = P.kanallar.length, h = Math.min(9, (V.oh - 10) / Math.max(1, n));
  P.klipler.forEach(c => { const i = kanalIdx(c.kanal); g.fillStyle = P.kanallar[i].renk + 'b0'; g.beginPath(); g.roundRect(c.bas * o, 5 + i * h, Math.max(2, ksure(c) * o - 1), Math.max(2, h - 2), 2); g.fill(); });
  g.fillStyle = 'rgba(255,255,255,0.08)'; g.strokeStyle = 'rgba(255,255,255,0.4)';
  const x = V.sol * o, w = V.w / V.pps * o; g.beginPath(); g.roundRect(x + 1.5, 1.5, Math.max(4, Math.min(w, V.ow - x) - 3), V.oh - 3, 6); g.fill(); g.stroke();
}
const OV = new Float32Array(1024), tutar = {};
function seviye(an) { an.getFloatTimeDomainData(OV); let m = 0; for (const v of OV) { const a = Math.abs(v); if (a > m) m = a; } return m; }
let sonKonum = -1, sonPaint = 0;
function kare() {
  requestAnimationFrame(kare);
  const k = M.konum();
  if (M.caliyor && !surukle) {   // imleci takip et
    const x = X(k); if (x > V.w * 0.92 || x < -5) { V.sol = Math.max(0, k - V.w * 0.12 / V.pps); ciz(); }
  }
  durumBak();
  if (kirli) { kirli = false; tuvalCiz(); sonKonum = -1; }
  if (k !== sonKonum) {
    sonKonum = k;
    const g = ustT.getContext('2d'); g.setTransform(V.d, 0, 0, V.d, 0, 0); g.clearRect(0, 0, V.w, V.h);
    const x = X(k); g.fillStyle = '#fff'; g.fillRect(x - 0.75, 24, 1.5, V.h); g.beginPath(); g.roundRect(x - 6, 18, 12, 15, [4, 4, 6, 6]); g.fill();
    $('#saat').textContent = sureYaz(k);
  }
  if (M.cizge && performance.now() - sonPaint > 33) {
    sonPaint = performance.now();
    document.querySelectorAll('[data-olcer]').forEach(e => {
      const id = e.dataset.olcer, d = id === 'ana' ? M.cizge : M.cizge.kanallar[id]; if (!d) return;
      const v = seviye(d.olcer), o = v > 1e-4 ? kis((20 * Math.log10(v) + 54) / 54, 0, 1) : 0;
      const an = id + e.dataset.yer; tutar[an] = Math.max(o, (tutar[an] || 0) - 0.035);
      const g = (100 - tutar[an] * 100).toFixed(1); e.style.clipPath = `inset(0 ${g}% 0 0)`;
    });
  }
}

/* ── GÖRÜNÜM ── */
function sinirla() {
  if (P) { const y = Math.round(kis((V.h - CET) / P.kanallar.length, 96, 136)); if (y !== SERIT) { SERIT = y; $('#orta').style.setProperty('--serit', y + 'px'); } }
  V.pps = kis(V.pps, 0.3, 1500);
  V.sol = kis(V.sol, 0, Math.max(0, M.sonu(P || { klipler: [] }) + 30));
  V.ust = kis(V.ust, 0, Math.max(0, (P ? P.kanallar.length : 0) * SERIT + CET - V.h));
}
function yakinlas(k, x = X(M.konum())) {
  if (x < 0 || x > V.w) x = V.w / 2;
  const t = T(x); V.pps = kis(V.pps * k, 0.3, 1500); V.sol = t - x / V.pps; sinirla(); ciz();
}
function sigdir() { V.pps = kis((V.w - 40) / Math.max(5, M.sonu(P)), 0.3, 1500); V.sol = 0; sinirla(); ciz(); }

/* ══════════════ FARE / DOKUNMA ══════════════ */
let surukle = null, sonBas = 0;
const yer = o => { const r = tuval.getBoundingClientRect(); return { x: o.clientX - r.left, y: o.clientY - r.top }; };
const seritAt = y => Math.floor((y - CET + V.ust) / SERIT);
function neresi(x, y) {
  if (y < RUL) {
    const i = P.isaretler.find(i => { const g = tuval.getContext('2d'); g.font = '500 12px ' + YAZI; return x >= X(i.t) - 2 && x <= X(i.t) + g.measureText(i.ad).width + 14 && y < 18; });
    if (i) return { tur: 'isaret', i };
    const B = P.bolge;
    if (Math.abs(x - X(M.konum())) < 8 && y > 16) return { tur: 'cetvel' };   // imlecin başı
    if (B.b > B.a) { if (Math.abs(x - X(B.a)) < 8) return { tur: 'bolgeA' }; if (Math.abs(x - X(B.b)) < 8) return { tur: 'bolgeB' }; if (x > X(B.a) && x < X(B.b)) return { tur: 'bolgeT' }; }
    return { tur: 'bolge' };
  }
  if (y < CET) {
    const l = bolumListe(P), t = T(x); if (!l.length) return { tur: 'bolumYeni' };
    const s = l.find(z => z.i && Math.abs(x - X(z.a)) < (dokunma ? 9 : 5)); if (s) return { tur: 'bolumSinir', z: s };
    const z = l.find(z => t >= z.a && t < z.b); if (!z) return { tur: 'bolumBos' };
    const d = donguX(z); return { tur: d !== null && Math.abs(x - d) < 15 ? 'bolumDongu' : 'bolum', z };
  }
  const s = seritAt(y), k = P.kanallar[s]; if (!k) return { tur: 'bos' };
  const ky = CET + s * SERIT - V.ust + 5, kh = SERIT - 11, hy = ky + BAS + 8;
  if (k.otoAcik) {
    const yy = v => ky - 5 + SERIT - 8 - v / 1.25 * (SERIT - 32), n = (k.oto || []).find(n => Math.hypot(X(n.t) - x, yy(n.v) - y) < 10);
    if (n) return { tur: 'nokta', k, n };
    if (y > ky + BAS) return { tur: 'otoBos', k, v: kis((ky - 5 + SERIT - 8 - y) / (SERIT - 32) * 1.25, 0, 1.25) };
  }
  const gec = gecisleriBul(P, k.id);
  const l = P.klipler.filter(c => c.kanal === k.id && x >= X(c.bas) - 3 && x <= X(kson(c)) + 3).sort((a, b) => (secim.includes(b.id) - secim.includes(a.id)) || b.bas - a.bas);
  if (!l.length) return { tur: 'bos', k };
  for (const c of l) {
    const x0 = X(c.bas), x1 = X(kson(c)), genis = x1 - x0 > 40;
    if (genis && secim.includes(c.id)) {
      if (!gec.some(q => q.b === c) && Math.hypot(x0 + c.gir * V.pps + 8 - x, hy - y) < 10) return { tur: 'gir', c, k };
      if (!gec.some(q => q.a === c) && Math.hypot(x1 - c.cik * V.pps - 8 - x, hy - y) < 10) return { tur: 'cik', c, k };
    }
    const kn = genis ? 9 : 4;
    if (Math.abs(x - x0) < kn && y > ky + BAS) return { tur: 'sol', c, k };
    if (x1 - x < (y < ky + BAS && genis ? 24 : kn) && x1 - x > -4) return { tur: y < ky + BAS && genis ? 'dongu' : 'sag', c, k };
  }
  const q = gec.find(q => x >= X(q.bas) && x <= X(q.son));
  if (q && y > ky + kh - 26) return { tur: 'gecis', q, c: q.b, k };
  // başlık klibi taşır, dalga aralık seçer; çok dar kliplerin her yeri taşır
  return { tur: y > ky + BAS && X(kson(l[0])) - X(l[0].bas) > 40 ? 'dalga' : 'klip', c: l[0], k };
}
const IMLEC = { bolumYeni: 'copy', bolumSinir: 'ew-resize', bolumBos: 'default', bolum: 'pointer', bolumDongu: 'pointer', cetvel: 'ew-resize', dalga: 'text', bolge: 'text', bolgeA: 'ew-resize', bolgeB: 'ew-resize', bolgeT: 'grab', isaret: 'ew-resize', nokta: 'move', otoBos: 'copy', gir: 'ew-resize', cik: 'ew-resize', sol: 'ew-resize', sag: 'ew-resize', dongu: 'alias', klip: 'grab', gecis: 'pointer', bos: 'text' };

tuval.addEventListener('pointerdown', o => {
  if (o.button) return;
  document.activeElement && document.activeElement.blur();
  const { x, y } = yer(o), n = neresi(x, y), t = T(x), cift = o.timeStamp - sonBas < 320; sonBas = o.timeStamp;
  tuval.setPointerCapture(o.pointerId); menuKapat();
  if (o.pointerType === 'touch') uzunBas(o);
  if (o.pointerType === 'touch' && (n.tur === 'dalga' || n.tur === 'bos')) n.kay = true;   // dokunmada gövde kaydırır, aralık cetvelden seçilir
  if (n.tur === 'bos' && !n.k) n.kay = true;
  const c = n.c; surukle = { ...n, x, y, t, sol0: V.sol, ust0: V.ust, oynadi: false, ilk: JSON.parse(JSON.stringify(P)) };
  if (n.k && secKanal !== n.k.id) { secKanal = n.k.id; basliklar(); if (!c) panel(); }
  if (n.tur === 'isaret' && cift) {
    surukle = null; const a = prompt('İşaretin adı (silmek için boş bırak)', n.i.ad); if (a === null) return;
    if (a.trim()) n.i.ad = a.trim().slice(0, 40); else P.isaretler = P.isaretler.filter(i => i !== n.i); return isle(false);
  }
  if (n.tur === 'nokta' && cift) { n.k.oto = n.k.oto.filter(p => p !== n.n); surukle = null; return isle(false); }
  if (n.tur === 'otoBos') {
    const p = { t: Math.max(0, t), v: n.v }; n.k.oto = [...(n.k.oto || []), p].sort((a, b) => a.t - b.t);
    surukle.tur = 'nokta'; surukle.n = p; surukle.oynadi = true; return ciz();
  }
  if (n.tur === 'gecis') { secim = [n.q.a.id]; surukle = null; sekmeAc('gecis'); return tazele(); }
  if (c) {
    if (o.shiftKey || o.ctrlKey || o.metaKey) { surukle.ekli = true; secim = secim.includes(c.id) ? secim.filter(i => i !== c.id) : [...secim, c.id]; }
    else if (!secim.includes(c.id)) secim = [c.id];
    if (n.tur === 'klip' && o.altKey) {
      const yeni = secili().map(k => ({ ...k, id: yeniNo() })); P.klipler.push(...yeni);
      const e = yeni.find(k => k.src === c.src && k.bas === c.bas) || yeni[0]; secim = yeni.map(k => k.id); surukle.c = e; surukle.kopya = true;
    }
    surukle.bas0 = new Map(secili().map(k => [k.id, { bas: k.bas, s: kanalIdx(k.kanal) }])); surukle.c0 = { ...surukle.c };
    if (!M.S[c.src] && ['sol', 'sag', 'dongu'].includes(n.tur)) surukle.tur = 'klip';   // ses hazır değilken boyu değişmez
    // döngü uzayıp kısalırken ardından gelen klipler onunla kayar
    surukle.ard = P.klipler.filter(k => k !== c && k.kanal === c.kanal && k.bas > c.bas && kson(k) > kson(c)).map(k => [k, k.bas]);
    if (V.sekme === 'kanal') sekmeAc('klip', false); else panel(); dugmeler(); ciz();
  }
});
tuval.addEventListener('pointermove', o => {
  const { x, y } = yer(o);
  if (!surukle) { tuval.style.cursor = IMLEC[neresi(x, y).tur]; return; }
  const S = surukle, dx = x - S.x, dt = dx / V.pps, c = S.c, c0 = S.c0;
  if (!S.oynadi && Math.hypot(dx, y - S.y) < 4) return;
  S.oynadi = true; clearTimeout(uzunZ);
  const ard = () => { const k = kson(c) - kson(c0); S.ard.forEach(([z, b]) => { z.bas = Math.max(0, b + k); }); S.ilk.bolumler.forEach((z, i) => { if (z.a > kson(c0) - 0.03) P.bolumler[i].a = z.a + k; }); }, hrc = c && S.ard ? [c.id, ...S.ard.map(z => z[0].id)] : [];
  const B = P.bolge, B0 = S.ilk.bolge;
  if (S.kay) { V.sol = S.sol0 - dt; V.ust = S.ust0 - (y - S.y); sinirla(); return ciz(); }
  switch (S.tur) {
    case 'cetvel': M.imlec = Math.max(0, yapis(T(x))); if (!M.caliyor) sonKonum = -1; S.git = true; break;
    case 'bolge': case 'dalga': case 'bos': { const a = yapis(S.t), b = yapis(T(x)); B.a = Math.max(0, Math.min(a, b)); B.b = Math.max(0, a, b); B.acik = false; break; }
    case 'bolgeA': B.a = kis(yapis(T(x), [], []), 0, B.b - 0.05); break;
    case 'bolgeB': B.b = Math.max(B.a + 0.05, yapis(T(x))); break;
    case 'bolgeT': { const g = B0.b - B0.a; B.a = B0.a; B.b = B0.b; const a = Math.max(0, B0.a + dt); B.a = a; B.b = a + g; break; }
    case 'bolumSinir': {
      const l = bolumListe(S.ilk), i = l.findIndex(z => z.id === S.z.id);
      bolumBul(S.z.id).a = kis(yapis(T(x), [S.z.id]), l[i - 1].a + 0.1, l[i].b - 0.1); break;
    }
    case 'isaret': S.i.t = Math.max(0, S.ilk.isaretler.find(i => i.id === S.i.id).t + dt); break;
    case 'nokta': {
      const ky = CET + kanalIdx(S.k.id) * SERIT - V.ust;
      S.n.t = Math.max(0, T(x)); S.n.v = kis((ky + SERIT - 8 - y) / (SERIT - 32) * 1.25, 0, 1.25); if (Math.abs(S.n.v - 1) < 0.04) S.n.v = 1;
      S.k.oto.sort((a, b) => a.t - b.t); break;
    }
    case 'gir': c.gir = kis(c0.gir + dt, 0, ksure(c) - c.cik); break;
    case 'cik': c.cik = kis(c0.cik - dt, 0, ksure(c) - c.gir); break;
    case 'sol': {
      const son = kson(c0); let b = yapis(c0.bas + dt, [c.id]);
      const enAz = c0.dongu ? c0.bas : c0.bas - (c0.ters ? M.S[c.src].sure - c0.off - c0.boy : c0.off) / c0.hiz;
      b = kis(b, Math.max(0, enAz), son - 0.05); const d = (b - c0.bas) * c0.hiz;
      c.bas = b;
      if (c0.dongu) { c.faz = (c0.faz + d) % c0.boy; c.dsure = son - b; }
      else { c.boy = c0.boy - d; c.off = c0.ters ? c0.off : c0.off + d; }
      kisalt(c); break;
    }
    case 'sag': {
      const s = yapis(kson(c0) + dt, c0.dongu ? hrc : [c.id]) - c0.bas;
      if (c0.dongu) { c.dsure = Math.max(0.05, s); ard(); }
      else {
        const eb = c0.ters ? c0.off + c0.boy : M.S[c.src].sure - c0.off; c.boy = kis(s * c0.hiz, 0.05 * c0.hiz, eb);
        if (c0.ters) c.off = c0.off + c0.boy - c.boy;
      }
      kisalt(c); break;
    }
    case 'dongu': {
      const s = Math.max(0.05, yapis(kson(c0) + dt, hrc) - c0.bas);
      if (!c.dongu) { c.dongu = true; c.faz = 0; }
      c.dsure = s; ard(); kisalt(c); break;
    }
    case 'klip': {
      let b = c0.bas + dt; const y1 = yapis(b, secim), y2 = yapis(b + ksure(c), secim) - ksure(c);
      b = Math.abs(y1 - b) > 1e-9 && (Math.abs(y1 - b) <= Math.abs(y2 - b) || Math.abs(y2 - b) < 1e-9) ? y1 : y2;
      const enSol = Math.min(...[...S.bas0.values()].map(v => v.bas)); const d = Math.max(b - c0.bas, -enSol);
      let ds = seritAt(y) - seritAt(S.y); const s = [...S.bas0.values()].map(v => v.s);
      ds = kis(ds, -Math.min(...s), P.kanallar.length - 1 - Math.max(...s));
      secili().forEach(k => { const v = S.bas0.get(k.id); if (v) { k.bas = v.bas + d; k.kanal = P.kanallar[v.s + ds].id; } });
      tuval.style.cursor = 'grabbing'; break;
    }
  }
  ciz();
});
function birakildi() {
  const S = surukle; surukle = null; clearTimeout(uzunZ); if (!S) return;
  if (S.tur === 'bolumSinir' && S.oynadi) return isle();
  if (S.tur.startsWith('bolum')) {
    if (S.oynadi) return;
    if (S.tur === 'bolumYeni') return P.klipler.length && bolumAyir(yapis(S.t));
    if (S.tur === 'bolumDongu') return bolumDongu(S.z.id);
    if (S.tur === 'bolum') bolumGit(S.z.id);
    return;
  }
  if (S.tur === 'cetvel') { if (S.git) M.git(M.imlec); return; }
  if (S.oynadi && S.kay) return;
  if (S.tur === 'isaret' && !S.oynadi) return M.git(S.i.t);
  if (!S.oynadi && !S.kopya && !S.ekli && ['bos', 'bolge', 'bolgeT', 'bolgeA', 'bolgeB', 'dalga', 'klip'].includes(S.tur)) {   // düz tıklama: imleç oraya gelir
    if (S.tur === 'bos') secim = [];
    M.git(yapis(S.t)); if (S.tur !== 'bolgeT' && !P.bolge.acik && P.bolge.b > P.bolge.a) return aralikSil();
    return tazele();
  }
  if (S.oynadi && ['bos', 'bolge', 'dalga'].includes(S.tur)) {
    if (P.bolge.b - P.bolge.a < 0.05) P.bolge = { acik: false, a: 0, b: 0 }; else if (!M.caliyor) M.git(P.bolge.a);
    return isle();
  }
  if (S.oynadi || S.kopya) isle(); else if (S.c) { panel(); }
}
tuval.addEventListener('pointerup', birakildi);
tuval.addEventListener('pointercancel', () => { clearTimeout(uzunZ); if (surukle && surukle.oynadi) P = surukle.ilk; surukle = null; tazele(); });
function kisalt(c) { const s = ksure(c); if (c.gir + c.cik > s) { const k = s / (c.gir + c.cik); c.gir *= k; c.cik *= k; } }

function tekerlek(o) {
  o.preventDefault(); const k = o.deltaMode ? 30 : 1;
  if (o.ctrlKey || o.metaKey) return yakinlas(Math.exp(-o.deltaY * k * 0.0022), yer(o).x);
  if (o.shiftKey || Math.abs(o.deltaX) > Math.abs(o.deltaY)) V.sol += (o.deltaX || o.deltaY) * k / V.pps;
  else if (P.kanallar.length * SERIT + CET > V.h) V.ust += o.deltaY * k; else V.sol += o.deltaY * k / V.pps;
  sinirla(); ciz();
}
$('#sahne').addEventListener('wheel', tekerlek, { passive: false });
$('#basliklar').addEventListener('wheel', o => { o.preventDefault(); V.ust += o.deltaY; sinirla(); ciz(); }, { passive: false });
{
  let bas = null;
  ozT.addEventListener('pointerdown', o => {
    ozT.setPointerCapture(o.pointerId); const s = ozetSure(), t = o.offsetX / V.ow * s, g = V.w / V.pps;
    if (t < V.sol || t > V.sol + g) { V.sol = t - g / 2; sinirla(); ciz(); } bas = { x: o.clientX, sol: V.sol, s };
  });
  ozT.addEventListener('pointermove', o => { if (bas) { V.sol = bas.sol + (o.clientX - bas.x) / V.ow * bas.s; sinirla(); ciz(); } });
  ['pointerup', 'pointercancel'].forEach(e => ozT.addEventListener(e, () => { bas = null; }));
}
/* sürükle-bırak: kitaplıktan ya da bilgisayardan */
const sahne = $('#sahne');
sahne.addEventListener('dragover', o => {
  o.preventDefault(); o.dataTransfer.dropEffect = 'copy'; const { x, y } = yer(o);
  birak = { t: Math.max(0, yapis(T(x))), i: kis(seritAt(y), 0, P.kanallar.length) }; ciz();
});
sahne.addEventListener('dragleave', () => { birak = null; ciz(); });
sahne.addEventListener('drop', o => {
  o.preventDefault(); const b = birak || { t: 0, i: 0 }; birak = null; ciz();
  const y = { kanal: P.kanallar[b.i] && P.kanallar[b.i].id, bas: b.t }, v = o.dataTransfer.getData('text/atolye');
  if (v) { const [id, ad] = JSON.parse(v); klipEkle(id, ad, y); } else if (o.dataTransfer.files.length) dosyalar([...o.dataTransfer.files], y);
});
['dragover', 'drop'].forEach(e => window.addEventListener(e, o => o.preventDefault()));

/* ══════════════ DÜZENLEME İŞLERİ ══════════════ */
/* Klibi t anında ikiye böler; ikinci parçayı döndürür */
function klipBol(c, t) {
  const y = t - c.bas; if (y < 0.02 || y > ksure(c) - 0.02) return null;
  const d = { ...c, id: yeniNo(), bas: t, gir: 0 }, k = y * c.hiz;
  if (c.dongu) { d.faz = (c.faz + k) % c.boy; d.dsure = c.dsure - y; c.dsure = y; }
  else if (c.ters) { d.boy = c.boy - k; c.off += c.boy - k; c.boy = k; }
  else { d.off = c.off + k; d.boy = c.boy - k; c.boy = k; }
  c.cik = 0; d.gecis = 'yumusak'; kisalt(c); kisalt(d); P.klipler.push(d);
  return d;
}
/* Klibin boyunu değiştirir; aynı kanalda ardından gelen klipler de o kadar kayar */
function it(c, f) {
  const s = kson(c), l = P.klipler.filter(x => x !== c && x.kanal === c.kanal && x.bas > c.bas && kson(x) > s);
  f(); const k = kson(c) - s; l.forEach(x => { x.bas = Math.max(0, x.bas + k); });
  P.bolumler.forEach(z => { if (z.a > s - 0.03) z.a += k; });
  return l.length > 0 && Math.abs(k) > 0.001;
}
function aralikSil() { P.bolge = { acik: false, a: 0, b: 0 }; isle(); }
/* Aralığın iki ucundan bütün klipleri böler */
function aralikBol(a, b) { [...P.klipler].forEach(c => { let d = c; if (a > c.bas && a < kson(c)) d = klipBol(c, a) || c; if (b > d.bas && b < kson(d)) klipBol(d, b); }); }
const IS = {
  bolum() { bolumAyir(M.konum()); },
  bol() {
    const t = M.konum(), ic = c => t > c.bas + 0.02 && t < kson(c) - 0.02;
    let l = secili().filter(ic); if (!l.length) l = P.klipler.filter(c => ic(c) && c.kanal === secKanal);
    if (!l.length) return bildir(`Önce klibin üstünde, bölmek istediğin yere ${dokunma ? 'dokun' : 'tıkla'}.`);
    secim = l.map(c => klipBol(c, t)).filter(Boolean).map(c => c.id); isle();
  },
  cogalt() {
    const l = secili(); if (!l.length) return bildir('Önce bir klip seç.');
    const a = Math.min(...l.map(c => c.bas)), b = Math.max(...l.map(kson));
    const y = l.map(c => ({ ...c, id: yeniNo(), bas: c.bas + b - a })); P.klipler.push(...y); secim = y.map(c => c.id); isle();
  },
  sil() { if (!secim.length) return; P.klipler = P.klipler.filter(c => !secim.includes(c.id)); secim = []; isle(); },
  dongu() {
    const l = secili(); if (!l.length) return bildir('Önce bir klip seç.');
    const ac = !l.every(c => c.dongu);
    let kaydi = false;
    l.sort((a, b) => a.bas - b.bas).forEach(c => { kaydi = it(c, () => { if (ac && !c.dongu) { c.dongu = true; c.faz = 0; c.dsure = 4 * c.boy / c.hiz; } else if (!ac) { c.dongu = false; c.faz = 0; } kisalt(c); }) || kaydi; });
    isle(); if (M.sonu(P) > T(V.w)) sigdir();
    if (ac) bildir('Klip 4 kez dönüyor.' + (kaydi ? ' Sonraki klipler ileri kaydı.' : '') + ' Tekrar sayısını ya da toplam süreyi Klip ayarlarından değiştir.');
  },
  bolgeKes() {
    const { a, b } = P.bolge; if (b - a < 0.02) return bildir('Önce dalganın üstünde sürükleyerek bir aralık seç.');
    const kanal = new Set(P.klipler.filter(c => c.bas < b && kson(c) > a).map(c => c.kanal)).size;
    aralikBol(a, b);
    P.klipler = P.klipler.filter(c => !(c.bas >= a - 0.021 && kson(c) <= b + 0.021));
    P.klipler.forEach(c => { if (c.bas >= b - 0.021) c.bas -= b - a; });
    P.kanallar.forEach(k => { if (k.oto) k.oto = k.oto.filter(n => n.t < a || n.t > b).map(n => n.t > b ? { ...n, t: n.t - b + a } : n); });
    P.isaretler = P.isaretler.filter(i => i.t < a || i.t >= b).map(i => i.t >= b ? { ...i, t: i.t - b + a } : i);
    P.bolumler.forEach(z => { if (z.a >= b) z.a -= b - a; else if (z.a > a) z.a = a; }); bolumTemizle();
    P.bolge = { acik: false, a: 0, b: 0 }; M.git(a); isle(); bildir((kanal > 1 ? `Aralık ${kanal} kanaldan birden kesildi.` : 'Aralık kesildi.') + GERIAL);
  },
  bolgeTut() {
    const { a, b } = P.bolge; if (b - a < 0.02) return;
    aralikBol(a, b); P.klipler = P.klipler.filter(c => c.bas >= a - 0.021 && kson(c) <= b + 0.021);
    P.klipler.forEach(c => { c.bas = Math.max(0, c.bas - a); });
    P.kanallar.forEach(k => { if (k.oto && k.oto.length) k.oto = [{ t: 0, v: otoDeger(k.oto, a) }, ...k.oto.filter(n => n.t > a && n.t < b).map(n => ({ ...n, t: n.t - a })), { t: b - a, v: otoDeger(k.oto, b) }]; });
    P.isaretler = P.isaretler.filter(i => i.t >= a && i.t <= b).map(i => ({ ...i, t: i.t - a }));
    P.bolumler = P.bolumler.filter(z => z.a < b); P.bolumler.forEach(z => { z.a = Math.max(0, z.a - a); }); bolumTemizle();
    P.bolge = { acik: false, a: 0, b: 0 }; M.git(0); isle(); sigdir(); bildir('Yalnız seçtiğin aralık kaldı.' + GERIAL);
  },
  bolgeDongu() { bolgeDongu(); }, bolgeKapat: aralikSil,
  bolgeBolum() {   // seçili aralık bir bölüm olur
    const { a, b } = P.bolge; if (b - a < 0.3) return bildir('Bölüm için biraz daha uzun bir aralık seç.');
    sinirKoy(a); sinirKoy(b); P.bolge = { acik: false, a: 0, b: 0 }; sekmeAc('bolum', false); isle(); bildir('Bölüm oldu. Durmadan çalması için şeritteki döngü simgesine bas.');
  },
  isaret() { P.isaretler.push({ id: yeniNo(), t: M.konum(), ad: 'İşaret ' + (P.isaretler.length + 1) }); isle(false); bildir('İşaret kondu. Adını değiştirmek için çift tıkla.'); },
  uzak() { yakinlas(1 / 1.5); }, yakin() { yakinlas(1.5); }, sigdir
};
$('#orta').addEventListener('click', o => { const b = o.target.closest('[data-is]'); if (b) IS[b.dataset.is](); });
function dugmeler() {
  const v = secim.length > 0; document.querySelectorAll('[data-is=cogalt],[data-is=dongu],[data-is=sil]').forEach(b => { b.disabled = !v; });
  $('[data-is=dongu]').classList.toggle('ac', v && secili().every(c => c.dongu)); $('#miknatis').classList.toggle('ac', V.miknatis); $('#miknatis').setAttribute('aria-pressed', V.miknatis);
  $('#tempo').hidden = !V.olcu; document.querySelectorAll('#cetvel-tur button').forEach(b => b.setAttribute('aria-pressed', (b.dataset.olcu === '1') === V.olcu));
}
$('#miknatis').onclick = () => { V.miknatis = !V.miknatis; dugmeler(); };
$('#cetvel-tur').onclick = o => { const b = o.target.closest('[data-olcu]'); if (b) { V.olcu = b.dataset.olcu === '1'; dugmeler(); ciz(); } };
function bolgeDongu() {
  const B = P.bolge;
  if (B.b - B.a < 0.05) {   // bölge yoksa seçili klibi, o da yoksa bütün projeyi al
    const l = secili(); B.a = l.length ? Math.min(...l.map(c => c.bas)) : 0; B.b = l.length ? Math.max(...l.map(kson)) : M.sonu(P);
    if (B.b - B.a < 0.05) return bildir('Döngüye alınacak bir şey yok.'); B.acik = true;
  } else B.acik = !B.acik;
  if (B.acik) P.bolumler.forEach(z => { z.dongu = null; });
  isle(false);
}
/* Üstteki döngü düğmesi ve L: seçili aralık varsa onu, yoksa imlecin bölümünü döndürür */
function donguDugme() {
  if (P.bolge.b - P.bolge.a > 0.05 || !P.bolumler.length) return bolgeDongu();
  const a = P.bolumler.find(z => z.dongu), k = M.konum(), z = a || bolumListe(P).find(z => k >= z.a - 0.01 && k < z.b); if (z) bolumDongu(z.id);
}

/* ══════════════ BÖLÜMLER ══════════════
   P.bolumler yalnız başlangıçları tutar: ilk bölüm hep 0'dan başlar, her bölüm sonrakine kadar sürer. */
const bolumAd = z => z.ad || 'Bölüm ' + (z.i + 1);
const bolumBul = id => P.bolumler.find(z => z.id === id);
const bolumOku = id => bolumListe(P).find(z => z.id === id);
function sinirKoy(t) {
  if (t > M.sonu(P) - 0.1) return null;
  const y = P.bolumler.find(z => Math.abs(z.a - t) < 0.1); if (y) return y;
  if (!P.bolumler.length) { P.bolumler.push({ id: yeniNo(), ad: '', a: 0, dongu: null, kez: 4, sure: 300 }); if (t < 0.1) return P.bolumler[0]; }
  const z = { id: yeniNo(), ad: '', a: Math.max(0, t), dongu: null, kez: 4, sure: 300 }; P.bolumler.push(z); P.bolumler.sort((a, b) => a.a - b.a); return z;
}
function bolumTemizle() {   // aynı yere düşen sınırlardan sonuncusu kalır
  P.bolumler.sort((a, b) => a.a - b.a); P.bolumler = P.bolumler.filter((z, i, l) => !(l[i + 1] && l[i + 1].a - z.a < 0.05) && (!i || z.a < M.sonu(P) - 0.05));
  if (P.bolumler.length) P.bolumler[0].a = 0;
}
function bolumAyir(t) {
  const n = P.bolumler.length;
  if (t < 0.1 || !sinirKoy(t) || P.bolumler.length === n) return bildir(P.klipler.length ? 'Önce imleci bölmek istediğin yere getir.' : 'Önce bir müzik ekle.');
  sekmeAc('bolum', false); isle();
  if (!n) bildir('Müzik iki bölüme ayrıldı. Bir bölümü durmadan çalmak için döngü simgesine bas.', 6);
}
function bolumSil(id) {   // bölüm bir öncekiyle birleşir
  P.bolumler = P.bolumler.filter(z => z.id !== id); if (P.bolumler.length < 2) P.bolumler = []; bolumTemizle(); isle();
}
function bolumDongu(id, kip) {
  const z = bolumBul(id), k = M.konum(), ac = kip === undefined ? !z.dongu : !!kip;
  z.dongu = ac ? kip || 'sonsuz' : null;
  if (z.dongu === 'sonsuz') P.bolumler.forEach(x => { if (x !== z && x.dongu === 'sonsuz') x.dongu = null; });
  if (ac) P.bolge.acik = false;
  if (M.A) { M.A.kal = null; if (M.A.don && M.A.don.birak) M.A.don = null; }
  isle();
  const b = bolumOku(id); if (!b) return;
  if (ac && M.caliyor && k > b.b) M.bolumeGec(P, id);   // geride kaldıysa yumuşakça ona dön
  else if (ac && !M.caliyor && kip === undefined) bildir(`“${bolumAd(b)}” dönecek. Müzik baştan başlarsa oraya kadar normal çalar, sonra o bölümde kalır.`, 6);
}
/* Bölüme git: çalarken yumuşak geçiş, dururken yalnız imleç */
async function bolumGit(id, kal = false) {
  const z = bolumOku(id); if (!z) return;
  if (P.bolge.acik) { P.bolge.acik = false; isle(false); }
  if (!M.caliyor && !kal) { M.git(z.a); sonKonum = -1; if (V.sekme !== 'bolum') sekmeAc('bolum', false); return; }
  onDinle.pause(); if (onId) { onId = null; kitCiz(); }
  await M.bolumeGec(P, id, { bitince: P.gecisAyar.bitince, kal }); calSimge(); durumBak(true);
}
function klipBolumleri() { P.bolumler = []; sinirKoy(0); [...P.klipler].filter(c => !efektMi(c.src)).sort((a, b) => a.bas - b.bas).forEach(c => sinirKoy(c.bas)); if (P.bolumler.length < 2) P.bolumler = []; isle(); }

/* Çalma durumu değişince şerit, panel ve canlı mod tazelenir */
let durumSon = null, durumAn = 0;
function durumBak(zorla) {
  const s = performance.now(); if (!zorla && s - durumAn < 80) return; durumAn = s;
  const d = M.durum(), y = d && { bolum: d.bolum && d.bolum.id, bekleyen: d.bekleyen, tur: d.tur, dongu: d.dongu && d.dongu.id, konum: d.konum, kez: d.dongu && d.dongu.kez };
  const degisti = ['bolum', 'bekleyen', 'tur', 'dongu'].some(a => (y && y[a]) !== (durumSon && durumSon[a])) || !y !== !durumSon; durumSon = y;
  if (degisti) { ciz(); document.querySelectorAll('.bsat').forEach(e => { e.classList.toggle('caliyor', !!y && y.bolum === e.dataset.z); }); }
  if (canliAcik()) canliTazele();
}
const sureOku = m => { const q = m.trim().match(/^(?:(\d+)[:.])?(\d+)(?:,(\d{1,2}))?$/); return q ? (+q[1] || 0) * 60 + +q[2] + (q[3] ? +('0.' + q[3]) : 0) : null; };
const sinirYaz = t => { const y = sureYaz(t, 2).replace('.', ','); return y.replace(/,00$/, '').replace(/(,\d)0$/, '$1'); };
function bolumPanel() {
  const e = $('#p-bolum'), l = bolumListe(P);
  const elle = `<div class="sat"><input class="sayi genis-g" id="b-sinir" placeholder="1:34 1:49" aria-label="Bölüm sınırları, dakika:saniye"><button class="btn" data-b="ayir">Ayır</button></div>`;
  if (!l.length) {
    e.innerHTML = `<div class="bolum tam"><h3 class="baslik">Müziği bölümlere ayır</h3><p class="bilgi">Her bölümü istediğin kadar döndürebilir, bölümler arasında yumuşakça geçebilirsin.</p></div>
      <div class="bolum"><h3 class="baslik">Süreyi yazarak<small>Yeni bölümlerin başladığı anlar, aralarında boşlukla</small></h3>${elle}</div>
      <div class="bolum"><h3 class="baslik">Zaman çizgisinden</h3><p class="bilgi">Cetvelin altındaki şeritte bölmek istediğin yere ${dokunma ? 'dokun' : 'tıkla'}.</p>
      ${P.klipler.filter(c => !efektMi(c.src)).length > 1 ? '<div class="sat"><button class="btn" data-b="klipten">Her müziği bir bölüm yap</button></div>' : ''}</div>`;
    return;
  }
  const g = P.gecisAyar;
  e.innerHTML = `<div class="bolum tam"><h3 class="baslik">Bölümler</h3>${l.map(z => `<div class="bsat${z.dongu ? ' donuyor' : ''}" data-z="${z.id}">
      <button class="btn simge" data-b="cal" title="Buradan çal" aria-label="${kac(bolumAd(z))}: buradan çal">${simge('cal')}</button>
      <input class="bad" value="${kac(z.ad)}" placeholder="Bölüm ${z.i + 1}" maxlength="40" aria-label="Bölüm adı" spellcheck="false">
      <input class="sayi" data-b="bas" value="${sinirYaz(z.a)}"${z.i ? '' : ' disabled'} title="Başladığı an (dk:sn)" aria-label="${kac(bolumAd(z))}: başladığı an">
      <button class="btn simge${z.dongu ? ' ac' : ''}" data-b="dongu" aria-pressed="${!!z.dongu}" title="Döngüde çal" aria-label="${kac(bolumAd(z))}: döngüde çal">${simge('dongu')}</button>
      ${z.dongu ? `<div class="bek"><select data-b="kip" aria-label="Ne kadar dönsün">${[['sonsuz', 'Durdurana kadar'], ['kez', 'Belli sayıda'], ['sure', 'Belli süre']].map(([a, t]) => `<option value="${a}"${z.dongu === a ? ' selected' : ''}>${t}</option>`).join('')}</select>
        ${z.dongu === 'kez' ? `<input class="sayi" data-b="kez" type="number" min="2" max="99" value="${z.kez}" aria-label="Kaç kez"><span class="bilgi">kez</span>` : z.dongu === 'sure' ? `<input class="sayi" data-b="sure" value="${sureYaz(z.sure, 0)}" aria-label="Süre, dakika:saniye"><span class="bilgi">dk:sn</span>` : ''}</div>` : ''}</div>`).join('')}
      ${elle}</div>
    <div class="bolum"><h3 class="baslik">Bölümler arası geçiş</h3>${surgu('Yumuşak geçiş süresi', 'sure', g.sure, 0, 6, 0.1, YAZ.gir)}
      <span class="bilgi">Bölüme basınca</span>${gecisZamani()}
      <label class="anahtar" title="Geçiş anında iki tarafın vuruşlarını üst üste getirir"><span>Ritmi hizala</span><input type="checkbox" data-b="hizala"${g.hizala ? ' checked' : ''}></label>
      <div class="sat"><button class="btn tehlike" data-b="kaldir">Bölümleri kaldır</button></div></div>`;
  durumBak(true); document.querySelectorAll('.bsat').forEach(e => { e.classList.toggle('caliyor', !!durumSon && durumSon.bolum === e.dataset.z); });
}
const gecisZamani = () => `<div class="dilim" role="group" aria-label="Geçiş zamanı"><button data-zaman="0" aria-pressed="${!P.gecisAyar.bitince}">Hemen geç</button><button data-zaman="1" aria-pressed="${P.gecisAyar.bitince}">Bitince geç</button></div>`;
document.addEventListener('click', o => { const b = o.target.closest('[data-zaman]'); if (b) { P.gecisAyar.bitince = b.dataset.zaman === '1'; isle(); } });
{
  const pb = $('#p-bolum'), bz = o => { const e = o.target.closest('.bsat'); return e && bolumBul(e.dataset.z); };
  const ayir = () => {
    const y = $('#b-sinir').value.trim().split(/[\s;]+/).filter(Boolean).map(sureOku), n = P.bolumler.length;
    if (!P.klipler.length) return bildir('Önce bir müzik ekle.');
    if (!y.length || y.includes(null)) return bildir('Süreleri dakika:saniye olarak yaz, örneğin 1:34 1:49.');
    y.forEach(t => { if (t > 0.1) sinirKoy(t); }); if (P.bolumler.length === n) return bildir('Bu anlar müziğin dışında kalıyor ya da zaten bölüm başı.'); isle();
  };
  pb.addEventListener('click', o => {
    const b = o.target.closest('button[data-b]'); if (!b) return; const z = bz(o);
    switch (b.dataset.b) {
      case 'ayir': return ayir(); case 'klipten': return klipBolumleri(); case 'kaldir': P.bolumler = []; isle(); return bildir('Bölümler kaldırıldı, müzik aynı kaldı.' + GERIAL);
      case 'dongu': return bolumDongu(z.id);
      case 'cal': return M.caliyor ? bolumGit(z.id) : cal(z.a);
    }
  });
  pb.addEventListener('keydown', o => { if (o.key === 'Enter' && o.target.id === 'b-sinir') { o.preventDefault(); o.stopPropagation(); ayir(); } });
  pb.addEventListener('input', o => { if (o.target.dataset.a === 'sure') { P.gecisAyar.sure = +o.target.value; o.target.previousElementSibling.textContent = YAZ.gir(o.target.value); } });
  pb.addEventListener('change', o => {
    const z = bz(o), t = o.target, b = t.dataset.b;
    if (t.dataset.a === 'sure') return isle(false);
    if (b === 'hizala') P.gecisAyar.hizala = t.checked;
    else if (t.classList.contains('bad')) z.ad = t.value.trim();
    else if (b === 'kip') return bolumDongu(z.id, t.value);
    else if (b === 'kez') z.kez = kis(Math.round(+t.value) || 2, 2, 99);
    else if (b === 'sure') { const v = sureOku(t.value); if (v) z.sure = kis(v, 1, 7200); else bildir('Süreyi dakika:saniye olarak yaz, örneğin 5:00.'); }
    else if (b === 'bas') {
      const v = sureOku(t.value), l = bolumListe(P), i = l.findIndex(x => x.id === z.id);
      if (v === null || v < l[i - 1].a + 0.1 || v > l[i].b - 0.1) bildir(`Bu bölüm ${sinirYaz(l[i - 1].a)} ile ${sinirYaz(l[i].b)} arasında başlayabilir.`); else z.a = v;
    } else return;
    isle();
  });
}

/* ══════════════ SAĞ TIK MENÜSÜ ══════════════ */
const menu = $('#menu'); let menuIs = [], menuOdak = null, uzunZ = null;
function menuKapat() { if (menu.hidden) return; menu.hidden = true; if (menuOdak && menuOdak.isConnected) menuOdak.focus({ preventScroll: true }); menuOdak = null; }
/* l: {ad, simge, tus, is, ac, tehlike} · {baslik} · {cizgi} · {ad, secenek: [[yazı, iş], …]} */
function menuAc(x, y, l) {
  menuIs = []; menuOdak = document.activeElement; const ek = f => menuIs.push(f) - 1;
  menu.innerHTML = l.filter(Boolean).map(m => m.cizgi ? '<hr>' : m.baslik ? `<div class="m-baslik">${kac(m.baslik)}</div>` : m.secenek
    ? `<div class="m-sec"><span>${m.simge ? simge(m.simge) : ''}${m.ad}</span><span>${m.secenek.map(([a, f, ac]) => `<button role="menuitem" class="${ac ? 'ac' : ''}" data-m="${ek(f)}" aria-label="${m.ad} ${a}">${a}</button>`).join('')}</span></div>`
    : `<button role="menuitem" class="m-is${m.ac ? ' ac' : ''}${m.tehlike ? ' tehlike' : ''}" data-m="${ek(m.is)}">${simge(m.simge)}<span>${m.ad}</span>${m.tus ? `<kbd>${m.tus}</kbd>` : ''}</button>`).join('');
  menu.hidden = false; const r = menu.getBoundingClientRect();
  menu.style.left = Math.max(8, Math.min(x, innerWidth - r.width - 8)) + 'px'; menu.style.top = Math.max(8, Math.min(y, innerHeight - r.height - 8)) + 'px';
  menu.querySelector('button').focus({ preventScroll: true });
}
menu.addEventListener('click', o => { const b = o.target.closest('[data-m]'); if (b) { const f = menuIs[b.dataset.m]; menuOdak = null; menuKapat(); f(); } });
menu.addEventListener('contextmenu', o => o.preventDefault());
menu.addEventListener('keydown', o => {
  const l = [...menu.querySelectorAll('button')], i = l.indexOf(document.activeElement); o.stopPropagation();
  const g = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[o.key];
  if (g) { o.preventDefault(); l[(i + g + l.length) % l.length].focus(); } else if (o.key === 'Escape' || o.key === 'Tab') { o.preventDefault(); menuKapat(); }
});
document.addEventListener('pointerdown', o => { if (!o.target.closest('#menu')) { menuOdak = null; menuKapat(); } }, true);
window.addEventListener('blur', menuKapat); window.addEventListener('resize', menuKapat);

function yapistir(t) { const a = Math.min(...pano.map(k => k.bas)), l = pano.map(k => ({ ...k, id: yeniNo(), bas: k.bas - a + t, kanal: kanalIdx(k.kanal) < 0 ? secKanal : k.kanal })); P.klipler.push(...l); secim = l.map(k => k.id); isle(); }
const kopyala = () => { pano = secili().map(k => ({ ...k })); };
function klipTekrar(n) { secili().sort((a, b) => a.bas - b.bas).forEach(c => it(c, () => { if (!c.dongu) { c.dongu = true; c.faz = 0; } c.dsure = n * c.boy / c.hiz; kisalt(c); })); isle(); if (M.sonu(P) > T(V.w)) sigdir(); }
function klipSurekli(c) {   // klibin aralığı durdurana kadar döner
  const B = P.bolge, k = B.acik && Math.abs(B.a - c.bas) < 0.02 && Math.abs(B.b - kson(c)) < 0.02;
  P.bolge = k ? { acik: false, a: 0, b: 0 } : { acik: true, a: c.bas, b: kson(c) }; if (!k) P.bolumler.forEach(z => { z.dongu = null; }); isle();
  if (!k) { if (!M.caliyor) cal(c.bas); else if (M.konum() > kson(c) || M.konum() < c.bas) M.git(c.bas); }
}
function klipMenu(c, t, x, y) {
  if (!secim.includes(c.id)) secim = [c.id]; secKanal = c.kanal; if (V.sekme === 'kanal') sekmeAc('klip', false); tazele();
  const l = secili(), B = P.bolge, sur = B.acik && Math.abs(B.a - c.bas) < 0.02 && Math.abs(B.b - kson(c)) < 0.02, n = c.dongu ? c.dsure * c.hiz / c.boy : 1;
  menuAc(x, y, [{ baslik: l.length > 1 ? l.length + ' klip' : (P.kaynak[c.src] || {}).ad || 'Klip' },
    { ad: sur ? 'Durmadan döndürmeyi bırak' : 'Durmadan döndür', simge: 'dongu', ac: sur, is: () => klipSurekli(c) },
    { ad: 'Tekrarla', simge: 'dongu', secenek: [2, 4, 8].map(k => ['×' + k, () => klipTekrar(k), Math.abs(n - k) < 0.01]) },
    l.some(c => c.dongu) && { ad: 'Tekrarı kaldır', simge: 'carpi', is: () => { l.forEach(c => { if (c.dongu) it(c, () => { c.dongu = false; c.faz = 0; kisalt(c); }); }); isle(); } }, { cizgi: 1 },
    { ad: 'Buradan böl', simge: 'bol', tus: 'S', is: () => { secim = l.filter(c => t > c.bas && t < kson(c)).map(c => klipBol(c, t)).filter(Boolean).map(c => c.id); isle(); } },
    { ad: 'Buradan bölüm başlat', simge: 'bolum', tus: 'B', is: () => bolumAyir(t) }, { cizgi: 1 },
    { ad: 'Kopyala', simge: 'cogalt', tus: 'Ctrl C', is: kopyala },
    pano.length && { ad: 'Buraya yapıştır', simge: 'arti', tus: 'Ctrl V', is: () => yapistir(t) },
    { ad: 'Çoğalt', simge: 'cogalt', tus: 'D', is: IS.cogalt },
    { ad: c.sus ? 'Sesini aç' : 'Sustur', simge: 'sus', is: () => { const v = !c.sus; l.forEach(c => { c.sus = v; }); isle(); } }, { cizgi: 1 },
    { ad: 'Sil', simge: 'sil', tus: 'Delete', tehlike: true, is: IS.sil }]);
}
function bolumMenu(z, t, x, y) {
  menuAc(x, y, [{ baslik: bolumAd(z) },
    { ad: z.dongu ? 'Döngüyü bırak' : 'Durmadan döndür', simge: 'dongu', ac: !!z.dongu, is: () => bolumDongu(z.id) },
    { ad: 'Tekrarla', simge: 'dongu', secenek: [2, 4, 8].map(k => ['×' + k, () => { bolumBul(z.id).kez = k; bolumDongu(z.id, 'kez'); }, z.dongu === 'kez' && z.kez === k]) },
    { ad: M.caliyor ? 'Bu bölüme geç' : 'Buradan çal', simge: 'cal', is: () => M.caliyor ? bolumGit(z.id) : cal(z.a) }, { cizgi: 1 },
    { ad: 'Adını değiştir', simge: 'etiket', is: () => { sekmeAc('bolum'); const e = $(`.bsat[data-z="${z.id}"] .bad`); if (e) { e.focus(); e.select(); } } },
    { ad: 'Buradan ayır', simge: 'bolum', tus: 'B', is: () => bolumAyir(t) },
    { ad: z.i ? 'Öncekiyle birleştir' : 'Sonrakiyle birleştir', simge: 'carpi', is: () => bolumSil(z.id) }]);
}
function menuYeri(cx, cy) {
  const r = tuval.getBoundingClientRect(), x = cx - r.left, y = cy - r.top, n = neresi(x, y), t = Math.max(0, T(x));
  if (n.z) return bolumMenu(bolumOku(n.z.id), t, cx, cy); if (n.c) return klipMenu(n.c, t, cx, cy);
  if (n.k) { secKanal = n.k.id; tazele(); }
  menuAc(cx, cy, [{ ad: 'Buradan çal', simge: 'cal', is: () => cal(t) }, P.klipler.length && { ad: 'Buradan bölüm başlat', simge: 'bolum', tus: 'B', is: () => bolumAyir(t) },
    pano.length && { ad: 'Buraya yapıştır', simge: 'arti', tus: 'Ctrl V', is: () => yapistir(t) }, { ad: 'Buraya işaret koy', simge: 'isaret', tus: 'M', is: () => { M.git(t); IS.isaret(); } }, { ad: 'Tümünü sığdır', simge: 'sigdir', tus: 'F', is: sigdir }]);
}
tuval.addEventListener('contextmenu', o => { o.preventDefault(); if (dokunma && !menu.hidden) return; clearTimeout(uzunZ); surukle = null; menuYeri(o.clientX, o.clientY); });
function uzunBas(o) { const { clientX: x, clientY: y } = o; clearTimeout(uzunZ); uzunZ = setTimeout(() => { if (surukle && surukle.oynadi) return; surukle = null; menuYeri(x, y); }, 550); }

/* ══════════════ CANLI MOD ══════════════
   Oyun sırasında kullanmak için: büyük bölüm düğmeleri, müziğin üstüne çalan efektler. */
const ETUS = [...'qwertyuopasdfghjkl'], calan = {};   // calan: süren efektler
let canliDuzen = false, efektSes = 0.9;
const canliAcik = () => !$('#canli').hidden;
const canliEfekt = () => P.canli.efekt || [...EFEKT];
const kitAd = id => (hepsiKit().find(x => x[0] === id) || [])[1];
function canliGir() { menuKapat(); $('#canli').hidden = false; $('#app').inert = true; canliCiz(); canliTazele(); $('#c-kapat').focus({ preventScroll: true }); canliEfekt().forEach(id => kaynakYukle(id).catch(() => {})); }
function canliCik() { $('#canli').hidden = true; $('#app').inert = false; canliDuzen = false; $('#canli-ac').focus({ preventScroll: true }); tazele(); }
function canliCiz() {
  const l = bolumListe(P), ef = canliEfekt().filter(kitAd);
  $('#c-ad').textContent = P.ad;
  $('#c-bolumler').innerHTML = l.length ? l.map((z, i) => `<button class="c-bolum" data-z="${z.id}"><span class="c-no">${i < 9 ? i + 1 : ''}</span><b>${kac(bolumAd(z))}</b><small>${sureYaz(z.b - z.a, 0)}</small><i></i></button>`).join('')
    : `<div class="c-bos"><p>${P.klipler.length ? 'Müzik henüz bölümlere ayrılmadı. Her bölüm burada büyük bir düğme olur; bastığın bölüm, sen değiştirene kadar döner.' : 'Önce zaman çizgisine müzik ekle.'}</p>${P.klipler.length ? `<div class="sat">${P.klipler.filter(c => !efektMi(c.src)).length > 1 ? '<button class="btn asil" data-c="klipten">Her müziği bir bölüm yap</button>' : ''}<button class="btn" data-c="bol">Bölümlere ayır</button></div>` : ''}</div>`;
  $('#c-efektler').innerHTML = ef.map((id, i) => `<button class="c-efekt${calan[id] ? ' ac' : ''}" data-e="${kac(id)}">${canliDuzen ? simge('carpi') : i < ETUS.length ? `<kbd>${ETUS[i].toUpperCase()}</kbd>` : ''}<span>${kac(kitAd(id))}</span></button>`).join('');
  $('#c-duzen').textContent = canliDuzen ? 'Bitti' : 'Düzenle'; $('#c-ekle').hidden = !canliDuzen;
  if (canliDuzen) $('#c-ekle').innerHTML = '<option value="">Ses ekle…</option>' + hepsiKit().filter(([id]) => !ef.includes(id)).map(([id, ad]) => `<option value="${kac(id)}">${kac(ad)}</option>`).join('');
  $('#c-kis').checked = P.canli.kis; $('#c-zaman').innerHTML = gecisZamani(); const g = $('#c-gecis'); g.value = P.gecisAyar.sure; g.previousElementSibling.textContent = YAZ.gir(P.gecisAyar.sure);
  doldurHepsi($('#canli')); durumBak(true);
}
function canliTazele() {
  const d = durumSon, l = bolumListe(P), z = d && l.find(z => z.id === d.bolum), b = d && l.find(z => z.id === d.bekleyen);
  document.querySelectorAll('.c-bolum').forEach(e => {
    const id = e.dataset.z, c = !!z && z.id === id; e.classList.toggle('ac', c); e.classList.toggle('bekliyor', !!b && b.id === id); e.setAttribute('aria-pressed', c);
    e.lastElementChild.style.transform = `scaleX(${c ? kis((d.konum - z.a) / (z.b - z.a), 0, 1) : 0})`;
  });
  $('#c-durum').textContent = !d ? 'Duruyor' : b ? `Sırada: ${bolumAd(b)}` : z ? d.dongu === z.id ? 'Dönüyor' + (d.tur > 1 ? `, ${d.tur}. tur` : '') : 'Çalıyor' : 'Çalıyor';
  $('#c-birak').disabled = !d || !d.dongu; const s = $('#c-cal'), c = M.caliyor ? 'dur' : 'cal';
  if (s.dataset.s !== c) { s.dataset.s = c; s.innerHTML = simge(c); s.setAttribute('aria-label', M.caliyor ? 'Durdur' : 'Çal'); }
}
async function efektBas(id) {
  if (calan[id]) { calan[id].dur(); delete calan[id]; return canliCiz(); }
  try { await kaynakYukle(id); } catch (e) { return bildir(`“${kitAd(id)}” açılamadı.`); }
  const uzun = M.S[id].sure >= 15, h = await M.efektCal(id, { dongu: uzun, kis: P.canli.kis }); M.cizge.efekt.gain.value = efektSes;
  if (uzun) { calan[id] = h; canliCiz(); return; }   // yağmur gibi uzun sesler yeniden basana kadar döner
  const e = [...document.querySelectorAll('.c-efekt')].find(e => e.dataset.e === id); if (e) { e.classList.add('vur'); setTimeout(() => e.classList.remove('vur'), 260); }
}
const efektSustur = () => { Object.keys(calan).forEach(id => { calan[id].dur(); delete calan[id]; }); };
$('#canli').addEventListener('click', o => {
  const z = o.target.closest('.c-bolum'), e = o.target.closest('.c-efekt'), c = o.target.closest('[data-c]');
  if (z) return bolumGit(z.dataset.z, true);
  if (e) { if (canliDuzen) { P.canli.efekt = canliEfekt().filter(x => x !== e.dataset.e); return isle(false); } return efektBas(e.dataset.e); }
  if (!c) return;
  switch (c.dataset.c) {
    case 'kapat': return canliCik(); case 'cal': return calDur(); case 'birak': return M.donguBirak();
    case 'sustur': efektSustur(); M.sustur(4); return canliCiz();
    case 'duzen': canliDuzen = !canliDuzen; return canliCiz();
    case 'klipten': return klipBolumleri();
    case 'bol': canliCik(); return sekmeAc('bolum');
  }
});
$('#canli').addEventListener('input', o => {
  const v = +o.target.value;
  if (o.target.id === 'c-gecis') { P.gecisAyar.sure = v; o.target.previousElementSibling.textContent = YAZ.gir(v); }
  if (o.target.id === 'c-ses') { M.canliSes = v; M.kisikYaz(0.05); o.target.previousElementSibling.textContent = yuzde(v); }
  if (o.target.id === 'c-efses') { efektSes = v; if (M.cizge) M.cizge.efekt.gain.setTargetAtTime(v, M.ctx.currentTime, 0.05); o.target.previousElementSibling.textContent = yuzde(v); }
});
$('#canli').addEventListener('change', o => {
  if (o.target.id === 'c-gecis') isle(false);
  if (o.target.id === 'c-kis') { P.canli.kis = o.target.checked; isle(false); }
  if (o.target.id === 'c-ekle' && o.target.value) { P.canli.efekt = [...canliEfekt(), o.target.value]; kaynakYukle(o.target.value).catch(() => {}); isle(false); }
});
$('#canli-ac').onclick = canliGir;
function canliTus(o) {
  const t = o.key.toLocaleLowerCase('en'), h = o.target; if (o.ctrlKey || o.metaKey || o.altKey || h.matches('select')) return;
  if (t === 'escape') canliCik(); else if (t === ' ') calDur(); else if (t === 'backspace') M.donguBirak();
  else if (/^[1-9]$/.test(t)) { const z = bolumListe(P)[t - 1]; if (z) bolumGit(z.id, true); }
  else if (ETUS.includes(t) && !o.repeat) { const id = canliEfekt().filter(kitAd)[ETUS.indexOf(t)]; if (id) efektBas(id); } else return;
  o.preventDefault();
}

/* ══════════════ KANAL BAŞLIKLARI ══════════════ */
function basliklar() {
  if (document.activeElement && document.activeElement.classList.contains('kad')) document.activeElement.blur();
  $('#baslik-ic').innerHTML = P.kanallar.map(k => `<div class="kbas${k.id === secKanal ? ' secili' : ''}" data-k="${k.id}" style="--renk:${k.renk}">
    <div class="sat"><span class="nokta"></span><input class="kad" value="${kac(k.ad)}" maxlength="40" aria-label="Kanal adı" spellcheck="false">
    <button class="mini sus${k.sustur ? ' ac' : ''}" data-b="sustur" title="Sustur" aria-label="${kac(k.ad)}: sustur" aria-pressed="${k.sustur}">${simge('sus')}</button><button class="mini${k.solo ? ' ac' : ''}" data-b="solo" title="Yalnız bunu çal" aria-label="${kac(k.ad)}: yalnız bunu çal" aria-pressed="${k.solo}">${simge('solo')}</button></div>
    <input class="masa" type="range" min="0" max="1.25" step="0.01" value="${k.ses}" title="Ses düzeyi" aria-label="${kac(k.ad)} ses düzeyi">
    <span class="olcek"><i data-olcer="${k.id}" data-yer="b"></i></span></div>`).join('');
  doldurHepsi($('#baslik-ic'));
}
/* Sürgünün dolu kısmı: iki yönlü ayarlarda sıfırdan başlar */
function doldur(e) { const o = v => (v - e.min) / (e.max - e.min) * 100, z = o(Math.max(0, +e.min)), v = o(+e.value); e.style.setProperty('--a', Math.min(z, v) + '%'); e.style.setProperty('--b', Math.max(z, v) + '%'); }
const doldurHepsi = k => k.querySelectorAll('input[type=range]').forEach(doldur);
document.addEventListener('input', o => { if (o.target.type === 'range') doldur(o.target); });
const bKanal = e => { const k = e.target.closest('.kbas'); return k && P.kanallar.find(x => x.id === k.dataset.k); };
const bi = $('#baslik-ic');
bi.addEventListener('click', o => {
  const k = bKanal(o); if (!k) return; const b = o.target.closest('[data-b]');
  if (!b) { if (!o.target.matches('input')) { secKanal = k.id; basliklar(); sekmeAc('kanal', false); ciz(); } return; }
  k[b.dataset.b] = !k[b.dataset.b]; isle();
});
bi.addEventListener('focusin', o => { const k = bKanal(o); if (k && secKanal !== k.id) { secKanal = k.id; document.querySelectorAll('.kbas').forEach(e => e.classList.toggle('secili', e.dataset.k === k.id)); if (V.sekme === 'kanal') panel(); ciz(); } });
bi.addEventListener('input', o => { const k = bKanal(o); if (o.target.type === 'range') { k.ses = +o.target.value; M.uygula(P); const e = $('#p-kanal [data-a=ses]'); if (V.sekme === 'kanal' && e && k.id === secKanal) { e.value = k.ses; e.previousElementSibling.textContent = KYAZ.ses(k.ses); doldur(e); } } });
bi.addEventListener('change', o => { const k = bKanal(o); if (o.target.type !== 'range') k.ad = o.target.value.trim() || 'Kanal'; isle(false); if (V.sekme === 'kanal') panel(); });
$('#kanal-ekle').onclick = () => { const k = kanalYap('Kanal ' + (P.kanallar.length + 1), P.kanallar.length); P.kanallar.push(k); secKanal = k.id; isle(); };

/* ══════════════ ALT PANEL ══════════════ */
/* goster: telefonda ayar panelini de açar */
function sekmeAc(a, goster = true) {
  V.sekme = a; if (goster) $('#alt').classList.remove('kapali');
  document.querySelectorAll('.sekme').forEach(s => s.setAttribute('aria-selected', s.dataset.p === a));
  ['bolum', 'klip', 'gecis', 'kanal'].forEach(p => { $('#p-' + p).hidden = p !== a; }); panel();
}
document.querySelectorAll('.sekme').forEach(s => { s.onclick = () => sekmeAc(s.dataset.p); });
$('#alt').classList.add('kapali');   // yalnız telefonda etkisi var
$('#alt-ac').onclick = () => { $('#alt').classList.toggle('kapali'); };
function panel() { ({ bolum: bolumPanel, klip: klipPanel, gecis: gecisPanel, kanal: kanalPanel })[V.sekme](); doldurHepsi($('#p-' + V.sekme)); }
const acik = {};   // açılır bölümlerin durumu
document.addEventListener('toggle', o => { if (o.target.dataset && o.target.dataset.ac) acik[o.target.dataset.ac] = o.target.open; }, true);
const acilir = (ad, baslik, ic) => `<details class="bolum" data-ac="${ad}"${acik[ad] ? ' open' : ''}><summary>${baslik}${simge('asagi')}</summary><div>${ic}</div></details>`;

const surgu = (ad, alan, v, mn, mx, ad2, yaz, kapali) => `<label class="ayar${kapali ? ' kapali' : ''}"><span>${ad}</span><output>${yaz(v)}</output><input type="range" data-a="${alan}" min="${mn}" max="${mx}" step="${ad2}" value="${v}"${kapali ? ' disabled' : ''}></label>`;
const YAZ = {
  kazanc: v => (v > 0 ? '+' : '') + virgul(+v) + ' dB', hiz: v => '%' + virgul(v * 100, 1), yari: v => (v > 0 ? '+' : '') + (+v) + ' yarım ses',
  gir: v => virgul(+v) + ' sn', cik: v => virgul(+v) + ' sn', yumusat: v => virgul(+v, 2) + ' sn', tekrar: v => '×' + virgul(+v)
};
function klipPanel() {
  const e = $('#p-klip'), l = secili(), c = l[0];
  if (!c) {
    e.innerHTML = `<div class="bolum tam"><h3 class="baslik">${P.klipler.length ? 'Bir klip seç' : 'Nasıl çalışır'}</h3>
      <ol class="adimlar"><li><b>Ekle</b><span>Kitaplıkta + düğmesine bas. Parçalar arka arkaya, geçişle dizilir.</span></li>
      <li><b>Kes</b><span>${dokunma ? 'Üstteki süre cetvelinde parmağını sürükleyerek' : 'Dalganın üstünde sürükleyerek'} aralık seç, sonra “Kesip at”.</span></li>
      <li><b>Döndür</b><span>Klibi seçip “Döngüye al” de. Tekrar sayısını buradan ayarla.</span></li>
      <li><b>Taşı</b><span>Klibi renkli başlığından tut. Üst üste gelen iki klip geçişle bağlanır.</span></li></ol></div>`;
    return;
  }
  const k = P.kaynak[c.src] || {}, s = ksure(c), d = c.boy / c.hiz, ef = efektMi(c.src);
  const go = gecisleriBul(P, c.kanal).some(q => q.a === c), gi = gecisleriBul(P, c.kanal).some(q => q.b === c), uz = Math.min(20, virgulsuz(s));
  e.innerHTML = `<div class="bolum"><h3 class="baslik">${l.length > 1 ? l.length + ' klip seçili' : kac(k.ad)}<small>${l.length > 1 ? 'Ayarlar hepsine uygulanır' : sureYaz(s, 0)}</small></h3>
      ${surgu('Ses', 'kazanc', c.kazanc, -24, 12, 0.5, YAZ.kazanc)}
      ${surgu(gi ? 'Baştan açılma (geçiş var)' : 'Baştan açılma', 'gir', c.gir, 0, uz, 0.1, YAZ.gir, gi)}${surgu(go ? 'Sonda sönme (geçiş var)' : 'Sonda sönme', 'cik', c.cik, 0, uz, 0.1, YAZ.cik, go)}
      <div class="sat"><button class="btn" data-k="esitle" title="Bütün parçaları benzer yükseklikte duyurur">Sesi eşitle</button><button class="btn${c.sus ? ' ac' : ''}" data-k="sus" aria-pressed="${c.sus}">Sustur</button></div></div>
    <div class="bolum"><label class="anahtar"><h3 class="baslik">Döngü</h3><input type="checkbox" data-k="dongu"${c.dongu ? ' checked' : ''} aria-label="Döngü"></label>
      ${c.dongu ? surgu('Tekrar', 'tekrar', kis(c.dsure / d, 1, 32), 1, 32, 0.5, YAZ.tekrar) + `<label class="bas-sat"><span class="bilgi">Toplam süre (dk:sn)</span><input class="sayi" id="k-sure" inputmode="numeric" value="${sureYaz(c.dsure, 0)}"></label>` + surgu('Ek yerini yumuşat', 'yumusat', c.yumusat, 0, 2, 0.01, YAZ.yumusat) : '<p class="bilgi">Klibi arka arkaya çalar.</p>'}
      <div class="sat"><button class="btn" data-k="dongubul" title="Klibin bitişini, başlangıca en çok benzeyen ana taşır">Dikişsiz noktayı bul</button></div></div>
    ${acilir('hiz', ef ? 'Hız ve ton' : 'Hız, ton ve tempo', `${surgu('Hız', 'hiz', c.hiz, 0.5, 2, 0.005, YAZ.hiz)}${surgu('Ton', 'yari', c.yari, -12, 12, 1, YAZ.yari, !c.tonKoru)}
      <div class="sat"><button class="btn${c.tonKoru ? ' ac' : ''}" data-k="tonKoru" aria-pressed="${c.tonKoru}" title="Kapalıyken plak gibi: hız değişince ses de incelir ya da kalınlaşır">Tonu koru</button><button class="btn${c.ters ? ' ac' : ''}" data-k="ters" aria-pressed="${c.ters}">Ters çal</button><button class="btn sade" data-k="sifirla">Sıfırla</button></div>
      ${ef ? '' : `<label class="bas-sat" style="margin-top:8px"><span class="bilgi">Parçanın temposu (BPM)</span><input class="sayi" type="number" id="k-bpm" min="30" max="260" step="0.1" value="${k.bpm || ''}" placeholder="—"></label>
      <div class="sat"><button class="btn" data-k="yarim" title="BPM iki kat algılandıysa düzelt">÷2</button><button class="btn" data-k="kat" title="BPM yarım algılandıysa düzelt">×2</button><button class="btn" data-k="uydur" title="Klibi proje temposuna getirir, vuruşunu ızgaraya oturtur">Projeye uydur</button><button class="btn" data-k="benimse" title="Proje temposunu bu klipten al">Projeye ver</button></div>
      <p class="bilgi">Tahmini ton: ${tonYaz(k.ton)}</p>`}`)}`;
}
const virgulsuz = v => Math.round(v * 10) / 10;
$('#p-klip').addEventListener('input', o => {
  const a = o.target.dataset.a; if (!a) return; const v = +o.target.value;
  secili().forEach(c => {
    if (a === 'tekrar') { if (c.dongu) it(c, () => { c.dsure = v * c.boy / c.hiz; }); }
    else if (a === 'hiz') it(c, () => { const n = c.dsure * c.hiz; c.hiz = v; if (c.dongu) c.dsure = n / v; }); else c[a] = v;
    if (a === 'gir') c.cik = Math.min(c.cik, ksure(c) - c.gir); if (a === 'cik') c.gir = Math.min(c.gir, ksure(c) - c.cik); kisalt(c);
  });
  o.target.previousElementSibling.textContent = YAZ[a](v); ciz();
});
$('#p-klip').addEventListener('change', o => {
  if (o.target.id === 'k-sure') {   // "3:30" ya da yalnız dakika
    const q = o.target.value.trim().match(/^(\d+)(?:[:.,](\d{1,2}))?$/), v = q ? +q[1] * 60 + +(q[2] || 0) : 0;
    if (v < 1) { bildir('Süreyi dakika:saniye olarak yaz, örneğin 3:30.'); return panel(); }
    secili().forEach(c => { if (c.dongu) it(c, () => { c.dsure = Math.min(v, 7200); kisalt(c); }); }); isle(); if (M.sonu(P) > T(V.w)) sigdir(); return;
  }
  if (o.target.id === 'k-bpm') { const v = +o.target.value; if (v >= 30 && v <= 260) { P.kaynak[secili()[0].src].bpm = v; isle(); } return; }
  isle(); if (o.target.dataset.a) { const e = $(`#p-klip [data-a=${o.target.dataset.a}]`); if (e) e.focus({ preventScroll: true }); }
});
$('#p-klip').addEventListener('click', o => {
  const b = o.target.closest('[data-k]'); if (!b) return; const l = secili(), c = l[0], k = P.kaynak[c.src];
  switch (b.dataset.k) {
    case 'esitle': l.forEach(c => { c.kazanc = Math.round(kis(-17 - P.kaynak[c.src].lufs, -24, 12) * 2) / 2; }); break;
    case 'sus': case 'ters': case 'tonKoru': { const v = !c[b.dataset.k]; l.forEach(c => { c[b.dataset.k] = v; }); break; }
    case 'sifirla': l.forEach(c => it(c, () => { if (c.dongu) c.dsure *= c.hiz; c.hiz = 1; c.yari = 0; c.ters = false; c.tonKoru = true; kisalt(c); })); break;
    case 'dongu': return IS.dongu();
    case 'dongubul': {
      if (c.ters) return bildir('Bu işlem ters çalınan klipte yapılamıyor.');
      const r = donguBul(M.S[c.src].buf, c.off, c.boy, Math.min(6, c.boy * 0.45));
      if (!r) return bildir('Bitişten sonra karşılaştıracak müzik kalmamış. Klibin sağ kenarını biraz içeri çekip yeniden dene.');
      const n = c.dongu ? Math.max(1, Math.round(c.dsure * c.hiz / c.boy)) : 4;
      it(c, () => { c.boy = r.boy; c.dongu = true; c.faz = 0; c.dsure = n * c.boy / c.hiz; }); c.yumusat = Math.max(c.yumusat, r.benzer > 0.8 ? 0.05 : 0.4); isle();
      return bildir(`Benzerlik %${Math.round(r.benzer * 100)}. ${r.benzer > 0.6 ? 'Ek yeri iyi oturdu.' : 'Tam eşleşme yok; ek yeri 400 ms yumuşatıldı. Başlangıcı kaydırıp yeniden deneyebilirsin.'}`, 6);
    }
    case 'yarim': if (k.bpm) k.bpm = virgulsuz(k.bpm / 2); break;
    case 'kat': if (k.bpm) k.bpm = virgulsuz(k.bpm * 2); break;
    case 'benimse': if (k.bpm) P.bpm = virgulsuz(k.bpm * c.hiz); break;
    case 'uydur': {
      let olan = 0;
      l.forEach(c => {
        const k = P.kaynak[c.src]; if (!k.bpm) return; let h = P.bpm / k.bpm; while (h > 1.42) h /= 2; while (h < 0.71) h *= 2;
        const tekrar = c.dongu ? c.dsure * c.hiz / c.boy : 0; it(c, () => { c.hiz = Math.round(h * 1e4) / 1e4; if (c.dongu) c.dsure = tekrar * c.boy / c.hiz; });
        const v = 60 / P.bpm, ilk = c.bas + (((k.vurus - c.off) % (60 / k.bpm)) + 60 / k.bpm) % (60 / k.bpm) / c.hiz;
        c.bas = Math.max(0, c.bas + Math.round(ilk / v) * v - ilk); kisalt(c); olan++;
      });
      if (!olan) return bildir('Bu parçanın temposu bulunamadı. BPM’i elle yazıp yeniden dene.'); break;
    }
  }
  isle();
});

/* ── GEÇİŞ ── */
const sonraki = c => P.klipler.filter(x => x.kanal === c.kanal && x !== c && x.bas > c.bas && kson(x) > kson(c)).sort((a, b) => a.bas - b.bas)[0];
function gecisCifti() {
  const c = secili()[0]; if (!c) return null;
  const b = sonraki(c); if (b) return { a: c, b };
  const a = P.klipler.filter(x => sonraki(x) === c)[0]; return a ? { a, b: c } : null;
}
const ortusme = q => Math.min(kson(q.a), kson(q.b)) - q.b.bas;
/* İki klibi d saniye örtüştürür; arkadaki klipler de birlikte kayar */
function ortustur(q, d) {
  const h = Math.max(0, kson(q.a) - d), f = h - q.b.bas, b0 = q.b.bas;
  P.klipler.forEach(c => { if (c.kanal === q.b.kanal && c !== q.a && c.bas >= b0) c.bas = Math.max(0, c.bas + f); });
}
const enCokGecis = q => Math.max(0.2, Math.min(30, ksure(q.a) * 0.9, ksure(q.b) * 0.9));
function gecisPanel() {
  const e = $('#p-gecis'), q = gecisCifti();
  if (!q) { e.innerHTML = '<div class="bolum tam"><h3 class="baslik">Bir geçiş seç</h3><p class="bilgi">Geçiş, aynı kanaldaki iki komşu klip arasında olur. Kliplerden birini seç; geçişin türünü ve süresini burada ayarla.</p></div>'; return; }
  const v = ortusme(q), var_ = v > 0.005, ka = P.kaynak[q.a.src], kb = P.kaynak[q.b.src];
  const eg = f => { let s = ''; for (let i = 0; i <= 24; i++) s += (i ? 'L' : 'M') + (i / 24 * 60 + 1).toFixed(1) + ' ' + (37 - 33 * f(i / 24)).toFixed(1); return s; };
  let uyum = '';
  if (ka.ton && kb.ton && !efektMi(q.a.src) && !efektMi(q.b.src)) {
    const t = k => (k.ton.min ? k.ton.k + 3 : k.ton.k) , f = (((t(kb) + (q.b.tonKoru ? q.b.yari : 0)) - (t(ka) + (q.a.tonKoru ? q.a.yari : 0))) % 12 + 12) % 12;
    const ok = [0, 5, 7].includes(f), kay = [0, 5, 7].map(h => { let d = h - f; if (d > 6) d -= 12; if (d < -6) d += 12; return d; }).sort((a, b) => Math.abs(a) - Math.abs(b))[0];
    uyum = ok ? 'Tonları uyumlu.' : `Tonları çatışabilir. <button class="btn" data-ton="${kay}">Yeni parçayı ${kay > 0 ? '+' : ''}${kay} yarım ses kaydır</button>`;
  }
  e.innerHTML = `<div class="bolum tam"><h3 class="baslik">${kac(ka.ad)} → ${kac(kb.ad)}</h3>
    ${surgu('Geçiş süresi', 'gsure', virgulsuz(var_ ? v : 0), 0, virgulsuz(enCokGecis(q)), 0.1, x => virgul(+x) + ' sn')}
    <div class="sat"><button class="btn" id="gecis-dinle"${var_ ? '' : ' disabled'}>${simge('cal')}Geçişi dinle</button></div>${uyum ? `<div class="bilgi sat">${uyum}</div>` : ''}</div>
    <div class="gecis-kart tam">${Object.entries(GECISLER).map(([k, g]) => `<button class="gkart${var_ && q.b.gecis === k ? ' ac' : ''}" data-g="${k}" aria-pressed="${var_ && q.b.gecis === k}"><svg viewBox="0 0 62 40" fill="none" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="${eg(g.cikan)}" stroke="#80858f"/><path d="${eg(g.giren)}" stroke="#f0c05a"/></svg><span><b>${g.ad}</b><small>${g.acik}</small></span></button>`).join('')}</div>`;
}
$('#p-gecis').addEventListener('input', o => { const q = gecisCifti(); if (!q || o.target.dataset.a !== 'gsure') return; ortustur(q, +o.target.value); o.target.previousElementSibling.textContent = virgul(+o.target.value) + ' sn'; ciz(); });
$('#p-gecis').addEventListener('change', () => isle());
$('#p-gecis').addEventListener('click', o => {
  const q = gecisCifti(); if (!q) return; const g = o.target.closest('[data-g]'), t = o.target.closest('[data-ton]');
  if (g) { q.b.gecis = g.dataset.g; if (ortusme(q) <= 0.005) ortustur(q, Math.min(4, enCokGecis(q))); secim = [q.a.id]; isle(); }
  else if (t) { q.b.tonKoru = true; q.b.yari = kis(q.b.yari + +t.dataset.ton, -12, 12); isle(); }
  else if (o.target.closest('#gecis-dinle')) { cal(Math.max(0, q.b.bas - 3)); }
});

/* ── KANAL ── */
const yuzde = v => '%' + Math.round(v * 100), dbYaz = v => (+v > 0 ? '+' : '') + virgul(+v) + ' dB';
const yonYaz = v => Math.abs(v) < 0.02 ? 'Orta' : (v < 0 ? 'Sol ' : 'Sağ ') + Math.round(Math.abs(v) * 100);
const filtreYaz = v => Math.abs(v) < 0.02 ? 'Kapalı' : (v < 0 ? 'Boğuk ' : 'İnce ') + Math.round(Math.abs(v) * 100);
const SES = ['alt', 'orta', 'ust', 'filtre', 'mekan', 'yanki', 'sik'];   // hazır sesin doldurduğu alanlar
const KYAZ = { ses: yuzde, pan: yonYaz, alt: dbYaz, orta: dbYaz, ust: dbYaz, filtre: filtreYaz, mekan: yuzde, yanki: yuzde, sik: yuzde };
function kanalPanel() {
  const k = P.kanallar.find(x => x.id === secKanal), n = P.klipler.filter(c => c.kanal === k.id).length;
  const sec = (ad, alan, l) => `<label class="bas-sat"><span class="bilgi">${ad}</span><select data-ana="${alan}">${Object.entries(l).map(([a, t]) => `<option value="${a}"${P.ana[alan] === a ? ' selected' : ''}>${t.ad}</option>`).join('')}</select></label>`;
  $('#p-kanal').innerHTML = `<div class="bolum" style="--renk:${k.renk}"><h3 class="baslik">${kac(k.ad)}<small>${n ? n + ' klip' : 'Boş kanal'}</small></h3>
      ${surgu('Ses', 'ses', k.ses, 0, 1.25, 0.01, KYAZ.ses)}${surgu('Yön', 'pan', k.pan, -1, 1, 0.01, KYAZ.pan)}
      <div class="sat"><button class="btn${k.otoAcik ? ' ac' : ''}" data-is2="oto" aria-pressed="${k.otoAcik}" title="Sesi zaman içinde yükseltip alçaltan bir çizgi">${simge('egri')}Ses eğrisi çiz</button><button class="btn tehlike" data-is2="sil">${simge('sil')}Kanalı sil</button></div></div>
    <div class="bolum"><h3 class="baslik">Hazır ses</h3>
      <div class="cipler">${Object.entries(HAZIR).map(([a, h]) => `<button class="cip" data-hazir="${a}" aria-pressed="${k.hazir === a}">${h.ad}</button>`).join('')}</div>
      ${k.hazir === 'ozel' ? '<p class="bilgi">Kendi ayarın kullanılıyor.</p>' : ''}</div>
    ${acilir('ses', 'Ayrıntılı ses ayarı', surgu('Bas', 'alt', k.alt, -18, 18, 0.5, KYAZ.alt) + surgu('Orta', 'orta', k.orta, -18, 18, 0.5, KYAZ.orta) + surgu('Tiz', 'ust', k.ust, -18, 18, 0.5, KYAZ.ust) +
      surgu('Filtre', 'filtre', k.filtre, -1, 1, 0.01, KYAZ.filtre) + surgu('Mekân', 'mekan', k.mekan, 0, 1, 0.01, KYAZ.mekan) + surgu('Yankı', 'yanki', k.yanki, 0, 1, 0.01, KYAZ.yanki) + surgu('Kısık yerleri yükselt', 'sik', k.sik, 0, 1, 0.01, KYAZ.sik))}
    <div class="bolum" data-genel><h3 class="baslik">Bütün proje<small>Bütün kanalların ortak çıkışı</small></h3>
      ${surgu('Ana ses', 'ses', P.ana.ses, 0, 1.25, 0.01, KYAZ.ses)}<span class="olcek"><i data-olcer="ana" data-yer="p"></i></span>${sec('Tını', 'tini', TINILAR)}${sec('Yankılanan mekân', 'mekan', MEKANLAR)}</div>`;
}
const kp = $('#p-kanal'), kpKanal = o => o.target.closest('[data-genel]') ? P.ana : P.kanallar.find(k => k.id === secKanal);
kp.addEventListener('input', o => {
  const a = o.target.dataset.a; if (!a) return; const k = kpKanal(o); k[a] = +o.target.value;
  if (SES.includes(a)) k.hazir = 'ozel';
  if (a === 'ses' && k !== P.ana) { const b = $(`.kbas[data-k="${k.id}"] input[type=range]`); b.value = k.ses; doldur(b); }
  o.target.previousElementSibling.textContent = KYAZ[a](k[a]); M.uygula(P);
});
kp.addEventListener('change', o => {
  if (o.target.dataset.ana) P.ana[o.target.dataset.ana] = o.target.value;
  const a = o.target.dataset.a, g = o.target.closest('[data-genel]') ? '[data-genel] ' : ''; isle();
  if (a) { const e = $(`#p-kanal ${g}[data-a=${a}]`); if (e) e.focus({ preventScroll: true }); }
});
kp.addEventListener('click', o => {
  const k = kpKanal(o), h = o.target.closest('[data-hazir]'), b = o.target.closest('[data-is2]');
  if (h) { k.hazir = h.dataset.hazir; SES.forEach((a, i) => { k[a] = HAZIR[k.hazir].v[i]; }); isle(); }
  if (!b) return;
  if (b.dataset.is2 === 'oto') { k.otoAcik = !k.otoAcik; isle(); if (k.otoAcik) bildir('Şeride tıklayarak nokta koy, sürükleyerek sesi yükselt ya da alçalt. Çift tıklama noktayı siler.', 6); return; }
  if (P.kanallar.length === 1) return bildir('Son kanal silinemez.');
  P.klipler = P.klipler.filter(c => c.kanal !== k.id); P.kanallar = P.kanallar.filter(x => x !== k); isle(); bildir('Kanal silindi.' + GERIAL);
});

/* ══════════════ TAŞIMA ══════════════ */
function calSimge() { const b = $('#cal'); b.innerHTML = simge(M.caliyor ? 'dur' : 'cal'); b.setAttribute('aria-label', M.caliyor ? 'Durdur' : 'Çal'); }
async function cal(t) {
  if (!P.klipler.length && !M.kayitta) return bildir('Önce bir müzik ekle.');
  onDinle.pause(); if (onId) { onId = null; kitCiz(); }
  await M.cal(P, t); calSimge();
}
function calDur() { if (M.kayitta) return kayitBitir(); if (M.caliyor) { M.dur(); calSimge(); } else cal(); }
M.durdu = calSimge;
M.degisti = () => { if (M.caliyor) M.yenile(P); ciz(); };
$('#cal').onclick = calDur;
$('#basa').onclick = () => { M.git(0); V.sol = 0; ciz(); };
$('#bolge-dongu').onclick = donguDugme;
$('#metronom').onclick = () => { M.metronom = !M.metronom; $('#metronom').classList.toggle('ac', M.metronom); if (M.caliyor) M.yenile(P); };
$('#bpm').onchange = o => { const v = +o.target.value; if (v >= 40 && v <= 240) P.bpm = virgulsuz(v); isle(); };
$('#proje-ad').onchange = o => { P.ad = o.target.value.trim() || 'Adsız Proje'; isle(false); };
$('#geri').onclick = () => geriAl(-1); $('#ileri').onclick = () => geriAl(1);

/* ── MİKROFON ── */
let kay = null;
async function kayitBasla() {
  let akis;
  try { akis = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: true, autoGainControl: false } }); }
  catch (e) { return bildir('Mikrofona ulaşılamadı. Tarayıcının adres çubuğundan mikrofona izin ver.'); }
  const r = new MediaRecorder(akis), l = [], kanal = secKanal;
  r.ondataavailable = o => { if (o.data.size) l.push(o.data); };
  M.kayitta = true; await cal(M.konum()); const bas = M.konum();
  r.onstop = async () => {
    akis.getTracks().forEach(t => t.stop());
    try { const ad = 'Kayıt ' + new Date().toLocaleTimeString('tr', { hour: '2-digit', minute: '2-digit', second: '2-digit' }); const id = await dosyaEkle(new Blob(l, { type: r.mimeType }), ad); await kaynakYukle(id, ad);
      let hedef = kanal; const bitis = bas + M.S[id].sure;
      if (P.klipler.some(c => c.kanal === kanal && c.bas < bitis && kson(c) > bas)) {   // kanal doluysa müziğin üstüne binme
        const bos = P.kanallar.find(k => k.ad === 'Kayıt' && !P.klipler.some(c => c.kanal === k.id && c.bas < bitis && kson(c) > bas));
        const y = bos || kanalYap('Kayıt', P.kanallar.length); if (!bos) P.kanallar.push(y); hedef = y.id;
      }
      await klipEkle(id, ad, { kanal: hedef, bas }); }
    catch (e) { bildir('Kayıt işlenemedi. ' + e.message); }
  };
  r.start(); kay = r; $('#kayit').classList.add('ac'); bildir('Kayıt sürüyor. Bitirmek için yeniden bas.');
}
function kayitBitir() { if (kay) { kay.stop(); kay = null; } M.kayitta = false; M.dur(); calSimge(); $('#kayit').classList.remove('ac'); }
$('#kayit').onclick = () => kay ? kayitBitir() : kayitBasla();

/* ══════════════ KLAVYE ══════════════ */
window.addEventListener('keydown', o => {
  const h = o.target; if (document.querySelector('dialog[open]')) return;
  if (canliAcik()) return canliTus(o);
  if (h.matches('input:not([type=range]):not([type=checkbox]), select, textarea')) { if (o.key === 'Enter' || o.key === 'Escape') h.blur(); return; }
  const c = o.ctrlKey || o.metaKey, t = o.key.toLocaleLowerCase('en'); let y = true;
  if (t === 'escape') { if (P.bolge.b > P.bolge.a) aralikSil(); else { $('#kit').classList.remove('acik'); secim = []; tazele(); } }
  else if (c && t === 'z') geriAl(o.shiftKey ? 1 : -1); else if (c && t === 'y') geriAl(1);
  else if (c && t === 'c') kopyala();
  else if (c && t === 'v') { if (pano.length) yapistir(M.konum()); }
  else if (c && t === 'a') { secim = P.klipler.map(k => k.id); tazele(); }
  else if (c && t === 'd') IS.cogalt();
  else if (c || o.altKey) y = false;
  else if (t === ' ') { if (h.matches('button, a')) h.blur(); calDur(); }
  else if (t === 's') IS.bol(); else if (t === 'd') IS.cogalt(); else if (t === 'o') IS.dongu(); else if (t === 'l') donguDugme(); else if (t === 'b') IS.bolum(); else if (/^[1-9]$/.test(t)) { const z = bolumListe(P)[t - 1]; if (z) bolumGit(z.id); }
  else if (t === 'contextmenu' || (t === 'f10' && o.shiftKey)) { const c = secili()[0]; if (c) { const r = tuval.getBoundingClientRect(); klipMenu(c, M.konum(), r.left + Math.max(20, X(c.bas) + 20), r.top + CET + kanalIdx(c.kanal) * SERIT - V.ust + 40); } }
  else if (t === 'c') canliGir(); else if (t === 'm') IS.isaret();
  else if (t === 'k') $('#metronom').click(); else if (t === 'n') $('#miknatis').click(); else if (t === 'f') sigdir();
  else if (t === 'delete' || t === 'backspace') IS.sil(); else if (t === 'home') $('#basa').click(); else if (t === '+' || t === '=') IS.yakin(); else if (t === '-') IS.uzak(); else if (t === '?') $('#d-yardim').showModal();
  else if ((t === 'arrowleft' || t === 'arrowright') && !h.matches('input') && secim.length) {
    const d = (t === 'arrowleft' ? -1 : 1) * (o.shiftKey ? 1 : 0.01), l = secili(), e = Math.max(d, -Math.min(...l.map(k => k.bas))); l.forEach(k => { k.bas += e; }); isle(false);
  } else y = false;
  if (y) o.preventDefault();
});

/* ══════════════ PENCERELER ══════════════ */
document.querySelectorAll('dialog').forEach(d => d.addEventListener('click', o => { if ((o.target === d && !d.mesgul) || o.target.closest('[data-kapat]')) d.close(); }));
$('#yardim').onclick = () => $('#d-yardim').showModal();
function indir(blob, ad) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = ad; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); }
const dosyaAd = s => s.replace(/[\\/:*?"<>|]+/g, '-').trim() || 'proje';

$('#aktar').onclick = async () => {
  if (!P.klipler.length) return bildir('Dışa aktarmak için önce bir müzik ekle.');
  const b = P.bolge.b - P.bolge.a > 0.1; document.querySelectorAll('[name=aralik]').forEach(r => { r.disabled = r.value !== 'tum' && !b; if (!b) r.checked = r.value === 'tum'; });
  $('#ogg-sec').hidden = !(await oggVarMi()); const dg = P.bolumler.filter(z => z.dongu), sz = dg.some(z => z.dongu === 'sonsuz');
  $('#aktar-durum').textContent = dg.length ? `Bölüm döngüleriyle birlikte projenin tamamı ${sureYaz(M.aktarSure(P), 0)} sürer.${sz ? ' Durdurana kadar dönen bölüm dosyada bir kez çalınır; tekrar için ona sayı ya da süre ver.' : ''}` : b ? '' : 'Yalnız bir bölümü almak için önce dalganın üstünde sürükleyerek aralık seç.'; $('#aktar-cubuk').hidden = true; $('#aktar-kapat').textContent = 'Vazgeç'; $('#d-aktar').showModal();
};
let aktarNo = 0;
$('#d-aktar').addEventListener('close', () => { aktarNo++; $('#d-aktar').mesgul = false; $('#aktar-basla').disabled = false; });
$('#aktar-basla').onclick = async () => {
  const no = ++aktarNo, a = $('[name=aralik]:checked').value, f = $('[name=bicim]:checked').value, c = $('#aktar-cubuk'), d = $('#aktar-durum');
  if (M.caliyor) calDur();
  $('#d-aktar').mesgul = true; $('#aktar-basla').disabled = true; c.hidden = false; c.value = 0; d.textContent = 'Karıştırılıyor…';
  try {
    const son = f === 'wav' ? 0.95 : 0.7, il = v => { if (no === aktarNo) c.value = v; };
    const proje = JSON.parse(JSON.stringify(P));
    let K = await M.aktar(proje, a === 'tum' ? 0 : P.bolge.a, a === 'tum' ? M.sonu(P) : P.bolge.b, a === 'dongu', v => il(v * son));
    if (no !== aktarNo) return; d.textContent = 'Dosya yazılıyor…'; await new Promise(r => setTimeout(r, 30));
    const blob = f === 'ogg' ? await oggYap(await hizCevir(K, 48000), v => il(0.7 + v * 0.3)) : f === 'mp3' ? await mp3Yap(K, SR, v => il(0.7 + v * 0.3)) : wavYap(K, SR);
    if (no !== aktarNo) return; const ad = dosyaAd(P.ad) + (a === 'tum' ? '' : ' - bölüm') + '.' + f; indir(blob, ad); c.value = 1; $('#aktar-kapat').textContent = 'Kapat'; d.textContent = `“${ad}” indirildi (${blob.size < 1e6 ? Math.round(blob.size / 1024) + ' KB' : virgul(blob.size / 1048576) + ' MB'}).`;
  } catch (e) { console.error(e); if (no === aktarNo) d.textContent = 'Dosya oluşturulamadı. Proje çok uzunsa aralık seçip parça parça aktar.'; }
  if (no === aktarNo) { $('#d-aktar').mesgul = false; $('#aktar-basla').disabled = false; }
};

async function projeListe() {
  const l = (await vtIs('proje', 'readonly', s => s.getAll())).sort((a, b) => b.an - a.an);
  $('#proje-liste').innerHTML = l.map(p => `<div class="proje-sat" data-id="${p.id}"><div><b>${kac(p.ad)}</b>${p.id === P.id ? ' <small>açık</small>' : ''}<br><small>${new Date(p.an).toLocaleString('tr', { dateStyle: 'medium', timeStyle: 'short' })}</small></div>${p.id === P.id ? '' : '<button class="btn" data-ac>Aç</button><button class="btn" data-sil>Sil</button>'}</div>`).join('');
}
$('#projeler').onclick = async () => { await sakla(); try { await projeListe(); } catch (e) { $('#proje-liste').textContent = 'Bu tarayıcı proje saklamaya izin vermiyor.'; } $('#d-proje').showModal(); };
$('#proje-liste').addEventListener('click', async o => {
  const s = o.target.closest('.proje-sat'); if (!s) return; const id = s.dataset.id;
  if (o.target.closest('[data-ac]')) { const p = await vtIs('proje', 'readonly', x => x.get(id)); $('#d-proje').close(); projeAc(JSON.parse(p.veri)); }
  const b = o.target.closest('[data-sil]'); if (b) { if (!b.dataset.emin) { b.dataset.emin = 1; b.textContent = 'Kalıcı olarak sil?'; return; } await vtIs('proje', 'readwrite', x => x.delete(id)); projeListe(); }
});
$('#proje-yeni').onclick = async () => { await sakla(); $('#d-proje').close(); projeAc(projeYap()); };
$('#proje-indir').onclick = async () => {
  const v = { atolye: 1, proje: P, dosyalar: {} };
  for (const id of new Set(P.klipler.map(c => c.src))) if (id.startsWith('f:')) {
    const b = await vtIs('dosya', 'readonly', s => s.get(id)); if (!b) continue;
    v.dosyalar[id] = { ad: b.ad, tip: b.blob.type, veri: await new Promise((t, r) => { const f = new FileReader(); f.onload = () => t(f.result.split(',')[1]); f.onerror = r; f.readAsDataURL(b.blob); }) };
  }
  indir(new Blob([JSON.stringify(v)], { type: 'application/json' }), dosyaAd(P.ad) + '.atolye.json');
};
$('#proje-ac').onclick = () => $('#proje-dosya').click();
$('#proje-dosya').onchange = async o => {
  const f = o.target.files[0]; o.target.value = ''; if (!f) return;
  try {
    const v = JSON.parse(await f.text()); if (!v.atolye || !v.proje || !Array.isArray(v.proje.klipler)) throw 0;
    // ad dışındaki hiçbir alanda HTML karakteri olamaz (sayfaya yazılıyorlar)
    JSON.stringify(v.proje, (k, d) => { if (k !== 'ad' && k !== 'src' && typeof d === 'string' && /[<>"&]/.test(d)) throw 0; return d; });
    for (const [id, d] of Object.entries(v.dosyalar || {})) { const b = Uint8Array.from(atob(d.veri), c => c.charCodeAt(0)); await vtIs('dosya', 'readwrite', s => s.put({ ad: d.ad, blob: new Blob([b], { type: d.tip }) }, id)); if (!benim.some(x => x.id === id)) benim.push({ id, ad: d.ad }); }
    await sakla(); $('#d-proje').close(); projeAc(v.proje);
  } catch (e) { bildir('Bu dosya bir atölye projesi değil.'); }
};
async function projeAc(p) {
  if (M.caliyor) { M.dur(); calSimge(); }
  P = p; P.kanallar.forEach(k => { const i = ESKI_RENK.indexOf(k.renk); if (i >= 0) k.renk = RENKLER[i]; }); if (!P.bolge.acik) P.bolge = { acik: false, a: 0, b: 0 };
  P.bolumler = P.bolumler || []; P.gecisAyar = { ...GECIS_AYAR, ...P.gecisAyar }; P.canli = { efekt: null, kis: true, ...P.canli }; secim = []; secKanal = P.kanallar[0].id; M.imlec = 0; gecmis.d = []; gecmis.i = -1;
  isle(); sigdir(); kitCiz();
  const l = [...new Set(P.klipler.map(c => c.src))]; if (!l.length) return;
  l.forEach(id => onOku(id).then(ciz));
  bildir('Müzikler hazırlanıyor…', 60);
  const r = await Promise.allSettled(l.map(id => kaynakYukle(id, (P.kaynak[id] || {}).ad)));
  const ek = l.filter((_, i) => r[i].status === 'rejected'); if (P !== p && P.id !== p.id) return;
  tazele(); $('#bildirim').classList.remove('gor');
  if (ek.length) bildir(`${ek.length} parça açılamadı: ${ek.map(i => (P.kaynak[i] || {}).ad).join(', ')}`, 8);
}

/* ══════════════ BAŞLANGIÇ ══════════════ */
(async function () {
  P = projeYap(); secKanal = P.kanallar[0].id;
  let son = null;
  try {
    const [a, d] = [await vtIs('dosya', 'readonly', s => s.getAllKeys()), await vtIs('dosya', 'readonly', s => s.getAll())];
    benim = a.map((id, i) => ({ id, ad: d[i].ad }));
    const id = localStorage.getItem('atolye-son'); if (id) son = await vtIs('proje', 'readonly', s => s.get(id));
  } catch (e) { /* gizli sekme: saklama yok, atölye yine çalışır */ }
  $('.bos-dalga').innerHTML = [10, 18, 14, 26, 20, 12, 30, 44, 56, 40, 52, 34, 24, 12, 22, 28, 16, 20, 10].map(h => `<i style="height:${h}px"></i>`).join('');
  olculeri(); document.fonts.load('500 12px Geist', 'Ağış').then(ciz).catch(() => {});
  await projeAc(son ? JSON.parse(son.veri) : P);
  requestAnimationFrame(kare);
})();
