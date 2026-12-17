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
  server: { url, cleartext: url.startsWith('http:'), allowNavigation: [host, '*.' + host.replace(/:\d+$/, '')] },
  android: { appendUserAgent: 'NSTREAMApp', allowMixedContent: true, backgroundColor: '#080712' }
};
fs.writeFileSync('capacitor.config.json', JSON.stringify(cfg, null, 2));
console.log('capacitor.config.json dibuat untuk', url);
