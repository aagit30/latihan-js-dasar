//variabel & input
//Karena javascript tidak punya input bawaan di terminal, jadinya pakai readline
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Masukkan Nama: ", (nama) => {
    rl.question("Masukkan Umur: ", (umur) => {
        umur = Number(umur);

        //latihan tambahan
        rl.question("\nMasukkan Angka: ", (angka) => {
            cekGanjilGenap(Number(angka));
            
        

            console.log("Halo", nama);
            console.log("Umur Kamu: ", umur);

            

            //latihan
            function cekGanjilGenap(angka) {
                if (angka % 2 === 0) {
                    console.log(angka, "adalah genap");
                } else {
                    console.log(angka, "adalah ganjil");
                }
            }

            //fungsi
            function sapa(nama) {
                console.log("Halo", nama,"Selamat Belajar Software Engineering!");
            }

            // Kondisi (if else)
            if (umur >= 18) {
                console.log("Kamu Sudah Dewasa");
            } else {
                console.log("Kamu Masih Dibawah Usia Dewasa");
            }

            //perulangan (loop)
            console.log("\nHitung 1 Sampai 11:");
            for (let i=1; i<=11; i++) {
                console.log(i);
            }

            //memanggil fungsi
            sapa(nama);        


            

            rl.close();
        });
    });
});