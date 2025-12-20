function studentmangement()
{
console.log(`                           Student Management System

add / remove / push / pop / shift / unshift indexOf / includes slice splice find filter map reduce forEach sum even

TASK 1 Use push, pop, shift, and unshift to add/remove students.
TASK 2 Check if "Edison" exists using includes and check if ID 3 is inside the array using indexOf.
TASK 3 Use slice to get the first 2 students without modifying the original array.
TASK 4 Remove the student with ID 2 using splice.
TASK 5 Use find to get the student with the highest score.
TASK 6 Filter all students with score >= 70.
TASK 7 Use map to create a new array where every student's age is +1.
TASK 8 Use reduce to calculate the total score of all students.
TASK 9 Loop through all students and print each one using forEach.
TASK 10 Sum all even ages using a loop or forEach.
BONUS Using map, return a formatted array where score >= 70 is “Passed” else “Failed”.

    { id: 1, name: "Carlos", age: 24, score: 95 }
    { id: 2, name: "Fred", age: 20, score: 80 }
    { id: 3, name: "Alves", age: 22, score: 65 }
    { id: 4, name: "Brown", age: 21, score: 90 }

`);
let students = [
    { id: 1, name: "Carlos", age: 24, score: 95 },
    { id: 2, name: "Fred", age: 20, score: 80 },
    { id: 3, name: "Alves", age: 22, score: 65 },
    { id: 4, name: "Brown", age: 21, score: 90 },
    { id: 5, name: "Roberto", age: 24, score: 85 },
    { id: 6, name: "Dorgeles", age: 23, score: 75 }
];
const names = ["Marco", "Jhon", "Edison", "Thomas", "Alvarez", "Talisca", "Alex"];
students.forEach((student, index) => {
    let ageRandom = Math.floor(Math.random() * (55-18+1))+18;
    let scoreRandom = Math.floor(Math.random() * 50)+51;
    do {
        randomName = names[Math.floor(Math.random() * names.length)];
    } while (students.some(stu => stu.name === randomName));
    students.push({id:students.length+1 , name: randomName, age:ageRandom , score: scoreRandom});
    students.unshift({id:students.length+1 , name: randomName, age:ageRandom , score: scoreRandom});
});
students.pop();
students.shift();
console.log(students.sort((a, b) => a.id - b.id));


let idfilter= students.filter(st=> st.id ===3);
let namefilter= students.filter(st=> st.name ==="Edison");
if (namefilter.length > 0)
{
    console.log(`${namefilter.length} Results found for the name you searched for`);
    for (let student of namefilter)
    {
        console.log(`A student named ${student.name} with ID ${student.id} was found.`);
    }
}
else {
    console.log("No student named Fred was found.");
}

if (idfilter.length > 0)
    {
        console.log(`${idfilter.length} result found for the id you are looking for`);
        for (let student of idfilter)
        {
            console.log(`A student named ${student.name} with ID number ${student.id} was found.`);
        }
    }
    else {
        console.log("No student named Fred was found.");
    }
let twostu= students.slice(0,2);
console.log("\nUse slice to get the first 2 students without modifying the original array\n ")
twostu.forEach(s => {
console.log(`ID: ${s.id}, Name: ${s.name}, Age: ${s.age}, Score: ${s.score}`);
});
console.log(`Remove the student with ID 2 using splice.`,students.splice(students.findIndex(s=> s.id ===2),1));
console.log(students);
let highsc= students.sort((a,b) => (b.score - a.score))[0];
console.log("Use find to get the student with the highest score.",highsc);
let seventop= students.filter(sv=> sv.score >= 70 && sv.age > 30).sort((a,b) => b.score - a.score);
console.log("Filter all students with score >= 70.",seventop);
let stuage= students.map(stu=> ({...stu, age:stu.age+1}));
console.log("Use map to create a new array where every student's age is +1.",stuage);
let totalscore = students.reduce((acc,stu) => stu.score+ acc,0);
console.log("Use reduce to calculate the total score of all students.",totalscore);
console.log("Loop through all students and print each one using forEach.");
students.sort((a, b) => a.id - b.id).forEach(s=> {
    console.log(s);
});
let evensum= students.reduce((acc,st) => acc + (st.age % 2 === 0 ? st.age: 0),0);
console.log("Sum all even ages using a loop or forEach.",evensum);
let result = students.map(rs=> ({...rs, idle: rs.score >= 70 ? "Passed" : "Failed" }));
console.log("Using map, return a formatted array where score >= 70 is “Passed” else “Failed");
result.sort((a,b) => b.score- a.score).forEach(s=> {console.log(s)});




}studentmangement();

