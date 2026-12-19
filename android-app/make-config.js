// Membuat capacitor.config.json dari variabel NSTREAM_URL (alamat situs NSTREAM, mis. https://nstream.contoh.com).
const fs = require('fs');
let url = String(process.env.NSTREAM_URL || '').trim().replace(/\/+$/, '');
if (!/^https?:\/\/[^\s/]+/i.test(url)) { console.error('NSTREAM_URL tidak valid: ' + JSON.stringify(url)); process.exit(1); }
const host = new URL(url).host;
const cfg = {
  appId: 'com.inuutyzdev.nstream',
  appName: 'NSTREAM',
  webDir: 'www',
  backgroundColor: '#080712',
  server: { url, cleartext: url.startsWith('http:'), errorPath: 'offline.html', allowNavigation: [host, '*.' + host.replace(/:\d+$/, ''), 'localhost'] },
  android: { appendUserAgent: 'NSTREAMApp', allowMixedContent: true, backgroundColor: '#080712' }
};
fs.writeFileSync('capacitor.config.json', JSON.stringify(cfg, null, 2));
// Alamat situs untuk halaman offline lokal (www/offline.html): tombol "Sambungkan lagi"
fs.mkdirSync('www', { recursive: true });
fs.writeFileSync('www/nstream-url.js', 'window.NSTREAM_URL=' + JSON.stringify(url) + ';\n');
console.log('capacitor.config.json dibuat untuk', url);
