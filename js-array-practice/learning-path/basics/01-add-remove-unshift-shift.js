
function question1()
{
console.log(`                           QUESTION 1
initial array: [10, 20]`);
    let numbers = [10, 20];
    numbers.push(30);
    numbers.push(40);
console.log(`(add 30 to the end using push)(add 40 to the end using push)
${numbers}`);
    numbers.pop();
console.log(`(remove the last element using pop)
${numbers}`);
    numbers.unshift(5);
console.log(`(add 5 to the beginning using unshift)
${numbers}`);
    numbers.shift();
console.log(`(remove the first element using shift)
${numbers}`);

console.log(`(log the final array to the console)
${numbers}

`)}question1();


function question2()
{
console.log(`                           QUESTION 2
initial array: ["apple"]`);
    let fruits= ["apple"];
    fruits.unshift("banana");
console.log(`(add "banana" to the beginning using unshift)
${fruits}`);
    fruits.push("orange");
console.log(`(add "orange" to the end using push)
${fruits}`);
    fruits.pop();
console.log(`(remove one element from the end using pop)
${fruits}`);
    fruits.shift();
console.log(`(remove one element from the beginning using shift)
${fruits}`);

console.log(`(log the final array to the console)
${fruits}
`)}question2();


