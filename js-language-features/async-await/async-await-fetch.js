async function kullaniciGetir()
{
    let users = await fetch("https://jsonplaceholder.typicode.com/users/1");
    let data = await users.json();
    document.getElementById("sonuc").innerText="Kullanıcı : " +data.name;
}