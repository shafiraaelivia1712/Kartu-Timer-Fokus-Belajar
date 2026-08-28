let timer; // Variabel untuk menyimpan interval
let waktuTersisa = 25 * 60; // 25 menit dalam bentuk detik
let sedangBerjalan = false; // Status apakah timer sedang jalan atau tidak

// Mengambil elemen HTML berdasarkan ID yang sudah kita buat tadi
const teksWaktu = document.getElementById('waktu');
const tombolMulai = document.getElementById('btn-mulai');

// Memberikan perintah saat tombol diklik
tombolMulai.addEventListener('click', function() {
    
    // Jika timer belum berjalan, maka mulai timernya
    if (!sedangBerjalan) {
        sedangBerjalan = true;
        tombolMulai.innerHTML = "<b>⏳ Sedang Fokus...</b>"; // Ubah teks tombol
        
        timer = setInterval(function() {
            waktuTersisa--; // Kurangi waktu 1 detik
            
            // Hitung sisa menit dan detik
            let menit = Math.floor(waktuTersisa / 60);
            let detik = waktuTersisa % 60;
            
            // Tambahkan angka "0" di depan jika angka kurang dari 10 (misal: 09:05)
            menit = menit < 10 ? "0" + menit : menit;
            detik = detik < 10 ? "0" + detik : detik;
            
            // Tampilkan ke layar
            teksWaktu.innerHTML = `${menit}:${detik}`;
            
            // Jika waktu habis (mencapai angka 0)
            if (waktuTersisa <= 0) {
                clearInterval(timer); // Hentikan timer
                sedangBerjalan = false;
                teksWaktu.innerHTML = "00:00";
                tombolMulai.innerHTML = "<b>💌 Sesi Selesai! 🤍</b>";
                alert("Yey! Sesi coding 25 menit kamu sudah selesai! ✨");
            }
        }, 1000); // 1000 milidetik = 1 detik
    }
});