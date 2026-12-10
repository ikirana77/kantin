# Kantin KVKS (PWA – Kelas 7)

Hasil naik taraf app Kelas 5 menjadi PWA: boleh dipasang di telefon dan dibuka tanpa internet.

## Fail baharu
| Fail | Medan | Kesan |
|---|---|---|
| manifest.json | short_name | Nama di bawah ikon |
| manifest.json | icons | Ikon skrin utama |
| manifest.json | theme_color | Warna bar status / bar atas |
| manifest.json | background_color | Warna skrin pembuka |
| manifest.json | display | `standalone` (tiada bar alamat) |
| sw.js | cache | App terbuka tanpa internet |

## Struktur
```
kantin/
├── css/style.css
├── img/logo.png
├── img/icon-192.png   (baharu)
├── img/icon-512.png   (baharu)
├── js/app.js
├── index.html
├── manifest.json      (baharu)
├── sw.js              (baharu)
└── README.md          (baharu)
```

## Uji secara setempat
PWA mesti melalui HTTPS atau `localhost`:
```
python3 -m http.server 8080
```
Buka http://localhost:8080 dalam Chrome.

## Semakan DevTools
1. Application > Manifest: nama, warna dan dua ikon tanpa amaran.
2. Application > Service Workers: `sw.js` berstatus *activated*.
3. Network > Offline, kemudian muat semula: lima menu masih keluar.
4. Console tanpa tulisan merah.

## Deploy ke GitHub Pages
Push ke repo `kantin`, aktifkan Pages. Semua laluan guna relatif (`./`) jadi berfungsi di
`namapengguna.github.io/kantin/`.

## Nota
Kemas kini fail app? Tukar `CACHE = "kantin-kvks-v1"` kepada `v2` dalam `sw.js` supaya cache lama diganti.
