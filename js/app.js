// Data menu kantin
const MENU = [
  { nama: "Nasi Lemak Biasa", harga: 3.0 },
  { nama: "Mi Goreng",        harga: 4.0 },
  { nama: "Roti Canai",       harga: 1.5 },
  { nama: "Teh Ais",          harga: 2.0 },
  { nama: "Milo Ais",         harga: 2.5 },
];

const HARI  = ["Ahad", "Isnin", "Selasa", "Rabu", "Khamis", "Jumaat", "Sabtu"];
const BULAN = ["Januari", "Februari", "Mac", "April", "Mei", "Jun", "Julai",
               "Ogos", "September", "Oktober", "November", "Disember"];

function formatTarikh(d) {
  return `${HARI[d.getDay()]}, ${d.getDate()} ${BULAN[d.getMonth()]} ${d.getFullYear()}`;
}

function formatHarga(n) {
  return "RM" + n.toFixed(2);
}

function paparMenu() {
  document.getElementById("tarikh").textContent = formatTarikh(new Date());

  const senarai = document.getElementById("senarai-menu");
  senarai.innerHTML = "";
  MENU.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML =
      `<span class="nama">${item.nama}</span>` +
      `<span class="harga">${formatHarga(item.harga)}</span>`;
    senarai.appendChild(li);
  });
}

document.addEventListener("DOMContentLoaded", paparMenu);

// ---------- Bahagian PWA ----------

// 1. Daftar service worker
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js")
      .then((reg) => console.log("sw.js didaftarkan, skop:", reg.scope))
      .catch((err) => console.error("Pendaftaran sw.js gagal:", err));
  });
}

// 2. Maklumkan status talian
let masaToast;
function tunjukToast(mesej, kekal = false) {
  const el = document.getElementById("toast");
  el.textContent = mesej;
  el.hidden = false;
  clearTimeout(masaToast);
  if (!kekal) masaToast = setTimeout(() => (el.hidden = true), 3000);
}

window.addEventListener("offline", () =>
  tunjukToast("Luar talian. Fail dimuat dari cache oleh sw.js.", true)
);
window.addEventListener("online", () => tunjukToast("Kembali dalam talian."));

if (!navigator.onLine) {
  document.addEventListener("DOMContentLoaded", () =>
    tunjukToast("Luar talian. Fail dimuat dari cache oleh sw.js.", true)
  );
}
