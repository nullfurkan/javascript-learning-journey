// Basit string replace
let text = "Anaokulu";
let newText = text.replace("Anaokulu", "İlkokul");
console.log(`I replaced the word ${text} with ${newText}`);

// Sayıları temizleme
let test = "abc123";
let clean = test.replace(/[0-9]/g, "");
console.log(clean);

// Harf dışındaki karakterleri temizleme
let ques = "Mer@haba12";
let cleaner = ques.replace(/[^a-zA-Z]/g, "");
console.log(cleaner);

// Regex ile global replace
let deneme = "kedi, kedi, kedi";
let update = deneme.replace(/kedi/g, "köpek");
console.log(update);

// Sayıları silme (tekrar örnek)
let number = "a1b2c3";
let clear = number.replace(/[0-9]/g, "");
console.log(clear);

// Boşlukları tireye çevirme
let textt = "Javascript öğrenmek çok keyifli";
console.log(textt.replace(/ /g, "-"));

// Kullanıcıdan isim alıp düzenleme
let kad = prompt("Adınızı giriniz");
let kadi = kad[0].toUpperCase() + kad.slice(1).toLowerCase();
console.log(kadi);

// == ve === farkı (string-number karşılaştırma)
let a = "5";
let b = 5;
console.log(a + b);   // string birleştirme
console.log(a == b);  // true
console.log(a === b); // false
