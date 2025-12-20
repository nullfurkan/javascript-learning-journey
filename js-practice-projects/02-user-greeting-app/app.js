let kullaniciAdi = prompt("Lütfen adını gir:");


while (!kullaniciAdi || kullaniciAdi.length < 2) {
  if (!kullaniciAdi) {
    alert("Kullanıcı adını boş bırakamazsın!");
  } else if (kullaniciAdi.length < 2) {
    alert("Kullanıcı adı bu kadar kısa olamaz!");
  }

  kullaniciAdi = prompt("Lütfen adını tekrar gir:");
}
let saat = new Date().getHours();
let selamlama;
if (saat >= 6 && saat < 12) {
  selamlama = "Günaydın";
} else if (saat >= 12 && saat < 18) {
  selamlama = "İyi günler";
} else if (saat >= 18 && saat < 24) {
  selamlama = "İyi akşamlar";
} else {
  selamlama = "İyi geceler";
}
console.log(`${kullaniciAdi} adlı kullanıcı giriş yaptı.`);
console.log(`${selamlama} ${kullaniciAdi}, Hoş geldin!`);
console.log(
  `${kullaniciAdi} adlı kullanıcının ad uzunluğu: ${kullaniciAdi.length} karakter.`
);
