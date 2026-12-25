// Araçların ortak küçük yardımcıları
const $ = id => document.getElementById(id);
function el(ad, oz, ...ic) { const e = Object.assign(document.createElement(ad), oz || {}); e.append(...ic); return e; }
const tuval = (w, h) => el('canvas', { width: w, height: h });

function indir(cv, ad) {
  cv.toBlob(b => {
    const a = el('a', { href: URL.createObjectURL(b), download: ad });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  }, /\.jpg$/.test(ad) ? 'image/jpeg' : 'image/png', .92);
}
async function kopyala(metin, b) {
  const eski = b.dataset.ad || (b.dataset.ad = b.textContent);
  try { await navigator.clipboard.writeText(metin); b.textContent = 'Kopyalandı'; }
  catch { b.textContent = 'Kopyalanamadı'; }
  setTimeout(() => { b.textContent = eski; }, 1500);
}
// Dosya seçme, sürükleyip bırakma ve yapıştırma
function gorselSec(girdi, not, al) {
  const ac = f => {
    if (!f) return;
    const im = new Image();
    im.onload = () => { not.textContent = ''; al(im); };
    im.onerror = () => { not.textContent = 'Bu dosya açılamadı. JPG, PNG veya WebP seç.'; };
    im.src = URL.createObjectURL(f);
  };
  girdi.addEventListener('change', () => { ac(girdi.files[0]); girdi.value = ''; });
  addEventListener('dragover', e => e.preventDefault());
  addEventListener('drop', e => { e.preventDefault(); ac(e.dataTransfer.files[0]); });
  addEventListener('paste', e => ac(e.clipboardData.files[0]));
}
function secici(kutu, secenekler, ilk, al) {
  secenekler.forEach(([deger, ad]) => {
    const b = el('button', { type: 'button', textContent: ad });
    b.setAttribute('aria-pressed', deger === ilk);
    b.onclick = () => { [...kutu.children].forEach(x => x.setAttribute('aria-pressed', x === b)); al(deger); };
    kutu.append(b);
  });
}
// Görseli alanı dolduracak şekilde, taşanı kırparak çizer
function kapla(c, im, x, y, w, h, ox = .5, oy = .5) {
  const iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height, k = Math.max(w / iw, h / ih), sw = w / k, sh = h / k;
  c.drawImage(im, (iw - sw) * ox, (ih - sh) * oy, sw, sh, x, y, w, h);
}
// Metni kutuya sığan en büyük boyda satırlara böler
function sigdir(c, metin, gen, yuk, font, enb, aralik = 1.2) {
  for (let b = enb; ; b -= 4) {
    c.font = font(b);
    const satirlar = [];
    for (const p of metin.split('\n')) {
      let s = '';
      for (const k of p.split(/\s+/)) {
        const d = s ? s + ' ' + k : k;
        if (s && c.measureText(d).width > gen) { satirlar.push(s); s = k; } else s = d;
      }
      satirlar.push(s);
    }
    if (b <= 24 || (satirlar.length * b * aralik <= yuk && satirlar.every(s => c.measureText(s).width <= gen))) return { b, satirlar, y: b * aralik };
  }
}
function ornekResim() {
  const cv = tuval(2400, 1350), c = cv.getContext('2d'), g = c.createLinearGradient(0, 0, 0, 800);
  g.addColorStop(0, '#27496d'); g.addColorStop(.55, '#e2725b'); g.addColorStop(1, '#f9c46b');
  c.fillStyle = g; c.fillRect(0, 0, 2400, 1350);
  const sekil = (renk, ...n) => { c.fillStyle = renk; c.beginPath(); n.forEach(([x, y]) => c.lineTo(x, y)); c.fill(); };
  c.fillStyle = '#fff1c9'; c.beginPath(); c.arc(1600, 640, 120, 0, 7); c.fill();
  sekil('#6b4a68', [0, 800], [0, 560], [260, 430], [560, 640], [900, 480], [1300, 800]);
  sekil('#4a3658', [1500, 800], [1900, 560], [2150, 650], [2400, 470], [2400, 800]);
  c.fillStyle = '#1d6b74'; c.fillRect(0, 790, 2400, 560);
  c.fillStyle = '#f9c46b'; for (let i = 0; i < 9; i++) c.fillRect(1600 - 150 + i * 13, 815 + i * 44, 300 - i * 26, 12);
  sekil('#fff', [700, 1010], [700, 640], [960, 1010]); sekil('#ffd9a8', [680, 1010], [680, 700], [520, 1010]);
  sekil('#7a2430', [470, 1040], [1000, 1040], [920, 1120], [560, 1120]);
  return cv;
}
