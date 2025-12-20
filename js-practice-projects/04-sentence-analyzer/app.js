let devam = true;

while (devam) {
    let sentence = (prompt("5 Karakterden Fazla Karakter giriniz:") || "").trim();
  while (!sentence) {
    sentence = (prompt("5 Karakterden Fazla Karakter giriniz:") || "").trim();
  }
  if (sentence.length > 5) {
    alert(`
Girilen karakterin uzunluğu: ${sentence.length} karakter
Girilen karakterin uzunluğu(Boşluksuz): ${sentence.replace(/\s/g, "").length} karakter
Girilen karakterin Büyük Harfe çevrilmiş hali: ${sentence.toUpperCase()}
Girilen karakterin Küçük Harfe çevrilmiş hali: ${sentence.toLowerCase()}
Girilen karakterin ilk 5 Karakteri: ${sentence.slice(0, 5)}
Girilen karakterin Son 5 Karakteri: ${sentence.slice(-5)}
Girilen karakter içinde 'a' harfi ${sentence.includes("a") ? "var" : "yok"}
  `);

    let cevap = prompt(
      "Yeni cümle yazmak ister misiniz? (E/H veya Y/N veya 1/2)"
    );
    if (!cevap) {
      devam = false;
      alert("Yeni cümle yazmak istemediniz.");
      break;
    }
    cevap = cevap.trim().toUpperCase();
    const devamEtCevaplar = ["E", "Y", "1"];

    if (!devamEtCevaplar.includes(cevap)) {
      devam = false;
      alert("Yeni cümle yazmak istemediniz.");
    }
  }
}
