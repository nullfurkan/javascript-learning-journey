const user = {
    id: 1,
    name: "Furkan",
    address: {
      city: "İstanbul",
      country: "Türkiye"
    }
};
  
const products = [
    { id: 1, name: "Telefon", price: 15000, stock: 5 },
    { id: 2, name: "Kulaklık", price: 2000, stock: 10 },
    { id: 3, name: "Şarj Aleti", price: 500, stock: 20 }
];

let cart = [];

const addToCart = (cart, product, quantity) => {
    const {id,name,price} = product;
    const existingItem = cart.find(item => item.id ===id);
    if(existingItem)
    {
        return cart.map(item=> item.id===id ?{...item,quantity:item.quantity+quantity}:item);
    }
    return [...cart,{id,name,price,quantity}];
};

const removeFromCart= (cart,productId) =>{
    return cart.filter(item => item.id !== productId);
}
const updateQuantity = (cart, productId, newQuantity)=>{
    return cart.map(item => item.id ===productId ? {...item,quantity:newQuantity} : item).filter(item=> item.quantity>0);
};

const calculateTotal=(...cartItems) => {
    return cartItems.reduce((total,{price,quantity}) => total + price*quantity,0);
};

const printOrderSummary = (cart) =>
{
    const {name,address:{city}}=user;
    console.log("Sipariş Sahibi: ",name,"/",city);
    cart.forEach(({name:productname,quantity,price}) => {
        console.log(`${productname} x${quantity} = ${price*quantity}$`);
    });
    console.log("Total: ",calculateTotal(...cart));
}

cart = addToCart(cart, products[0], 3);
cart = addToCart(cart, products[1], 3);
cart = addToCart(cart, products[2], 0);
cart=updateQuantity(cart, 3, 0);


console.log(`                          Cart`);
cart.forEach(x => {
    console.log(x)
});
console.log(`                          Print Order Summary`);
printOrderSummary(cart);


