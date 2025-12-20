console.log("\t\tMINI PROJECT 1");
const user = {
    id: 1,
    name: "Furkan",
    email: "furkan@test.com",
    address: {
      city: "İstanbul",
      country: "Türkiye"
    }
};
const { name, email, address: { city } } = user;
console.log(`${name} - ${email} - ${city}`);
console.log("\t\tMINI PROJECT 2");
const cart = [
    { id: 1, name: "Telefon", price: 15000 },
    { id: 2, name: "Kulaklık", price: 2000 }
];

const newcart = [...cart,{id:cart.length+1,name:"Şarj Aleti",price:500}];

console.log(newcart);
console.log("\t\tMINI PROJECT 3");

function sum(...numbers)
{
    let result =0;
    for(let num of numbers)
    {
        result +=num;
    }
    return result;
}
console.log("Result:",sum(10,30,40,54,-13));
console.log("\t\tMINI PROJECT 4");
const products = ["elma", "armut", "muz", "çilek"];
const [first, ...all] = products;
console.log(`First Product: ${first}\nOthers: [${all}]`); 
