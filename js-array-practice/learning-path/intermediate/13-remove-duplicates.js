function question15_1()
{
console.log(`                           Question 15-1

Solve using all three methods:
Set
filter
forEach + includes
Remove duplicates from the following array:
let users = ["Ali", "Veli", "Ali", "Ayşe", "Veli", "Fatma", "Ayşe"]
`);
let users = ["Ali", "Veli", "Ali", "Ayşe", "Veli", "Fatma", "Ayşe"];
let unique = [...new Set(users)];
let uniquefilter= users.filter((usr, index) => {return users.indexOf(usr)===index;})
let uniqueforeach=[];
users.forEach(usr => {
    if(!uniqueforeach.includes(usr))
    {
        uniqueforeach.push(usr);
    }
});
console.log(`Using Set: [ ${unique} ]
Using filter: [ ${uniquefilter} ]
Using forEach: [ ${uniqueforeach} ]
`);

}question15_1();

