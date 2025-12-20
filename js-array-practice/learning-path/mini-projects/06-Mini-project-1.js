function sale()
{
console.log(`                           MINI PROJECT 1

Cycle through items in a shopping cart, add 10% tax to each item's price, find the total price, and add expensive items (>100) to a separate list.

`);

    let cart = [
        {name: "Laptop", price: 1200},
        {name: "Mouse", price: 25},
        {name: "Keyboard", price: 75},
        {name: "Monitor", price: 200}
    ];
    
    let totalPrice = 0;
    let totalTax=0;
    let expensiveItems = [];
    
    for (let item of cart) {
        console.log(item)
        let priceWithTax = item.price * 1.1;
        let Tax= item.price * 0.1;
        totalPrice += priceWithTax;
        totalTax +=Tax;
        if (priceWithTax > 100) {
            expensiveItems.push(item.name);
        }
    }
    
    console.log("Total Price (with tax):", totalPrice.toFixed(2));
    console.log("Total Tax (tax):", totalTax.toFixed(2));
    console.log("Expensive Items:", expensiveItems);
}sale();

function students()
{
console.log(`                           MINI PROJECT 2

Given a set of student grades, extract both the passing (>=50) and failing (<50) lists from this set, and calculate the total score and average.

`);

let scores = [45, 78, 62, 90, 33];
let passed = [];
let failed = [];
let total = 0;
console.log("Exam grades",scores.toString(""))
for (let i = 0; i < scores.length; i++) {
    total += scores[i];
    if (scores[i] >= 50) {
        passed.push(scores[i]); 
    } else {
        failed.push(scores[i]);
    }
}

let average = total / scores.length;

console.log("Passed:", passed);
console.log("Failed:", failed);
console.log("Total:", total);
console.log("Average:", average);
}students();

function userslist()
{
console.log(`                           MINI PROJECT 3

(Add a user to the list)
(Remove a user from the list)
(print user) 0: Ali 
users = ["Ali", "Veli", "Ayşe"]

`);
let users = ["Ali", "Veli", "Ayşe"];

function addUser(name)
{
    users.push(name);
    console.log(`${name} added to the list
${users}`);
}
function removeUser(name)
{
    const index = users.indexOf(name);
    if(index !== -1)
    { 
        users.splice(index,1);
        console.log(name,"removed from the list");
    }
    else console.log(name,"not found in the list.");
}
function printUsers()
{
    users.forEach((usr,index)=>{
        console.log(index,usr)
    })
}

addUser("Mehmet");
removeUser("Mehmet");
printUsers();
}userslist();

function usermanagment()
{
console.log(`                           MINI PROJECT 4 (*****)

✔ Adding users
✔ Deleting users
✔ Listing
➕ Adding user age
➕ Finding the youngest and oldest users

users = { name: "Ali", age: 25 }
        { name: "Veli", age: 17 }
        { name: "Ayşe", age: 30 }

`);
let users = [
    { name: "Ali", age: 25 },
    { name: "Veli", age: 17 },
    { name: "Ayşe", age: 30 }
];
function addusers(name,age)
{
    users.push({name,age})
    console.log(`${name} (age ${age}) added to users.`);
    users.forEach(usr => {console.log(usr)})
}
function removeuser(name)
{
    let index= users.findIndex(u=> u.name ===name);
    if (index !== -1)
    {
        users.splice(index,1);
        console.log(name, "User deleted")
        users.forEach(usr => {console.log(usr)})
    }
}
function findOldest()
{
    let oldest=users[0];
    let youngest=users[0];
    users.forEach (usr => {
        if(usr.age > oldest.age)
        {
            oldest=usr;
        }
        if(usr.age < youngest.age)
        {
            youngest=usr;
        }
    })
    console.log(`{Youngest: '${youngest.name}' age:${youngest.age}}`);
    console.log(`{Oldest: '${oldest.name}' age:${oldest.age}}`);
    return oldest;
}

addusers("aliw", 25);
findOldest();
removeuser("Veli");
}usermanagment();

