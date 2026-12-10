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
