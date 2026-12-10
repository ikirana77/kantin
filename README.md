# Kantin KVKS (Web App – Kelas 5)

Web app biasa: papar menu kantin hari ini. **Belum PWA** (tiada manifest, tiada service worker).

## Struktur
```
kantin/
├── css/style.css
├── img/logo.png
├── js/app.js
├── index.html
└── README.md
```

## Cara jalankan
Buka `index.html` terus, atau guna pelayan setempat:

```
python3 -m http.server 8080
```
Kemudian buka http://localhost:8080

## Deploy
Push ke repo GitHub, aktifkan GitHub Pages (Settings > Pages > branch `main`, folder `/root`).
