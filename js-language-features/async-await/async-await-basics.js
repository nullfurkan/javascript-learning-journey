  function cayYap() {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve("Çay hazır ☕");
      }, 3000);
    });
  }
  
  async function siparis() {
    console.log("Çay isteniyor...");
  
    let sonuc = await cayYap();
  
    console.log(sonuc);
    console.log("Afiyet olsun");
  }
  
  siparis();
  

function kullaniciGetirr() {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({ name: "Furkan", age: 22 });
      }, 2000);
    });
  }
  
  async function baslat() {
    console.log("Kullanıcı yükleniyor...");
  
    let user = await kullaniciGetirr();
  
    console.log("Kullanıcı geldi:");
    console.log(user.name, user.age);
  }
  
  baslat();

function bakiye()
{
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(500);
        },3000);
    });
}
async function basla() {
    let para = await bakiye();
    console.log("Bakiyeniz:", para, "TL");
}
basla();

function baglan()
{
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("Bağlantı Kuruldu");
        },1000);
    });
}
async function login(){
    let idle = await baglan();
    console.log("Durum:",idle)
}
login();

function mesaj()
{
    return new Promise(resolve =>{
        setTimeout(() => {
            resolve("Mesaj başarıyla alındı");
        },1000);
    });
}
async function contact()
{
    let idle= await mesaj();
    console.log("Sistem:",idle);
}
contact();

function siparisHazir()
{
    return new Promise(resolve =>{
        setTimeout(() => {
            resolve("Sipariş yola çıktı");
        }, 2500);
    });
}
async function siparisidle()
{
    let spr = await siparisHazir();
    console.log("Bilgi:",spr);
}
siparisidle();

function girisOnay()
{
    return new Promise(resolve => {
        setTimeout(() =>{
            resolve("Giriş başarılı");
        },1500);
    });
}
async function giris()
{
    let gir=await girisOnay();
    console.log("Kullanıcı durumu:",gir);
}
giris();

function puanGetir()
{
    return new Promise(resolve => {
        setTimeout(() =>{
            resolve(88);
        },1800);
    });
}
async function puan() {
    let puani= await puanGetir();
    console.log("Puanınız:",puani);
}
puan();


