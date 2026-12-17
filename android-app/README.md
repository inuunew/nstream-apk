# NSTREAM untuk Android (APK)

Aplikasi ini hanya "pembungkus" yang membuka situs NSTREAM milikmu dalam layar penuh. Ikonnya **NS**.
Server NSTREAM tetap harus hidup, dan alamatnya harus bisa dibuka dari HP.

## Cara membuat APK (gratis, tanpa Android Studio)
1. Upload seluruh folder proyek NSTREAM ke repositori GitHub (boleh private).
2. Di GitHub: **Settings → Secrets and variables → Actions → tab Variables → New repository variable**
   - Name: `NSTREAM_URL`
   - Value: alamat situs, contoh `https://nstream.domainmu.com` (tanpa garis miring di akhir).
3. Buka tab **Actions → Build NSTREAM APK → Run workflow**. Tunggu ±5–8 menit.
4. Hasilnya ada di tab **Releases** (file `NSTREAM.apk`). Salin tautan unduhannya:
   `https://github.com/USERNAME/REPO/releases/latest/download/NSTREAM.apk`
5. Pasang tautan itu di server NSTREAM sebagai environment `APK_URL` (panel → Startup), lalu restart.
   Pop-up "Pasang aplikasi NSTREAM" dan tombol di Pengaturan akan aktif otomatis untuk pengunjung Android.
   - Alternatif tanpa GitHub Releases: taruh file APK di `data/nstream.apk` pada server.

## Catatan
- APK ditandatangani dengan `debug.keystore` yang ikut di repo, jadi update berikutnya bisa dipasang menimpa versi lama.
- Kalau alamat situs berubah, ubah variabel `NSTREAM_URL` lalu jalankan workflow lagi.
- Ikon ada di `android-app/resources/res` (dibuat dari `public/icons`).
