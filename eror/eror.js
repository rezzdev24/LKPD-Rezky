function tokoSepatu() {

    let totalPendapatan = 0;
    let totalSepatu = 0;

    let jumlahPelanggan = Number(
        prompt("Masukkan jumlah pelanggan:")
    );

    for (let i = 1; i <= jumlahPelanggan; i++) {

        let nama = prompt("Nama pelanggan ke-" + i);

        let jumlahSepatu = Number(
            prompt("Masukkan jumlah sepatu:")
        );

        let harga = 150000;
        let subtotal = jumlahSepatu * harga;

        let diskon = 0;

        // Tentukan diskon menggunakan if else

        // Hitung total diskon

        // Hitung total pembayaran

        // Tambahkan ke total pendapatan

        // Tambahkan jumlah sepatu

        console.log("Nama:", nama);
    }

    // Tampilkan laporan akhir
}

tokoSepatu();