const users = [
    { id: 1, name: "Furkan", age: 24, city: "İstanbul" },
    { id: 2, name: "Ahmet", age: 17, city: "Ankara" },
    { id: 3, name: "Ayşe", age: 30, city: "İzmir" }
];
const formatArr= users.map(({name,city}) => {return `${name} / ${city}`});
console.log(formatArr);

const products = [
    { id: 1, name: "Telefon", price: 15000 },
    { id: 2, name: "Kulaklık", price: 2000 },
    { id: 3, name: "Şarj Aleti", price: 500 }
];
const findProduct =(x)=>{
    const {name,price} = products.find(({id}) => id===x);
    console.log(`${name} The product is priced at ${price}₺.`)
} 
findProduct(2);

const cart = [
    { id: 1, name: "Telefon", price: 15000, quantity: 1 },
    { id: 2, name: "Kulaklık", price: 2000, quantity: 3 },
    { id: 3, name: "Şarj Aleti", price: 500, quantity: 2 }
];

const filterCart= cart.filter(({quantity}) => quantity > 1).map(({name,price,quantity}) => ({name,price,quantity,totalPricee: price*quantity}));
console.log(filterCart);


const orders = [
    { id: 1, customer: "Furkan", product: "Telefon", price: 15000, quantity: 1, status: "delivered" },
    { id: 2, customer: "Ahmet", product: "Kulaklık", price: 2000, quantity: 3, status: "pending" },
    { id: 3, customer: "Ayşe", product: "Şarj Aleti", price: 500, quantity: 2, status: "pending" },
    { id: 4, customer: "Mehmet", product: "Laptop", price: 35000, quantity: 1, status: "cancelled" },
    { id: 5, customer: "Zeynep", product: "Tablet", price: 12000, quantity: 1, status: "pending" },
    { id: 6, customer: "Ali", product: "Mouse", price: 800, quantity: 2, status: "delivered" },
    { id: 7, customer: "Elif", product: "Klavye", price: 1500, quantity: 1, status: "pending" },
    { id: 8, customer: "Can", product: "Monitör", price: 9000, quantity: 1, status: "delivered" },
    { id: 9, customer: "Merve", product: "Powerbank", price: 1200, quantity: 2, status: "pending" }
];
const pendingOrders = orders.filter(({status}) => status==="pending").map(({customer,product,price}) => ({customer,product,price}));
console.log("Pending transactions",pendingOrders);

const findpr= orders.find(({id}) => id===3);
console.log("Finding the person's product",findpr);

const orderList= [...orders.filter(({status}) => status!=="cancelled")];
console.log("non-cancellable products:",orderList);
const special = orders.filter(({quantity,status}) => quantity > 0 && status!=="cancelled").map(({product,price,quantity}) => ({product,price,quantity,totalPrice:price*quantity}));
console.log("Products with a quantity of 1 and no cancellations");
special.forEach(sp=> console.log(sp));
const totalReduc= special.reduce((acc,{totalPrice}) => acc+totalPrice,0);
console.log("Total turnover",totalReduc);

  