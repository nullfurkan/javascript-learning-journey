function question11_3()
{
console.log(`                           QUESTION: "User Transformation System"

--> TASK 1 — Add "isAdult" property
           — Add an isAdult property to each user.
           — If the age is >= 18 → true, else → false.

--> TASK 2 — Convert names to uppercase
           — Convert all user names to UPPERCASE. 

--> TASK 3 — Create "summary" text
           — Create a summary string for each user: "Ali (17) — Ankara"

--> TASK 4 — Add ID numbers
           — Add an id field to each user. ID = index + 1.

--> TASK 5 — Final Transformed User List
           — Apply all transformations and create a final transformed user list.

--> TASK⭐ — Optional Challenge
           — If isAdult === false, update the name to: "MINOR - <name>"

Initial array:
    { name: "Ali", age: 17, city: "Ankara" }
    { name: "Ayşe", age: 22, city: "İzmir" }
    { name: "Veli", age: 30, city: "İstanbul" }
    { name: "Mehmet", age: 15, city: "Bursa" }

Answer:
`);
const users = [
    { name: "Ali", age: 17, city: "Ankara" },
    { name: "Ayşe", age: 22, city: "İzmir" },
    { name: "Veli", age: 30, city: "İstanbul" },
    { name: "Mehmet", age: 15, city: "Bursa" }
];

const newusers = [];
const upper = [];
const idusers = [];
const finalarray = [];

users.forEach((u, index)=> {
    const base = {
        name: u.name,
        age: u.age,
        city: u.city,
        isAdult: u.age >= 18
    };

    newusers.push(base);
    idusers.push({ id: index + 1, ...base });
    upper.push({ ...base, name: base.name.toUpperCase()});
    finalarray.push({ id: index + 1, ...base, name: base.name.toUpperCase() });
});
newusers.forEach(f=>{
    console.log(`"${f.name} (${f.age}) — ${f.city}"`)
});
console.log("isAdult", newusers);
console.log("UPPERCASE", upper);
console.log("ID Users", idusers);
console.log("FINAL ARRAY", finalarray);
const challenge= finalarray.map(m=> {
    return{
        ...m, name: m.isAdult ===false ? `MINOR - ${m.name}` : m.name
    };
});
console.log("CHALLENGE ARRAY", challenge);
}question11_3();