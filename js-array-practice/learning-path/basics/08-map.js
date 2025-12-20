function question11_1()
{
console.log(`                           QUESTION 11-1

Create a new array that contains the square of each number.
Initial array:
[2, 4, 6, 8]
    
Answer:
`);
const arr = [2, 4, 6, 8];

const newarr= arr.map(u => u*u);
console.log(newarr)
    
}question11_1();
function question11_2()
{
console.log(`                           QUESTION 11-2

From the user array below, create a new array that returns only the names.
Initial array:
  { name: "Ahmet", age: 20 },
  { name: "Mehmet", age: 25 },
  { name: "Ayşe", age: 30 }
    
Answer:
`);
const arr = [
    { name: "Ahmet", age: 20 },
    { name: "Mehmet", age: 25 },
    { name: "Ayşe", age: 30 }
  ];

const newarr= arr.map(u => u.name);
console.log(newarr)
    
}question11_2();