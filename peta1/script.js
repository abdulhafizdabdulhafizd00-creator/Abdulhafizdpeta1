// Inisialisasi peta menggunakan Leaflet.js
const map = L.map("map").setView([-6.1754, 106.8272], 13); // Titik awal: Monas, Jakarta

// Tambahkan layer peta (OpenStreetMap)
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: "&copy; OpenStreetMap contributors",
}).addTo(map);

// Tambahkan marker default di Jakarta
let marker = L.marker([-6.1754, 106.8272])
  .addTo(map)
  .bindPopup("Monas, Jakarta")
  .openPopup();

// Fungsi untuk mencari lokasi berdasarkan nama (menggunakan API Nominatim)
async function searchLocation(query) {
  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${query}`;
  const response = await fetch(url);
  const data = await response.json();
  return data;
}

// Event saat tombol cari diklik
document.getElementById("searchBtn").addEventListener("click", async () => {
  const query = document.getElementById("searchInput").value.trim();
  const info = document.getElementById("info");

  if (!query) {
    info.textContent = "Masukkan nama tempat yang ingin dicari.";
    return;
  }

  info.textContent = "Mencari lokasi...";

  try {
    const results = await searchLocation(query);
    if (results.length === 0) {
      info.textContent = "Lokasi tidak ditemukan. Coba nama lain.";
      return;
    }

    const { lat, lon, display_name } = results[0];

    // Update peta dan marker
    map.setView([lat, lon], 13);
    marker.setLatLng([lat, lon]);
    marker.bindPopup(display_name).openPopup();

    info.textContent = `📍 ${display_name}`;
  } catch (error) {
    info.textContent = "Terjadi kesalahan saat mencari lokasi.";
    console.error(error);
  }
});