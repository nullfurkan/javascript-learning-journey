function question21_2() {
console.log(`                               QUESTION — 21-2

Sort product names alphabetically
Calculate the total price of all items in the cart
List only the products with a price greater than 20
Calculate the total number of items (sum of quantity)
Find the most expensive product
Find the cheapest product
Apply a 10% discount to each product (create a new array)
Check if “Milk” exists in the carta
Convert product names to uppercase new array

{ name: "Apple", price: 20, quantity: 2 }
{ name: "Banana", price: 10, quantity: 5 }
{ name: "Milk", price: 30, quantity: 1 }
{ name: "Bread", price: 15, quantity: 3 }

`);
let cart = [
  { name: "Apple", price: 20, quantity: 2 },
  { name: "Banana", price: 10, quantity: 5 },
  { name: "Milk", price: 30, quantity: 1 },
  { name: "Bread", price: 15, quantity: 3 }
].sort((a,b) => a.name.localeCompare(b.name));
let total = cart.reduce((acc, pr) => acc + pr.price,0);
let specialfilt= cart.filter(pr => pr.price >= 20 );
let piece = cart.length;
let expensive = cart.reduce((acc, pr) => acc.price > pr.price ? acc: pr);
let cheapest = cart.reduce((acc,pr) => acc.price < pr.price ? acc : pr);
let discountedProducts = cart.map(u=> ({...u, price:u.price *0.9}));
let productcontrol = cart.some(u=> u.name ==="Milk");
let uppercase= cart.map(u=> ({...u, name: u.name.toUpperCase()}));
console.log(
  "| Basket Total:", total,
  "\n| Sort alphabetically", cart,
  "\n| Price is greater than 20", specialfilt,
  "\n| How many products:", piece,
  "\n| Find the most expensive item:", expensive,
  "\n| Find the cheapest product:", cheapest,
  "\n| 10% discount on every product new array:", discountedProducts,
  "\n| Product Control:", productcontrol, 
  "\n| Convert product names to uppercase new array:", uppercase 

);

}
question21_2();