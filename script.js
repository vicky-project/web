const tombol = document.getElementById("btn");
const pesan = document.getElementById("pesan");

tombol.addEventListener("click", () => {
  const waktu = new Date().toLocaleTimeString("id-ID");
  pesan.textContent = `Tombol diklik pada pukul ${waktu}.`;
});
