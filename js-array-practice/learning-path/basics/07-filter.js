function question10()
{
console.log(`                           QUESTION 10

Given an array of products, filter out the products whose price is >= 100.
Then print each filtered product in this exact format:
Product: Laptop — Price: 20000

{ name: "Mouse", price: 80 }
{ name: "Keyboard", price: 150 }
{ name: "Monitor", price: 1200 }
{ name: "Cable", price: 50 }
    
Answer:
`);
let products = [
    { name: "Mouse", price: 80 },
    { name: "Keyboard", price: 150 },
    { name: "Monitor", price: 1200 },
    { name: "Cable", price: 50 }
];
let specialproduct = products.filter(pr=> pr.price >=100 );
specialproduct.forEach(pr=> {
    console.log(`Product ${pr.name} — Price: ${pr.price}`);
})

}question10();

function question10_1()
{
console.log(`                           QUESTION 10-1

Given an array of users, filter the users where isActive === true.
Then print each user in this format:
Active User: Ahmet (Age: 24)

{ name: "Ahmet", age: 24, isActive: true }
{ name: "Mehmet", age: 30, isActive: false }
{ name: "Ayşe", age: 21, isActive: true }
{ name: "Veli", age: 28, isActive: false }
    
Answer:
`);
let users = [
    { name: "Ahmet", age: 24, isActive: true },
    { name: "Mehmet", age: 30, isActive: false },
    { name: "Ayşe", age: 21, isActive: true },
    { name: "Veli", age: 28, isActive: false }
];
let activeuser= users.filter(usr=> usr.isActive===true);
activeuser.forEach(activeusr=> {
    console.log(`Active User: ${activeusr.name} (Age: ${activeusr.age})`);
})


}question10_1();

function question10_2()
{
console.log(`                           QUESTION 10-2

Filter users where isActive === true
Sort them by age (ascending) age, if equal, sort by name
Print each user as:

{ name: "Ahmet", age: 24, isActive: true }
{ name: "Mehmet", age: 30, isActive: false ,
{ name: "Veysel", age: 24, isActive: true }
{ name: "John", age: 30, isActive: true },
{ name: "Klara", age: 21, isActive: true }
{ name: "Ayşe", age: 21, isActive: true },
{ name: "Veli", age: 28, isActive: false }
{ name: "Fatma", age: 19, isActive: true }
{ name: "Emre", age: 32, isActive: false }
{ name: "Sara", age: 27, isActive: true },
{ name: "Murat", age: 23, isActive: true }
{ name: "Cem", age: 29, isActive: false },
{ name: "Hülya", age: 26, isActive: true }
{ name: "Baran", age: 33, isActive: false }
{ name: "Liam", age: 22, isActive: true },
{ name: "Elena", age: 25, isActive: true }
{ name: "Sinem", age: 34, isActive: false }
{ name: "Yunus", age: 28, isActive: true }
{ name: "Okan", age: 31, isActive: false }
{ name: "Selin", age: 20, isActive: true }
{ name: "Leo", age: 19, isActive: false },
{ name: "Nisa", age: 22, isActive: true },
{ name: "Arda", age: 24, isActive: true }
{ name: "Buse", age: 26, isActive: false }
{ name: "Derya", age: 30, isActive: true }
{ name: "Hakan", age: 35, isActive: true }
{ name: "Tuna", age: 33, isActive: false }
{ name: "Maya", age: 18, isActive: true }
{ name: "Efe", age: 29, isActive: true }
{ name: "Kerem", age: 27, isActive: false }
    
Answer:
`);
let users = [
    { name: "Ahmet", age: 24, isActive: true },
    { name: "Mehmet", age: 30, isActive: false },
    { name: "Veysel", age: 24, isActive: true },
    { name: "John", age: 30, isActive: true },
    { name: "Klara", age: 21, isActive: true },
    { name: "Ayşe", age: 21, isActive: true },
    { name: "Veli", age: 28, isActive: false },
    { name: "Fatma", age: 19, isActive: true },
    { name: "Emre", age: 32, isActive: false },
    { name: "Sara", age: 27, isActive: true },
    { name: "Murat", age: 23, isActive: true },
    { name: "Cem", age: 29, isActive: false },
    { name: "Hülya", age: 26, isActive: true },
    { name: "Baran", age: 33, isActive: false },
    { name: "Liam", age: 22, isActive: true },
    { name: "Elena", age: 25, isActive: true },
    { name: "Sinem", age: 34, isActive: false },
    { name: "Yunus", age: 28, isActive: true },
    { name: "Okan", age: 31, isActive: false },
    { name: "Selin", age: 20, isActive: true },
    { name: "Leo", age: 19, isActive: false },
    { name: "Nisa", age: 22, isActive: true },
    { name: "Arda", age: 24, isActive: true },
    { name: "Buse", age: 26, isActive: false },
    { name: "Derya", age: 30, isActive: true },
    { name: "Hakan", age: 35, isActive: true },
    { name: "Tuna", age: 33, isActive: false },
    { name: "Maya", age: 18, isActive: true },
    { name: "Efe", age: 29, isActive: true },
    { name: "Kerem", age: 27, isActive: false }
  ];
console.log(`Filter users where isActive === true => Sort them by age (ascending) age, if equal, sort by name => Print each user as:

`);
let activeUser = users.filter(usr=> usr.isActive===true).sort((a,b) => (a.age-b.age) || a.name.localeCompare(b.name));
activeUser.forEach(usr=> {
    console.log(`Active User: ${usr.name} — Age: ${usr.age}`);
});
console.log(`Find all users where: isActive === true age < 25 => Print each of them like: Young Active User: Ayşe Age: 21 
    Find the oldest user among active users
`);
let young = users.filter(u=> u.isActive && u.age <25).sort((a,b) => (a.age - b.age) || a.name.localeCompare(b.name));
let old = users.filter(u=> u.isActive).sort((a,b) => (b.age - a.age))[0];
young.forEach(yusr=> {console.log(`Young Active User: ${yusr.name} — Age: ${yusr.age}`);});
console.log(`
    Oldest Active User: ${old.name} — Age: ${old.age}

`);
console.log(`Filter users where: isActive === true name starts with "A" => Print each of them like: Matching User: Ahmet — Status: Active 
    
`);
let matchingusr = users.filter(u=> u.isActive && u.name.toLowerCase().startsWith("a")).sort((a,b) => (a.age - b.age) || a.name.localeCompare(b.name));
matchingusr.forEach(yusr=> {console.log(`Active User: ${yusr.name} — Age: ${yusr.age}`);});

console.log(`Filter users where: isActive => Sum all ages => Print each of them like: Matching User: Ahmet — Status: Active 
    
`);

let isActiveusr= users.filter(u=> u.isActive).sort((a,b) => (a.age - b.age)|| a.name.localeCompare(b.name)); 
let Activetotal= isActiveusr.reduce((sum,u) => sum + u.age, 0);
isActiveusr.forEach(au=> {console.log(`Active User: ${au.name} — Age: ${au.age}`);});
console.log(`Total Age of Active Users: ${Activetotal}`);

console.log(`Filter active users, map only their names
    
    `);
let username= users.filter(u => u.name).map(u=> u.name).sort((a,b) => a.localeCompare(b));
console.log("Active Names: ");
console.log(username.join(", "));

console.log(`Filter users where: isActive === true age > 23 name includes 'e' Special Active User: Ahmet (24)
    
`);
let name = users.filter(u => u.isActive && u.age > 23 && u.name.toLowerCase().includes("e"));
name.forEach(yuser => {console.log(`Special Active User: ${yuser.name} — Age: ${yuser.age}`)});

console.log(`
=>    List all inactive users and print their count:
    
`);
let inactive = users.filter(u => u.isActive===false);
inactive.forEach(yuser => {
console.log(`inactive: ${yuser.name} —> Age: ${yuser.age}`)});
console.log(`Inactive Users (Count: ${inactive.length})`);

console.log(`
=>  Filter active users
    Create a new object for each { username: "Ahmet", years: 24 }
        
`);
let working = users.filter(u=> u.isActive).map(u =>({username: u.name, years: u.age}));
working.forEach(workinguser=> {console.log(`Active: ${workinguser.username} --> Years ${workinguser.years}`)});


}question10_2();