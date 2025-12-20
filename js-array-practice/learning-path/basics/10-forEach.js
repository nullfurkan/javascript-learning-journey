function question13_1()
{
console.log(`                           QUESTION 13-1 User Management System

Task 1 — Print all users
Task 2 — Create a new array of names
Task 3 — Increase each user's age by 1
Task 4 — Calculate total score using forEach
Task 5 — Print users with score >= 80

{ id: 1, name: "Ali", age: 25, score: 80 }
{ id: 2, name: "Veli", age: 30, score: 70 }
{ id: 3, name: "Ayşe", age: 22, score: 90 }

Answer:
`);
let users = [
    { id: 1, name: "Ali", age: 25, score: 80 },
    { id: 2, name: "Veli", age: 30, score: 70 },
    { id: 3, name: "Ayşe", age: 22, score: 90 }
];
let names =[];
let totalscore=0;
let passed = [];
users.forEach(usr => {
    console.log("User:", usr);
    names.push(usr.name);
    usr.age +=1;
    totalscore += usr.score; 

    if(usr.score >=80)
    {
        passed.push(usr);
    }
});
console.log("\nNames:", names);
console.log("Total Score:", totalscore);
console.log("Passed Users:", passed);
    
}question13_1();