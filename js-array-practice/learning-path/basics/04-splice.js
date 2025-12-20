function question7()
{
console.log(`                           QUESTION7

initial array: ["apple", "banana", "cherry", "date", "kiwi"]`);
let fruits = ["apple", "banana", "cherry", "date", "kiwi"];
fruits.splice(1,2)
console.log(`(Remove "banana" and "cherry" using splice)
${fruits}`);

console.log(`(Add "melon" and "grape" using splice)
${fruits.splice(1,0,"melon","grape")}${fruits}`);


}question7();

function question8()
{
console.log(`                           QUESTION8

initial array: [5, 10, 15, 20, 25]`);
let nums = [5, 10, 15, 20, 25];
nums.splice(1,1,100)
console.log(`(Replace 10 with 100)
${nums}`);
nums.splice(3,1,200)
console.log(`(Replace 20 with 200)
${nums}`); 


}question8();
