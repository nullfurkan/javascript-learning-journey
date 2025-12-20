function question12_1()
{
console.log(`                           QUESTION 12-1

1) Find total age of all users
2) Find the user with highest score
3) Calculate average score
4) Group users by gender (male/female count)
Initial array:
    { name: "Ali", age: 22, gender: "male", score: 80 },
    { name: "Veli", age: 30, gender: "male", score: 95 },
    { name: "Ayşe", age: 27, gender: "female", score: 70 },
    { name: "Fatma", age: 24, gender: "female", score: 85 },
    { name: "Mehmet", age: 29, gender: "male", score: 60 },
    
Answer:
`);
const users = [
    { name: "Ali", age: 22, gender: "male", score: 80 },
    { name: "Veli", age: 30, gender: "male", score: 95 },
    { name: "Ayşe", age: 27, gender: "female", score: 70 },
    { name: "Fatma", age: 24, gender: "female", score: 85 },
    { name: "Mehmet", age: 29, gender: "male", score: 60 },
];
const totalAge = users.reduce((acc, usr) => {return acc + usr.age;},0);
const Highscore= users.reduce((acc,u) => {return u.score > acc ? u.score : acc;},users[0].score);
const AvarageScore= users.reduce((acc, avg) => acc + avg.score, 0) / users.length;
const group = users.reduce((acc, gusr) => {
    if(gusr.gender==="male")
    {
        acc.male++;
    }
    else if (gusr.gender ==="female")
    {
        acc.female++;
    }
    return acc;
},{male:0, female:0})
console.log(`totalUsers: 
totalAge: ${totalAge}
highestScoringUser: ${Highscore}
averageScore: ${AvarageScore.toFixed(2)}
genderCount: {male: ${group.male} female: ${group.female}} 
`)
}question12_1();