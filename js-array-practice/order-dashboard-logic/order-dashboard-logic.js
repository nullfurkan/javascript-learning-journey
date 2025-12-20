const orders = [
    { id: 1, customer: "Furkan", city: "İstanbul", product: "Telefon", price: 15000, quantity: 1, status: "delivered", date: "2024-12-01" },
    { id: 2, customer: "Ahmet", city: "Ankara", product: "Kulaklık", price: 2000, quantity: 3, status: "pending", date: "2024-12-03" },
    { id: 3, customer: "Ayşe", city: "İzmir", product: "Şarj Aleti", price: 500, quantity: 2, status: "pending", date: "2024-12-04" },
    { id: 4, customer: "Mehmet", city: "İstanbul", product: "Laptop", price: 35000, quantity: 1, status: "cancelled", date: "2024-12-05" },
    { id: 5, customer: "Zeynep", city: "Bursa", product: "Tablet", price: 12000, quantity: 1, status: "pending", date: "2024-12-06" },
    { id: 6, customer: "Ali", city: "Ankara", product: "Mouse", price: 800, quantity: 2, status: "delivered", date: "2024-12-07" },
    { id: 7, customer: "Sait", city: "Ankara", product: "Telefon", price: 800, quantity: 2, status: "delivered", date: "2024-12-07" }
];
const DashList=orders.filter(({status}) => status!=="cancelled").map(({customer,product}) => ({customer,product}));
console.log(DashList);
const PendingList=orders.filter(({status}) => status==="pending").map(({customer,product,price,quantity}) => ({customer,product,total:price*quantity}));
console.log(PendingList);

const regionalOrder = orders.filter(({status,city}) => status !=="cancelled" && city==="İstanbul").map(({customer,product,status,city}) => ({customer,city,product,status}));
console.log(regionalOrder);

const order = orders.find(({ id }) => id === 3);
const orderDetail = {
  customer: order.customer,
  city: order.city,
  product: order.product,
  quantity: order.quantity,
  totalPrice: order.price * order.quantity
};

const turnover = orders.filter(({status}) => status==="delivered").reduce((total, { price, quantity }) => total + price * quantity, 0);
console.log(turnover);

const Dashboard=
{
    totalOrder:orders.length,
    activeOrders: orders.filter(({status})=> status !== "cancelled").length,
    pendingOrd: orders.filter(({status}) => status==="pending").length,
    deliveredOrders: orders.filter(({status}) => status==="delivered").length,
    totalRevenue: orders.filter(({status}) => status ==="delivered").reduce((acc, { price, quantity }) => acc + price * quantity, 0)
} 
console.log(JSON.stringify(Dashboard,null,2));

const filteredOrders=orders.filter(({date,status})=> status!=="cancelled" && date >= "2024-12-03" && date<= "2024-12-06").map(({customer,product,date}) => ({customer,product,date}));
console.log(filteredOrders);

const highestProduct = orders.filter(({status})=> status!=="cancelled").reduce((max,{customer,product,price,quantity}) => {const totalPr=price*quantity; return totalPr > max.totalPr ? {customer,product,totalPr} : max;},{totalPr:0});
console.log(highestProduct);

const salesBycity= orders.filter(({status})=> status!=="cancelled").reduce((acc,{city,price,quantity}) => {const total=price*quantity; acc[city]= (acc[city] || 0) + total; return acc;},{});
console.log(salesBycity);

const productSelf= orders.filter(({status})=> status !== "cancelled").reduce((group,{product,price,quantity}) => {
  if(!group[product])
  {
    group[product] ={
      product,
      totalQuantity:0,
      totalRevenuee:0
    };
  }
  group[product].totalQuantity+=quantity;
  group[product].totalRevenuee+=price*quantity;
  return group;
},{});
console.log(productSelf);