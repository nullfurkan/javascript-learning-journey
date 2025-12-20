function question5()
{
console.log(`                           QUESTION5

initial array: ["cat", "dog", "bird", "lion", "tiger", "bear"]`);
let animals = ["cat", "dog", "bird", "lion", "tiger", "bear"];
    
console.log(`(Get the first 3 animals using slice)
${animals.slice(0,3)}`);

console.log(`(Get the last 2 animals using slice)
${animals.slice(-2)}`);

console.log(`(Get the middle 3 items: dog, bird, lion)
${animals.slice(1,4)}`);
}question5();

function question6()
{
console.log(`                           QUESTION6

initial array: [10, 20, 30, 40, 50, 60, 70]`);
let nums = [10, 20, 30, 40, 50, 60, 70];
    
console.log(`(Use slice to get numbers between 20 and 40)
${nums.slice(1,4)}`);

console.log(`(Get the middle 3 elements)
${nums.slice(2,5)}`);

console.log(`(Get everything except the first 2 and last 1)
${nums.slice(2,6)}`);


}question6();