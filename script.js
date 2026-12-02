const url = "https://dummyjson.com/products/category/sports-accessories";
const daftarProduk = document.getElementById("daftar-produk");
const pesan = document.getElementById("pesan");
let semuaProduk = [];

async function ambilProduk() {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Server membalas dengan status " + response.status);
    }
    const data = await response.json();
    semuaProduk = data.products;
    if (semuaProduk.length === 0) {
      pesan.textContent = "Belum ada produk yang tersedia.";
      return;
    }
    pesan.textContent = "";
    tampilkanProduk(semuaProduk);
  } catch (error) {
    console.error(error);
    pesan.textContent = "Produk gagal dimuat. Periksa koneksi internet, lalu muat ulang halaman.";
  }
}

function tampilkanProduk(produk) {
  let hasil = "";
  produk.forEach(function (item) {
    hasil += `
      <article class="kartu">
        <img src="${item.thumbnail}" alt="${item.title}" loading="lazy">
        <div class="kartu-isi">
          <span class="kategori">${item.category.replace("-", " ")}</span>
          <h3>${item.title}</h3>
          <p class="deskripsi">${item.description}</p>
          <span class="harga">$${item.price.toFixed(2)}</span>
        </div>
      </article>
    `;
  });
  daftarProduk.innerHTML = hasil;
}
ambilProduk();

const kolomCari = document.getElementById("cari");
kolomCari.addEventListener("input", function () { 
  if (semuaProduk.length === 0) {
    return;
  }
  const kataKunci = kolomCari.value.toLowerCase().trim();
  const hasil = semuaProduk.filter(function (item) { 
    return item.title.toLowerCase().includes(kataKunci);
  });
  if (hasil.length === 0) {
    pesan.textContent = "Produk tidak ditemukan."; 
  } else {
    pesan.textContent = "";
  }
  tampilkanProduk(hasil);
});