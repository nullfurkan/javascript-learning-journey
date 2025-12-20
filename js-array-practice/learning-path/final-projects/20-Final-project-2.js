function question22_1() {
console.log(`                               QUESTION — 22-1

Calculate the average grade
List all passing students (>=50)
List all failing students (<50)
Find the student with the highest grade
Find the student with the lowest grade
Add +10 points to each grade (max 100)
Create an array of student names only
Sort the students by grade (descending)
let students = 
{ name: "Ali", grade: 85 }
{ name: "Veli", grade: 45 }
{ name: "Ayşe", grade: 92 }
{ name: "Mehmet", grade: 60 }
{ name: "Fatma", grade: 30 }
`);
let students = [
    { name: "Ali", grade: 85 },
    { name: "Veli", grade: 45 },
    { name: "Ayşe", grade: 92 },
    { name: "Mehmet", grade: 60 },
    { name: "Fatma", grade: 30 }
];
let average = students.reduce((acc,stu) => {return acc + stu.grade;},0) / students.length;
let passed= students.filter(u => u.grade >=50);
let failed= students.filter(u => u.grade < 50);
let maxgrade= students.reduce((acc, stu) => {return acc.grade > stu.grade ? acc : stu;});
let mingrade= students.reduce((acc, stu) => {return acc.grade < stu.grade ? acc : stu;});
let extraPoint=students.map(u=> ({...u, grade: (u.grade >= 90 ? 100 : u.grade+10 )}));
let newStu= students.map(st=> st.name);
let sort = students.sort((a,b) => a.grade-b.grade)
console.log(
"| Calculate the average:", average,
"\n| students who passed", passed,
"\n| Price is greater than 20", failed,
"\n| The highest grade:", maxgrade,
"\n| The lowest grade:", mingrade,
"\n| Add +10 points to grades (maximum 100):", extraPoint,
"\n| Create a new array of student names:", newStu,
"\n| Sort by grades from largest to smallest:",sort
);
}
question22_1();