// ======= PINDAH HALAMAN =======
function keMenu() {
    document.getElementById("halaman1").style.display = "none";
    document.getElementById("halaman2").style.display = "block";
}

function kembaliKeAwal() {
    document.getElementById("halaman2").style.display = "none";
    document.getElementById("halaman1").style.display = "block";
}

function KePerhitungan() {
    document.getElementById("halaman2").style.display = "none";
    document.getElementById("halaman3").style.display = "block";
}

function KeInformasi() {
    document.getElementById("halaman2").style.display = "none";
    document.getElementById("halaman4").style.display = "block";
}

function kembali() {
    document.getElementById("halaman3").style.display = "none";
    document.getElementById("halaman4").style.display = "none";
    document.getElementById("halaman2").style.display = "block";
}

function kembaliMenu() {
    document.getElementById("halaman4").style.display = "none";
    document.getElementById("halaman2").style.display = "block";
}

// ======= PERHITUNGAN PALING SEDERHANA =======
let total = 0;   // hanya 1 variabel agar simpel
let daftar = "";
let nomor = 1;

function tambah() {
    let angkaInput = document.getElementById("angka").value;
    let angka = Number(angkaInput);

    // validasi simple
    if (!angkaInput || isNaN(angka)) {
        alert("Masukkan angka yang benar!");
        return;
    }

    total += angka;
    daftar += "Angka ke-" + nomor + ": " + angka + "<br>";
    nomor++;

    document.getElementById("daftar").innerHTML = daftar;
    document.getElementById("total").innerHTML = "Total: " + total;

    // jika lebih dari 100 → stop
    if (total > 100) {
        alert("Total lebih dari 100");
        document.querySelector("#halaman3 button").disabled = true;
    }

    document.getElementById("angka").value = ""; // kosongkan input
}

function restart() {
    total = 0;
    daftar = "";
    nomor = 1;

    document.getElementById("daftar").innerHTML = "";
    document.getElementById("total").innerHTML = "";
    document.getElementById("angka").value = "";

    // Aktifkan kembali tombol Tambah
    document.getElementById("btntambah").disabled = false;
}

function toggleCard(card) {
    let content = card.querySelector(".iklim-content");

    // Tutup card jika sedang terbuka
    if (content.style.display === "block") {
        content.style.display = "none";
        return;
    }

    // Tutup semua card lain
    document.querySelectorAll(".iklim-content").forEach(el => {
        el.style.display = "none";
    });

    // Buka card yang diklik
    content.style.display = "block";
}

