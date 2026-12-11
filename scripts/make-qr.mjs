import QRCode from 'qrcode';
import { writeFileSync } from 'node:fs';
const url = process.argv[2] || 'https://edenfi.io';
const q = QRCode.create(url, { errorCorrectionLevel: 'Q' });
const n = q.modules.size, d = q.modules.data, m = 1, pad = 3, S = n + pad * 2;
const finder = (r, c) => (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
let dots = '';
for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
  if (!d[r * n + c] || finder(r, c)) continue;
  dots += `<rect x="${c + pad + 0.06}" y="${r + pad + 0.06}" width="0.88" height="0.88" rx="0.22"/>`;
}
const eye = (x, y) => `<rect x="${x + pad + 0.5}" y="${y + pad + 0.5}" width="6" height="6" rx="1.7" fill="none" stroke="#0a0a0a" stroke-width="1"/><rect x="${x + pad + 2}" y="${y + pad + 2}" width="3" height="3" rx="0.9" fill="#0a0a0a"/>`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}" shape-rendering="geometricPrecision"><rect width="${S}" height="${S}" fill="#fff"/><g fill="#0a0a0a">${dots}</g>${eye(0, 0)}${eye(n - 7, 0)}${eye(0, n - 7)}</svg>`;
writeFileSync('public/qr.svg', svg); console.log('qr.svg', n, 'modules for', url);
