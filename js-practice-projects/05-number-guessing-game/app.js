let devam = true;

while (devam) {
  const randomsayi = Math.floor(Math.random() * 10) + 1;
  let tahmin;
  let deneme= 0;
  let hak=0;
  
  do {
    if(hak===5)
    {
      break;
    }
    tahmin = Number(
      (prompt("1-10 arasında Sayı tahmininizi giriniz:") || "").trim()
    );
    deneme++;
    hak++;

    if (isNaN(tahmin) || tahmin < 1 || tahmin > 10) {
      alert("Lütfen 1-10 arasında geçerli bir sayı giriniz.");
      continue;
    }

    if (tahmin === randomsayi) {
      alert(`Tahmininiz Doğru 🎉🎉 Sayı: ${randomsayi}
${deneme} .Denemede Sayıyı Doğru Tahmin ettiniz.
        `);
    } else {
      alert(`Tahmininiz Yanlış ❌
${hak===5 ? `Son Hakkınızı kullandınız. Hakkınız Bitti Oyuna Devam Etmek için Tamam diyebilirsiniz.` : `${5-hak} Hakkınız Kaldı`  }
        `);
    }

  } while (tahmin !== randomsayi); 

  const cevap = (
    prompt("Tekrar oynamak ister misiniz? (E/H veya Y/N veya 1/2)") || ""
  )
    .trim()
    .toUpperCase();

  if (!["E", "Y", "1"].includes(cevap)) {
    alert("Oyun kapatıldı.");
    devam = false;
  }
}
