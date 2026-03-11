var tanya = true;

alert("🎮 Selamat datang di Game Gajah 🐘 Orang 🧑 Semut 🐜");

while (tanya) {

    // menangkap pilihan player
    var p = prompt("Pilih salah satu:\n🐘 gajah\n🧑 orang\n🐜 semut");

    if (p === null) {
        alert("Game dibatalkan.");
        break;
    }

    p = p.toLowerCase();

    // membangkitkan bilangan random
    var comp = Math.random();

    if (comp < 0.34) {
        comp = 'gajah'
    } else if (comp >= 0.34 && comp < 0.67) {
        comp = 'orang'
    } else {
        comp = 'semut'
    }

    var hasil = '';

    // menentukan rules
    if (p == comp) {
        hasil = '🤝 SERI!';
    } else if (p == 'gajah') {
        hasil = (comp == 'orang') ? '🎉 KAMU MENANG!' : '💀 KAMU KALAH!';
    } else if (p == 'orang') {
        hasil = (comp == 'gajah') ? '💀 KAMU KALAH!' : '🎉 KAMU MENANG!';
    } else if (p == 'semut') {
        hasil = (comp == 'orang') ? '💀 KAMU KALAH!' : '🎉 KAMU MENANG!';
    } else {
        hasil = '⚠️ Kamu memasukkan pilihan yang salah!';
    }

    // tampilkan hasil
    alert(
        "🎲 HASIL PERTANDINGAN\n\n" +
        "👤 Kamu memilih : " + p +
        "\n💻 Komputer memilih : " + comp +
        "\n\n🏆 Hasil : " + hasil
    );

    tanya = confirm("🔁 Mau main lagi?");
}

alert("🙏 Terima kasih sudah bermain!");