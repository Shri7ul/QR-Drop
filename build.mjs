// Inlines the QR + PeerJS libraries into src/index.src.html -> index.html (one self-contained file).
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const safe = s => s.replace(/<\/script/gi, '<\\/script').replace(/\/\/# sourceMappingURL=.*/g, '');
const qr = fs.readFileSync(require.resolve('qrcode-generator'), 'utf8');
const pj = fs.readFileSync(path.join(path.dirname(require.resolve('peerjs/package.json')), 'dist', 'peerjs.min.js'), 'utf8');
let html = fs.readFileSync('src/index.src.html', 'utf8');
html = html.replace('/*{{QR_LIB}}*/', () => safe(qr)).replace('/*{{PEER_LIB}}*/', () => safe(pj));
fs.writeFileSync('index.html', html);
console.log('index.html built,', (html.length / 1024).toFixed(0) + ' KB');
