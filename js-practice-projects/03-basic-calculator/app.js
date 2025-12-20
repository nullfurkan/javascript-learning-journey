let devam = false;
const buton = document.getElementById("HesapBtn");
buton.addEventListener("click", function () {
  devam = true;

  while (devam) {
    let sayi1 = Number(prompt("Birinci sayıyı giriniz:"));
    let sayi2 = Number(prompt("İkinci sayıyı giriniz:"));
    let islem = prompt(`
Yapmak istediğiniz işlemi seçiniz:
1- Toplama (to add)
2- Çıkarma (to subtract)
3- Çarpma (multiplication)
4- Bölme (division)
  `);

    while (
      isNaN(sayi1) ||
      isNaN(sayi2) ||
      !islem ||
      isNaN(islem) ||
      Number(islem) < 1 ||
      Number(islem) > 4
    ) {
      if (isNaN(sayi1)) {
        sayi1 = Number(prompt("Lütfen geçerli bir birinci sayı giriniz:"));
      }
      if (isNaN(sayi2)) {
        sayi2 = Number(prompt("Lütfen geçerli bir ikinci sayı giriniz:"));
      }
      if (!islem || isNaN(islem) || Number(islem) < 1 || Number(islem) > 4) {
        islem = prompt(`
Lütfen yapmak istediğiniz işlemi seçiniz:
1- Toplama (to add)
2- Çıkarma (to subtract)
3- Çarpma (multiplication)
4- Bölme (division)
      `);
      }
    }

    function Toplama(a, b) {
      return a + b;
    }
    function Cikarma(a, b) {
      return a - b;
    }
    function Carpma(a, b) {
      return a * b;
    }
    function Bolme(a, b) {
      return a / b;
    }

    let sonuc;
    switch (Number(islem)) {
      case 1:
        sonuc = Toplama(sayi1, sayi2);
        break;
      case 2:
        sonuc = Cikarma(sayi1, sayi2);
        break;
      case 3:
        sonuc = Carpma(sayi1, sayi2);
        break;
      case 4:
        sonuc = Bolme(sayi1, sayi2);
        break;
    }

    alert("Sonuç: " + sonuc);
    console.log("Sonuç:", sonuc);

    let cevap = prompt(
      "Yeni işlem yapmak ister misiniz? (E/H veya Y/N veya 1/2)"
    ).toUpperCase();
    const devamEtCevaplar = ["E", "Y", "1"];

    if (!devamEtCevaplar.includes(cevap)) {
      devam = false;
      alert("Hesap makinesi kapatıldı.");
    }
  }
});
