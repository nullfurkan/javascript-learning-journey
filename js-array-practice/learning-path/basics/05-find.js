function question9_1()
{
console.log(`                           QUESTION 9-1

(Finding User by ID)
Finding the user with ID 3 using find().

  { id: 1, name: "Ahmet", age: 24 }
  { id: 2, name: "Ayşe", age: 21 }
  { id: 3, name: "Mehmet", age: 30 }
  { id: 4, name: "Veli", age: 28 }
    
Answer:
`);
const users = [
    { id: 1, name: "Ahmet", age: 24 },
    { id: 2, name: "Ayşe", age: 21 },
    { id: 3, name: "Mehmet", age: 30 },
    { id: 4, name: "Veli", age: 28 }
];
let search = users.find(id => id.id === 3);
console.log(`Found: ${search.name} --> Age: ${search.age}`);
    

}question9_1();

function question9_2()
{
console.log(`                           QUESTION 9-2

(First Match by Name)
Find the FIRST product whose name starts with "Lap" with find().

  { title: "Laptop", price: 20000 }
  { title: "Mouse", price: 300 }
  { title: "Lamp", price: 150 }
  { title: "Laptop Case", price: 250 }
    
Answer:
`);
const products = [
    { title: "Laptop", price: 20000 },
    { title: "Mouse", price: 300 },
    { title: "Lamp", price: 150 },
    { title: "Laptop Case", price: 250 }
  ];
let result = products.find(u=> u.title.startsWith("Lap"));
console.log(`Match: ${result.title} --> Price: ${result.price}`);
    

}question9_2();

