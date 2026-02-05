// --- BARIS 1 & 2 (Tetap dipertahankan) ---
let total = 0;
let daftarMenu = [];

// --- BARIS BARU (Tambahan untuk sistem otomatis) ---

// 1. Fungsi untuk mengambil data dari menu.json
async function muatMenuOtomatis() {
    try {
        const response = await fetch('menu.json');
        const data = await response.json();
        renderMenu(data); // Memanggil fungsi gambar card
    } catch (error) {
        console.error("Gagal memuat menu:", error);
    }
}

// 2. Fungsi untuk menggambar Card ke HTML
function renderMenu(listMenu) {
    const container = document.getElementById('menu-container');
    if (!container) return; // Mencegah error jika bukan di halaman Delivery

    container.innerHTML = ''; // Kosongkan wadah
    
    listMenu.forEach(item => {
        container.innerHTML += `
            <div class="col-md-4 mb-4">
                <div class="card h-100">
                    <img src="${item.gambar}" class="card-img-top" alt="${item.nama}">
                    <div class="card-body">
                        <h5 class="card-title text-gold">${item.nama}</h5>
                        <p class="card-text text-secondary">Harga spesial untukmu!</p>
                        <p class="fw-bold">Rp ${item.harga.toLocaleString('id-ID')}</p>
                        <button class="btn btn-primary" onclick="tambahPesanan('${item.nama}', ${item.harga})">
                            Tambah ke Pesanan
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
}

// 3. Jalankan fungsi saat halaman dibuka
document.addEventListener('DOMContentLoaded', muatMenuOtomatis);

// --- BARIS LANJUTAN (Fungsi tambahPesanan kamu yang lama tetap di sini) ---
function tambahPesanan(nama, harga) {
    total += harga;
    // ... dst (lanjutkan kode lama kamu)

    function tambahPesanan(nama, harga) {
        total += harga;
        
        // Cari apakah menu sudah pernah dipesan sebelumnya
        let menuAda = daftarMenu.find(item => item.nama === nama);
        
        if (menuAda) {
            menuAda.jumlah += 1;
        } else {
            daftarMenu.push({ nama: nama, harga: harga, jumlah: 1 });
        }

        updateTampilan();
    }

    function updateTampilan() {
        // Update Total Harga di layar
        document.getElementById('totalHarga').innerText = "Total: Rp " + total.toLocaleString('id-ID');
        
        // (Opsional) Jika lu mau nampilin list teks pesanan di bawah total
        console.log("Daftar Pesanan saat ini:", daftarMenu); 
    }

    function kirimWhatsApp() {
        if (total === 0) return alert("Pilih menu dulu!");
    }

        // Susun pesan teks yang lebih rapi untuk WhatsApp
        let teksPesanan = daftarMenu.map(item => `${item.nama} (x${item.jumlah})`).join(', ');
        
        const pesan = `Halo Sazzyriy, saya mau pesan: ${teksPesanan}. \nTotal: Rp ${total.toLocaleString('id-ID')}`;
        const url = `https://wa.me/628123456789?text=${encodeURIComponent(pesan)}`;
        
        window.open(url, '_blank');
    }
