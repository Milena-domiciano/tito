// Gera os ícones PNG da aplicação (Tito, o mocho) sem dependências: rasterização simples + PNG via zlib.
// Uso: node tools/make-icons.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';

const out = fileURLToPath(new URL('../icons/', import.meta.url));
mkdirSync(out, { recursive: true });

const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const C = { bg: hex('#fdf8ef'), bg2: hex('#ffe3a3'), body: hex('#5b9bd5'), belly: hex('#dbe9f7'), white: hex('#ffffff'), pupil: hex('#2b2b38'), beak: hex('#f29c38'), cheek: hex('#f7b7bd') };

const ell = (cx, cy, rx, ry) => (x, y) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1;
const circ = (cx, cy, r) => ell(cx, cy, r, r);
function tri(ax, ay, bx, by, cx, cy) {
  return (x, y) => {
    const s = (px, py, qx, qy) => (x - qx) * (py - qy) - (px - qx) * (y - qy);
    const d1 = s(ax, ay, bx, by), d2 = s(bx, by, cx, cy), d3 = s(cx, cy, ax, ay);
    return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0));
  };
}
// Coordenadas no sistema do SVG do Tito (120 x 130), desenhado por ordem (último por cima)
const LAYERS = [
  [tri(28, 40, 26, 4, 52, 26), C.body], [tri(92, 40, 94, 4, 68, 26), C.body],
  [ell(60, 72, 38, 46), C.body], [ell(60, 88, 24, 28), C.belly],
  [circ(45, 50, 14), C.white], [circ(75, 50, 14), C.white],
  [circ(47, 51, 7), C.pupil], [circ(77, 51, 7), C.pupil], [circ(49, 48, 2.5), C.white], [circ(79, 48, 2.5), C.white],
  [tri(53, 63, 60, 74, 67, 63), C.beak], [circ(34, 66, 5), C.cheek], [circ(86, 66, 5), C.cheek],
];

function render(size, { maskable = false, full = false } = {}) {
  const px = Buffer.alloc(size * size * 4);
  const SS = 4;
  // o mocho ocupa ~70% (ou ~56% no ícone «maskable», que precisa de margem de segurança)
  const scale = (maskable ? 0.56 : 0.72) * size / 130;
  const ox = size / 2 - 60 * scale, oy = size / 2 - 66 * scale;
  const radius = maskable || full ? 0 : size * 0.22;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    let r = 0, g = 0, b = 0, a = 0;
    for (let sy = 0; sy < SS; sy++) for (let sx = 0; sx < SS; sx++) {
      const X = x + (sx + 0.5) / SS, Y = y + (sy + 0.5) / SS;
      // fundo arredondado
      const dx = Math.max(radius - X, X - (size - radius), 0), dy = Math.max(radius - Y, Y - (size - radius), 0);
      if (radius && dx * dx + dy * dy > radius * radius) continue;
      const t = Y / size;
      let col = [C.bg[0] * (1 - t) + C.bg2[0] * t, C.bg[1] * (1 - t) + C.bg2[1] * t, C.bg[2] * (1 - t) + C.bg2[2] * t];
      const ux = (X - ox) / scale, uy = (Y - oy) / scale;
      for (const [f, c] of LAYERS) if (f(ux, uy)) col = c;
      r += col[0]; g += col[1]; b += col[2]; a += 255;
    }
    const n = SS * SS, i = (y * size + x) * 4;
    const cov = a / n / 255;
    px[i] = cov ? r / (n * cov) : 0; px[i + 1] = cov ? g / (n * cov) : 0; px[i + 2] = cov ? b / (n * cov) : 0; px[i + 3] = Math.round(cov * 255);
  }
  return png(size, size, px);
}

function png(w, h, rgba) {
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) { raw[y * (w * 4 + 1)] = 0; rgba.copy(raw, y * (w * 4 + 1) + 1, y * w * 4, (y + 1) * w * 4); }
  const crcTable = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
  const crc = (buf) => { let c = 0xffffffff; for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  const chunk = (type, data) => { const len = Buffer.alloc(4); len.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type), data]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([len, td, c]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

writeFileSync(out + 'icon-192.png', render(192));
writeFileSync(out + 'icon-512.png', render(512));
writeFileSync(out + 'icon-maskable-512.png', render(512, { maskable: true }));
// O iOS arredonda os cantos sozinho e não aceita transparência: fundo cheio.
writeFileSync(out + 'apple-touch-icon.png', render(180, { full: true }));
writeFileSync(out + 'icon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 130"><rect width="130" height="130" rx="28" fill="#ffe3a3"/><g transform="translate(5 0)"><path d="M28 40 L26 4 L52 26 Z M92 40 L94 4 L68 26 Z" fill="#5b9bd5"/><ellipse cx="60" cy="72" rx="38" ry="46" fill="#5b9bd5"/><ellipse cx="60" cy="88" rx="24" ry="28" fill="#dbe9f7"/><circle cx="45" cy="50" r="14" fill="#fff"/><circle cx="75" cy="50" r="14" fill="#fff"/><circle cx="47" cy="51" r="7" fill="#2b2b38"/><circle cx="77" cy="51" r="7" fill="#2b2b38"/><path d="M53 63 L60 74 L67 63 Z" fill="#f29c38"/></g></svg>`);
console.log('Ícones gerados em', out);
